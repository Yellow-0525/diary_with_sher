import { forwardRef } from 'react'
import type { CustomAsset } from '../art/registry'
import { AssetGlyph, getAsset, isIndoorScene, pickScene } from '../art/registry'
import type { Theme } from '../art/theme'
import { MOODS, weatherKindOf } from '../data/catalog'
import { entryMeta, resolveEntryAsset, resolveEventScene, resolveFoodAsset } from '../lib/resolve'
import { dateParts, wrapFit, wrapText } from '../lib/text'
import { sortByStart } from '../lib/time'
import type { Diary, Profile } from '../types'
import { PAGE_H, PAGE_W, PaperDefs, Rule, SceneBlock, Seal } from './parts'
import { PageFrame } from './frame'

type Props = { diary: Diary; profile: Profile; theme: Theme; customs: CustomAsset[]; heroScene?: string; heroOverride?: string; typeScale?: number; hideBlocks?: string[]; content?: { summary?: string; wants?: string; mood?: string; moodScore?: number; heroTitle?: string; sideOffsets?: { dx?: Record<string, number>; dy?: Record<string, number> } } }

const TL_GAP = 28
const TL_BOTTOM = 1020
const SIDE_X = 516 // 默认值，可被 diary.side.x 覆盖
const SIDE_W = 182
const MAX_EVENTS = 4

