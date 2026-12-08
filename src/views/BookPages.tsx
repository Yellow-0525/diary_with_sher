import { forwardRef, type ReactNode } from 'react'
import type { Theme } from '../art/theme'
import { MOODS } from '../data/catalog'
import { dateParts, wrapText } from '../lib/text'

import { PAGE_H, PAGE_W, PaperDefs, Rule, Seal } from './parts'
import type { AlbumPage, Diary, Profile } from '../types'
import { PageFrame } from './frame'
import { autoFill } from '../lib/photoLayout'

export type PhotoMap = Record<string, string>

/** 长文排版：按段落折行，返回可直接绘制的一行行 */
export function flowText(text: string, charsPerLine = 49, maxLines = 28): string[] {
  const out: string[] = []
  for (const para of (text || '').split(/\n+/)) {
    const t = para.trim()
    if (!t) continue
    let rest = '\u3000\u3000' + t
    while (rest.length > 0 && out.length < maxLines) {
      let line = rest.slice(0, charsPerLine)
      rest = rest.slice(charsPerLine)
      // 行首禁则：句号逗号等不能落在下一行开头，挪回本行
      const lead = /^[。，、；：！？）」』…》]/.exec(rest)
      if (lead) {
        line += lead[0]
        rest = rest.slice(1)
      }
      out.push(line)
    }
    if (out.length < maxLines) out.push('')
    if (out.length >= maxLines) break
  }
  while (out.length && out[out.length - 1] === '') out.pop()
  return out.slice(0, maxLines)
}

const M = 56
const INNER = PAGE_W - M * 2

/** 封面 */
export const CoverPage = forwardRef<SVGSVGElement, { diary: Diary; profile: Profile; theme: Theme; art: ReactNode; total: number }>(
  function CoverPage({ diary, profile, theme: t, art, total }, ref) {
    const d = dateParts(diary.date)
    const mood = MOODS.find((m) => m.key === diary.mood)
    return (
      <svg ref={ref} viewBox={`0 0 ${PAGE_W} ${PAGE_H}`} width="100%" xmlns="http://www.w3.org/2000/svg">
        <PaperDefs t={t} />
        <rect width={PAGE_W} height={PAGE_H} fill={t.paper} />
        <rect width={PAGE_W} height={PAGE_H} fill="url(#dots)" />
        <PageFrame t={t} />

        <text x={PAGE_W / 2} y="86" fontSize="11" textAnchor="middle" letterSpacing="10" fill={t.soft} fontFamily={t.fontBody}>
          一 日 一 页
        </text>

        <g clipPath="url(#coverArt)">
          <defs>
            <clipPath id="coverArt">
              <rect x={M} y={112} width={INNER} height="470" rx="3" />
            </clipPath>
          </defs>
          <g transform={`translate(${M} 112) scale(${INNER / 682} ${470 / 490})`}>{art}</g>
        </g>
        <rect x={M} y={112} width={INNER} height={470} rx="3" fill="none" stroke={t.ink} strokeWidth="1.2" opacity="0.5" />

        <text x={PAGE_W / 2} y="672" fontSize="40" textAnchor="middle" fontWeight="600" fill={t.ink} fontFamily={t.fontTitle} letterSpacing="4">
          {d.month} 月 {d.day} 日
        </text>
        <text x={PAGE_W / 2} y="706" fontSize="13" textAnchor="middle" letterSpacing="6" fill={t.accent} fontFamily={t.fontBody}>
          {d.year} · {d.weekday}
        </text>
        <Rule x1={PAGE_W / 2 - 90} x2={PAGE_W / 2 + 90} y={730} color={t.ink} />
        <text x={PAGE_W / 2} y="760" fontSize="15" textAnchor="middle" fill={t.ink2} fontFamily={t.fontBody}>
          {[profile.name, profile.org].filter(Boolean).join(' · ')}
        </text>

        {diary.summary ? (
          <text x={PAGE_W / 2} y="812" fontSize="14" textAnchor="middle" fill={t.soft} fontFamily={t.fontHand}>
            {diary.summary.length > 26 ? diary.summary.slice(0, 26) + '…' : diary.summary}
          </text>
        ) : null}

        <text x={PAGE_W / 2} y="880" fontSize="11" textAnchor="middle" letterSpacing="3" fill={t.soft} fontFamily={t.fontBody}>
          {mood ? `今日心情 · ${mood.label}` : ''}
        </text>

        <Rule x1={M + 60} x2={PAGE_W - M - 60} y={960} color={t.ink} />
        <text x={PAGE_W / 2} y="992" fontSize="10" letterSpacing="4" fill={t.soft} fontFamily={t.fontBody} textAnchor="middle">
          共 {total} 页 · {d.ymd}
        </text>
        <Seal x={PAGE_W - M - 46} y={1010} t={t} text="日记" />
      </svg>
    )
  },
)

