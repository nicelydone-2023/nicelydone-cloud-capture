const express = require("express");

const app = express();
const port = process.env.PORT || 3001;

app.get("/", (_req, res) => {
  res.type("html").send(`<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Nicelydone Site</title>
  </head>
  <body style="font-family: system-ui, sans-serif; max-width: 720px; margin: 48px auto; padding: 0 16px;">
    <h1>Nicelydone Site</h1>
    <p>Running on Laravel Cloud (apps/site).</p>
    <ul>
      <li><a href="/health">/health</a></li>
      <li><a href="/status">/status</a></li>
    </ul>
  </body>
</html>`);
});

app.get("/up", (_req, res) => {
  res.status(200).send("ok");
});

app.get("/health", (_req, res) => {
  res.json({ status: "ok", app: "nicelydone-site" });
});

app.get("/status", (_req, res) => {
  res.json({
    app: "nicelydone-site",
    status: "running",
    timestamp: new Date().toISOString(),
  });
});

app.listen(port, "0.0.0.0", () => {
  console.log(`Nicelydone Site listening on port ${port}`);
});
