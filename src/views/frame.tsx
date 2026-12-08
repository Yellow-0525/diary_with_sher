import type { Theme } from '../art/theme'
import { PAGE_H, PAGE_W } from './parts'

/** 页框：按皮肤切换装饰，内容区仍从 56/48 开始 */
export function PageFrame({ t }: { t: Theme }) {
  if (t.deco === 'story') return <StoryFrame t={t} />
  if (t.deco === 'ukiyoe') return <UkiyoeFrame t={t} />
  return <rect x="20" y="20" width={PAGE_W - 40} height={PAGE_H - 40} fill="none" stroke={t.ink} strokeWidth="0.8" opacity="0.16" />
}

/** 童话歌剧：双线金框 + 四角卷草 + 细碎星点 */
function StoryFrame({ t }: { t: Theme }) {
  const g = t.accent2
  const corner = (x: number, y: number, sx: number, sy: number) => (
    <g transform={`translate(${x} ${y}) scale(${sx} ${sy})`}>
      <path d="M0 34c0-19 15-34 34-34" fill="none" stroke={g} strokeWidth="1.4" opacity="0.85" />
      <path d="M0 24c0-13 11-24 24-24" fill="none" stroke={g} strokeWidth="0.8" opacity="0.7" />
      <path d="M8 20c6 0 10 4 10 10" fill="none" stroke={g} strokeWidth="0.9" opacity="0.8" />
      <circle cx="4" cy="4" r="2.4" fill={g} opacity="0.8" />
    </g>
  )
  const sparkle = (x: number, y: number, s: number) => (
    <path
      d={`M${x} ${y - s}L${x + s * 0.32} ${y - s * 0.32}L${x + s} ${y}L${x + s * 0.32} ${y + s * 0.32}L${x} ${y + s}L${x - s * 0.32} ${y + s * 0.32}L${x - s} ${y}L${x - s * 0.32} ${y - s * 0.32}Z`}
      fill={g}
      opacity="0.55"
    />
  )
  return (
    <g>
      <rect x="24" y="24" width={PAGE_W - 48} height={PAGE_H - 48} fill="none" stroke={g} strokeWidth="1.6" opacity="0.75" />
      <rect x="30" y="30" width={PAGE_W - 60} height={PAGE_H - 60} fill="none" stroke={g} strokeWidth="0.7" opacity="0.5" />
      {corner(34, 34, 1, 1)}
      {corner(PAGE_W - 34, 34, -1, 1)}
      {corner(34, PAGE_H - 34, 1, -1)}
      {corner(PAGE_W - 34, PAGE_H - 34, -1, -1)}
      {sparkle(PAGE_W / 2, 46, 5)}
      {sparkle(PAGE_W / 2 - 26, 40, 3)}
      {sparkle(PAGE_W / 2 + 26, 40, 3)}
    </g>
  )
}

/** 浮世绘：靛蓝粗框 + 底部浪纹 + 朱印 + 木刻横纹 */
function UkiyoeFrame({ t }: { t: Theme }) {
  const ink = t.ink
  const wave = Array.from({ length: 14 }).map((_, i) => {
    const x = 26 + i * 54
    return <path key={i} d={`M${x} ${PAGE_H - 40}q13-14 27 0t27 0`} fill="none" stroke={ink} strokeWidth="1.1" opacity="0.35" />
  })
  const grain = Array.from({ length: 26 }).map((_, i) => (
    <line key={i} x1="32" y1={70 + i * 38} x2={PAGE_W - 32} y2={70 + i * 38} stroke={ink} strokeWidth="0.5" opacity="0.05" />
  ))
  return (
    <g>
      <rect x="24" y="24" width={PAGE_W - 48} height={PAGE_H - 48} fill="none" stroke={ink} strokeWidth="2.6" opacity="0.85" />
      <rect x="31" y="31" width={PAGE_W - 62} height={PAGE_H - 62} fill="none" stroke={ink} strokeWidth="0.7" opacity="0.45" />
      {grain}
      {wave}
      <rect x={PAGE_W - 96} y={PAGE_H - 96} width="34" height="34" fill={t.accent} opacity="0.85" />
      <text x={PAGE_W - 79} y={PAGE_H - 74} fontSize="15" textAnchor="middle" fill={t.paper} fontFamily={t.fontTitle}>
        日
      </text>
      <text x={PAGE_W - 79} y={PAGE_H - 58} fontSize="15" textAnchor="middle" fill={t.paper} fontFamily={t.fontTitle}>
        记
      </text>
    </g>
  )
}