/** 相册页 */
export const AlbumPageView = forwardRef<
  SVGSVGElement,
  { page: AlbumPage; theme: Theme; photos: PhotoMap; date: string; moodScore?: number; interactive?: boolean }
>(
  function AlbumPageView({ page, theme: t, photos, date, moodScore = 3, interactive = false }, ref) {
    const d = dateParts(date)
    // 只有一张照片时，不管选了哪种排版都按大图放，避免半页空白
    const isDay = page.kind === 'day' || page.kind === 'ootd' || page.kind === 'stats'
    const layout = page.photos.length <= 1 ? 'one' : page.layout

    const cs = page.captionScale ?? 1
    const cap = (ph: AlbumPage['photos'][number], x: number, y: number, w: number, opts: { titleSize?: number } = {}) => {
      const tx = x + w / 2
      const titleSize = (opts.titleSize ?? 13) * cs
      const bodySize = 10.5 * cs
      const lines = wrapText(ph.caption, Math.max(4, Math.floor(w / (11 * cs))), 2)
      const titleMax = Math.max(6, Math.floor(w / (titleSize * 0.95)))
      return (
        <g key={`cap-${ph.id}`}>
          {ph.title ? (
            <text x={tx} y={y} fontSize={titleSize} fontWeight="600" fill={t.ink} fontFamily={t.fontTitle} textAnchor="middle">
              {ph.title.length > titleMax ? ph.title.slice(0, titleMax) + '…' : ph.title}
            </text>
          ) : null}
          {lines.map((l, i) => (
            <text key={i} x={tx} y={y + titleSize * 1.4 + i * bodySize * 1.45} fontSize={bodySize} fill={t.ink2} fontFamily={t.fontBody} textAnchor="middle">
              {l}
            </text>
          ))}
        </g>
      )
    }

    const pic = (ph: AlbumPage['photos'][number], x: number, y: number, w: number, h: number, radius = 3) => (
      <g key={ph.id}>
        <clipPath id={`clip-${ph.id}`}>
          <rect x={x} y={y} width={w} height={h} rx={radius} />
        </clipPath>
        <rect x={x} y={y} width={w} height={h} rx={radius} fill={t.paperDeep} opacity="0.6" />
        {photos[ph.photoId] ? (
          <image href={photos[ph.photoId]} x={x} y={y} width={w} height={h} preserveAspectRatio="xMidYMid meet" clipPath={`url(#clip-${ph.id})`} />
        ) : null}
        <rect x={x} y={y} width={w} height={h} rx={radius} fill="none" stroke={t.ink} strokeWidth="1" opacity="0.35" />
      </g>
    )

    return (
      <svg ref={ref} viewBox={`0 0 ${PAGE_W} ${PAGE_H}`} width="100%" xmlns="http://www.w3.org/2000/svg">
        <PaperDefs t={t} />
        <rect width={PAGE_W} height={PAGE_H} fill={t.paper} />
        <rect width={PAGE_W} height={PAGE_H} fill="url(#dots)" />
        <PageFrame t={t} />

        <text x={M} y="86" fontSize="11" letterSpacing="7" fill={t.soft} fontFamily={t.fontBody}>
          {d.year} · {isDay ? '今日' : page.kind === 'text' ? '长文' : '相册'}
        </text>
        <text x={M - 2} y="128" fontSize="30" fontWeight="600" fill={t.ink} fontFamily={t.fontTitle}>
          {page.title || (isDay ? '今日穿搭' : page.kind === 'text' ? '这一天' : '这一天的照片')}
        </text>
        <text x={M} y="152" fontSize="11.5" fill={t.soft} fontFamily={t.fontBody}>
          {d.short} · {d.weekday}
        </text>
        <Rule x1={M} x2={PAGE_W - M} y={172} color={t.ink} />

        {page.kind === 'text' ? (
      <g>
        {flowText(
          page.text ?? '',
          Math.floor(600 / (page.textSize ?? 12)),
          Math.max(10, Math.floor(540 / ((page.textSize ?? 12) * 1.9))),
        ).map((line, i) =>
          line ? (
            <text
              key={i}
              x={M}
              y={214 + i * ((page.textSize ?? 12) * 1.9)}
              fontSize={page.textSize ?? 12}
              fill={t.ink2}
              fontFamily={page.textFamily === 'sans' ? t.fontBody : page.textFamily === 'hand' ? t.fontHand : t.fontTitle}
              letterSpacing="0.3"
            >
              {line}
            </text>
          ) : null,
        )}
      </g>
    ) : null}

    {isDay ? (
      <g>
        {/* 左：竖版照片 */}
        {page.photos[0] ? (
          pic(page.photos[0], M, 190, 356, 534, 2)
        ) : (
          <g>
            <rect x={M} y={190} width={356} height={534} rx="2" fill={t.paperDeep} />
            <text x={M + 178} y={470} fontSize="13" textAnchor="middle" fill={t.soft} fontFamily={t.fontBody}>
              上传一张竖图
            </text>
            <text x={M + 178} y={494} fontSize="10.5" textAnchor="middle" fill={t.soft} fontFamily={t.fontBody}>
              9:16 或 2:3
            </text>
          </g>
        )}

        {/* 右栏 */}
        <text x={444} y={214} fontSize="18" fontWeight="600" fill={t.ink} fontFamily={t.fontTitle}>
          {page.photos[0]?.title || '今天的这一身'}
        </text>
        {page.photos[0]?.caption ? (
          wrapText(page.photos[0].caption, 13, 3).map((line, i) => (
            <text key={i} x={444} y={242 + i * 16} fontSize="10.5" fill={t.ink2} fontFamily={t.fontBody}>
              {line}
            </text>
          ))
        ) : (
          <text x={444} y={242} fontSize="10.5" fill={t.soft} fontFamily={t.fontBody}>
            在下面写上今天穿了什么
          </text>
        )}

        <Rule x1={444} x2={PAGE_W - M} y={300} color={t.ink} />

        {/* 三项数据 */}
        {[
          { label: '步数', value: page.stats?.steps, unit: '步' },
          { label: '睡眠', value: page.stats?.sleep, unit: '小时' },
          { label: '运动', value: page.stats?.exercise, unit: '分钟' },
        ].map((st, i) => {
          const y = 342 + i * 128
          return (
            <g key={st.label}>
              <text x={444} y={y} fontSize="11" letterSpacing="4" fill={t.soft} fontFamily={t.fontBody}>
                {st.label}
              </text>
              {st.value != null ? (
                <>
                  <text x={444} y={y + 46} fontSize="40" fontWeight="600" fill={t.ink} fontFamily={t.fontTitle}>
                    {st.value}
                  </text>
                  <text x={444 + String(st.value).length * 25 + 8} y={y + 46} fontSize="12" fill={t.soft} fontFamily={t.fontBody}>
                    {st.unit}
                  </text>
                </>
              ) : (
                <text x={444} y={y + 38} fontSize="13" fill={t.soft} fontFamily={t.fontBody}>
                  还没填
                </text>
              )}
              <Rule x1={444} x2={PAGE_W - M} y={y + 64} color={t.ink} />
            </g>
          )
        })}


        {/* 雷达图 */}
        {(() => {
          const sc = page.scores ?? {}
          const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
          const dims = [
            { name: '睡眠', v: page.stats?.sleep != null ? clamp01((page.stats.sleep - 4) / 4.5) : null },
            { name: '步数', v: page.stats?.steps != null ? clamp01(page.stats.steps / 12000) : null },
            { name: '情绪', v: clamp01(moodScore / 5) },
            { name: '能量', v: sc.energy != null ? clamp01(sc.energy / 5) : null },
            { name: '运动', v: page.stats?.exercise != null ? clamp01(page.stats.exercise / 60) : null },
            { name: '口味', v: sc.taste != null ? clamp01(sc.taste / 5) : null },
            { name: '穿搭', v: sc.ootd != null ? clamp01(sc.ootd / 5) : null },
            { name: '工作量', v: sc.workload != null ? clamp01(sc.workload / 5) : null },
          ]
          const cx = 397
          const cy = 866
          const R = 90
          const pt = (i: number, k: number) => {
            const a = ((-90 + i * 45) * Math.PI) / 180
            return [cx + Math.cos(a) * R * k, cy + Math.sin(a) * R * k] as const
          }
          const ring = (k: number) => dims.map((_, i) => pt(i, k)).map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ') + 'Z'
          const poly = dims.map((d, i) => pt(i, d.v ?? 0)).map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ') + 'Z'
          const filled = dims.filter((d) => d.v != null)
          const score = filled.length ? filled.reduce((a, d) => a + (d.v ?? 0), 0) / filled.length : null
          return (
            <g>
              <defs>
                <radialGradient id="radarFill" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor={t.accent} stopOpacity="0.34" />
                  <stop offset="70%" stopColor={t.accent} stopOpacity="0.18" />
                  <stop offset="100%" stopColor={t.accent2 ?? t.accent} stopOpacity="0.1" />
                </radialGradient>
              </defs>
              <text x={M} y={744} fontSize="10" letterSpacing="6" fill={t.soft} fontFamily={t.fontBody}>
                TODAY SCORE
              </text>
              {[0.33, 0.66, 1].map((k) => (
                <path key={k} d={ring(k)} fill="none" stroke={t.ink} strokeWidth="0.5" opacity={k === 1 ? 0.28 : 0.14} />
              ))}
              {dims.map((_, i) => {
                const [x, y] = pt(i, 1)
                return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke={t.ink} strokeWidth="0.5" opacity="0.16" />
              })}
              <path d={poly} fill="url(#radarFill)" stroke={t.accent} strokeWidth="1.5" strokeLinejoin="round" opacity="0.95" />
              {dims.map((d, i) => {
                if (d.v == null) return null
                const [x, y] = pt(i, d.v)
                return <circle key={i} cx={x} cy={y} r="2.2" fill={t.accent} />
              })}
              {dims.map((d, i) => {
                const [x, y] = pt(i, 1.26)
                const anchor = Math.abs(x - cx) < 6 ? 'middle' : x > cx ? 'start' : 'end'
                return (
                  <text key={i} x={x} y={y + 3} fontSize="9.5" textAnchor={anchor} fill={d.v == null ? t.soft : t.ink2} fontFamily={t.fontBody}>
                    {d.name}
                    {d.v == null ? ' ·' : ` ${(d.v * 5).toFixed(1)}`}
                  </text>
                )
              })}
              {score != null ? (
                <text x={cx} y={cy + 4} fontSize="19" fontWeight="600" textAnchor="middle" fill={t.ink} fontFamily={t.fontTitle} opacity="0.9">
                  {(score * 5).toFixed(1)}
                </text>
              ) : (
                <text x={cx} y={cy + 4} fontSize="11" textAnchor="middle" fill={t.soft} fontFamily={t.fontBody}>
                  填几项就有了
                </text>
              )}
            </g>
          )
        })()}

        {/* 底部一句话 */}
        {page.photos[0] ? (
          <text x={M} y={768} fontSize="10" fill={t.soft} fontFamily={t.fontBody}>
            {d.short} · 今日记录
          </text>
        ) : null}
      </g>
    ) : null}

    {page.kind === 'album' && layout === 'one' && page.photos[0] ? (
          <g>
            {pic(page.photos[0], M, 196, INNER, 470)}
            {cap(page.photos[0], M, 704, INNER, { titleSize: 16 })}
          </g>
        ) : null}

        {page.kind === 'album' && layout === 'two' && page.photos.slice(0, 2).map((ph, i) => {
          const w = (INNER - 16) / 2
          const x = M + i * (w + 16)
          return (
            <g key={ph.id}>
              {pic(ph, x, 196, w, 460)}
              {cap(ph, x, 684, w)}
            </g>
          )
        })}

        {page.kind === 'album' && layout === 'four' && page.photos.slice(0, 4).map((ph, i) => {
          const w = (INNER - 16) / 2
          const h = 300
          const x = M + (i % 2) * (w + 16)
          const y = 196 + Math.floor(i / 2) * (h + 74)
          return (
            <g key={ph.id}>
              {pic(ph, x, y, w, h)}
              {cap(ph, x, y + h + 26, w, { titleSize: 12 })}
            </g>
          )
        })}

        {page.kind === 'album' && layout === 'film' && page.photos.slice(0, 3).map((ph, i) => {
          const w = (INNER - 24) / 3
          const x = M + i * (w + 12)
          return (
            <g key={ph.id}>
              <rect x={x - 8} y={210} width={w + 16} height={w * 1.05 + 58} fill={t.white} stroke={t.ink} strokeWidth="1" opacity="0.9" />
              {pic(ph, x, 220, w, w * 1.05)}
              {cap(ph, x, 220 + w * 1.05 + 26, w, { titleSize: 12 })}
            </g>
          )
        })}

        {page.kind === 'album' && layout === 'free'
      ? (() => {
          const ratios = page.photos.map((p) => p.ratio ?? 1.4)
          const auto = autoFill(page.photos.length, ratios, 0)
          return page.photos.slice(0, 24).map((ph, i) => {
            const pos = ph.pos ?? auto[i]
            if (!pos) return null
            return (
              <g key={ph.id} transform={`rotate(${pos.rot} ${pos.x + pos.w / 2} ${pos.y + pos.h / 2})`} data-photo={ph.id}>
                {pic(ph, pos.x, pos.y, pos.w, pos.h, 3)}
                {interactive
                  ? [
                      ['nw', pos.x, pos.y],
                      ['ne', pos.x + pos.w, pos.y],
                      ['sw', pos.x, pos.y + pos.h],
                      ['se', pos.x + pos.w, pos.y + pos.h],
                    ].map(([c, hx, hy]) => (
                      <g key={c as string} data-handle={`${ph.id}:${c}`} style={{ cursor: 'nwse-resize' }}>
                        <circle cx={hx as number} cy={hy as number} r="9" fill={t.paper} opacity="0.85" />
                        <circle cx={hx as number} cy={hy as number} r="6" fill={t.white} stroke={t.accent} strokeWidth="1.6" />
                      </g>
                    ))
                  : null}
                {ph.title ? (
                  <text x={pos.x + pos.w / 2} y={pos.y + pos.h + 15} fontSize="11" textAnchor="middle" fill={t.ink} fontFamily={t.fontBody}>
                    {ph.title}
                  </text>
                ) : null}
              </g>
            )
          })
        })()
      : null}

    {page.kind === 'album' && layout === 'six' ? page.photos.slice(0, 6).map((ph, i) => {
      const w = (INNER - 14) / 2
      const h = 214
      const x = M + (i % 2) * (w + 14)
      const y = 190 + Math.floor(i / 2) * (h + 46)
      return (
        <g key={ph.id}>
          {pic(ph, x, y, w, h)}
          {ph.title ? <text x={x} y={y + h + 18} fontSize="12" fill={t.ink} fontFamily={t.fontBody}>{ph.title.slice(0, 16)}</text> : null}
          {ph.caption ? <text x={x} y={y + h + 33} fontSize="10" fill={t.soft} fontFamily={t.fontBody}>{ph.caption.slice(0, Math.floor(w / 10))}</text> : null}
        </g>
      )
    }) : null}

    {page.kind === 'album' && layout === 'nine' ? page.photos.slice(0, 9).map((ph, i) => {
      const w = (INNER - 24) / 3
      const h = w
      const x = M + (i % 3) * (w + 12)
      const y = 186 + Math.floor(i / 3) * (h + 54)
      return (
        <g key={ph.id}>
          {pic(ph, x, y, w, h, 2)}
          {ph.title ? <text x={x} y={y + h + 16} fontSize="11" fill={t.ink} fontFamily={t.fontBody}>{ph.title.slice(0, 10)}</text> : null}
          {ph.caption ? <text x={x} y={y + h + 30} fontSize="9" fill={t.soft} fontFamily={t.fontBody}>{ph.caption.slice(0, Math.floor(w / 8))}</text> : null}
        </g>
      )
    }) : null}

    {!page.photos.length && page.kind === 'album' ? (
          <text x={PAGE_W / 2} y="520" fontSize="14" textAnchor="middle" fill={t.soft} fontFamily={t.fontBody}>
            这一页还没有照片
          </text>
        ) : null}

        <Rule x1={M} x2={PAGE_W - M} y={1048} color={t.ink} />
        <text x={M} y="1074" fontSize="10" letterSpacing="3" fill={t.soft} fontFamily={t.fontBody}>
          一日一页 · {d.ymd}
        </text>
      </svg>
    )
  },
)

