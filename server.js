import express from "express";
import puppeteer from "puppeteer";

const app = express();

app.get("/run", async (req, res) => {
  const pdfUrl = req.query.pdf_url;

  if (!pdfUrl) {
    return res.status(400).send("Missing pdf_url");
  }

  try {
    const browser = await puppeteer.launch({
      headless: true,
      args: [
        "--no-sandbox",
        "--disable-setuid-sandbox",
        "--disable-dev-shm-usage"
      ]
    });

    const page = await browser.newPage();

    const targetUrl =
      `https://biddawebproject.it/protcivile-ai4/index.php?auto=1&pdf_url=` +
      encodeURIComponent(pdfUrl);

    await page.goto(targetUrl, { waitUntil: "networkidle2" });

    // Ottieni l'output XML generato dal tuo index.php
    const xml = await page.content();

    await browser.close();

    res.set("Content-Type", "application/xml");
    res.send(xml);

  } catch (err) {
    console.error(err);
    res.status(500).send("Error processing PDF");
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});