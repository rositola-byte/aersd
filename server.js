import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());

app.get("/proxy/:url(*)", async (req, res) => {
  try {
    const targetUrl = decodeURIComponent(req.params.url);
    console.log("🔗 Proxying:", targetUrl);

    const response = await fetch(targetUrl);
    const body = await response.text();

    res.set("Content-Type", response.headers.get("content-type") || "text/html");
    res.send(body);
  } catch (err) {
    console.error("❌ Error:", err);
    res.status(500).send("Proxy error");
  }
});

app.get("/", (req, res) => {
  res.send("✅ Proxy server is running. Use /proxy/{url}");
});

app.listen(PORT, () => {
  console.log(`🚀 Proxy running on http://0.0.0.0:${PORT}`);
});
