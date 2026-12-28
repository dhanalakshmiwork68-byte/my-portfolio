require("dotenv").config();

const express = require("express");
const path = require("node:path");
const { handleContact } = require("./lib/contact-handler");
const { handleHealth } = require("./lib/health-handler");

const app = express();
const port = Number(process.env.PORT) || 3000;

app.disable("x-powered-by");
app.use(express.json({ limit: "10kb" }));

app.get("/api/health", handleHealth);
app.post("/api/contact", handleContact);

app.use(express.static(path.join(__dirname, "dist")));
app.use("/assets", express.static(path.join(__dirname, "assets")));

app.get(["/", "/index.html"], (req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});

app.use((err, req, res, next) => {
  if (err.type === "entity.too.large") {
    return res.status(413).json({ error: "The request is too large." });
  }

  if (err instanceof SyntaxError && "body" in err) {
    return res.status(400).json({ error: "The request body must be valid JSON." });
  }

  console.error("Unhandled server error:", err.name);
  return res.status(500).json({ error: "The server could not process this request." });
});

app.use((req, res) => {
  if (req.path.startsWith("/api/")) {
    return res.status(404).json({ error: "API route not found." });
  }

  return res.status(404).send("Page not found.");
});

app.listen(port, () => {
  console.log(`Portfolio server listening on http://localhost:${port}`);
});
