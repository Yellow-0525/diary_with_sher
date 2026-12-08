import { useCallback, useEffect, useRef, useState } from 'react'
import { StoryCover, UkiyoeCover } from '../art/cover'
import { THEMES, SKIN_LIST } from '../art/theme'
import { AssetGlyph, assetsOfKind, getAsset, isIndoorScene, pickScene } from '../art/registry'
import { MOODS, emptyEntry, uid } from '../data/catalog'
import { DEFAULT_STYLE, STYLE_PRESETS, buildPrompt, type StylePreset } from '../data/styles'
import { exportPdfPages, exportPng } from '../lib/export'
import { deletePhoto, deleteSceneArt, listPhotos, listSceneArt, putCustomAsset, putPhoto, putSceneArt } from '../lib/idb'
import { clearLibrary, dataUrlToFile, putLibraryItem, shrinkFile, useImageLibrary } from '../lib/library'
import { autoFill } from '../lib/photoLayout'
import { ArtSelect, ImageSlot } from './ImageSlot'
import { useCustoms } from '../lib/useCustoms'
import { useApp } from '../store'
import type { AlbumKind, AlbumLayout, AlbumPage, DayStats, Entry, ImgAdjust, LayoutId, PhotoItem, SkinId } from '../types'
import { AlbumPageView, BackCoverPage, CoverPage, type PhotoMap } from '../views/BookPages'
import { ComicPage } from '../views/ComicPage'
import { SceneBlock } from '../views/parts'
import { TimelinePage } from '../views/TimelinePage'
import { Button, SectionTitle, Segment } from './Ui'


const SCENE_DESC: Record<string, string> = {
  'scene-classroom': '年轻女老师站在绿色黑板前，教室里有课桌和拱形窗',
  'scene-canteen': '学校食堂的打饭窗口，暖光，餐盘冒着热气',
  'scene-office': '办公室，书桌、电脑、一摞作业本、书柜',
  'scene-home': '温馨的客厅，沙发、落地灯、窗帘',
  'scene-playground': '操场跑道和教学楼，晴天',
  'scene-street': '小镇街道，两侧楼房和行道树',
  'scene-meeting': '会议室，长桌、投影幕、几位老师',
  'scene-lab': '实验室，实验台、烧瓶、器材架',
  'scene-drive': '开车在路上，公路与远山',
  'scene-romance': '两个学生手牵手，女老师站在旁边制止',
  'scene-phone': '走廊里学生私下交易手机，女老师制止',
  'scene-crowd': '一群学生围在一起，女老师上前处理',
  'scene-experiment': '女老师带学生做实验，手里举着烧杯',
}


const AdjControls = ({ value, onChange }: { value?: ImgAdjust; onChange: (v: ImgAdjust) => void }) => {
  const v = value ?? {}
  const touched = (v.scale ?? 1) !== 1 || (v.rot ?? 0) !== 0 || (v.dx ?? 0) !== 0 || (v.dy ?? 0) !== 0
  return (
    <details className="art-adjust-wrap">
      <summary>
        微调
        {touched ? <em>{Math.round((v.scale ?? 1) * 100)}% · {v.rot ?? 0}° · {v.dx ?? 0}/{v.dy ?? 0}</em> : null}
      </summary>
    <div className="art-adjust">
      <label>
        大小
        <input type="range" min={60} max={180} value={Math.round((v.scale ?? 1) * 100)} onChange={(e) => onChange({ ...v, scale: Number(e.target.value) / 100 })} />
        <em>{Math.round((v.scale ?? 1) * 100)}%</em>
      </label>
      <label>
        角度
        <input type="range" min={-30} max={30} value={v.rot ?? 0} onChange={(e) => onChange({ ...v, rot: Number(e.target.value) })} />
        <em>{v.rot ?? 0}°</em>
      </label>
      <label>
        左右
        <input type="number" min={-120} max={120} value={v.dx ?? 0} onChange={(e) => onChange({ ...v, dx: Number(e.target.value) })} />
      </label>
      <label>
        上下
        <input type="number" min={-120} max={120} value={v.dy ?? 0} onChange={(e) => onChange({ ...v, dy: Number(e.target.value) })} />
      </label>
      <button className="btn btn-ghost" onClick={() => onChange({})}>
        复位
      </button>
    </div>
    </details>
  )
}

type PageKey = string

const LAYOUTS: { id: AlbumLayout; label: string; hint: string; max: number }[] = [
  { id: 'one', label: '单张', hint: '整页大图', max: 1 },
  { id: 'two', label: '双拼', hint: '左右并排', max: 2 },
  { id: 'four', label: '四宫格', hint: '2×2', max: 4 },
  { id: 'film', label: '胶片条', hint: '拍立得三连', max: 3 },
  { id: 'six', label: '六格', hint: '2×3 竖排', max: 6 },
  { id: 'nine', label: '九宫格', hint: '3×3', max: 9 },
  { id: 'free', label: '自由拼贴', hint: '可拖可倾斜', max: 24 },
]

const capOf = (p: AlbumPage) => (p.kind === 'album' ? LAYOUTS.find((l) => l.id === p.layout)?.max ?? 1 : 1)

/** 缩到最长边 1600px，够 300dpi 用，又不至于把 IndexedDB 撑爆 */
function shrink(file: File, max = 1600): Promise<{ dataUrl: string; w: number; h: number }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('读文件失败'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('图片解码失败'))
      img.onload = () => {
        const scale = Math.min(1, max / Math.max(img.width, img.height))
        const w = Math.round(img.width * scale)
        const h = Math.round(img.height * scale)
        const canvas = document.createElement('canvas')
        canvas.width = w
        canvas.height = h
        const ctx = canvas.getContext('2d')
        if (!ctx) return reject(new Error('画布不可用'))
        ctx.drawImage(img, 0, 0, w, h)
        resolve({ dataUrl: canvas.toDataURL('image/jpeg', 0.86), w, h })
      }
      img.src = String(reader.result)
    }
    reader.readAsDataURL(file)
  })
}