export const TimelinePage = forwardRef<SVGSVGElement, Props>(function TimelinePage({ diary, profile, theme: t, customs, heroScene, heroOverride, typeScale = 1, hideBlocks, content }, ref) {
  const d = dateParts(diary.date)
  const weather = diary.weather
  const kind = weather ? weatherKindOf(weather.text, weather.code) : 'cloudy'
  const sceneId = heroScene || pickScene(diary.entries)
  const sceneDef = getAsset(sceneId)
  const mood = MOODS.find((m) => m.key === diary.mood) ?? MOODS[1]
  const moodDef = getAsset(mood.asset)

  const heroY = 202
  const heroW = 430
  const heroH = 242
  const heroX = 56
  const titleX = heroX + heroW + 18
  const titleW = 738 - titleX
  const sceneH = heroH - 30
  const sceneW = (sceneH * 200) / 120
  const sceneX = heroX + (heroW - sceneW) / 2
  const sceneY = heroY + 12

  // 没有时间的条目 → 事件卡片
  const events = diary.entries.filter((e) => !e.start)
  const shownEvents = events.slice(0, MAX_EVENTS)
  const evOverflow = events.length - shownEvents.length
  const bandY = heroY + heroH + 14
  const cardGap = 10
  const cardW = shownEvents.length ? Math.min(222, (682 - (shownEvents.length - 1) * cardGap) / shownEvents.length) : 0
  const clampN = (v: number | undefined, d: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v ?? d))
  const noteMax = Math.max(6, Math.floor((cardW - 20) / 9.6))
  const evGeo = shownEvents.map((e) => {
    const a = e.artAdjust ?? {}
    const scale = clampN(a.scale, 1, 0.6, 1.8)
    const imgH = (cardW - 18) * 0.55 * scale
    const noteFit = wrapFit(e.note ?? '', (cardW - 18) - 6, 2, 9.5)
    return {
      e,
      scale,
      imgH,
      rot: clampN(a.rot, 0, -30, 30),
      dx: clampN(a.dx, 0, -80, 80),
      dy: clampN(a.dy, 0, -80, 80),
      noteFit,
      h: 10 + imgH + 24 + noteFit.lines.length * 13,
    }
  })
  const cardH = evGeo.length ? Math.max(...evGeo.map((g) => g.h)) : 0
  const bandH = shownEvents.length ? cardH + 10 : 0

  const ha = diary.heroAdjust ?? {}
  const hScale = clampN(ha.scale, 1, 0.6, 2)
  const hRot = clampN(ha.rot, 0, -30, 30)
  const hDx = clampN(ha.dx, 0, -120, 120)
  const hDy = clampN(ha.dy, 0, -120, 120)
  const hcx = heroX + heroW / 2
  const hcy = heroY + heroH / 2

  const tlTop = bandY + 14 + bandH

  const allFoods: string[] = []
  for (const e of diary.entries) {
    if (e.type === '吃饭') for (const f of e.foods) if (!allFoods.includes(f)) allFoods.push(f)
  }
  const foods = allFoods.slice(0, bandH > 0 ? 3 : 4)
  const foodsMore = allFoods.length - foods.length

  const timed = sortByStart(diary.entries.filter((e) => e.start))
  const avail = TL_BOTTOM - tlTop
  const MAXROWS = 15
  const fitRows = Math.max(3, Math.floor(avail / 28))
  const list = timed.slice(0, Math.min(MAXROWS, fitRows))
  const overflow = timed.length - list.length
  const rows = list.length + (overflow > 0 ? 1 : 0)
  const rowH = Math.min(120, Math.max(28, avail / Math.max(rows, 1)))
  const three = rowH >= 72
  const two = rowH >= 50

  const identity = [profile.org, profile.subject.join('/'), profile.isHeadTeacher ? '班主任' : ''].filter(Boolean).join(' · ')
  const sideX = diary.side?.x ?? SIDE_X
  const sideW = 738 - sideX
  const sideScale = diary.side?.scale ?? 1
  const hidden = new Set(hideBlocks ?? [])
  const show = (k: string) => !hidden.has(k)
  const off = content?.sideOffsets
  const sd = (k: string) => (off ? off.dy?.[k] ?? 0 : diary.side?.dy?.[k] ?? 0)
  const sx = (k: string) => (off ? off.dx?.[k] ?? 0 : diary.side?.dx?.[k] ?? 0)
  const summaryText = content?.summary?.trim() || diary.summary
  const wantsText = content?.wants?.trim() || diary.wants
  const moodKey = content?.mood || diary.mood
  const score = content?.moodScore ?? diary.moodScore
  const summaryFit = wrapFit(summaryText, sideW - 6, 3, 10.5 * sideScale)
  const wantsFit = wrapFit(wantsText, sideW - 6, 3, 10.5 * sideScale)

  // 右栏游标排版（有事件带时压缩间距，避免压到页脚）
  const tight = bandH > 0
  let gapBlock = tight ? 14 : 22
  const gapFood = tight ? 24 : 30
  const lineSum = tight ? 15 : 17
  let y = tlTop + 2
  const moodMeta = MOODS.find((m) => m.key === moodKey) ?? MOODS[0]
  const moodColor = moodMeta?.color ?? t.accent
  const mix = (hex: string, amount: number) => {
    const h = hex.replace('#', '')
    const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16)
    const r = (n >> 16) & 255
    const g = (n >> 8) & 255
    const b = n & 255
    const f = (v: number) => Math.round(v + (255 - v) * amount)
    return `rgb(${f(r)},${f(g)},${f(b)})`
  }
  const faceTheme = (color: string) => ({ ...t, white: mix(color, 0.45) })
  const flow = (show('flow') ? diary.moodFlow ?? [] : []).filter((f) => MOODS.some((m) => m.key === f.mood)).slice(0, 4)
  const moodH = show('mood') ? (flow.length ? 118 : 74) * sideScale : 0
  const foodBlockH = show('foods') ? (20 + foods.length * gapFood + (foodsMore > 0 ? 16 : 0)) * sideScale : 0
  const sumBlockH = show('summary') ? (20 + Math.max(1, summaryFit.lines.length) * lineSum) * sideScale : 0
  const wantBlockH = show('wants') ? (20 + Math.max(1, wantsFit.lines.length) * lineSum) * sideScale : 0
  const colBottom = TL_BOTTOM - 6
  const spare = Math.max(0, colBottom - (tlTop + 2) - (moodH + foodBlockH + sumBlockH + wantBlockH))
  gapBlock = Math.min(48, Math.max(26, spare / 3))

  const moodY = y + sd('mood')
  y += moodH
  const foodDivider = y + sd('foods')
  y += gapBlock
  const foodTitleY = y + sd('foods')
  y += foodBlockH
  const sumDivider = y + sd('summary')
  y += gapBlock
  const sumTitleY = y + sd('summary')
  y += sumBlockH
  const wantDivider = y + sd('wants')
  y += gapBlock
  const wantTitleY = y + sd('wants')
  const wantBodyY = y + 20 + sd('wants')

  return (
    <svg ref={ref} viewBox={`0 0 ${PAGE_W} ${PAGE_H}`} width="100%" xmlns="http://www.w3.org/2000/svg">
      <PaperDefs t={t} />
      <rect width={PAGE_W} height={PAGE_H} fill={t.paper} />
      <rect width={PAGE_W} height={PAGE_H} fill="url(#dots)" />
      <PageFrame t={t} />

      {/* 页眉 */}
      <text x="56" y="56" fontSize="10" letterSpacing="8" fill={t.soft} fontFamily={t.fontBody}>
        {d.year} · ONE DAY
      </text>
      <text x="54" y="112" fontSize="50" fontWeight="600" fill={t.ink} fontFamily={t.fontTitle}>
        {d.month}月{d.day}日
      </text>
      <text x="56" y="142" fontSize="14" letterSpacing="1.5" fill={t.ink2} fontFamily={t.fontBody} opacity="0.85">
        {d.weekday}
        {weather ? ` · ${weather.text}` : ' · 天气未记'}
      </text>
      {weather && weather.text.includes('转') ? (
        <g>
          {(() => {
            const [a, b] = weather.text.split('转')
            const ka = weatherKindOf(a)
            const kb = weatherKindOf(b)
            return (
              <>
                <AssetGlyph id={`weather-${ka}`} t={t} x={648} y={34} w={44} h={44} />
                <path d="M692 54h14" stroke={t.soft} strokeWidth="1.4" strokeLinecap="round" />
                <path d="M702 50l4 4-4 4" fill="none" stroke={t.soft} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                <AssetGlyph id={`weather-${kb}`} t={t} x={712} y={34} w={44} h={44} />
              </>
            )
          })()}
        </g>
      ) : (
        <AssetGlyph id={`weather-${kind}`} t={t} x={640} y={26} w={80} h={80} />
      )}
      {weather ? (
        <text x="738" y="124" fontSize="13" textAnchor="end" fill={t.ink2} fontFamily={t.fontBody}>
          {Number.isFinite(weather.low) && Number.isFinite(weather.high) ? `${weather.low}° — ${weather.high}°` : ''}
        </text>
      ) : null}
      <text x="738" y="142" fontSize="11" textAnchor="end" fill={t.soft} fontFamily={t.fontBody}>
        {(diary.place?.city ?? profile.city).split('省').pop()}
      </text>
      <text x="56" y="172" fontSize="12" letterSpacing="0.6" fill={t.soft} fontFamily={t.fontBody}>
        {identity}
      </text>
      <Rule x1={56} x2={738} y={190} color={t.ink} />

      {/* 今日场景 */}
      <SceneBlock
        x={heroX}
        y={heroY}
        w={heroW}
        h={heroH}
        t={t}
        kind={kind}
        indoor={isIndoorScene(sceneId)}
        bare
        caption={undefined}
        scene={
          <g clipPath="url(#heroClipT)">
            <clipPath id="heroClipT">
              <rect x={heroX} y={heroY} width={heroW} height={heroH} />
            </clipPath>
      <g data-art="hero" data-adj="hero" transform={`translate(${hcx + hDx} ${hcy + hDy}) rotate(${hRot}) scale(${hScale}) translate(${-hcx} ${-hcy})`}>
              {heroOverride ? (
                <image href={heroOverride} x={heroX} y={heroY} width={heroW} height={heroH} preserveAspectRatio="xMidYMid meet" />
              ) : (
                <AssetGlyph id={sceneId} t={t} x={heroX} y={heroY} w={heroW} h={heroH} cover />
              )}
            </g>
          </g>
        }
      />

      <g>
        {(() => {
          const raw = (content?.heroTitle ?? '').trim() || (diary.heroTitle ?? '').trim() || (getAsset(sceneId)?.label ?? '').trim()
          const chars = Array.from(raw).slice(0, 6)
          if (!chars.length) return null
          const stripH = bandY - 196 - 8
          const maxSize = Math.min(200, (titleW - 6) / 1.02, (stripH - 14) / Math.max(chars.length, 1) / 1.06)
          const size = Math.min(maxSize, diary.heroTitleSize ?? 52)
          const fam =
            diary.heroTitleFamily === 'serif'
              ? t.fontTitle
              : diary.heroTitleFamily === 'sans'
                ? t.fontBody
                : diary.heroTitleFamily === 'hand'
                  ? t.fontHand
                  : t.fontTitle
          const totalH = chars.length * size * 1.06
          const startY = 196 + (stripH - totalH) / 2 + size * 0.86
          return (
            <g>
              <text
                x={titleX + titleW / 2}
                y={heroY - 8}
                fontSize="8"
                letterSpacing="3"
                textAnchor="middle"
                fill={t.soft}
                fontFamily={t.fontBody}
              >
                {diary.place?.city ?? ''}
              </text>
              {chars.map((c, i) => (
                <text
                  key={i}
                  x={titleX + titleW / 2}
                  y={startY + i * size * 1.06}
                  fontSize={size}
                  fontWeight="700"
                  textAnchor="middle"
                  fill={t.ink}
                  fontFamily={fam}
                  letterSpacing="1"
                >
                  {c}
                </text>
              ))}
              <line
                x1={titleX}
                y1={heroY + heroH + 6}
                x2={738}
                y2={heroY + heroH + 6}
                stroke={t.ink}
                strokeWidth="1"
                opacity="0.25"
              />
            </g>
          )
        })()}
      </g>

      {/* 今日这些事：没有时间点的事件，给整幅插画 */}
      {shownEvents.map((e, i) => {
        const cx = 56 + i * (cardW + cardGap)
        const cy = bandY
        const sc = resolveEventScene(e, customs)
        const g = evGeo[i]
        const imgW = cardW - 18
        const imgH = g.imgH
        const icx = cx + 9 + imgW / 2
        const icy = cy + 7 + imgH / 2
        const clipId = `evclip-${e.id}`
        const titleFit = wrapFit(e.title, imgW - 42, 1, 12)

        return (
          <g key={e.id}>
            <rect x={cx} y={cy} width={cardW} height={Math.max(g.h, 10 + imgH + 20 + g.noteFit.lines.length * 13)} rx="3" fill={t.white} stroke={t.ink} strokeWidth="1" />
            <rect x={cx + 9} y={cy + 7} width={imgW} height={imgH} fill={t.paper} />
            <g clipPath={`url(#${clipId})`}>
              <clipPath id={clipId}>
                <rect x={cx + 9} y={cy + 7} width={imgW} height={imgH} />
              </clipPath>
              <g data-art={`ev:${e.id}`} data-adj={e.id} transform={`translate(${icx + g.dx} ${icy + g.dy}) rotate(${g.rot}) translate(${-icx} ${-icy})`}>
                <AssetGlyph id={sc.id} custom={sc.custom} t={t} x={cx + 9} y={cy + 7} w={imgW} h={imgH} />
              </g>
            </g>
            <text x={cx + 9} y={cy + imgH + 20} fontSize={titleFit.size} fill={t.ink} fontFamily={t.fontBody} fontWeight="500">
              {titleFit.lines[0] ?? ''}
            </text>
            <text x={cx + cardW - 9} y={cy + imgH + 20} fontSize="8.5" textAnchor="end" fill={t.accent} fontFamily={t.fontBody} letterSpacing="1">
              事件
            </text>
            {g.noteFit.lines.map((line, li) => (
              <text key={li} x={cx + 9} y={cy + imgH + 34 + li * 13} fontSize={g.noteFit.size} fill={t.soft} fontFamily={t.fontBody}>
                {line}
              </text>
            ))}
          </g>
        )
      })}
      {evOverflow > 0 ? (
        <text x="56" y={bandY + cardH + 4} fontSize="9" fill={t.soft} fontFamily={t.fontBody}>
          还有 {evOverflow} 件事没画进来
        </text>
      ) : null}

      {/* 时间轴 */}
      <line
        x1="112"
        y1={tlTop + 6}
        x2="112"
        y2={tlTop + Math.max(0, list.length - 1) * rowH + 6}
        stroke={t.ink}
        strokeWidth="1"
        opacity="0.3"
      />
      {list.map((e, i) => {
        const cy = tlTop + i * rowH + 6
        const a = resolveEntryAsset(e, customs)
        const meta = entryMeta(e)
        const rowTitleFit = wrapFit(e.title, Math.max(90, sideX - 14 - 172), 1, (rowH < 44 ? 12.5 : three ? 15 : 14) * typeScale)
        return (
          <g key={e.id}>
            <text x="100" y={cy + 4} fontSize={(rowH < 50 ? 10 : 11.5) * typeScale} textAnchor="end" fill={t.soft} fontFamily={t.fontBody}>
              {e.start}
            </text>
            <circle cx="112" cy={cy} r="3" fill={t.paper} stroke={t.accent} strokeWidth="1.6" />
            <AssetGlyph id={a.id} custom={a.custom} t={t} x={124} y={cy - 14} w={30} h={30} />
            <text x="164" y={cy + 1} fontSize={rowTitleFit.size} fontWeight="500" fill={t.ink} fontFamily={t.fontBody}>
              {rowTitleFit.lines[0] ?? ''}
            </text>
            {two ? (
              <text x="164" y={cy + 18} fontSize={9.5 * typeScale} fill={t.soft} fontFamily={t.fontBody}>
                {[e.start && e.end ? `${e.start}–${e.end}` : '', meta].filter(Boolean).join(' · ')}
              </text>
            ) : meta ? (
              <text x={sideX - 14} y={cy + 1} fontSize={9 * typeScale} textAnchor="end" fill={t.soft} fontFamily={t.fontBody}>
                {meta.length > 20 ? meta.slice(0, 20) + '…' : meta}
              </text>
            ) : null}
            {three && e.note ? (
              <text x="164" y={cy + 33} fontSize={9.5 * typeScale} fill={t.ink2} opacity="0.8" fontFamily={t.fontBody}>
                {e.note.length > 30 ? e.note.slice(0, 30) + '…' : e.note}
              </text>
            ) : null}
          </g>
        )
      })}
      {overflow > 0 ? (
        <text x="164" y={tlTop + list.length * rowH + 6} fontSize="9.5" fill={t.soft} fontFamily={t.fontBody}>
          还有 {overflow} 段没画进来
        </text>
      ) : null}
      {list.length === 0 && !shownEvents.length ? (
        <text x="130" y={tlTop + 40} fontSize="14" fill={t.soft} fontFamily={t.fontBody}>
          今天还没有记录，去「记录」写两笔吧。
        </text>
      ) : null}

      {/* 右栏 */}
      {show('mood') ? <g data-side="mood" transform={`translate(${sx('mood')} 0)`}>
      <text x={sideX} y={moodY} fontSize="10" letterSpacing="3" fill={t.soft} fontFamily={t.fontBody}>
        今日心情
      </text>
      {moodDef ? <AssetGlyph id={moodDef.id} t={faceTheme(moodColor)} x={sideX} y={moodY + 12} w={44} h={44} /> : null}
      <text x={sideX + 54} y={moodY + 34} fontSize="17" fill={moodColor} fontFamily={t.fontTitle}>
        {mood.label}
      </text>
      {flow.length ? (
        <g>
          <text x={sideX} y={moodY + 74} fontSize="9" letterSpacing="2" fill={t.soft} fontFamily={t.fontBody}>
            心情变化
          </text>
          {flow.map((f, i) => {
            const m = MOODS.find((x) => x.key === f.mood)!
            const bx = sideX + i * 46
            const cyf = moodY + 100
            return (
              <g key={f.id ?? i}>
                <AssetGlyph id={m.asset} t={faceTheme(m.color)} x={bx + 3} y={cyf - 10} w={20} h={20} />
                <text x={bx + 13} y={cyf - 18} fontSize="7" textAnchor="middle" fill={t.soft} fontFamily={t.fontBody}>
                  {f.time}
                </text>
                <text x={bx + 13} y={cyf + 27} fontSize="8" textAnchor="middle" fill={m.color} fontFamily={t.fontBody}>
                  {m.label}
                </text>
                {i < flow.length - 1 ? (
                  <g>
                    <path
                      d={`M${bx + 31} ${cyf}q6 -7 12 0`}
                      fill="none"
                      stroke={m.color}
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      opacity="0.75"
                    />
                    <path d={`M${bx + 42} ${cyf - 3.5}l3 3.5-4 2`} fill="none" stroke={m.color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" opacity="0.75" />
                  </g>
                ) : null}
              </g>
            )
          })}
        </g>
      ) : null}
      {Array.from({ length: 5 }).map((_, i) => (
        <circle
          key={i}
          cx={sideX + 56 + i * 13}
          cy={moodY + 46}
          r="2.8"
          fill={i < score ? moodColor : 'none'}
          stroke={moodColor}
          strokeWidth="1"
          opacity={i < score ? 0.9 : 0.35}
        />
      ))}

      </g> : null}

      {show('foods') ? <g data-side="foods" transform={`translate(${sx('foods')} 0)`}>
      <Rule x1={sideX} x2={sideX + SIDE_W} y={foodDivider} color={t.ink} dash="2 4" />
      <text x={sideX} y={foodTitleY} fontSize="10" letterSpacing="3" fill={t.soft} fontFamily={t.fontBody}>
        吃了什么
      </text>
      {foods.length === 0 ? (
        <text x={sideX} y={foodTitleY + 22} fontSize="11" fill={t.soft} fontFamily={t.fontBody}>
          这一栏还空着
        </text>
      ) : (
        foods.map((name, i) => {
          const a = resolveFoodAsset(name, customs)
          return (
            <g key={name + i}>
              <AssetGlyph id={a.id} custom={a.custom} t={t} x={sideX} y={foodTitleY + 12 + i * gapFood} w={26} h={26} />
              <text x={sideX + 34} y={foodTitleY + 30 + i * gapFood} fontSize="11.5" fill={t.ink2} fontFamily={t.fontBody}>
                {name.length > 7 ? name.slice(0, 7) + '…' : name}
              </text>
            </g>
          )
        })
      )}
      {foodsMore > 0 ? (
        <text x={sideX} y={foodTitleY + 20 + foods.length * gapFood} fontSize="10" fill={t.soft} fontFamily={t.fontBody}>
          还有 {foodsMore} 样
        </text>
      ) : null}

      </g> : null}

      {show('summary') ? <g data-side="summary" transform={`translate(${sx('summary')} 0)`}>
      <Rule x1={sideX} x2={sideX + SIDE_W} y={sumDivider} color={t.ink} dash="2 4" />
      <text x={sideX} y={sumTitleY} fontSize="10" letterSpacing="3" fill={t.soft} fontFamily={t.fontBody}>
        今日一句
      </text>
      {summaryFit.lines.length ? (
        summaryFit.lines.map((l, i) => (
          <text key={i} x={sideX} y={sumTitleY + 22 + i * lineSum} fontSize="11.5" fill={t.ink} fontFamily={t.fontHand}>
            {l}
          </text>
        ))
      ) : (
        <text x={sideX} y={sumTitleY + 22} fontSize="11" fill={t.soft} fontFamily={t.fontBody}>
          还没写
        </text>
      )}

      </g> : null}

      {show('wants') ? <g data-side="wants" transform={`translate(${sx('wants')} 0)`}>
      <Rule x1={sideX} x2={sideX + SIDE_W} y={wantDivider} color={t.ink} dash="2 4" />
      <text x={sideX} y={wantTitleY} fontSize="10" letterSpacing="3" fill={t.soft} fontFamily={t.fontBody}>
        想吃 / 想做
      </text>
      {wantsFit.lines.length ? (
        wantsFit.lines.map((l, i) => (
          <text key={i} x={sideX} y={wantBodyY + i * 17} fontSize="11" fill={t.ink2} fontFamily={t.fontBody}>
            {l}
          </text>
        ))
      ) : (
        <text x={sideX} y={wantBodyY} fontSize="11" fill={t.soft} fontFamily={t.fontBody}>
          留白也很好
        </text>
      )}

      </g> : null}

      {/* 页脚 */}
      <Rule x1={56} x2={738} y={1048} color={t.ink} />
      <text x="56" y="1076" fontSize="10" letterSpacing="3" fill={t.soft} fontFamily={t.fontBody}>
        一日一页 · {d.ymd}
      </text>
      <text x="56" y="1096" fontSize="9.5" fill={t.soft} fontFamily={t.fontBody} opacity="0.9">
        {[profile.name ? `— ${profile.name}` : '', sceneDef ? sceneDef.label : ''].filter(Boolean).join('　')}
      </text>
      <Seal x={690} y={1052} t={t} text="日记" />
    </svg>
  )
})
