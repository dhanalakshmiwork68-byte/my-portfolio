const nodemailer = require("nodemailer");
const { Pool } = require("pg");

let pool;
let transporter;

function validateContact(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { error: "Please enter your name, a valid email address, and a message." };
  }

  if (typeof body.website === "string" && body.website.trim()) {
    return { error: "This message could not be accepted." };
  }

  const name = typeof body.name === "string" ? body.name.trim().replace(/\s+/g, " ") : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (
    name.length < 1 ||
    name.length > 120 ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    message.length < 1 ||
    message.length > 5000
  ) {
    return { error: "Please enter your name, a valid email address, and a message under 5,000 characters." };
  }

  return { value: { name, email, message } };
}

function getMissingConfiguration() {
  const required = [
    "DATABASE_URL",
    "SMTP_HOST",
    "SMTP_PORT",
    "SMTP_USER",
    "SMTP_PASS",
    "SMTP_FROM",
    "CONTACT_TO_EMAIL",
  ];
  const missing = required.filter((key) => !process.env[key]?.trim());
  const smtpPort = Number(process.env.SMTP_PORT);

  if (!Number.isInteger(smtpPort) || smtpPort < 1 || smtpPort > 65535) {
    missing.push("SMTP_PORT");
  }

  if (!["true", "false"].includes(process.env.SMTP_SECURE)) {
    missing.push("SMTP_SECURE");
  }

  return missing;
}

function getPool() {
  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 2,
      connectionTimeoutMillis: 5000,
      idleTimeoutMillis: 10000,
    });
  }

  return pool;
}

function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 10000,
    });
  }

  return transporter;
}

async function handleContact(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const validation = validateContact(req.body);
  if (validation.error) {
    return res.status(400).json({ error: validation.error });
  }

  if (getMissingConfiguration().length > 0) {
    return res.status(503).json({
      error: "The contact service is not configured yet. Please use the email link instead.",
    });
  }

  const { name, email, message } = validation.value;

  try {
    const savedMessage = await getPool().query(
      `INSERT INTO contact_messages (name, email, message)
       VALUES ($1, $2, $3)
       RETURNING id`,
      [name, email, message],
    );
    const messageId = savedMessage.rows[0].id;

    try {
      await getTransporter().sendMail({
        from: process.env.SMTP_FROM,
        to: process.env.CONTACT_TO_EMAIL,
        replyTo: email,
        subject: `Portfolio message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      });
    } catch (error) {
      console.error("Contact email delivery failed:", error.name);

      try {
        await getPool().query(
          "UPDATE contact_messages SET delivery_status = 'failed' WHERE id = $1",
          [messageId],
        );
      } catch (statusError) {
        console.error("Could not record email delivery failure:", statusError.name);
      }

      return res.status(502).json({
        error: "Your message was saved, but the email notification could not be sent. Please try again or email me directly.",
      });
    }

    try {
      await getPool().query(
        "UPDATE contact_messages SET delivery_status = 'sent' WHERE id = $1",
        [messageId],
      );
    } catch (error) {
      console.error("Could not update contact delivery status:", error.name);
    }

    return res.status(201).json({ message: "Thanks, your message has been received." });
  } catch (error) {
    console.error("Contact message could not be processed:", error.name);
    return res.status(503).json({
      error: "The contact service is temporarily unavailable. Please try again later.",
    });
  }
}

module.exports = { handleContact, validateContact };
