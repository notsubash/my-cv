// Render the Lastcall post's social card from its stageshow scene (scripts/assets/og-lastcall/).
// Usage: node scripts/assets/render-og-lastcall.mjs [out.webp]   (default: public/og-blog-lastcall.webp)
// Starts a Vite dev server on a free port, shoots the 800 × 420 design at 1.5x, and stops the server.
import { join, resolve } from 'node:path'
import { createServer } from 'vite'
import puppeteer from 'puppeteer'

const ROOT = process.cwd()
const out = resolve(ROOT, process.argv[2] ?? 'public/og-blog-lastcall.webp')

const server = await createServer({ root: ROOT, configFile: join(ROOT, 'vite.config.ts'), server: { port: 0 }, logLevel: 'error' })
await server.listen()
const url = `${server.resolvedUrls.local[0]}scripts/assets/og-lastcall/index.html`

const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] })
try {
  const page = await browser.newPage()
  await page.setViewport({ width: 800, height: 420, deviceScaleFactor: 1.5 })
  await page.goto(url, { waitUntil: 'networkidle0' })
  await page.evaluate(() => document.fonts.ready)
  await page.waitForSelector('.og-win')
  await new Promise((r) => setTimeout(r, 300))
  await page.screenshot({ path: out, type: out.endsWith('.png') ? 'png' : 'webp', quality: out.endsWith('.png') ? undefined : 90 })
  console.log(`✓ ${out}`)
} finally {
  await browser.close()
  await server.close()
}
