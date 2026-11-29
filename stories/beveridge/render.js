// Renders each .story in story.html to story-<data-name>.png (1080 × 1920, Instagram story)
const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const src = path.resolve(__dirname, process.argv[2] || 'story.html');
  const base = src.replace(/\.html$/, '');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  await page.goto('file://' + src);
  await page.evaluate(() => document.fonts.ready);
  const stories = await page.$$('.story');
  for (const [i, el] of stories.entries()) {
    const name = (await el.getAttribute('data-name')) || String(i + 1);
    const out = stories.length > 1 ? `${base}-${name}.png` : `${base}.png`;
    await el.screenshot({ path: out });
    console.log(out);
  }
  await browser.close();
})();
