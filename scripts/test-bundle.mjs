import puppeteer from 'puppeteer-core'
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'

const DL = 'G:\\桌面\\网页日记\\shots\\bundle'
fs.rmSync(DL, { recursive: true, force: true })
fs.mkdirSync(DL, { recursive: true })

const tmpA = fs.mkdtempSync(path.join(os.tmpdir(), 'rj-a-'))
const tmpB = fs.mkdtempSync(path.join(os.tmpdir(), 'rj-b-'))
const exe = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const src = 'file:///G:/桌面/网页日记/dist/index.html'

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function clickText(page, text, sel = 'button, .btn, .nav-item, li') {
  for (const h of await page.$$(sel)) {
    const t = await h.evaluate((e) => e.textContent || '')
    if (t.includes(text)) {
      await h.click()
      return true
    }
  }
  return false
}

// ---- 设备 A：造历史 + 导出 ----
{
  const b = await puppeteer.launch({ executablePath: exe, headless: 'new', userDataDir: tmpA, args: ['--no-sandbox'] })
  const p = await b.newPage()
  await p.setViewport({ width: 1200, height: 900 })
  const cdp = await p.createCDPSession()
  await cdp.send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: DL, eventsEnabled: true })
  await p.goto(src, { waitUntil: 'networkidle0' })
  await sleep(900)

  await clickText(p, '看看示例')
  await sleep(300)
  await clickText(p, '过往')
  await sleep(500)
  await clickText(p, '加一篇示例')
  await sleep(400)
  await clickText(p, '加一篇示例')
  await sleep(400)

  const before = await p.$$eval('.hcard', (els) => els.length).catch(() => 0)
  console.log('A 设备历史条数:', before)

  const clicked = await clickText(p, '导出可转发文件')
  console.log('点击导出:', clicked)
  await sleep(2500)

  const files = fs.readdirSync(DL).filter((f) => f.endsWith('.html'))
  console.log('导出文件:', files[0] ?? '无', files[0] ? Math.round(fs.statSync(path.join(DL, files[0])).size / 1024) + 'KB' : '')
  await b.close()
}

// ---- 设备 B：全新浏览器打开转发文件 ----
const files = fs.readdirSync(DL).filter((f) => f.endsWith('.html'))
if (!files.length) {
  console.log('没有导出文件，测试中止')
  process.exit(1)
}
const bundled = 'file:///' + path.join(DL, files[0]).replace(/\\/g, '/')

{
  const b = await puppeteer.launch({ executablePath: exe, headless: 'new', userDataDir: tmpB, args: ['--no-sandbox'] })
  const p = await b.newPage()
  await p.setViewport({ width: 1200, height: 1000, deviceScaleFactor: 2 })
  const errs = []
  p.on('pageerror', (e) => errs.push(e.message))
  await p.goto(bundled, { waitUntil: 'networkidle0' })
  await sleep(1200)
  await clickText(p, '过往')
  await sleep(700)

  const cards = await p.$$eval('.hcard', (els) => els.length).catch(() => 0)
  const dates = await p.$$eval('.hdate strong', (els) => els.map((e) => e.textContent)).catch(() => [])
  console.log('B 设备历史条数:', cards)
  console.log('B 设备日期:', dates.join(' / '))
  const note = await p.$eval('.hint', (e) => e.textContent).catch(() => '(无提示)')
  console.log('B 设备提示:', note.slice(0, 60))
  await p.screenshot({ path: 'G:\\桌面\\网页日记\\shots\\bundle-b.png', fullPage: false })
  console.log('errors:', errs.length ? errs.slice(0, 3) : 'none')
  await b.close()
}

fs.rmSync(tmpA, { recursive: true, force: true })
fs.rmSync(tmpB, { recursive: true, force: true })
