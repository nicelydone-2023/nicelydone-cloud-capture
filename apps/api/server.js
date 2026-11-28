const express = require("express");

const app = express();
const port = process.env.PORT || 3002;

app.get("/", (_req, res) => {
  res.json({
    service: "nicelydone-api",
    message: "Nicelydone API is running",
    timestamp: new Date().toISOString(),
  });
});

app.get("/up", (_req, res) => {
  res.status(200).send("ok");
});

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "nicelydone-api" });
});

app.get("/status", (_req, res) => {
  res.json({
    service: "nicelydone-api",
    status: "ok",
    release: "preview",
    region: process.env.CLOUD_REGION || "unknown",
    timestamp: new Date().toISOString(),
  });
});

app.get("/slow", (req, res) => {
  const delayMs = Number.parseInt(req.query.delay, 10) || 650;
  setTimeout(() => {
    res.json({
      service: "nicelydone-api",
      slow: true,
      delayMs,
      timestamp: new Date().toISOString(),
    });
  }, delayMs);
});

app.get("/error", (_req, res) => {
  console.error("Intentional HTTP 500 error triggered on /error");
  res.status(500).json({
    service: "nicelydone-api",
    error: "Intentional internal server error for monitoring capture",
    timestamp: new Date().toISOString(),
  });
});

app.listen(port, () => {
  console.log(`Nicelydone API listening on port ${port}`);
});
