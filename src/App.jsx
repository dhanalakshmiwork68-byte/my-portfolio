import { useRef, useState } from "react";
import aboutPhoto from "../assets/about-photo.jpeg";
import heroPhoto from "../assets/hero-photo.jpeg";
import oasisInfobyteLogo from "../assets/oasis-infobyte-logo.png";
import prodigyInfotechLogo from "../assets/prodigy-infotech-logo.svg";

const profileLinks = [
  {
    name: "LINKEDIN",
    label: "Connect with me",
    href: "https://www.linkedin.com/in/dhanalakshmi-g-a49715370",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    name: "GITHUB",
    label: "See my projects",
    href: "https://github.com/dhanalakshmiwork68-byte",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.776.418-1.305.762-1.605-2.665-.3-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.536-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.5 11.5 0 0 1 12 6.097c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.655 1.653.243 2.873.12 3.176.77.84 1.235 1.91 1.235 3.221 0 4.609-2.807 5.628-5.479 5.921.43.372.823 1.102.823 2.222 0 1.604-.015 2.896-.015 3.286 0 .319.216.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    ),
  },
  {
    name: "LEETCODE",
    label: "View my profile",
    href: "https://leetcode.com/u/dhanalakshmi166/",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
      </svg>
    ),
    className: "contact-card-icon--leetcode",
  },
];

function Wordmark() {
  return (
    <span className="wordmark">
      DHANALAKSHMI G<span>.</span>
    </span>
  );
}

function Eyebrow({ children }) {
  return (
    <p className="eyebrow">
      <span className="eyebrow-line" aria-hidden="true" />
      {children}
    </p>
  );
}

function ContactCard({
  href,
  icon,
  label,
  value,
  className = "",
  iconClassName = "",
  external = false,
}) {
  return (
    <a
      className={`contact-card ${className}`.trim()}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
    >
      <span className={`contact-card-icon ${iconClassName}`.trim()} aria-hidden="true">
        {icon}
      </span>
      <span className="contact-card-label">{label}</span>
      <span className="contact-card-value">{value}</span>
      <span className="contact-card-arrow" aria-hidden="true">
        ↗
      </span>
    </a>
  );
}

function ContactForm() {
  const formRef = useRef(null);
  const [isSending, setIsSending] = useState(false);
  const [messageLength, setMessageLength] = useState(0);
  const [status, setStatus] = useState({ message: "", state: "" });

  async function handleSubmit(event) {
    event.preventDefault();
    const form = formRef.current;
    if (!form) return;

    setStatus({ message: "", state: "" });
    setIsSending(true);

    try {
      const formData = new FormData(form);
      const name = String(formData.get("name") || "").trim();
      const email = String(formData.get("email") || "").trim();
      const message = String(formData.get("message") || "").trim();

      if (
        !name ||
        name.length > 120 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        email.length > 254 ||
        !message ||
        message.length > 5000
      ) {
        setStatus({
          message: "Please enter your name, a valid email address, and a message.",
          state: "error",
        });
        return;
      }

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          website: String(formData.get("website") || ""),
        }),
      });
      const result = await response.json().catch(() => null);

      if (!result || typeof result !== "object") {
        throw new Error("The server returned an invalid response. Please try again.");
      }

      if (!response.ok) {
        throw new Error(result.error || "Your message could not be sent. Please try again.");
      }

      if (typeof result.message !== "string") {
        throw new Error("The server returned an invalid response. Please try again.");
      }

      setStatus({ message: result.message, state: "success" });
      form.reset();
      setMessageLength(0);
    } catch (error) {
      setStatus({
        message:
          error instanceof Error
            ? error.message
            : "Your message could not be sent. Please try again.",
        state: "error",
      });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <form className="contact-form" id="contact-form" ref={formRef} onSubmit={handleSubmit}>
      <div className="contact-form-heading">
        <h3>Send me a note</h3>
      </div>
      <div className="form-fields">
        <label>
          <span>YOUR NAME</span>
          <input
            name="name"
            type="text"
            autoComplete="name"
            placeholder="How should I address you?"
            maxLength={120}
            required
          />
        </label>
        <label>
          <span>YOUR EMAIL</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            maxLength={254}
            required
          />
        </label>
        <label className="message-field">
          <div className="message-field-heading">
            <span>YOUR MESSAGE</span>
            <span className="message-character-count" id="message-character-count">
              {messageLength}/5000
            </span>
          </div>
          <textarea
            name="message"
            rows="4"
            placeholder="Tell me a little about what you have in mind..."
            maxLength={5000}
            aria-describedby="message-character-count"
            onChange={(event) => setMessageLength(event.currentTarget.value.length)}
            required
          />
        </label>
        <label className="contact-honeypot" aria-hidden="true">
          <span>Leave this field empty</span>
          <input name="website" type="text" tabIndex="-1" autoComplete="off" />
        </label>
      </div>
      <button className="contact-submit" type="submit" disabled={isSending} aria-busy={isSending}>
        SEND MESSAGE <span aria-hidden="true">↗</span>
      </button>
      <p className="contact-form-status" data-state={status.state} role="status" aria-live="polite">
        {status.message}
      </p>
    </form>
  );
}

