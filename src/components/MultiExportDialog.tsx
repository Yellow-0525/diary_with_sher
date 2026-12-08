import { Fragment, useEffect, useRef, useState } from 'react'
import { StoryCover, UkiyoeCover } from '../art/cover'
import { AssetGlyph, isIndoorScene, pickScene, type CustomAsset } from '../art/registry'
import type { Theme } from '../art/theme'
import { exportPdfPages } from '../lib/export'
import { getSceneArt, listPhotos } from '../lib/idb'
import type { Diary, Profile } from '../types'
import { AlbumPageView, BackCoverPage, CoverPage, type PhotoMap } from '../views/BookPages'
import { SceneBlock } from '../views/parts'
import { TimelinePage } from '../views/TimelinePage'
import { Button } from './Ui'

/** 多篇合并导出：一个封面 + 每篇正文/相册 + 一个封底 */
export function MultiExportDialog({
  open,
  diaries,
  profile,
  theme,
  customs,
  onClose,
}: {
  open: boolean
  diaries: Diary[]
  profile: Profile
  theme: Theme
  customs: CustomAsset[]
  onClose: () => void
}) {
  const [photos, setPhotos] = useState<PhotoMap>({})
  const [busy, setBusy] = useState('')
  const [msg, setMsg] = useState('')
  const refs = useRef<Record<string, SVGSVGElement | null>>({})

  useEffect(() => {
    if (!open) return
    void listPhotos().then((rows) => {
      const m: PhotoMap = {}
      for (const p of rows) m[p.id] = p.dataUrl
      setPhotos(m)
    })
  }, [open])

  if (!open || !diaries.length) return null

  const first = diaries[0]
  const coverOverride = first.coverPhotoId ? photos[first.coverPhotoId] : undefined
  const coverArt = coverOverride ? (
    <image href={coverOverride} x={0} y={0} width={682} height={490} preserveAspectRatio="xMidYMid meet" />
  ) : theme.deco === 'story' ? (
    <StoryCover t={theme} />
  ) : theme.deco === 'ukiyoe' ? (
    <UkiyoeCover t={theme} />
  ) : (
    (() => {
      const sid = pickScene(first.entries)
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
        />
      )
    })()
  )

  // 页序：封面 → 每篇（正文 + 该篇的相册页）→ 封底
  const order: string[] = ['cover']
  for (const d of diaries) {
    order.push(`day-${d.id}`)
    for (const a of d.albums ?? []) order.push(`alb-${a.id}`)
  }
  order.push('back')

  const total = order.length

  const run = async () => {
    setBusy('导出')
    setMsg('')
    try {
      const nodes = order.map((k) => refs.current[k]).filter(Boolean) as SVGSVGElement[]
      if (nodes.length !== total) throw new Error('页面还没准备好，稍等一下再试')
      await exportPdfPages(nodes, `一日一页-合辑-${diaries.length}篇.pdf`)
      setMsg(`已导出 ${total} 页`)
    } catch (e) {
      setMsg(`导出失败：${(e as Error).message}`)
    } finally {
      setBusy('')
    }
  }

  return (
    <>
      <div className="mx-mask" onClick={onClose} />
      <div className="mx-dialog">
        <div className="mx-title">导出合辑</div>
        <p className="hint">
          已选 <b>{diaries.length}</b> 篇 · 共 <b>{total}</b> 页（1 封面 + 每篇正文与相册 + 1 封底）
        </p>
        <div className="mx-list">
          {diaries.map((d) => (
            <span key={d.id}>
              {d.date.slice(5)}
              {(d.albums ?? []).length ? `（+${(d.albums ?? []).length} 页相册）` : ''}
            </span>
          ))}
        </div>
        {msg ? <p className="hint">{msg}</p> : null}
        <div className="actions">
          <Button variant="ghost" onClick={onClose}>
            关闭
          </Button>
          <Button variant="primary" disabled={!!busy} onClick={run}>
            {busy ? '打包中…' : '导出 PDF'}
          </Button>
        </div>
      </div>

      {/* 导出用的页面（不可见） */}
      <div style={{ display: 'none' }} aria-hidden>
        <CoverPage
          ref={(el) => {
            refs.current['cover'] = el
          }}
          diary={first}
          profile={profile}
          theme={theme}
          art={coverArt}
          total={total}
        />
        {diaries.map((d) => (
          <Fragment key={d.id}>
            <TimelinePage
              ref={(el) => {
                refs.current[`day-${d.id}`] = el
              }}
              diary={d}
              profile={profile}
              theme={theme}
              customs={customs}
              heroScene={d.heroScene}
              heroOverride={d.heroPhotoId ? photos[d.heroPhotoId] : undefined}
            />
            {(d.albums ?? []).map((a) =>
              a.kind === 'entry' ? (
                <TimelinePage
                  key={a.id}
                  ref={(el) => {
                    refs.current[`alb-${a.id}`] = el
                  }}
                  diary={{ ...d, entries: d.entries.filter((x) => (a.entryIds ?? []).includes(x.id)) }}
                  profile={profile}
                  theme={theme}
                  customs={customs}
                  heroScene={a.heroScene}
                  heroOverride={a.heroPhotoId ? photos[a.heroPhotoId] : undefined}
                />
              ) : (
              <AlbumPageView
                key={a.id}
                ref={(el) => {
                  refs.current[`alb-${a.id}`] = el
                }}
                page={a}
                theme={theme}
                photos={photos}
                date={d.date}
                moodScore={d.moodScore}
              />
              ),
            )}
          </Fragment>
        ))}
        <BackCoverPage
          ref={(el) => {
            refs.current['back'] = el
          }}
          profile={profile}
          theme={theme}
          count={diaries.length}
          total={total}
        />
      </div>
    </>
  )
}