/** 封底 */
export const BackCoverPage = forwardRef<SVGSVGElement, { profile: Profile; theme: Theme; count: number; total: number }>(
  function BackCoverPage({ profile, theme: t, count, total }, ref) {
    return (
      <svg ref={ref} viewBox={`0 0 ${PAGE_W} ${PAGE_H}`} width="100%" xmlns="http://www.w3.org/2000/svg">
        <PaperDefs t={t} />
        <rect width={PAGE_W} height={PAGE_H} fill={t.paper} />
        <rect width={PAGE_W} height={PAGE_H} fill="url(#dots)" />
        <PageFrame t={t} />
        <g opacity="0.9">
          <circle cx={PAGE_W / 2} cy={430} r="86" fill="none" stroke={t.accent} strokeWidth="1.4" opacity="0.5" />
          <circle cx={PAGE_W / 2} cy={430} r="72" fill="none" stroke={t.accent} strokeWidth="0.8" opacity="0.35" />
          <text x={PAGE_W / 2} y="446" fontSize="42" textAnchor="middle" fill={t.accent} fontFamily={t.fontTitle} letterSpacing="6">
            日记
          </text>
        </g>
        <text x={PAGE_W / 2} y="560" fontSize="14" textAnchor="middle" letterSpacing="4" fill={t.ink2} fontFamily={t.fontBody}>
          {profile.name || '我'} · 一日一页
        </text>
        <text x={PAGE_W / 2} y="592" fontSize="11" textAnchor="middle" letterSpacing="2" fill={t.soft} fontFamily={t.fontBody}>
          第 {total} 页 · 共 {count} 篇日记
        </text>
      </svg>
    )
  },
)