export default function App() {
  const [activeWorkTab, setActiveWorkTab] = useState("projects");

  return (
    <>
      <header className="site-header">
        <a href="#home" aria-label="Dhanalakshmi G, home">
          <Wordmark />
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">
            Contact <span className="nav-arrow" aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <Eyebrow>DEVELOPER IN PROGRESS</Eyebrow>
            <h1>
              Hi, this is
              <br />
              my <span className="hero-accent">portfolio.</span>
            </h1>
            <p className="hero-intro">Just one of the Homo sapiens trying to make it through another day</p>
            <a className="text-link" href="#work">
              EXPLORE MY WORK <span aria-hidden="true">↘</span>
            </a>
          </div>
          <div className="hero-art" aria-label="Portrait of Dhanalakshmi">
            <div className="hero-photo-frame">
              <img
                className="hero-photo"
                src={heroPhoto}
                alt="Dhanalakshmi smiling outdoors"
                width="1024"
                height="768"
              />
            </div>
          </div>
          <div className="hero-bottom">
            <span>SCROLL TO EXPLORE</span>
            <span className="scroll-line" aria-hidden="true" />
            <span>01 — 04</span>
          </div>
        </section>

        <section className="work-section section-wrap" id="work">
          <div className="section-heading">
            <div>
              <Eyebrow>A FEW THINGS I’VE DONE</Eyebrow>
              <h2>Work.</h2>
            </div>
            <p className="section-note">
              A mix of ideas, experiments, and experiences that have shaped my journey so far.
            </p>
          </div>

          <div className="work-tabs" aria-label="Work sections">
            <a
              href="#projects"
              className={`work-tab ${activeWorkTab === "projects" ? "is-active" : ""}`}
              aria-current={activeWorkTab === "projects" ? "location" : undefined}
              onClick={() => setActiveWorkTab("projects")}
            >
              01 <span>PROJECTS</span>
            </a>
            <a
              href="#experience"
              className={`work-tab ${activeWorkTab === "experience" ? "is-active" : ""}`}
              aria-current={activeWorkTab === "experience" ? "location" : undefined}
              onClick={() => setActiveWorkTab("experience")}
            >
              02 <span>EXPERIENCE</span>
            </a>
          </div>

          <div className="project-card" id="projects">
            <div className="project-info">
              <div className="project-meta">
                <span>FEATURED PROJECT</span>
                <span className="project-status">
                  <span className="project-status-dot" aria-hidden="true" /> IN PROGRESS
                </span>
              </div>
              <h3>
                Cerene — Smart
                <br />
                Dementia Wearable
              </h3>
              <p>
                A wearable concept focused on supporting people living with dementia and bringing
                peace of mind to the people who care for them.
              </p>
              <div className="tag-list">
                <span>PRODUCT DESIGN</span>
                <span>HEALTH TECH</span>
                <span>CONCEPT</span>
              </div>
              <a className="round-link" href="#contact" aria-label="Ask me about the Cerene project">
                ↗
              </a>
            </div>
          </div>

          <div className="experience-block" id="experience">
            <div className="experience-heading">
              <Eyebrow>WHERE I’VE GROWN</Eyebrow>
              <span className="experience-count">02 EXPERIENCES</span>
            </div>
            <article className="experience-row">
              <span className="experience-index">01</span>
              <img
                className="company-logo"
                src={oasisInfobyteLogo}
                alt="Oasis Infobyte logo"
                width="64"
                height="64"
              />
              <div className="experience-role">
                <h3>Web Development &amp; Designing</h3>
                <p>Oasis InfoByte</p>
                <p className="experience-description">
                  Learned the fundamentals of web development and how websites are structured and
                  built using HTML and CSS. Gained hands-on experience creating webpages, working
                  with layouts, styling elements, and understanding how frontend components come
                  together.
                </p>
              </div>
              <span className="experience-date">JAN 2026 — FEB 2026</span>
              <span className="experience-arrow" aria-hidden="true">
                ↗
              </span>
            </article>
            <article className="experience-row">
              <span className="experience-index">02</span>
              <img
                className="company-logo company-logo--prodigy"
                src={prodigyInfotechLogo}
                alt="Prodigy InfoTech logo"
                width="64"
                height="64"
              />
              <div className="experience-role">
                <h3>Full Stack Development Intern</h3>
                <p>Prodigy InfoTech</p>
                <p className="experience-description">
                  Working on assigned development tasks, exploring full-stack technologies and
                  improving practical development skills through hands-on implementation.
                </p>
              </div>
              <span className="experience-date experience-status">
                <span className="experience-status-dot" aria-hidden="true" />
                CURRENTLY WORKING
              </span>
              <span className="experience-arrow" aria-hidden="true">
                ↗
              </span>
            </article>
          </div>
        </section>

        <section className="about-section section-wrap" id="about">
          <div className="about-heading">
            <Eyebrow>A LITTLE ABOUT ME</Eyebrow>
            <h2>
              The goal is to
              <br />
              <span>become exceptional.</span>
            </h2>
          </div>
          <div className="about-content">
            <div className="photo-frame">
              <img
                className="about-photo"
                src={aboutPhoto}
                alt="Dhanalakshmi playing guitar"
                width="1366"
                height="768"
                loading="lazy"
                decoding="async"
              />
              <span className="photo-caption">MUSIC, IN MY OWN TIME</span>
            </div>
            <div className="about-copy">
              <p className="about-lead">Hey, I&apos;m Dhana, and I like trying new things.</p>
              <p>
                I&apos;m a second-year Computer Science and Engineering student specialising in
                Internet of Things at Sri Sai Ram Engineering College. I enjoy exploring different
                areas of technology, experimenting with new ideas, and learning things along the
                way. I&apos;m still figuring out what I enjoy most, trying things I&apos;m unfamiliar
                with, and getting comfortable with being a beginner.
              </p>
              <a className="text-link" href="#contact">
                LET’S CONNECT <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-topline">
            <Eyebrow>HAVE A PROJECT IN MIND?</Eyebrow>
            <span className="contact-index">04 / 04</span>
          </div>
          <h2>
            Let’s make
            <br />
            <span>something matter.</span>
          </h2>
          <p className="contact-subtitle">
            A good conversation can start with a quick hello. I&apos;d love to hear what you&apos;re
            building.
          </p>
          <p className="contact-availability">
            <span className="availability-dot" aria-hidden="true" />
            Currently open to connecting
          </p>
          <div className="contact-links" aria-label="Contact and profile links">
            <ContactCard
              className="email-card"
              href="mailto:dhanalakshmiwork68@gmail.com"
              icon="@"
              label="EMAIL"
              value="dhanalakshmiwork68@gmail.com"
            />
            {profileLinks.map((link) => (
              <ContactCard
                key={link.name}
                href={link.href}
                icon={link.icon}
                label={link.name}
                value={link.label}
                iconClassName={link.className}
                external
              />
            ))}
          </div>
          <ContactForm />
        </section>
      </main>

      <footer className="site-footer">
        <a href="#home" aria-label="Back to home">
          <Wordmark />
        </a>
        <span>THANKS FOR STOPPING BY.</span>
        <nav className="footer-socials" aria-label="Social profiles">
          {profileLinks.map((link) => (
            <a key={link.name} href={link.href} target="_blank" rel="noreferrer">
              {link.name}
            </a>
          ))}
        </nav>
        <a className="back-to-top" href="#home">
          BACK TO TOP <span aria-hidden="true">↑</span>
        </a>
      </footer>
    </>
  );
}
