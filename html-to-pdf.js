const fs = require("fs");
const puppeteer = require("puppeteer");

(async () => {
  const input = process.argv[2];
  const output = process.argv[3];

  const browser = await puppeteer.launch({
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--allow-file-access-from-files"
    ]
  });

  const page = await browser.newPage();

  const path = require("path");

  await page.goto("file://" + path.resolve(input), {
    waitUntil: "networkidle0"
  });

   // Wait for MathJax to finish
  await page.evaluate(async () => {
    if (window.MathJax) {
      await MathJax.typesetPromise();
    }
  });

  await page.pdf(
    {
      path: output,
      format: "A4",
      printBackground: true,
      displayHeaderFooter: true,
      headerTemplate: "<div></div>",
      footerTemplate: `
        <div style="
        font-size: 10px;
        width: 100%;
        text-align: center;
        padding: 5px 0;
        color: #000;
        font-family: sans-serif;
        ">
          <span class="pageNumber"></span> / <span class="totalPages"></span>
        </div>`,
      margin: {
        top: "20mm",
        bottom: "30mm",
        left: "18mm",
        right: "18mm",
      }

    }
  );

  await browser.close();
})();
