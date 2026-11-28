const express = require("express");

const app = express();
const port = process.env.PORT || 3003;

app.get("/", (_req, res) => {
  res.json({
    service: "nicelydone-worker",
    message: "Nicelydone Worker is running",
    timestamp: new Date().toISOString(),
  });
});

app.get("/up", (_req, res) => {
  res.status(200).send("ok");
});

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "nicelydone-worker" });
});

app.get("/status", (_req, res) => {
  res.json({
    service: "nicelydone-worker",
    status: "ok",
    timestamp: new Date().toISOString(),
  });
});

app.listen(port, "0.0.0.0", () => {
  console.log(`Nicelydone Worker listening on port ${port}`);
});
