import type { ReactNode } from 'react'
import type { Theme } from '../art/theme'
import type { WeatherKind } from '../data/catalog'

export const PAGE_W = 794
export const PAGE_H = 1123

function prng(seed: number) {
  let s = seed % 2147483647
  if (s <= 0) s += 2147483646
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}

export function PaperDefs({ t }: { t: Theme }) {
  return (
    <defs>
      <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse">
        <circle cx="1.2" cy="1.2" r="0.55" fill={t.ink} opacity="0.055" />
      </pattern>
      <linearGradient id="skyFade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={t.sky} />
        <stop offset="100%" stopColor={t.paper} />
      </linearGradient>
    </defs>
  )
}

export function WeatherLayer({
  kind,
  x,
  y,
  w,
  h,
  t,
  seed = 7,
}: {
  kind: WeatherKind
  x: number
  y: number
  w: number
  h: number
  t: Theme
  seed?: number
}) {
  const rnd = prng(seed)
  if (kind === 'rain' || kind === 'storm') {
    return (
      <g opacity="0.5">
        {Array.from({ length: 26 }).map((_, i) => {
          const px = x + rnd() * w
          const py = y + rnd() * h
          return <path key={i} d={`M${px.toFixed(1)} ${py.toFixed(1)}l-7 16`} stroke={t.ink2} strokeWidth="1.1" strokeLinecap="round" opacity={0.35 + rnd() * 0.4} />
        })}
      </g>
    )
  }
  if (kind === 'snow') {
    return (
      <g>
        {Array.from({ length: 30 }).map((_, i) => {
          const px = x + rnd() * w
          const py = y + rnd() * h
          const r = 1 + rnd() * 1.8
          return <circle key={i} cx={px} cy={py} r={r} fill={t.white} opacity={0.75} />
        })}
      </g>
    )
  }
  if (kind === 'sunny') {
    return (
      <g opacity="0.35">
        <circle cx={x + w - 70} cy={y + 56} r="52" fill={t.warm} />
        {Array.from({ length: 8 }).map((_, i) => {
          const a = (Math.PI / 4) * i
          const px = x + w - 70 + Math.cos(a) * 66
          const py = y + 56 + Math.sin(a) * 66
          return <line key={i} x1={px} y1={py} x2={px + Math.cos(a) * 14} y2={py + Math.sin(a) * 14} stroke={t.accent} strokeWidth="1.6" strokeLinecap="round" />
        })}
      </g>
    )
  }
  if (kind === 'wind') {
    return (
      <g opacity="0.4">
        {Array.from({ length: 5 }).map((_, i) => {
          const py = y + 40 + rnd() * (h - 80)
          return <path key={i} d={`M${x + 20} ${py} q60 -18 120 0 t120 0`} stroke={t.ink2} strokeWidth="1.2" fill="none" strokeLinecap="round" />
        })}
      </g>
    )
  }
  return null
}

/** 场景画框：室内用墙面底色、天气画在物件背后；室外用天空渐变、天气压在画面上 */
export function SceneBlock({
  x,
  y,
  w,
  h,
  t,
  kind,
  scene,
  caption,
  indoor,
  bare,
}: {
  x: number
  y: number
  w: number
  h: number
  t: Theme
  kind: WeatherKind
  scene: ReactNode
  caption?: string
  indoor?: boolean
    bare?: boolean
}) {
  if (bare) {
    return (
      <g>
        <rect x={x} y={y} width={w} height={h} rx="3" fill={t.paper} stroke={t.ink} strokeWidth="1.4" />
        <g>{scene}</g>
      </g>
    )
  }
  const groundY = y + h * (indoor ? 0.9 : 0.72)
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="3" fill={indoor ? t.paper : 'url(#skyFade)'} stroke={t.ink} strokeWidth="1.4" />
      <rect x={x} y={groundY} width={w} height={y + h - groundY} fill={t.ground} opacity={indoor ? 0.4 : 0.55} />
      <line x1={x} y1={groundY} x2={x + w} y2={groundY} stroke={t.ink} strokeWidth="0.8" opacity="0.45" />
      {indoor ? <WeatherLayer kind={kind} x={x + 4} y={y + 4} w={w - 8} h={h - 8} t={t} seed={11} /> : null}
      <g>{scene}</g>
      {indoor ? null : <WeatherLayer kind={kind} x={x + 4} y={y + 4} w={w - 8} h={h - 8} t={t} seed={11} />}
      {caption ? (
        <text x={x + 14} y={y + h - 12} fontSize="11" fill={t.ink2} opacity="0.75" fontFamily={t.fontBody} letterSpacing="1">
          {caption}
        </text>
      ) : null}
    </g>
  )
}

export function Rule({ x1, x2, y, color, dash }: { x1: number; x2: number; y: number; color: string; dash?: string }) {
  return <line x1={x1} y1={y} x2={x2} y2={y} stroke={color} strokeWidth="1" strokeDasharray={dash} opacity="0.7" />
}

export function Seal({ x, y, t, text }: { x: number; y: number; t: Theme; text: string }) {
  return (
    <g>
      <rect x={x} y={y} width="46" height="46" rx="4" fill="none" stroke={t.accent} strokeWidth="2" opacity="0.85" />
      <text x={x + 23} y={y + 20} fontSize="15" fill={t.accent} textAnchor="middle" fontFamily={t.fontTitle} opacity="0.9">
        {text.slice(0, 1)}
      </text>
      <text x={x + 23} y={y + 39} fontSize="15" fill={t.accent} textAnchor="middle" fontFamily={t.fontTitle} opacity="0.9">
        {text.slice(1, 2)}
      </text>
    </g>
  )
}
