// Renders story.html to story.png (1080 × 1920, Instagram story)
const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const src = path.resolve(__dirname, process.argv[2] || 'story.html');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  await page.goto('file://' + src);
  await page.evaluate(() => document.fonts.ready);
  const out = src.replace(/\.html$/, '.png');
  await page.locator('.story').screenshot({ path: out });
  console.log(out);
  await browser.close();
})();
