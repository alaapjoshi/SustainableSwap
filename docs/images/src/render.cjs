// Renders the README images from the HTML files in this folder.
// Usage (Playwright is not a project dependency):
//   npm i --no-save playwright && npx playwright install chromium
//   node docs/images/src/render.cjs
const path = require("path");
const { chromium } = require("playwright");

const SRC = __dirname;
const OUT = path.join(__dirname, "..");

const JOBS = [
  { file: "cover.html", out: "cover.png", width: 1280, height: 640 },
  { file: "cover-linkedin.html", out: "cover-linkedin.png", width: 1200, height: 627 },
  ...[1, 2, 3, 4].map((n) => ({
    file: "gallery.html", query: `?n=${n}`, out: `gallery-${n}.png`, width: 1600, height: 1000,
  })),
];

(async () => {
  const browser = await chromium.launch();
  for (const job of JOBS) {
    const page = await browser.newPage({
      viewport: { width: job.width, height: job.height },
      deviceScaleFactor: 2,
    });
    await page.goto("file://" + path.join(SRC, job.file) + (job.query || ""));
    await page.evaluate(() => document.fonts.ready);
    await page.waitForLoadState("networkidle");
    await page.screenshot({ path: path.join(OUT, job.out) });
    await page.close();
    console.log("rendered", job.out);
  }
  await browser.close();
})();
