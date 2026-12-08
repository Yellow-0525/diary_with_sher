import { listPhotos, listSceneArt, putPhoto, putSceneArt } from './idb'

const SEED_ID = 'rj-seed'
const KEY = 'rj.v1'

export type Seed = {
  v: 1
  exportedAt: number
  count: number
  data: unknown
  photos: { id: string; dataUrl: string; w: number; h: number }[]
  sceneArt: { id: string; dataUrl: string }[]
}

/** 读取当前 HTML 里内嵌的数据块（转发过来的文件才有） */
export function readSeed(): Seed | null {
  const el = document.getElementById(SEED_ID)
  if (!el || !el.textContent) return null
  try {
    const parsed = JSON.parse(el.textContent) as Seed
    return parsed && parsed.v === 1 ? parsed : null
  } catch {
    return null
  }
}

/** 本地已有日记就不覆盖；没有才灌进去。返回是否导入了 */
export function applySeedSync(seed: Seed): boolean {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const cur = JSON.parse(raw) as { diaries?: unknown[] }
      if (cur.diaries && cur.diaries.length > 0) return false
    }
    localStorage.setItem(KEY, JSON.stringify(seed.data))
    return true
  } catch {
    return false
  }
}

/** 照片和场景插图写进 IndexedDB（异步，启动后补） */
export async function applySeedAsync(seed: Seed): Promise<void> {
  for (const p of seed.photos ?? []) {
    try {
      await putPhoto(p)
    } catch {
      /* 单张失败不影响其它 */
    }
  }
  for (const s of seed.sceneArt ?? []) {
    try {
      await putSceneArt(s.id, s.dataUrl)
    } catch {
      /* 同上 */
    }
  }
}

/** 把当前数据和这个 HTML 一起打包成新的单文件 */
export async function buildBundledHtml(): Promise<Blob> {
  const raw = localStorage.getItem(KEY) ?? '{}'
  const data = JSON.parse(raw) as { diaries?: unknown[] }
  const photos = await listPhotos()
  const sceneMap = await listSceneArt()

  const seed: Seed = {
    v: 1,
    exportedAt: Date.now(),
    count: data.diaries?.length ?? 0,
    data,
    photos,
    sceneArt: Object.entries(sceneMap).map(([id, dataUrl]) => ({ id, dataUrl })),
  }

  const clone = document.documentElement.cloneNode(true) as HTMLElement
  clone.querySelector(`#${SEED_ID}`)?.remove()
  const holder = clone.querySelector('body') ?? clone
  const script = document.createElement('script')
  script.id = SEED_ID
  script.type = 'application/json'
  script.textContent = JSON.stringify(seed)
  holder.appendChild(script)

  return new Blob(['<!DOCTYPE html>\n' + clone.outerHTML], { type: 'text/html;charset=utf-8' })
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 4000)
}
