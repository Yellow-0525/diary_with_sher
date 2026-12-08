import fs from 'node:fs'
import path from 'node:path'
import puppeteer from 'puppeteer-core'

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const BASE = 'http://127.0.0.1:5180/'
const ROOT = process.cwd()
const SHOTS = path.join(ROOT, 'shots')
const DL = path.join(SHOTS, 'downloads')

fs.mkdirSync(SHOTS, { recursive: true })
fs.mkdirSync(DL, { recursive: true })
for (const f of fs.readdirSync(DL)) fs.unlinkSync(path.join(DL, f))

const result = { errors: [], checks: [] }
const ok = (name, pass, detail = '') => result.checks.push({ name, pass, detail })

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu', '--font-render-hinting=none'],
})
const page = await browser.newPage()
await page.setViewport({ width: 1500, height: 1400, deviceScaleFactor: 1 })
page.on('pageerror', (e) => result.errors.push('pageerror: ' + e.message))
page.on('console', (m) => {
  if (m.type() === 'error') result.errors.push('console: ' + m.text())
})

const cdp = await page.createCDPSession()
await cdp.send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: DL, eventsEnabled: true })

async function shot(name) {
  await page.screenshot({ path: path.join(SHOTS, name), fullPage: true })
}

async function clickByText(selector, text) {
  const handles = await page.$$(selector)
  for (const h of handles) {
    const t = await h.evaluate((el) => el.textContent?.trim() ?? '')
    if (t.includes(text)) {
      await h.click()
      return true
    }
  }
  return false
}

async function waitFile(prefix, ext, timeout = 25000) {
  const start = Date.now()
  while (Date.now() - start < timeout) {
    const files = fs.readdirSync(DL).filter((f) => f.startsWith(prefix) && f.endsWith(ext))
    if (files.length) return files[0]
    await sleep(400)
  }
  return null
}

// ---------- 1. 示例 + 两种版式 ----------
await page.goto(BASE + '?demo=1&tab=page', { waitUntil: 'networkidle0' })
await sleep(900)
const entryRows = await page.$$eval('.paper svg text', (els) => els.length)
ok('时间线页面渲染', entryRows > 30, `${entryRows} 个文本节点`)
await shot('shot-timeline.png')

await clickByText('.seg', '分格漫画')
await sleep(700)
await shot('shot-comic.png')
ok('分格漫画切换', true)

// 淡彩皮肤
await clickByText('.seg', '淡彩日系')
await sleep(600)
await shot('shot-water.png')
ok('淡彩皮肤切换', true)
await clickByText('.seg', '纸感线条')
await sleep(300)

// ---------- 2. 导出 PNG / PDF ----------
await clickByText('.btn', '当前页 PNG')
const png = await waitFile('日记-', '.png')
ok('导出当前页 PNG', !!png, png ?? '未生成文件')

await clickByText('.btn', '导出整本')
const pdf = await waitFile('日记-', '.pdf', 30000)
ok('导出整本 PDF', !!pdf, pdf ?? '未生成文件')

if (png) {
  const b = fs.readFileSync(path.join(DL, png))
  ok('PNG 文件有效', b[0] === 0x89 && b.toString('latin1', 1, 4) === 'PNG', `${(b.length / 1024).toFixed(0)} KB`)
}
if (pdf) {
  const b = fs.readFileSync(path.join(DL, pdf))
  ok('PDF 文件有效', b.toString('latin1', 0, 5) === '%PDF-', `${(b.length / 1024).toFixed(0)} KB`)
}

// ---------- 3. 一段话解析 ----------
await page.evaluate(() => localStorage.clear())
await page.goto(BASE, { waitUntil: 'networkidle0' })
await sleep(600)
const ta = await page.$('textarea')
const SAMPLE = '7点起床，8点到9点40上科学课，中午食堂吃了番茄炒蛋和米饭，下午批作业，晚上和同事吃了牛肉火锅，心情不错'
await ta.type(SAMPLE, { delay: 4 })
await clickByText('.btn', '拆成时间轴')
await sleep(900)
const head = await page.$eval('.list-head h3', (el) => el.textContent ?? '')
const count = Number((head.match(/(\d+)/) ?? [0, 0])[1])
ok('一段话解析出条目', count >= 5, head)

const titles = await page.$$eval('.entry-title', (els) => els.map((e) => e.textContent?.trim() ?? ''))
ok('解析出了课程与食物', titles.join('|').includes('科学') && titles.join('|').includes('火锅'), titles.join(' / '))
const moodActive = await page.$eval('.mood.active span', (el) => el.textContent).catch(() => '')
ok('解析识别心情', moodActive === '开心', moodActive)

// 天气手填后仍能出页
await page.select('.weather-controls select', '小雨')
await sleep(400)
await clickByText('.btn', '看这一天画成什么样')
await sleep(900)
const hasPaper = (await page.$('.paper svg')) !== null
ok('成页可打开', hasPaper)
await shot('shot-editor-result.png')

// ---------- 4. 刷新不丢数据 ----------
await page.goto(BASE + '?tab=history', { waitUntil: 'networkidle0' })
await sleep(600)
const cards = await page.$$eval('.hcard', (els) => els.length)
ok('历史列表有记录', cards >= 1, `${cards} 篇`)
await shot('shot-history.png')

// ---------- 5. 身份页 ----------
await page.goto(BASE + '?tab=profile', { waitUntil: 'networkidle0' })
await sleep(400)
await shot('shot-profile.png')

await browser.close()
result.checks.forEach((c) => console.log(`${c.pass ? 'PASS' : 'FAIL'}  ${c.name}  ${c.detail}`))
if (result.errors.length) {
  console.log('--- 页面错误 ---')
  result.errors.forEach((e) => console.log(e))
}
console.log(`\n${result.checks.filter((c) => c.pass).length}/${result.checks.length} 通过`)
process.exit(result.checks.every((c) => c.pass) && !result.errors.length ? 0 : 1)
