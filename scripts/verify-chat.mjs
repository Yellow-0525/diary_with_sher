import fs from 'node:fs'
import puppeteer from 'puppeteer-core'

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const BASE = 'http://127.0.0.1:5180/'
const ocrText = fs.readFileSync('tools/ocr-sample.txt', 'utf8').replace(/^\uFEFF/, '')

const COPY_SAMPLE = `八年三班家长群
王梓涵妈妈 09:12
老师，孩子今天发烧请假一天
我 09:20
好的，作业我让同桌带回去
教务处 14:05
下午 4 点在会议室开班主任例会，带上月考成绩单
我 18:40
晚上和同事去湘水谣吃了牛肉火锅，回来有点累`

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const checks = []
const ok = (name, pass, detail = '') => checks.push({ name, pass, detail })

const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox', '--disable-gpu'] })
const page = await browser.newPage()
await page.setViewport({ width: 1440, height: 1400 })
const errors = []
page.on('pageerror', (e) => errors.push(e.message))
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })

async function clickText(text) {
  for (const h of await page.$$('button')) {
    const t = await h.evaluate((el) => el.textContent?.trim() ?? '')
    if (t.includes(text)) { await h.click(); return true }
  }
  return false
}

async function pasteInto(selector, v) {
  await page.evaluate((sel, val) => {
    const ta = document.querySelector(sel)
    const set = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set
    set.call(ta, val)
    ta.dispatchEvent(new Event('input', { bubbles: true }))
  }, selector, v)
}

async function runScenario(text, name) {
  await page.goto(BASE + '?tab=editor', { waitUntil: 'networkidle0' })
  await page.evaluate(() => localStorage.clear())
  await page.reload({ waitUntil: 'networkidle0' })
  await sleep(500)
  await clickText('导入聊天记录')
  await sleep(300)
  await pasteInto('.chat-step textarea', text)
  await sleep(200)
  await clickText('解析聊天记录')
  await sleep(700)
  const drafts = await page.$$eval('.chat-draft', (els) =>
    els.map((e) => ({
      time: e.querySelector('.cd-time')?.textContent?.trim(),
      title: e.querySelector('.cd-title')?.textContent?.replace(/\s+/g, ' ').trim(),
      sub: e.querySelector('.cd-sub')?.textContent?.trim(),
      checked: e.querySelector('input').checked,
    })),
  )
  console.log(`\n=== ${name} ===`)
  drafts.forEach((d) => console.log(`  ${d.time}  ${d.title}   [${d.sub}]  ${d.checked ? '✓' : '☐'}`))
  return drafts
}

// ---------- 场景一：微信复制格式 ----------
const d1 = await runScenario(COPY_SAMPLE, '微信复制格式（无截图）')
ok('复制格式能分段', d1.length >= 3, `${d1.length} 段`)
ok('复制格式能认出「我」说的', d1.some((d) => d.title?.includes('我说过')), d1.map((d) => d.title).join(' | '))
await clickText('全选')
await sleep(150)
await clickText('导入所选')
await sleep(600)
const n1 = await page.$$eval('.entry-title', (els) => els.length)
ok('复制格式导入成功', n1 > 0, `${n1} 条`)

// ---------- 场景二：截图 OCR 出的文本 ----------
const d2 = await runScenario(ocrText, '截图 OCR 文本')
ok('OCR 文本能分段', d2.length >= 6, `${d2.length} 段`)
ok('认出吃饭与菜品', d2.some((d) => /牛肉火锅/.test(d.sub ?? '')), d2.filter((d) => /吃饭/.test(d.title ?? '')).map((d) => d.sub).join(' | '))
ok('待办默认不勾选', d2.some((d) => !d.checked && /把握不大/.test(d.title ?? '')), '')

await page.screenshot({ path: 'shots/chat-drafts.png', fullPage: true })
await clickText('导入所选')
await sleep(700)
const n2 = await page.$$eval('.entry-title', (els) => els.length)
ok('OCR 文本导入成功', n2 >= 6, `${n2} 条`)
await page.screenshot({ path: 'shots/chat-imported.png', fullPage: true })

await page.goto(BASE + '?tab=page', { waitUntil: 'networkidle0' })
await sleep(900)
await page.screenshot({ path: 'shots/chat-page.png', fullPage: true })

ok('无页面报错', errors.length === 0, errors.slice(0, 3).join(' | '))
checks.forEach((c) => console.log(`${c.pass ? 'PASS' : 'FAIL'}  ${c.name}  ${c.detail}`))
console.log(`\n${checks.filter((c) => c.pass).length}/${checks.length} 通过`)
await browser.close()
process.exit(checks.every((c) => c.pass) ? 0 : 1)