export function PageScreen() {
  const { state, current, setProfile, updateDiary } = useApp()
  const { list: customs, reload: reloadCustoms } = useCustoms()
  const qLayout = new URLSearchParams(location.search).get('layout') as LayoutId | null
  const [layout, setLayout] = useState<LayoutId>(qLayout === 'comic' ? 'comic' : 'timeline')
  const [busy, setBusy] = useState('')
  const [msg, setMsg] = useState('')
  const [photos, setPhotos] = useState<PhotoMap>({})
  const [sceneArt, setSceneArt] = useState<Record<string, string>>({})
  const [copied, setCopied] = useState('')
  const [style, setStyle] = useState<StylePreset>(DEFAULT_STYLE)
  const [doubaoOpen, setDoubaoOpen] = useState(false)
  const [sel, setSel] = useState<PageKey>('day')
  const refs = useRef<Record<string, SVGSVGElement | null>>({})
  const paperRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef<{ kind?: 'adjust' | 'photo' | 'resize' | 'side'; key: string; startX: number; startY: number; dx0: number; dy0: number; scale0: number; rect: DOMRect; base?: { x: number; y: number; w: number; h: number; rot: number } } | null>(null)
  const pinchRef = useRef<{ dist: number; scale0: number; key: string } | null>(null)
  const pointers = useRef<Map<number, { x: number; y: number }>>(new Map())
  const previewRef = useRef<SVGSVGElement | null>(null)

  const reloadPhotos = useCallback(async () => {
    const list = await listPhotos()
    const map: PhotoMap = {}
    for (const p of list) map[p.id] = p.dataUrl
    setPhotos(map)
  }, [])

  useEffect(() => {
    void reloadPhotos()
    void listSceneArt().then(setSceneArt)
  }, [reloadPhotos])

  const wheelRef = useRef<(key: string, delta: number) => void>(() => {})
  const [paperMounted, setPaperMounted] = useState(0)
  const { list: lib, reload: reloadLib } = useImageLibrary()

  const importLibrary = async (files: FileList | null) => {
    if (!files?.length) return
    setBusy('图片库')
    let n = 0
    try {
      for (const f of Array.from(files)) {
        if (!f.type.startsWith('image/')) continue
        const { dataUrl, w, h } = await shrinkFile(f, 1600)
        await putLibraryItem({ id: f.name, name: f.name, dataUrl, w, h })
        n++
      }
      await reloadLib()
      setMsg(`图片库已更新：${n} 张（同名的会覆盖）`)
    } catch (e) {
      setMsg(`导入失败：${(e as Error).message}`)
    } finally {
      setBusy('')
    }
  }
  useEffect(() => {
    const host = paperRef.current
    if (!host) return
    const onWheel = (ev: WheelEvent) => {
      const el = (ev.target as Element)?.closest?.('[data-adj]')
      if (!el) return
      const key = el.getAttribute('data-adj') ?? ''
      if (!key) return
      ev.preventDefault()
      wheelRef.current(key, ev.deltaY > 0 ? -0.06 : 0.06)
    }
    host.addEventListener('wheel', onWheel, { passive: false })
    return () => host.removeEventListener('wheel', onWheel)
  }, [paperMounted])

  const copyText = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = text
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setCopied(id)
    setTimeout(() => setCopied(''), 1600)
  }

  const importFolder = async (files: FileList | null) => {
    if (!files?.length) return
    setBusy('导入')
    let n = 0
    try {
      for (const f of Array.from(files)) {
        const m = /^(scene-[a-z-]+)\.(png|jpe?g|webp)$/i.exec(f.name)
        if (!m) continue
        const { dataUrl } = await shrink(f, 1800)
        await putSceneArt(m[1], dataUrl)
        n++
      }
      setSceneArt(await listSceneArt())
      setMsg(`从文件夹导入了 ${n} 张场景插图`)
    } catch (e) {
      setMsg(`导入失败：${(e as Error).message}`)
    } finally {
      setBusy('')
    }
  }

  const uploadScene = async (sceneId: string, file: File | undefined) => {
    if (!file) return
    setBusy('插图')
    try {
      const { dataUrl } = await shrink(file, 1800)
      await putSceneArt(sceneId, dataUrl)
      setSceneArt(await listSceneArt())
      setMsg('插图已绑定到这个场景')
    } catch (e) {
      setMsg(`上传失败：${(e as Error).message}`)
    } finally {
      setBusy('')
    }
  }

  if (!current) return <div className="screen"><p>还没有日记。</p></div>

  const theme = THEMES[state.profile.skin]
  const albums: AlbumPage[] = current.albums ?? []
  const name = `日记-${current.date}`
  const patch = (p: Parameters<typeof updateDiary>[1]) => updateDiary(current.id, p)

  const pageDefs: { key: PageKey; label: string; album?: AlbumPage }[] = [
    { key: 'cover', label: '封面' },
    { key: 'day', label: '正文' },
    ...albums.map((a) => {
      const same = albums.filter((x) => x.kind === a.kind)
      const idx = same.findIndex((x) => x.id === a.id) + 1
      const label =
        a.kind === 'day' || a.kind === 'ootd' || a.kind === 'stats'
          ? '今日'
          : a.kind === 'text'
            ? `长文 ${idx}`
            : a.kind === 'entry'
              ? a.title || `正文 ${idx + 1}`
              : `相册 ${idx}`
      return { key: a.id, label, album: a }
    }),
    { key: 'back', label: '封底' },
  ]
  const total = pageDefs.length

  const addPage = (kind: AlbumKind) => {
    const a: AlbumPage = {
      id: uid(),
      kind,
      title: kind === 'day' ? '今日穿搭' : kind === 'text' ? '这一天' : kind === 'entry' ? `正文 ${albums.filter((x) => x.kind === 'entry').length + 2}` : '这一天的照片',
      layout: 'four',
      photos: [],
      stats: kind === 'day' ? { steps: undefined, sleep: undefined, exercise: undefined } : undefined,
      text: kind === 'text' ? '' : undefined,
      entryIds: kind === 'entry' ? [] : undefined,
    }
    patch({ albums: [...albums, a] })
    setSel(a.id)
  }
  const removeAlbum = (id: string) => {
    patch({ albums: albums.filter((a) => a.id !== id) })
    if (sel === id) setSel('day')
  }
  const patchAlbum = (id: string, p: Partial<AlbumPage>) => patch({ albums: albums.map((a) => (a.id === id ? { ...a, ...p } : a)) })
  const patchPhoto = (albumId: string, pid: string, p: Partial<PhotoItem>) =>
    patch({ albums: albums.map((a) => (a.id === albumId ? { ...a, photos: a.photos.map((x) => (x.id === pid ? { ...x, ...p } : x)) } : a)) })
  const removePhotoItem = (albumId: string, pid: string) =>
    patch({ albums: albums.map((a) => (a.id === albumId ? { ...a, photos: a.photos.filter((x) => x.id !== pid) } : a)) })

  const isDayPage = (a?: AlbumPage) => !!a && (a.kind === 'day' || a.kind === 'ootd' || a.kind === 'stats')
  const assignedIds = new Set(albums.flatMap((a) => (a.kind === 'entry' ? a.entryIds ?? [] : [])))
  const mainDiary: typeof current = { ...current, entries: current.entries.filter((e) => !assignedIds.has(e.id)) }
  const entryPageDiary = (a: AlbumPage) => ({ ...current, entries: current.entries.filter((e) => (a.entryIds ?? []).includes(e.id)) })
  const events = current.entries.filter((e) => e.type === '事件')
  const curPage = pageDefs.find((p) => p.key === sel) ?? pageDefs[1]
  const onEntryPage = curPage.album?.kind === 'entry'
  const pageEventIds = onEntryPage ? new Set(curPage.album?.entryIds ?? []) : null
  const pageEvents = pageEventIds
    ? events.filter((e) => pageEventIds.has(e.id))
    : events.filter((e) => !assignedIds.has(e.id))
  const [newEvent, setNewEvent] = useState('')
  const [freeTilt, setFreeTilt] = useState(3)
  const [ctx, setCtx] = useState<{ photoId: string; art?: string; x: number; y: number } | null>(null)

  const replacePhoto = async (album: AlbumPage, photoItemId: string, file: File) => {
    setBusy('换图')
    try {
      const { dataUrl, w, h } = await shrink(file, 1600)
      const pid = uid()
      await putPhoto({ id: pid, dataUrl, w, h })
      await reloadPhotos()
      patchAlbum(album.id, {
        photos: album.photos.map((x) => (x.id === photoItemId ? { ...x, photoId: pid, ratio: h > 0 ? w / h : x.ratio } : x)),
      })
      setMsg('这张照片已更换')
    } catch (e) {
      setMsg(`换图失败：${(e as Error).message}`)
    } finally {
      setBusy('')
    }
  }

  const rotatePhoto = (album: AlbumPage, photoItemId: string, rot: number) => {
    patchAlbum(album.id, {
      photos: album.photos.map((x) => (x.id === photoItemId ? { ...x, pos: { ...(x.pos ?? autoFill(album.photos.length, album.photos.map((y) => y.ratio ?? 1.4))[album.photos.findIndex((q) => q.id === x.id)]), rot } } : x)),
    })
  }

  const addEventHere = () => {
    const title = newEvent.trim()
    if (!title) return
    const ev = { ...emptyEntry('', '事件'), id: uid(), title, foods: [] }
    if (onEntryPage && curPage.album) {
      const pid = curPage.album.id
      patch({
        entries: [...current.entries, ev],
        albums: albums.map((a) => (a.id === pid ? { ...a, entryIds: [...(a.entryIds ?? []), ev.id] } : a)),
      })
    } else {
      patch({ entries: [...current.entries, ev] })
    }
    setNewEvent('')
  }

  const removeEventHere = (id: string) => {
    if (onEntryPage && curPage.album) {
      const pid = curPage.album.id
      patch({ albums: albums.map((a) => (a.id === pid ? { ...a, entryIds: (a.entryIds ?? []).filter((x) => x !== id) } : a)) })
    } else {
      patch({ entries: current.entries.filter((e) => e.id !== id) })
    }
  }
  const customevSet = (id?: string) => !!id && customs.some((c) => c.id === id)
  const timed = current.entries.filter((e) => e.start).sort((a, b) => a.start.localeCompare(b.start))
  const iconOptions = [
    ...assetsOfKind('activity').map((a) => ({ id: a.id, label: `活动 · ${a.label}` })),
    ...assetsOfKind('food').map((a) => ({ id: a.id, label: `食物 · ${a.label}` })),
    ...assetsOfKind('object').map((a) => ({ id: a.id, label: `物件 · ${a.label}` })),
  ]

  const patchEntry = (id: string, p: Partial<Entry>) =>
    patch({ entries: current.entries.map((e) => (e.id === id ? { ...e, ...p } : e)) })


  const readAdj = (key: string): ImgAdjust => {
    if (key === 'hero') return current.heroAdjust ?? {}
    const en = current.entries.find((e) => e.id === key)
    return en?.artAdjust ?? {}
  }

  const writeAdj = (key: string, v: ImgAdjust) => {
    if (key === 'hero') patch({ heroAdjust: v })
    else patchEntry(key, { artAdjust: v })
  }

  const clampAdj = (v: ImgAdjust) => ({
    ...v,
    scale: Math.min(1.8, Math.max(0.6, v.scale ?? 1)),
    rot: Math.min(30, Math.max(-30, v.rot ?? 0)),
    dx: Math.min(160, Math.max(-160, Math.round(v.dx ?? 0))),
    dy: Math.min(160, Math.max(-160, Math.round(v.dy ?? 0))),
  })

  const onPointerDown = (e: React.PointerEvent) => {
    const sideEl = (e.target as Element).closest?.('[data-side]')
    if (sideEl) {
      const key = sideEl.getAttribute('data-side') ?? ''
      const svg = paperRef.current?.querySelector('svg')
      if (key && svg) {
        const r = svg.getBoundingClientRect()
        const off = selAlbum?.sideOffsets
      dragRef.current = {
          kind: 'side',
          key,
          startX: e.clientX,
          startY: e.clientY,
          dx0: off ? off.dx?.[key] ?? 0 : current.side?.dx?.[key] ?? 0,
          dy0: off ? off.dy?.[key] ?? 0 : current.side?.dy?.[key] ?? 0,
          scale0: 1,
          rect: r,
        }
        ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
        e.preventDefault()
        return
      }
    }
    const hEl = (e.target as Element).closest?.('[data-handle]')
    if (hEl && selAlbum?.layout === 'free') {
      const [pid, corner] = (hEl.getAttribute('data-handle') ?? '').split(':')
      const item = selAlbum.photos.find((x) => x.id === pid)
      const svg = paperRef.current?.querySelector('svg')
      if (item && svg && item.pos) {
        const r = svg.getBoundingClientRect()
        dragRef.current = { kind: 'resize', key: `${pid}:${corner}`, startX: e.clientX, startY: e.clientY, dx0: item.pos.x, dy0: item.pos.y, scale0: item.pos.w, rect: r }
        ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
        e.preventDefault()
        return
      }
    }
    const phEl = (e.target as Element).closest?.('[data-photo]')
    if (phEl && selAlbum?.layout === 'free') {
      const pid = phEl.getAttribute('data-photo') ?? ''
      const item = selAlbum.photos.find((x) => x.id === pid)
      const svg = paperRef.current?.querySelector('svg')
      if (item && svg) {
        const r = svg.getBoundingClientRect()
        const idx = selAlbum.photos.findIndex((x) => x.id === pid)
        const auto = autoFill(selAlbum.photos.length, selAlbum.photos.map((x) => x.ratio ?? 1.4), 0)
        const base = item.pos ?? auto[idx] ?? { x: 56, y: 186, w: 300, h: 200, rot: 0 }
        dragRef.current = { kind: 'photo', key: pid, startX: e.clientX, startY: e.clientY, dx0: base.x, dy0: base.y, scale0: 1, rect: r, base }
        ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
        e.preventDefault()
        return
      }
    }
    const el = (e.target as Element).closest('[data-adj]')
    if (!el) return
    const key = el.getAttribute('data-adj') ?? ''
    if (!key) return
    const svg = paperRef.current?.querySelector('svg')
    if (!svg) return
    const r = svg.getBoundingClientRect()
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    const cur = readAdj(key)
    dragRef.current = { key, startX: e.clientX, startY: e.clientY, dx0: cur.dx ?? 0, dy0: cur.dy ?? 0, scale0: cur.scale ?? 1, rect: r }
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    e.preventDefault()
  }

  const onPointerMove = (e: React.PointerEvent) => {
    const pd = dragRef.current
    if (pd && pd.kind === 'side') {
      if (Math.abs(e.clientX - pd.startX) < 3 && Math.abs(e.clientY - pd.startY) < 3) return
      const k = 794 / pd.rect.width
      const nx = Math.round(pd.dx0 + (e.clientX - pd.startX) * k)
      const ny = Math.round(pd.dy0 + (e.clientY - pd.startY) * k)
      if (selAlbum) {
        const off = selAlbum.sideOffsets ?? {}
        patchAlbum(selAlbum.id, {
          sideOffsets: { dx: { ...(off.dx ?? {}), [pd.key]: nx }, dy: { ...(off.dy ?? {}), [pd.key]: ny } },
        })
      } else {
        patch({
          side: {
            ...(current.side ?? {}),
            dx: { ...(current.side?.dx ?? {}), [pd.key]: nx },
            dy: { ...(current.side?.dy ?? {}), [pd.key]: ny },
          },
        })
      }
      return
    }
    if (pd && pd.kind === 'resize') {
      if (!selAlbum) return
      const [pid, corner] = pd.key.split(':')
      const item = selAlbum.photos.find((x) => x.id === pid)
      if (!item?.pos) return
      const k = 794 / pd.rect.width
      const dx = (e.clientX - pd.startX) * k
      const ratio = item.ratio && item.ratio > 0 ? item.ratio : 1.4
      const w0 = pd.scale0
      let w = corner.includes('e') ? w0 + dx : w0 - dx
      w = Math.min(682, Math.max(90, w))
      const h = w / ratio
      let x = pd.dx0
      let y = pd.dy0
      if (corner.includes('w')) x = pd.dx0 + (w0 - w)
      if (corner.includes('n')) y = pd.dy0 + (item.pos.h - h)
      patchAlbum(selAlbum.id, {
        photos: selAlbum.photos.map((ph) => (ph.id === pid ? { ...ph, pos: { ...ph.pos!, x, y, w, h } } : ph)),
      })
      return
    }
    if (pd && pd.kind === 'photo') {
      if (!selAlbum) return
      if (Math.abs(e.clientX - pd.startX) < 3 && Math.abs(e.clientY - pd.startY) < 3) return
      const k = 794 / pd.rect.width
      const base = pd.base ?? { x: pd.dx0, y: pd.dy0, w: 300, h: 200, rot: 0 }
      const nx = base.x + (e.clientX - pd.startX) * k
      const ny = base.y + (e.clientY - pd.startY) * k
      patchAlbum(selAlbum.id, {
        photos: selAlbum.photos.map((x) => (x.id === pd.key ? { ...x, pos: { ...base, x: nx, y: ny } } : x)),
      })
      return
    }
    if (!pointers.current.has(e.pointerId)) return
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    const drag = dragRef.current
    if (!drag) return
    const ratio = 794 / drag.rect.width

    // 双指缩放
    if (pointers.current.size >= 2) {
      const [a, b] = [...pointers.current.values()]
      const dist = Math.hypot(a.x - b.x, a.y - b.y)
      if (!pinchRef.current) pinchRef.current = { dist, scale0: drag.scale0, key: drag.key }
      const k = dist / pinchRef.current.dist
      writeAdj(drag.key, clampAdj({ ...readAdj(drag.key), scale: pinchRef.current.scale0 * k }))
      return
    }

    const cur = readAdj(drag.key)
    writeAdj(drag.key, clampAdj({ ...cur, dx: drag.dx0 + (e.clientX - drag.startX) * ratio, dy: drag.dy0 + (e.clientY - drag.startY) * ratio }))
  }

  wheelRef.current = (key, delta) => {
    const cur = readAdj(key)
    writeAdj(key, clampAdj({ ...cur, scale: (cur.scale ?? 1) + delta }))
  }

  const endPointer = (e: React.PointerEvent) => {
    if (['photo', 'resize', 'side'].includes(dragRef.current?.kind ?? '')) dragRef.current = null
    pointers.current.delete(e.pointerId)
    if (pointers.current.size < 2) pinchRef.current = null
    if (pointers.current.size === 0) dragRef.current = null
  }

  const uploadEventArt = async (entryId: string, file?: File, name?: string) => {
    if (!file) return
    setBusy('事件图')
    try {
      const { dataUrl } = await shrink(file, 1400)
      const cid = uid()
      await putCustomAsset({ id: cid, kind: 'scene', label: name || file.name || '事件配图', tags: [], dataUrl, mime: 'image/jpeg' })
      await reloadCustoms()
      patchEntry(entryId, { assetId: cid })
      setMsg('事件配图已换成你的图')
    } catch (e) {
      setMsg(`上传失败：${(e as Error).message}`)
    } finally {
      setBusy('')
    }
  }

  const uploadCover = async (file?: File) => {
    if (!file) return
    setBusy('封面')
    try {
      const { dataUrl } = await shrink(file, 1800)
      const pid = uid()
      await putPhoto({ id: pid, dataUrl, w: 0, h: 0 })
      await reloadPhotos()
      patch({ coverPhotoId: pid })
      setMsg('封面插图已换成你的图')
    } catch (e) {
      setMsg(`上传失败：${(e as Error).message}`)
    } finally {
      setBusy('')
    }
  }

  const uploadHero = async (file?: File) => {
    if (!file) return
    setBusy('主图')
    try {
      const { dataUrl } = await shrink(file, 1800)
      const pid = uid()
      await putPhoto({ id: pid, dataUrl, w: 0, h: 0 })
      await reloadPhotos()
      patch({ heroPhotoId: pid })
      setMsg('主场景已换成你的图')
    } catch (e) {
      setMsg(`上传失败：${(e as Error).message}`)
    } finally {
      setBusy('')
    }
  }

  const upload = async (album: AlbumPage, files: FileList | File[] | null) => {
    if (!files?.length) return
    setBusy('上传')
    try {
      const cap = 24
      const next: PhotoItem[] = [...album.photos]
      for (const f of Array.from(files).slice(0, cap - next.length)) {
        const { dataUrl, w, h } = await shrink(f)
        const photoId = uid()
        await putPhoto({ id: photoId, dataUrl, w, h })
        next.push({ id: uid(), photoId, title: '', caption: '', ratio: h > 0 ? w / h : 1.4 })
      }
      patchAlbum(album.id, { photos: next })
      await reloadPhotos()
      setMsg(`已加入 ${Math.min(files.length, Math.max(0, cap - (album.photos.length)))} 张照片`)
    } catch (e) {
      setMsg(`上传失败：${(e as Error).message}`)
    } finally {
      setBusy('')
    }
  }

  const run = async (fn: () => Promise<void>, label: string) => {
    setBusy(label)
    setMsg('')
    try {
      await fn()
      setMsg(`${label} 完成`)
    } catch (e) {
      setMsg(`失败：${(e as Error).message}`)
    } finally {
      setBusy('')
    }
  }

  const coverOverride = current.coverPhotoId ? photos[current.coverPhotoId] : undefined
  const coverArt = coverOverride ? (
    <image href={coverOverride} x={0} y={0} width={682} height={490} preserveAspectRatio="xMidYMid meet" />
  ) : state.profile.skin === 'story' ? (
      <StoryCover t={theme} />
    ) : state.profile.skin === 'ukiyoe' ? (
      <UkiyoeCover t={theme} />
    ) : (
      (() => {
        const sid = pickScene(current.entries)
        const def = getAsset(sid)
        return (
          <SceneBlock
            x={0}
            y={0}
            w={682}
            h={490}
            t={theme}
            kind="cloudy"
            indoor={isIndoorScene(sid)}
            scene={<AssetGlyph id={sid} t={theme} x={115} y={26} w={452} h={438} />}
            caption={def ? `今日场景 · ${def.label}` : undefined}
          />
        )
      })()
    )

  const renderPage = (key: PageKey, album: AlbumPage | undefined, ref: (el: SVGSVGElement | null) => void, interactive = false) => {
    if (key === 'cover') return <CoverPage ref={ref} diary={current} profile={state.profile} theme={theme} art={coverArt} total={total} />
    if (key === 'back') return <BackCoverPage ref={ref} profile={state.profile} theme={theme} count={state.diaries.length} total={total} />
    if (key === 'day')
      return layout === 'timeline' ? (
        <TimelinePage ref={ref} diary={mainDiary} profile={state.profile} theme={theme} customs={customs} heroScene={current.heroScene} heroOverride={current.heroPhotoId ? photos[current.heroPhotoId] : undefined} typeScale={current.typeScale} hideBlocks={current.side?.hide} />
      ) : (
        <ComicPage ref={ref} diary={mainDiary} profile={state.profile} theme={theme} customs={customs} heroScene={current.heroScene} heroOverride={current.heroPhotoId ? photos[current.heroPhotoId] : undefined} typeScale={current.typeScale} hideBlocks={current.side?.hide} />
      )
    if (album?.kind === 'entry') {
      const d = entryPageDiary(album)
      return (
        <TimelinePage
          ref={ref}
          diary={d}
          profile={state.profile}
          theme={theme}
          customs={customs}
          heroScene={album.heroScene}
          heroOverride={album.heroPhotoId ? photos[album.heroPhotoId] : undefined} typeScale={current.typeScale} hideBlocks={album.sideHide} content={{ summary: album.summaryOverride, wants: album.wantsOverride, mood: album.moodOverride, moodScore: album.moodScoreOverride, heroTitle: album.heroTitle, sideOffsets: album.sideOffsets }}
        />
      )
    }
    if (album) return <AlbumPageView ref={ref} page={album} theme={theme} photos={photos} date={current.date} moodScore={current.moodScore} interactive={interactive} />
    return null
  }

  const selected = pageDefs.find((p) => p.key === sel) ?? pageDefs[1]
  const selAlbum = selected.album

  return (
    <div className="screen">
      <SectionTitle sub="一天是一本小书：封面、正文、相册、封底。照片只存在这台电脑上。">这一本</SectionTitle>

      <div className="toolbar">
        <div className="tool">
          <span className="tool-label">皮肤</span>
          <Segment<SkinId>
            value={state.profile.skin}
            options={SKIN_LIST.map((s) => ({ value: s.id, label: s.label }))}
            onChange={(v) => setProfile({ ...state.profile, skin: v })}
          />
        </div>
        {selected.key === 'day' ? (
          <div className="tool">
            <span className="tool-label">版式</span>
            <Segment<LayoutId>
              value={layout}
              options={[
                { value: 'timeline', label: '手帐时间线' },
                { value: 'comic', label: '分格漫画' },
              ]}
              onChange={setLayout}
            />
          </div>
        ) : null}
        <div className="tool">
          <Button
            variant="default"
            onClick={() => {
              const url = new URL(location.href)
              url.searchParams.set('tab', 'art')
              location.href = url.toString()
            }}
          >
            插图与出图
          </Button>
        </div>
        <div className="tool right">
          <Button variant="default" disabled={!!busy} onClick={() => run(async () => { if (previewRef.current) await exportPng(previewRef.current, `${name}-${selected.label}.png`) }, 'PNG')}>
            {busy === 'PNG' ? '导出中…' : '当前页 PNG'}
          </Button>
          <Button
            variant="primary"
            disabled={!!busy}
            onClick={() =>
              run(async () => {
                const nodes = pageDefs.map((p) => refs.current[p.key]).filter(Boolean) as SVGSVGElement[]
                await exportPdfPages(nodes, `${name}-整本.pdf`)
              }, '整本 PDF')
            }
          >
            {busy === '整本 PDF' ? '打包中…' : `导出整本 PDF（${total} 页）`}
          </Button>
        </div>
      </div>
      {msg ? <p className="hint">{msg}</p> : null}

      <div className="page-strip">
        {pageDefs.map((p) => (
          <button key={p.key} className={'page-chip' + (p.key === sel ? ' on' : '')} onClick={() => setSel(p.key)}>
            {p.label}
            {p.album ? (
              <span
                className="chip-x"
                onClick={(e) => {
                  e.stopPropagation()
                  removeAlbum(p.key)
                }}
              >
                ×
              </span>
            ) : null}
          </button>
        ))}
        <button className="page-chip add" onClick={() => addPage('album')}>
          ＋ 相册页
        </button>
        <button className="page-chip add" onClick={() => addPage('entry')}>
          ＋ 正文页
        </button>
        <button className="page-chip add" onClick={() => addPage('text')}>
          ＋ 长文页
        </button>
        <button className="page-chip add" onClick={() => addPage('day')}>
          ＋ 今日（OOTD + 数据）
        </button>
      </div>

      <div className="paper-wrap">
        <div
          className="paper"
          ref={paperRef}
          style={{ background: theme.paper, touchAction: 'none' }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endPointer}
          onPointerCancel={endPointer}
          onContextMenu={(e) => {
            const artEl = (e.target as Element).closest?.('[data-art]')
            if (artEl) {
              e.preventDefault()
              setCtx({ photoId: '', art: artEl.getAttribute('data-art') ?? '', x: e.clientX, y: e.clientY })
              return
            }
            const ph = (e.target as Element).closest?.('[data-photo]')
            if (!ph || !selAlbum) return
            e.preventDefault()
            setCtx({ photoId: ph.getAttribute('data-photo') ?? '', x: e.clientX, y: e.clientY })
          }}
        >
          {renderPage(selected.key, selAlbum, (el) => {
            previewRef.current = el
            if (el && paperMounted === 0) setPaperMounted(1)
          }, true)}
        </div>
      </div>

      {selAlbum ? (
        <div className="card">
          <div className="grid-2">
            <label className="field">
              <div className="field-label">相册页标题</div>
              <input className="input" value={selAlbum.title} onChange={(e) => patchAlbum(selAlbum.id, { title: e.target.value })} />
            </label>
            <div className="field" style={{ display: selAlbum.kind === 'album' ? undefined : 'none' }}>
              <div className="field-label">注释字号（整页统一）</div>
              <div className="chips">
                {[
                  [0.85, '小'],
                  [1, '标准'],
                  [1.25, '大'],
                  [1.4, '特大'],
                ].map(([v, label]) => (
                  <button
                    key={label as string}
                    className={'chip' + ((selAlbum.captionScale ?? 1) === v ? ' active' : '')}
                    onClick={() => patchAlbum(selAlbum.id, { captionScale: v as number })}
                  >
                    {label as string}
                  </button>
                ))}
              </div>
            </div>
            <div className="field">
              <div className="field-label">排版</div>
              <div className="chips">
                {(selAlbum.kind === 'album' ? LAYOUTS : []).map((l) => (
                  <button key={l.id} className={'chip' + (selAlbum.layout === l.id ? ' active' : '')} onClick={() => patchAlbum(selAlbum.id, { layout: l.id })}>
                    {l.label}
                    <em>{l.hint}</em>
                  </button>
                ))}
              </div>
            </div>
          </div>


          {selAlbum.kind === 'entry' ? (
            <div style={{ marginTop: 12 }}>
              <div className="field-label">这一页的主场景</div>
              <div className="grid-2">
                <label className="field">
                  <div className="field-label">场景</div>
                  <select className="input" value={selAlbum.heroScene ?? ''} onChange={(e) => patchAlbum(selAlbum.id, { heroScene: e.target.value || undefined })}>
                    <option value="">自动（按这一页的条目挑）</option>
                    {assetsOfKind('scene').map((sc) => (
                      <option key={sc.id} value={sc.id}>
                        {sc.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  <div className="field-label">这一页的竖排标题（留空用主页的）</div>
                  <input
                    className="input"
                    placeholder="例如「西山」"
                    value={selAlbum.heroTitle ?? ''}
                    onChange={(e) => patchAlbum(selAlbum.id, { heroTitle: e.target.value || undefined })}
                    maxLength={6}
                  />
                </label>
                <div className="field">
                  <div className="field-label">换成自己的图</div>
                  <div className="actions">
                    <ImageSlot
                      label="上传图片"
                      onPick={async (f) => {
                        const { dataUrl } = await shrink(f, 1800)
                        const pid = uid()
                        await putPhoto({ id: pid, dataUrl, w: 0, h: 0 })
                        await reloadPhotos()
                        patchAlbum(selAlbum.id, { heroPhotoId: pid })
                      }}
                    />
                    {selAlbum.heroPhotoId ? (
                      <Button variant="ghost" onClick={() => patchAlbum(selAlbum.id, { heroPhotoId: undefined })}>
                        还原
                      </Button>
                    ) : null}
                  </div>
                </div>
              </div>

              <div className="field-label" style={{ marginTop: 12 }}>
                这一页放哪些条目（勾上的会从"正文"主页移走）
              </div>
              <div className="entry-pick">
                {current.entries.map((e) => {
                  const here = (selAlbum.entryIds ?? []).includes(e.id)
                  const other = albums.some((a) => a.kind === 'entry' && a.id !== selAlbum.id && (a.entryIds ?? []).includes(e.id))
                  return (
                    <label key={e.id} className={'entry-pick-row' + (here ? ' on' : '') + (other ? ' dim' : '')}>
                      <input
                        type="checkbox"
                        checked={here}
                        onChange={() => {
                          const next = here ? (selAlbum.entryIds ?? []).filter((x) => x !== e.id) : [...(selAlbum.entryIds ?? []), e.id]
                          // 从别的正文页里挪走
                          const moved = albums.map((a) =>
                            a.kind === 'entry' && a.id !== selAlbum.id && (a.entryIds ?? []).includes(e.id)
                              ? { ...a, entryIds: (a.entryIds ?? []).filter((x) => x !== e.id) }
                              : a,
                          )
                          patch({ albums: moved.map((a) => (a.id === selAlbum.id ? { ...a, entryIds: next } : a)) })
                        }}
                      />
                      <span className="ep-time">{e.start || '事件'}</span>
                      <span className="ep-title">{e.title || '（未命名）'}</span>
                      {other ? <span className="ep-tag">在别的正文页</span> : null}
                    </label>
                  )
                })}
              </div>
            </div>
          ) : null}

          {selAlbum.kind === 'text' ? (
            <div style={{ marginTop: 12 }}>
              <div className="field-label">正文（长文会自动折行，一页约 500 字）</div>
              <textarea
                className="input"
                rows={10}
                value={selAlbum.text ?? ''}
                placeholder="把这一天的长文贴进来"
                onChange={(e) => patchAlbum(selAlbum.id, { text: e.target.value })}
                style={{ width: '100%', resize: 'vertical', lineHeight: 1.7 }}
              />
              <div className="actions" style={{ marginTop: 8, flexWrap: 'wrap' }}>
                <span className="hint">字体</span>
                {([
                  ['serif', '宋体'],
                  ['sans', '黑体'],
                  ['hand', '楷体'],
                ] as const).map(([v, label]) => (
                  <button
                    key={v}
                    className={'chip' + ((selAlbum.textFamily ?? 'serif') === v ? ' active' : '')}
                    onClick={() => patchAlbum(selAlbum.id, { textFamily: v })}
                  >
                    {label}
                  </button>
                ))}
                <span className="hint" style={{ marginLeft: 8 }}>
                  字号 {(selAlbum.textSize ?? 12).toFixed(0)}
                </span>
                <input
                  type="range"
                  min={10}
                  max={16}
                  step={0.5}
                  value={selAlbum.textSize ?? 12}
                  onChange={(e) => patchAlbum(selAlbum.id, { textSize: Number(e.target.value) })}
                />
              </div>

              <div className="actions" style={{ marginTop: 6 }}>
                <span className="hint">{Math.ceil((selAlbum.text ?? '').length / 550)} 页左右</span>
                <Button
                  variant="ghost"
                  onClick={() => {
                    const raw = (selAlbum.text ?? '').trim()
                    if (!raw) return
                    const chunks: string[] = []
                    let rest = raw
                    while (rest.length > 0) {
                      let cut = rest.slice(0, 560)
                      // 尽量在句号处断
                      const dot = cut.lastIndexOf('。')
                      if (dot > 200 && rest.length > 560) cut = cut.slice(0, dot + 1)
                      chunks.push(cut)
                      rest = rest.slice(cut.length)
                    }
                    const restPages = albums.filter((a) => a.id !== selAlbum.id)
                    const made = chunks.map((t, i) => ({ ...selAlbum, id: uid(), title: selAlbum.title + (i ? ` ${i + 1}` : ''), text: t }))
                    patch({ albums: [...restPages, ...made] })
                    setSel(made[0].id)
                    setMsg(`已拆成 ${made.length} 页`)
                  }}
                >
                  自动分页
                </Button>
              </div>
            </div>
          ) : null}

          {selAlbum.kind === 'album' && selAlbum.layout === 'free' ? (
            <div className="actions" style={{ marginTop: 10, flexWrap: 'wrap' }}>
              <Button
                variant="ghost"
                onClick={() => {
                  const ratios = selAlbum.photos.map((x) => x.ratio ?? 1.4)
                  const tilt = Number(freeTilt) || 0
                  const filled = autoFill(selAlbum.photos.length, ratios, tilt)
                  patchAlbum(selAlbum.id, {
                    photos: selAlbum.photos.map((ph, i) => ({ ...ph, pos: filled[i] })),
                  })
                }}
              >
                自动铺满
              </Button>
              <span className="hint">倾斜</span>
              <input
                type="range"
                min={-8}
                max={8}
                step={1}
                value={freeTilt}
                onChange={(e) => setFreeTilt(Number(e.target.value))}
              />
              <span className="hint">{freeTilt}°</span>
              <span className="hint">铺满后在预览里直接拖动照片可以微调</span>
            </div>
          ) : null}

          {isDayPage(selAlbum) ? (
            <div className="grid-3" style={{ marginTop: 12 }}>
              {([
                ['steps', '步数', '步'],
                ['sleep', '睡眠', '小时'],
                ['exercise', '运动', '分钟'],
              ] as [keyof DayStats, string, string][]).map(([k, label, unit]) => (
                <label className="field" key={k}>
                  <div className="field-label">
                    {label}（{unit}）
                  </div>
                  <input
                    className="input"
                    type="number"
                    value={selAlbum.stats?.[k] ?? ''}
                    onChange={(e) => {
                      const v = e.target.value === '' ? undefined : Number(e.target.value)
                      patchAlbum(selAlbum.id, { stats: { ...(selAlbum.stats ?? {}), [k]: v } })
                    }}
                  />
                </label>
              ))}
            </div>
          ) : null}

          {selAlbum.kind === 'text' ? (
            <div style={{ marginTop: 12 }}>
              <div className="field-label">正文（长文会自动折行，一页约 500 字）</div>
              <textarea
                className="input"
                rows={10}
                value={selAlbum.text ?? ''}
                placeholder="把这一天的长文贴进来"
                onChange={(e) => patchAlbum(selAlbum.id, { text: e.target.value })}
                style={{ width: '100%', resize: 'vertical', lineHeight: 1.7 }}
              />
              <div className="actions" style={{ marginTop: 8, flexWrap: 'wrap' }}>
                <span className="hint">字体</span>
                {([
                  ['serif', '宋体'],
                  ['sans', '黑体'],
                  ['hand', '楷体'],
                ] as const).map(([v, label]) => (
                  <button
                    key={v}
                    className={'chip' + ((selAlbum.textFamily ?? 'serif') === v ? ' active' : '')}
                    onClick={() => patchAlbum(selAlbum.id, { textFamily: v })}
                  >
                    {label}
                  </button>
                ))}
                <span className="hint" style={{ marginLeft: 8 }}>
                  字号 {(selAlbum.textSize ?? 12).toFixed(0)}
                </span>
                <input
                  type="range"
                  min={10}
                  max={16}
                  step={0.5}
                  value={selAlbum.textSize ?? 12}
                  onChange={(e) => patchAlbum(selAlbum.id, { textSize: Number(e.target.value) })}
                />
              </div>

              <div className="actions" style={{ marginTop: 6 }}>
                <span className="hint">{Math.ceil((selAlbum.text ?? '').length / 550)} 页左右</span>
                <Button
                  variant="ghost"
                  onClick={() => {
                    const raw = (selAlbum.text ?? '').trim()
                    if (!raw) return
                    const chunks: string[] = []
                    let rest = raw
                    while (rest.length > 0) {
                      let cut = rest.slice(0, 560)
                      // 尽量在句号处断
                      const dot = cut.lastIndexOf('。')
                      if (dot > 200 && rest.length > 560) cut = cut.slice(0, dot + 1)
                      chunks.push(cut)
                      rest = rest.slice(cut.length)
                    }
                    const restPages = albums.filter((a) => a.id !== selAlbum.id)
                    const made = chunks.map((t, i) => ({ ...selAlbum, id: uid(), title: selAlbum.title + (i ? ` ${i + 1}` : ''), text: t }))
                    patch({ albums: [...restPages, ...made] })
                    setSel(made[0].id)
                    setMsg(`已拆成 ${made.length} 页`)
                  }}
                >
                  自动分页
                </Button>
              </div>
            </div>
          ) : null}

          {selAlbum.kind === 'album' && selAlbum.layout === 'free' ? (
            <div className="actions" style={{ marginTop: 10, flexWrap: 'wrap' }}>
              <Button
                variant="ghost"
                onClick={() => {
                  const ratios = selAlbum.photos.map((x) => x.ratio ?? 1.4)
                  const tilt = Number(freeTilt) || 0
                  const filled = autoFill(selAlbum.photos.length, ratios, tilt)
                  patchAlbum(selAlbum.id, {
                    photos: selAlbum.photos.map((ph, i) => ({ ...ph, pos: filled[i] })),
                  })
                }}
              >
                自动铺满
              </Button>
              <span className="hint">倾斜</span>
              <input
                type="range"
                min={-8}
                max={8}
                step={1}
                value={freeTilt}
                onChange={(e) => setFreeTilt(Number(e.target.value))}
              />
              <span className="hint">{freeTilt}°</span>
              <span className="hint">铺满后在预览里直接拖动照片可以微调</span>
            </div>
          ) : null}

          {isDayPage(selAlbum) ? (
            <div className="grid-4" style={{ marginTop: 10 }}>
              {([
                ['ootd', '穿搭'],
                ['taste', '口味'],
                ['energy', '剩余能量'],
                ['workload', '工作量'],
              ] as [keyof NonNullable<AlbumPage['scores']>, string][]).map(([k, label]) => (
                <label className="field" key={k}>
                  <div className="field-label">
                    {label}（1–5）
                  </div>
                  <input
                    className="input"
                    type="number"
                    min={1}
                    max={5}
                    step={0.5}
                    value={selAlbum.scores?.[k] ?? ''}
                    onChange={(e) => {
                      const v = e.target.value === '' ? undefined : Math.min(5, Math.max(1, Number(e.target.value)))
                      patchAlbum(selAlbum.id, { scores: { ...(selAlbum.scores ?? {}), [k]: v } })
                    }}
                  />
                </label>
              ))}
            </div>
          ) : null}

          <div className="photo-rows">
            {selAlbum.photos.map((ph, i) => (
              <div key={ph.id} className="photo-row">
                <img className="photo-thumb" src={photos[ph.photoId]} alt="" />
                <div className="photo-fields">
                  <input className="input" placeholder={`照片 ${i + 1} 标题（可空）`} value={ph.title} onChange={(e) => patchPhoto(selAlbum.id, ph.id, { title: e.target.value })} />
                  <input className="input" placeholder="注释：写一句当时在想什么" value={ph.caption} onChange={(e) => patchPhoto(selAlbum.id, ph.id, { caption: e.target.value })} />
                </div>
                <button
                  className="btn btn-ghost"
                  onClick={async () => {
                    removePhotoItem(selAlbum.id, ph.id)
                    await deletePhoto(ph.photoId)
                    await reloadPhotos()
                  }}
                >
                  删
                </button>
              </div>
            ))}
          </div>

          <div className="actions">
            <label className="btn btn-primary file-btn">
              {busy === '上传' ? '处理中…' : '＋ 上传照片'}
              <input type="file" accept="image/*" multiple onChange={(e) => upload(selAlbum, e.target.files)} />
            </label>
            <ImageSlot label="从图片库加" disabled={busy === '上传'} onPick={(f) => upload(selAlbum, [f])} />
            <span className="hint">
              {isDayPage(selAlbum)
                ? '左边放 1 张竖图（2:3 最好看）'
                : selAlbum.photos.length > capOf(selAlbum)
                  ? `这一版式显示前 ${capOf(selAlbum)} 张，还有 ${selAlbum.photos.length - capOf(selAlbum)} 张换版式才看得到`
                  : `这张版式最多放 ${capOf(selAlbum)} 张`}
              · 照片会自动缩到 1600px，存在本机
            </span>
          </div>
        </div>
      ) : null}



      <details className="card">
        <summary>图片库（{lib.length} 张）</summary>
        <p className="hint">
          选一次 G:\桌面\网页日记\图片库 这个文件夹，里面的图就会存进浏览器；之后每处"上传"旁边都能从下拉里直接挑，不用再翻文件夹。
          文件夹里新加的图，再选一次就会补进来（同名覆盖）。
        </p>
        <div className="actions" style={{ marginTop: 8 }}>
          <label className="btn btn-primary file-btn">
            {busy === '图片库' ? '导入中…' : '选择图片库文件夹'}
            <input
              type="file"
              multiple
              {...({ webkitdirectory: '', directory: '' } as Record<string, string>)}
              onChange={(e) => importLibrary(e.target.files)}
            />
          </label>
          {lib.length ? (
            <Button
              variant="ghost"
              onClick={async () => {
                if (!confirm('清空图片库？已经用到日记里的图不受影响。')) return
                await clearLibrary()
                await reloadLib()
                setMsg('图片库已清空')
              }}
            >
              清空
            </Button>
          ) : null}
        </div>
      </details>

      {selected.key === 'cover' ? (
        <div className="card">
          <div className="field-label">封面插图</div>
          <p className="hint">
            默认按皮肤自动画（童话是城堡、浮世绘是巨浪、其他是当天主场景）。想换成自己的图就上传，横版 3:2 最好看。
          </p>
          <div className="actions" style={{ marginTop: 8 }}>
            <ImageSlot label={busy === '封面' ? '处理中…' : '上传封面图'} disabled={busy === '封面'} onPick={(f) => uploadCover(f)} />
            {current.coverPhotoId ? (
              <Button variant="ghost" onClick={() => patch({ coverPhotoId: undefined })}>
                还原默认
              </Button>
            ) : null}
          </div>
        </div>
      ) : null}

      {selected.key !== 'cover' ? (
      <div className="card">
        <div className="field-label">这一页的插画</div>
        {selAlbum && selAlbum.kind === 'entry' ? (
          <>
            <div className="field-label" style={{ marginTop: 14 }}>这一页的文字（留空就用主页的）</div>
            <label className="field">
              <div className="field-label">今日一句</div>
              <textarea
                className="input"
                rows={2}
                value={selAlbum.summaryOverride ?? ''}
                onChange={(e) => patchAlbum(selAlbum.id, { summaryOverride: e.target.value || undefined })}
              />
            </label>
            <label className="field">
              <div className="field-label">想吃 / 想做</div>
              <textarea
                className="input"
                rows={2}
                value={selAlbum.wantsOverride ?? ''}
                onChange={(e) => patchAlbum(selAlbum.id, { wantsOverride: e.target.value || undefined })}
              />
            </label>
            <label className="field">
              <div className="field-label">当时心情</div>
              <select
                className="input"
                value={selAlbum.moodOverride ?? ''}
                onChange={(e) => patchAlbum(selAlbum.id, { moodOverride: e.target.value || undefined })}
              >
                <option value="">用主页的心情</option>
                {MOODS.map((m) => (
                  <option key={m.key} value={m.key}>
                    {m.label}
                  </option>
                ))}
              </select>
            </label>
          </>
        ) : null}

        <div className="field-label" style={{ marginTop: 14 }}>右侧栏（宽 / 字号 / 各块上下浮动）</div>
        <div className="grid-2">
          <label className="field">
            <div className="field-label">起点 x（越小越宽）</div>
            <input
              type="range"
              min={430}
              max={650}
              step={4}
              value={current.side?.x ?? 516}
              onChange={(e) => patch({ side: { ...(current.side ?? {}), x: Number(e.target.value) } })}
            />
            <span className="hint">
              {current.side?.x ?? 516} · 宽 {738 - (current.side?.x ?? 516)}
            </span>
          </label>
          <label className="field">
            <div className="field-label">字号</div>
            <input
              type="range"
              min={0.8}
              max={1.4}
              step={0.05}
              value={current.side?.scale ?? 1}
              onChange={(e) => patch({ side: { ...(current.side ?? {}), scale: Number(e.target.value) } })}
            />
            <span className="hint">{(current.side?.scale ?? 1).toFixed(2)}×</span>
          </label>
        </div>
        <div className="actions" style={{ marginTop: 8, flexWrap: 'wrap' }}>
          <span className="hint">这一页显示</span>
          {([
            ['mood', '心情'],
            ['foods', '吃了什么'],
            ['summary', '今日一句'],
            ['wants', '想吃/想做'],
            ['flow', '心情变化'],
          ] as const).map(([k, label]) => {
            const list = selAlbum ? selAlbum.sideHide ?? [] : current.side?.hide ?? []
            const on = !list.includes(k)
            return (
              <button
                key={k}
                className={'chip' + (on ? ' active' : '')}
                onClick={() => {
                  const next = on ? [...list, k] : list.filter((x) => x !== k)
                  if (selAlbum) patchAlbum(selAlbum.id, { sideHide: next.length ? next : undefined })
                  else patch({ side: { ...(current.side ?? {}), hide: next.length ? next : undefined } })
                }}
              >
                {label}
              </button>
            )
          })}
        </div>
        <p className="hint">在页面上直接拖动每一栏，就可以摆到任意位置</p>
        <div className="grid-2">
          <label className="field">
            <div className="field-label">主场景</div>
            <select className="input" value={current.heroScene ?? ''} onChange={(e) => patch({ heroScene: e.target.value || undefined })}>
              <option value="">自动（按当天内容挑）</option>
              {assetsOfKind('scene').map((sc) => (
                <option key={sc.id} value={sc.id}>
                  {sc.label}
                </option>
              ))}
            </select>
          </label>
          {!selAlbum ? (
          <label className="field">
            <div className="field-label">右侧竖排标题（最多 6 字）</div>
            <input
              className="input"
              placeholder="留空则用场景名，例如「西山」"
              value={current.heroTitle ?? ''}
              maxLength={6}
              onChange={(e) => patch({ heroTitle: e.target.value || undefined })}
            />
            <div className="actions" style={{ marginTop: 6, flexWrap: 'wrap' }}>
              {([
                ['title', '标题体'],
                ['serif', '宋体'],
                ['sans', '黑体'],
                ['hand', '楷体'],
              ] as const).map(([v, label]) => (
                <button
                  key={v}
                  className={'chip' + ((current.heroTitleFamily ?? 'title') === v ? ' active' : '')}
                  onClick={() => patch({ heroTitleFamily: v })}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="actions" style={{ marginTop: 4 }}>
              <span className="hint">字号 {current.heroTitleSize ?? 52}</span>
              <input
                type="range"
                min={24}
                max={120}
                step={2}
                value={current.heroTitleSize ?? 52}
                onChange={(e) => patch({ heroTitleSize: Number(e.target.value) })}
              />
            </div>
          </label>
          ) : null}

          <div className="field">
            <div className="field-label">换成自己的图</div>
            <div className="actions">
              <ImageSlot label={busy === '主图' ? '处理中…' : '上传图片'} disabled={busy === '主图'} onPick={(f) => uploadHero(f)} />
              {current.heroPhotoId ? (
                <Button variant="ghost" onClick={() => patch({ heroPhotoId: undefined })}>
                  还原
                </Button>
              ) : (
                <span className="hint">不换就按场景自动画</span>
              )}
            </div>
          </div>
        </div>
        <AdjControls value={current.heroAdjust} onChange={(v) => patch({ heroAdjust: v })} />

        <div className="field-label" style={{ marginTop: 12 }}>
          正文文字大小
        </div>
        <div className="chips">
          {[
            [0.9, '小'],
            [1, '标准'],
            [1.1, '大'],
            [1.2, '特大'],
          ].map(([v, label]) => (
            <button
              key={label as string}
              className={'chip' + ((current.typeScale ?? 1) === v ? ' active' : '')}
              onClick={() => patch({ typeScale: v as number })}
            >
              {label as string}
            </button>
          ))}
        </div>

        {events.length ? (
          <>
            <div className="field-label" style={{ marginTop: 14 }}>
              这一页的事件（{pageEvents.length}）{pageEvents.length > 4 ? ' · 超过 4 个只会画前 4 个' : ''}
            </div>
            <div className="edit-rows">
              {pageEvents.map((ev) => (
                <div key={ev.id} className="edit-item">
                <div className="edit-row">
                  <input className="input" value={ev.title} placeholder="事件标题" onChange={(e) => patchEntry(ev.id, { title: e.target.value })} />
                  <input className="input" value={ev.note} placeholder="注释：当时怎么想的" onChange={(e) => patchEntry(ev.id, { note: e.target.value })} />
                  <div className="art-cell">
                    <ArtSelect
                      value={ev.assetId}
                      onChange={(id) => patchEntry(ev.id, { assetId: id })}
                      onLibPick={(f, name) => uploadEventArt(ev.id, f, name)}
                      groups={[
                        { label: '已上传', items: customs.map((c) => ({ id: c.id, label: c.label || '我的图' })) },
                        { label: '内置场景', items: assetsOfKind('scene').map((sc) => ({ id: sc.id, label: sc.label })) },
                      ]}
                    />
                    <label className="btn btn-ghost file-btn" title="上传一张配图">
                      上传
                      <input type="file" accept="image/*" onChange={(e) => { const f = e.target.files?.[0]; if (f) uploadEventArt(ev.id, f); e.currentTarget.value = '' }} />
                    </label>
                    {customevSet(ev.assetId) ? (
                      <button className="btn btn-ghost" onClick={() => patchEntry(ev.id, { assetId: undefined })}>
                        还原
                      </button>
                    ) : null}
                    <button className="btn btn-ghost" title={onEntryPage ? '从这一页移回主页' : '删除这件事'} onClick={() => removeEventHere(ev.id)}>
                      {onEntryPage ? '移出' : '删'}
                    </button>
                  </div>
                </div>
                <AdjControls value={ev.artAdjust} onChange={(v) => patchEntry(ev.id, { artAdjust: v })} />
                </div>
              ))}
            </div>
          </>
        ) : (
          <p className="hint">这一页还没有事件。用下面的输入框加一条，或者从别的正文页挪过来。</p>
        )}

        <div className="actions" style={{ marginTop: 8 }}>
          <input
            className="input"
            style={{ maxWidth: 240 }}
            placeholder="新事件标题，例如「山下的布偶猫」"
            value={newEvent}
            onChange={(e) => setNewEvent(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') addEventHere()
            }}
          />
          <Button variant="ghost" disabled={!newEvent.trim()} onClick={addEventHere}>
            ＋ 加到这一页
          </Button>
          <span className="hint">{onEntryPage ? '加在这一页；主页不会重复显示' : '加在主页；也可以在正文分页里领走'}</span>
        </div>

        {timed.length ? (
          <>
            <div className="field-label" style={{ marginTop: 14 }}>
              时间轴条目的图标（{timed.length}）
            </div>
            <div className="edit-rows">
              {timed.map((e) => (
                <div key={e.id} className="entry-row">
                  <span className="e-time">{e.start}</span>
                  <span className="e-title">{e.title || '（未命名）'}</span>
                  <div className="art-cell">
                    <ArtSelect
                      value={e.assetId}
                      onChange={(id) => patchEntry(e.id, { assetId: id })}
                      onLibPick={(f, name) => uploadEventArt(e.id, f, name)}
                      groups={[
                        { label: '已上传', items: customs.map((c) => ({ id: c.id, label: c.label || '我的图' })) },
                        { label: '内置图标', items: iconOptions },
                      ]}
                    />
                    <label className="btn btn-ghost file-btn" title="给这一条换个图">
                      上传
                      <input type="file" accept="image/*" onChange={(ev) => { const f = ev.target.files?.[0]; if (f) uploadEventArt(e.id, f); ev.currentTarget.value = '' }} />
                    </label>
                    {customevSet(e.assetId) ? (
                      <button className="btn btn-ghost" onClick={() => patchEntry(e.id, { assetId: undefined })}>
                        还原
                      </button>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : null}
      </div>

      ) : null}

      <p className="hint" style={{ marginTop: 12 }}>
        插画和提示词都搬到「插图」页了：那边能预览每个场景、换图、复制提示词。
      </p>

      {ctx && !selAlbum && ctx.art ? null : null}
      {ctx && ctx.art ? (
        <>
          <div className="ctx-mask" onClick={() => setCtx(null)} onContextMenu={(e) => { e.preventDefault(); setCtx(null) }} />
          <div className="ctx-menu" style={{ left: Math.min(ctx.x, window.innerWidth - 240), top: Math.min(ctx.y, window.innerHeight - 220) }}>
            <div className="ctx-tip">{ctx.art === 'hero' ? '这一页的主插画' : '这个事件的插画'}</div>
            <label className="ctx-item file-btn">
              换一张图…
              <input
                type="file"
                accept="image/*"
                onChange={async (e) => {
                  const f = e.target.files?.[0]
                  if (!f) return
                  if (ctx.art === 'hero') {
                    const { dataUrl } = await shrink(f, 1800)
                    const pid = uid()
                    await putPhoto({ id: pid, dataUrl, w: 0, h: 0 })
                    await reloadPhotos()
                    patch({ heroPhotoId: pid })
                    setMsg('主插画已更换')
                  } else if (ctx.art?.startsWith('ev:')) {
                    await uploadEventArt(ctx.art.slice(3), f)
                  }
                  setCtx(null)
                }}
              />
            </label>
            <button
              className="ctx-item"
              onClick={() => {
                if (ctx.art === 'hero') patch({ heroPhotoId: undefined })
                else if (ctx.art?.startsWith('ev:')) patchEntry(ctx.art.slice(3), { assetId: undefined })
                setCtx(null)
              }}
            >
              还原成内置插画
            </button>
          </div>
        </>
      ) : null}

      {ctx && selAlbum && !ctx.art ? (
        <>
          <div className="ctx-mask" onClick={() => setCtx(null)} onContextMenu={(e) => { e.preventDefault(); setCtx(null) }} />
          <div className="ctx-menu" style={{ left: Math.min(ctx.x, window.innerWidth - 240), top: Math.min(ctx.y, window.innerHeight - 220) }}>
            {(() => {
              const item = selAlbum.photos.find((x) => x.id === ctx.photoId)
              if (!item) return <div className="ctx-item">照片已不存在</div>
              const isFree = selAlbum.layout === 'free'
              const rot = item.pos?.rot ?? 0
              return (
                <>
                  <label className="ctx-item file-btn">
                    {busy === '换图' ? '处理中…' : '更换图片…'}
                    <input type="file" accept="image/*" onChange={(e) => { const f = e.target.files?.[0]; if (f) void replacePhoto(selAlbum, item.id, f); setCtx(null) }} />
                  </label>
                  {lib.length ? (
                    <select
                      className="ctx-item"
                      value=""
                      onChange={async (e) => {
                        const it = lib.find((x) => x.id === e.target.value)
                        if (it) void replacePhoto(selAlbum, item.id, await dataUrlToFile(it.dataUrl, it.name))
                        setCtx(null)
                      }}
                    >
                      <option value="">从图片库换…</option>
                      {lib.map((i) => (
                        <option key={i.id} value={i.id}>
                          {i.name}
                        </option>
                      ))}
                    </select>
                  ) : null}
                  {isFree ? (
                    <div className="ctx-rot">
                      <span>旋转 {rot}°</span>
                      <input
                        type="range"
                        min={-45}
                        max={45}
                        step={1}
                        value={rot}
                        onChange={(e) => rotatePhoto(selAlbum, item.id, Number(e.target.value))}
                      />
                    </div>
                  ) : (
                    <div className="ctx-tip">自由旋转需要「自由拼贴」版式</div>
                  )}
                  <button className="ctx-item danger" onClick={() => { removePhotoItem(selAlbum.id, item.id); setCtx(null) }}>
                    删除这张
                  </button>
                </>
              )
            })()}
          </div>
        </>
      ) : null}

      {/* 导出用的全部页面（不可见，但 DOM 里存在，才能序列化） */}
      <div style={{ display: 'none' }} aria-hidden>
        {pageDefs.map((p) => (
          <div key={p.key}>{renderPage(p.key, p.album, (el) => { refs.current[p.key] = el })}</div>
        ))}
      </div>
    </div>
  )
}
