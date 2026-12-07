// One-off: renders og.html to public/og.png and public/og-docs.png.
// Playwright is not a repo dependency. Install it in a scratch folder and point NODE_PATH there:
//   npm i --prefix <scratch> playwright && npx --prefix <scratch> playwright install chromium
//   NODE_PATH=<scratch>/node_modules node scripts/og/render.mjs
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = resolve(fileURLToPath(import.meta.url), '../../..');
const page = pathToFileURL(resolve(root, 'scripts/og/og.html')).href;

const browser = await chromium.launch();
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [hash, out] of [['', 'og.png'], ['#docs', 'og-docs.png']]) {
  await tab.goto(page + hash);
  await tab.reload(); // the hash is read on load
  await tab.evaluate(() => document.fonts.ready);
  await tab.screenshot({ path: resolve(root, 'public', out) });
}
await browser.close();
