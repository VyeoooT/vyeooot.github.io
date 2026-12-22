import fs from "node:fs"
import path from "node:path"
import { chromium } from "playwright-core"

const ROOT = process.cwd()
const DATA_PATH = path.join(ROOT, "src/data/thuyThuProjects.json")
const OUT_DIR = path.join(ROOT, "public/showcase")
const CHROME_PATH = process.env.CHROME_PATH || "/usr/bin/google-chrome"
const CONCURRENCY = Number(process.env.CONCURRENCY || 4)
const TIMEOUT_MS = Number(process.env.TIMEOUT_MS || 20000)

fs.mkdirSync(OUT_DIR, { recursive: true })

const projects = JSON.parse(fs.readFileSync(DATA_PATH, "utf-8"))
const targets = projects.filter((p) => p.liveUrl || p.demoUrl)

console.log(`Capturing ${targets.length} sites using ${CHROME_PATH} (concurrency=${CONCURRENCY})...`)

const browser = await chromium.launch({
  executablePath: CHROME_PATH,
  headless: true,
  args: [
    "--no-sandbox",
    "--disable-setuid-sandbox",
    "--disable-dev-shm-usage",
    "--disable-gpu-sandbox",
  ],
})

const stats = { ok: 0, fail: 0, skipped: 0 }
const failures = []

async function captureOne(item) {
  const url = item.liveUrl || item.demoUrl
  const fileName = `${item.slug}.jpg`
  const outPath = path.join(OUT_DIR, fileName)

  if (process.env.SKIP_EXISTING === "1" && fs.existsSync(outPath) && fs.statSync(outPath).size > 4000) {
    item.screenshot = `/showcase/${fileName}`
    stats.skipped++
    return
  }

  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    deviceScaleFactor: 1,
    ignoreHTTPSErrors: true,
    userAgent:
      "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
    locale: "vi-VN",
  })

  const page = await context.newPage()
  // Block heavy video/audio streams so captures stay fast
  await page.route("**/*", (route) => {
    const type = route.request().resourceType()
    if (type === "media") return route.abort()
    return route.continue()
  })

  try {
    let resp = null
    try {
      resp = await page.goto(url, { waitUntil: "domcontentloaded", timeout: TIMEOUT_MS })
    } catch (firstErr) {
      // Retry HTTP fallback if HTTPS failed on bare domain
      if (url.startsWith("https://")) {
        const httpUrl = url.replace("https://", "http://")
        resp = await page.goto(httpUrl, { waitUntil: "domcontentloaded", timeout: TIMEOUT_MS })
      } else {
        throw firstErr
      }
    }

    const status = resp ? resp.status() : 0
    if (status >= 400 && status !== 403) {
      throw new Error(`HTTP ${status}`)
    }

    // Give lazy fonts, hero images and preloaders a brief settle window
    await page.waitForLoadState("load", { timeout: 9000 }).catch(() => {})
    await page.waitForTimeout(1800)

    // Dismiss obvious cookie/popup close buttons silently if any exist
    await page
      .evaluate(() => {
        const selectors = [
          ".preloader",
          "#preloader",
          ".page-loader",
          "#page-loader",
          ".loading-overlay",
        ]
        for (const s of selectors) {
          document.querySelectorAll(s).forEach((el) => {
            if (el instanceof HTMLElement) {
              el.style.display = "none"
            }
          })
        }
      })
      .catch(() => {})

    await page.screenshot({
      path: outPath,
      type: "jpeg",
      quality: 72,
      fullPage: false,
    })

    const sizeKB = Math.round(fs.statSync(outPath).size / 1024)
    if (sizeKB < 6) {
      fs.unlinkSync(outPath)
      throw new Error(`Blank or tiny screenshot (${sizeKB}KB)`)
    }

    item.screenshot = `/showcase/${fileName}`
    item.captureNote = status === 403 ? "http-403-check" : null
    stats.ok++
    console.log(`[OK] ${item.code} ${item.name} (${sizeKB}KB) <- ${url}`)
  } catch (err) {
    item.screenshot = null
    item.captureNote = String(err.message || err).slice(0, 80)
    stats.fail++
    failures.push({ code: item.code, name: item.name, url, err: item.captureNote })
    console.log(`[FAIL] ${item.code} ${item.name}: ${item.captureNote}`)
  } finally {
    await context.close()
  }
}

let cursor = 0
async function worker() {
  while (cursor < targets.length) {
    const idx = cursor++
    await captureOne(targets[idx])
  }
}

await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()))

// Also capture devkhoi.com once to inspect visual rhythm inside scratch dir (never shipped)
if (process.env.CAPTURE_REF === "1") {
  const refOut = path.join(ROOT, ".impeccable/mocks/decision/ref-devkhoi.jpg")
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, ignoreHTTPSErrors: true })
  const p = await ctx.newPage()
  try {
    await p.goto("https://devkhoi.com/", { waitUntil: "load", timeout: 15000 }).catch(() => {})
    await p.waitForTimeout(2500)
    await p.screenshot({ path: refOut, type: "jpeg", quality: 72 })
    console.log(`[REF] Saved ${refOut}`)
  } catch (e) {
    console.log(`[REF FAIL] ${e.message}`)
  } finally {
    await ctx.close()
  }
}

await browser.close()

fs.writeFileSync(DATA_PATH, JSON.stringify(projects, null, 2) + "\n", "utf-8")
console.log("\n=== SUMMARY ===")
console.log(`Captured: ${stats.ok}, Skipped: ${stats.skipped}, Failed: ${stats.fail}`)
if (failures.length) {
  console.log("Failures:")
  for (const f of failures) console.log(`  - ${f.code} ${f.name} (${f.url}): ${f.err}`)
}
