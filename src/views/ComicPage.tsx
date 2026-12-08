import { forwardRef } from 'react'
import type { CustomAsset } from '../art/registry'
import { AssetGlyph, getAsset, isIndoorScene, pickScene } from '../art/registry'
import type { Theme } from '../art/theme'
import { MOODS, weatherKindOf } from '../data/catalog'
import { entryMeta, resolveEntryAsset, resolveEventScene } from '../lib/resolve'
import { dateParts, wrapText } from '../lib/text'
import { sortByStart } from '../lib/time'
import type { Diary, Profile } from '../types'
import { PAGE_H, PAGE_W, PaperDefs, Rule, SceneBlock, Seal } from './parts'
import { PageFrame } from './frame'

type Props = { diary: Diary; profile: Profile; theme: Theme; customs: CustomAsset[]; heroScene?: string; heroOverride?: string; typeScale?: number; hideBlocks?: string[] }

const M = 44
const INNER_W = PAGE_W - M * 2
const GAP = 10
const INFO_W = 214
const SCENE_W = INNER_W - INFO_W - GAP

export const ComicPage = forwardRef<SVGSVGElement, Props>(function ComicPage({ diary, profile, theme: t, customs, heroScene, heroOverride, typeScale = 1, hideBlocks }, ref) {
  const d = dateParts(diary.date)
  const weather = diary.weather
  const kind = weather ? weatherKindOf(weather.text, weather.code) : 'cloudy'
  const sceneId = heroScene || pickScene(diary.entries)
  const clampN = (v: number | undefined, d: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v ?? d))
  const ha = diary.heroAdjust ?? {}
  const hScale = clampN(ha.scale, 1, 0.6, 2)
  const hRot = clampN(ha.rot, 0, -30, 30)
  const hDx = clampN(ha.dx, 0, -120, 120)
  const hDy = clampN(ha.dy, 0, -120, 120)

  const sceneDef = getAsset(sceneId)
  const mood = MOODS.find((m) => m.key === diary.mood) ?? MOODS[1]
  const moodDef = getAsset(mood.asset)

  const y0 = 146
  const row1H = 214
  const events = diary.entries.filter((e) => !e.start)
  const shownEvents = events.slice(0, 4)
  const timedAll = sortByStart(diary.entries.filter((e) => e.start))
  const evTop = y0 + row1H + GAP
  const evGap = 10
  const evW = shownEvents.length ? Math.min(222, (INNER_W - (shownEvents.length - 1) * evGap) / shownEvents.length) : 0
  const evImgH = shownEvents.length ? (evW - 18) * 0.55 : 0
  const evH = shownEvents.length ? 10 + evImgH + 20 : 0
  const MAX = shownEvents.length ? 8 : 12
  const entries = timedAll.slice(0, MAX)
  const entriesTop = evTop + (shownEvents.length ? evH + GAP : 0)
  const empty = entries.length === 0 && shownEvents.length === 0
  const overflow = timedAll.length - entries.length
  const rows = Math.ceil(entries.length / 2)
  const colW = (INNER_W - GAP) / 2
  const availE = 1084 - 96 - GAP - entriesTop
  const rowH = Math.min(150, Math.max(90, (availE - Math.max(0, rows - 1) * GAP) / Math.max(1, rows)))
  const panelsBottom = empty ? entriesTop + 168 : entriesTop + rows * rowH + Math.max(0, rows - 1) * GAP
  const closeY = panelsBottom + GAP
  const closeH = empty ? 96 : Math.max(84, Math.min(210, PAGE_H - 40 - closeY))

  const sceneH = row1H - 24
  const sceneW = (sceneH * 200) / 120
  const sceneX = M + 8 + (SCENE_W - 16 - sceneW) / 2
  const sceneY = y0 + 12

  const summaryLines = wrapText(diary.summary, 16, 3)
  const first = diary.entries[0]?.start ?? ''
  const last = diary.entries[diary.entries.length - 1]?.end || diary.entries[diary.entries.length - 1]?.start || ''

  const ix = M + SCENE_W + GAP
  let iy = y0 + 18

  return (
    <svg ref={ref} viewBox={`0 0 ${PAGE_W} ${PAGE_H}`} width="100%" xmlns="http://www.w3.org/2000/svg">
      <PaperDefs t={t} />
      <rect width={PAGE_W} height={PAGE_H} fill={t.paper} />
      <rect width={PAGE_W} height={PAGE_H} fill="url(#dots)" />
      <PageFrame t={t} />

      {/* 页眉 */}
      <text x={M} y="58" fontSize="10" letterSpacing="7" fill={t.soft} fontFamily={t.fontBody}>
        {d.year} · 一日一页
      </text>
      <text x={M - 2} y="108" fontSize="40" fontWeight="600" fill={t.ink} fontFamily={t.fontTitle}>
        {d.month}月{d.day}日
      </text>
      <text x={M} y="130" fontSize="11" letterSpacing="1" fill={t.soft} fontFamily={t.fontBody}>
        {[d.weekday, profile.org].filter(Boolean).join(' · ')}
      </text>
      <AssetGlyph id={`weather-${kind}`} t={t} x={640} y={28} w={64} h={64} />
      {weather ? (
        <text x={PAGE_W - M} y="112" fontSize="12" textAnchor="end" fill={t.ink2} fontFamily={t.fontBody}>
          {Number.isFinite(weather.low) && Number.isFinite(weather.high) ? `${weather.low}° — ${weather.high}°` : ''}
        </text>
      ) : null}

      {/* 主场景格 */}
      <rect x={M} y={y0} width={SCENE_W} height={row1H} fill={t.white} stroke={t.ink} strokeWidth="2.2" />
      <SceneBlock
        x={M + 8}
        y={y0 + 8}
        w={SCENE_W - 16}
        h={row1H - 16}
        t={t}
        kind={kind}
        indoor={isIndoorScene(sceneId)}
        bare
        scene={
          <g clipPath="url(#heroClipC)">
            <clipPath id="heroClipC">
              <rect x={M + 8} y={y0 + 8} width={SCENE_W - 16} height={row1H - 16} />
            </clipPath>
            <g data-adj="hero" transform={`translate(${M + 8 + (SCENE_W - 16) / 2 + hDx} ${y0 + 8 + (row1H - 16) / 2 + hDy}) rotate(${hRot}) scale(${hScale}) translate(${-(M + 8 + (SCENE_W - 16) / 2)} ${-(y0 + 8 + (row1H - 16) / 2)})`}>
              {heroOverride ? (
                <image href={heroOverride} x={M + 8} y={y0 + 8} width={SCENE_W - 16} height={row1H - 16} preserveAspectRatio="xMidYMid meet" />
              ) : (
                <AssetGlyph id={sceneId} t={t} x={M + 8} y={y0 + 8} w={SCENE_W - 16} h={row1H - 16} cover />
              )}
            </g>
          </g>
        }
      />
      <text x={M + 16} y={y0 + row1H - 16} fontSize="12" letterSpacing="2" fill={t.ink2} fontFamily={t.fontBody}>
        {sceneDef ? `今日场景 · ${sceneDef.label}` : '今天'}
      </text>

      {/* 信息格 */}
      <rect x={ix} y={y0} width={INFO_W} height={row1H} fill={t.white} stroke={t.ink} strokeWidth="2.2" />
      <text x={ix + 14} y={iy} fontSize="9.5" letterSpacing="2.5" fill={t.soft} fontFamily={t.fontBody}>
        天气
      </text>
      <AssetGlyph id={`weather-${kind}`} t={t} x={ix + 14} y={iy + 8} w={36} h={36} />
      <text x={ix + 58} y={iy + 26} fontSize="14" fill={t.ink} fontFamily={t.fontTitle}>
        {weather?.text ?? '未记'}
      </text>
      <text x={ix + 58} y={iy + 42} fontSize="10" fill={t.soft} fontFamily={t.fontBody}>
        {weather ? `${weather.low}° ~ ${weather.high}°` : ''}
      </text>

      <Rule x1={ix + 14} x2={ix + INFO_W - 14} y={iy + 58} color={t.ink} dash="2 4" />
      <text x={ix + 14} y={iy + 78} fontSize="10.5" fill={t.ink2} fontFamily={t.fontBody}>
        共 {diary.entries.length} 段
      </text>
      <text x={ix + 14} y={iy + 96} fontSize="10" fill={t.soft} fontFamily={t.fontBody}>
        {first} — {last}
      </text>

      <Rule x1={ix + 14} x2={ix + INFO_W - 14} y={iy + 112} color={t.ink} dash="2 4" />
      <text x={ix + 14} y={iy + 132} fontSize="9.5" letterSpacing="2.5" fill={t.soft} fontFamily={t.fontBody}>
        今日一句
      </text>
      {summaryLines.length ? (
        summaryLines.map((l, i) => (
          <text key={i} x={ix + 14} y={iy + 152 + i * 18} fontSize="11" fill={t.ink} fontFamily={t.fontHand}>
            {l}
          </text>
        ))
      ) : (
        <text x={ix + 14} y={iy + 152} fontSize="10.5" fill={t.soft} fontFamily={t.fontBody}>
          这一页还没写字
        </text>
      )}

      {/* 事件格：没有时间的条目，给整幅插画 */}
      {shownEvents.map((e, i) => {
        const x = M + i * (evW + evGap)
        const sc = resolveEventScene(e, customs)
        const imgW = evW - 18
        return (
          <g key={e.id}>
            <rect x={x} y={evTop} width={evW} height={evH} fill={t.white} stroke={t.ink} strokeWidth="2" />
            <rect x={x + 9} y={evTop + 7} width={imgW} height={evImgH} fill={t.paper} />
            <AssetGlyph id={sc.id} custom={sc.custom} t={t} x={x + 9} y={evTop + 7} w={imgW} h={evImgH} />
            <text x={x + 9} y={evTop + evImgH + 20} fontSize="12" fontWeight="500" fill={t.ink} fontFamily={t.fontBody}>
              {e.title.length > 13 ? e.title.slice(0, 13) + '…' : e.title}
            </text>
            <text x={x + evW - 9} y={evTop + evImgH + 20} fontSize="8.5" textAnchor="end" fill={t.accent} fontFamily={t.fontBody} letterSpacing="1">
              事件
            </text>
          </g>
        )
      })}

      {/* 空日提示 */}
      {empty ? (
        <g>
          <rect x={M} y={entriesTop} width={INNER_W} height={168} fill={t.white} stroke={t.ink} strokeWidth="2.2" strokeDasharray="6 5" />
          <text x={INNER_W / 2 + M} y={entriesTop + 76} fontSize="16" textAnchor="middle" fill={t.soft} fontFamily={t.fontTitle}>
            这一天还是空的
          </text>
          <text x={INNER_W / 2 + M} y={entriesTop + 104} fontSize={11.5 * typeScale} textAnchor="middle" fill={t.soft} fontFamily={t.fontBody}>
            去「记录」写两笔，这里就会按时间和场景画出来。
          </text>
        </g>
      ) : null}

      {/* 分格 */}
      {entries.map((e, i) => {
        const lastOdd = entries.length % 2 === 1 && i === entries.length - 1
        const col = i % 2
        const row = Math.floor(i / 2)
        const x = lastOdd ? M : M + col * (colW + GAP)
        const w = lastOdd ? INNER_W : colW
        const yy = entriesTop + row * (rowH + GAP)
        const a = resolveEntryAsset(e, customs)
        const titleLines = wrapText(e.title, Math.floor((w - 34) / 14), lastOdd ? 1 : 2)
        const meta = entryMeta(e)
        return (
          <g key={e.id}>
            <rect x={x} y={yy} width={w} height={rowH} fill={t.white} stroke={t.ink} strokeWidth="2.2" />
            <AssetGlyph id={a.id} custom={a.custom} t={t} x={x + 14} y={yy + 12} w={46} h={46} />
            <text x={x + w - 12} y={yy + 24} fontSize="10" textAnchor="end" fill={t.soft} fontFamily={t.fontBody}>
              {String(i + 1).padStart(2, '0')}
            </text>
            <text x={x + 68} y={yy + 26} fontSize="12" fill={t.accent} fontFamily={t.fontBody} letterSpacing="0.5">
              {e.start}
              {e.end ? ` — ${e.end}` : ''}
            </text>
            <text x={x + 68} y={yy + 44} fontSize="10" fill={t.soft} fontFamily={t.fontBody}>
              {e.type}
            </text>
            {titleLines.map((l, li) => (
              <text key={li} x={x + 16} y={yy + 66 + li * 18} fontSize={rowH >= 120 ? 14 : 13} fontWeight="500" fill={t.ink} fontFamily={t.fontBody}>
                {l}
              </text>
            ))}
            {e.note && rowH >= 120 && !lastOdd ? (
              <text x={x + 16} y={yy + rowH - 28} fontSize="9.5" fill={t.ink2} opacity="0.85" fontFamily={t.fontBody}>
                {e.note.length > 24 ? e.note.slice(0, 24) + '…' : e.note}
              </text>
            ) : null}
            {meta ? (
              <text x={x + 16} y={yy + rowH - 11} fontSize="9.5" fill={t.soft} fontFamily={t.fontBody}>
                {meta.length > (lastOdd ? 60 : 28) ? meta.slice(0, lastOdd ? 60 : 28) + '…' : meta}
              </text>
            ) : null}
          </g>
        )
      })}

      {/* 收尾格 */}
      <rect x={M} y={closeY} width={INNER_W} height={closeH} fill={t.white} stroke={t.ink} strokeWidth="2.2" />
      {moodDef ? <AssetGlyph id={moodDef.id} t={t} x={M + 16} y={closeY + 22} w={44} h={44} /> : null}
      <text x={M + 70} y={closeY + 30} fontSize="9.5" letterSpacing="2.5" fill={t.soft} fontFamily={t.fontBody}>
        今日心情
      </text>
      <text x={M + 70} y={closeY + 52} fontSize="17" fill={t.ink} fontFamily={t.fontTitle}>
        {mood.label}
      </text>
      {Array.from({ length: 5 }).map((_, i) => (
        <circle
          key={i}
          cx={M + 72 + i * 12}
          cy={closeY + 64}
          r="2.6"
          fill={i < diary.moodScore ? t.accent : 'none'}
          stroke={t.accent}
          strokeWidth="1"
          opacity={i < diary.moodScore ? 0.9 : 0.35}
        />
      ))}
      <text x={M + 168} y={closeY + 34} fontSize="9.5" letterSpacing="2.5" fill={t.soft} fontFamily={t.fontBody}>
        想吃 / 想做
      </text>
      {wrapText(diary.wants, 30, 2).map((l, i) => (
        <text key={i} x={M + 168} y={closeY + 54 + i * 18} fontSize={11.5 * typeScale} fill={t.ink2} fontFamily={t.fontBody}>
          {l}
        </text>
      ))}
      {!diary.wants ? (
        <text x={M + 168} y={closeY + 54} fontSize="11" fill={t.soft} fontFamily={t.fontBody}>
          留白也很好
        </text>
      ) : null}
      <text x={M + 168} y={closeY + closeH - 14} fontSize="9.5" fill={t.soft} fontFamily={t.fontBody}>
        {[d.ymd, profile.name ? `— ${profile.name}` : '', overflow > 0 ? `另有 ${overflow} 段未画` : ''].filter(Boolean).join('　')}
      </text>
      <Seal x={PAGE_W - M - 52} y={closeY + closeH / 2 - 23} t={t} text="日记" />
    </svg>
  )
})
