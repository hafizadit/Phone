// Renders each .poster in the given HTML file to PNG (story size 1080x1920).
// Usage: node styles/spotlight-story/render.js path/to/file.html
const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const src = path.resolve(process.argv[2] || path.join(__dirname, 'template.html'));
  const base = src.replace(/\.html$/, '');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  await page.goto('file://' + src);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  const posters = await page.$$('.poster');
  for (let i = 0; i < posters.length; i++) {
    const file = posters.length > 1 ? `${base}-${i + 1}.png` : `${base}.png`;
    await posters[i].screenshot({ path: file });
    console.log(file);
  }
  await browser.close();
})();
