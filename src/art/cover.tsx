import type { Theme } from './theme'

/**
 * 封面插画（682×490 的画框）
 * story  → 城堡 + 幕布 + 公主
 * ukiyoe → 巨浪 + 富士 + 红日
 */

const W = 682
const H = 490

export function StoryCover({ t }: { t: Theme }) {
  const gold = t.accent2
  const rose = t.accent
  return (
    <g>
      <defs>
        <linearGradient id="storySky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f7dbe8" />
          <stop offset="55%" stopColor="#fbe8dc" />
          <stop offset="100%" stopColor="#fdf3e6" />
        </linearGradient>
        <linearGradient id="spot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff6dc" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#fff6dc" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#storySky)" />
      {/* 聚光灯 */}
      <path d={`M${W / 2 - 26} 0L${W / 2 - 190} ${H}H${W / 2 + 190}L${W / 2 + 26} 0Z`} fill="url(#spot)" />
      {/* 远山 */}
      <rect y={H - 54} width={W} height="54" fill="#e9d6c4" />
      <path d={`M0 ${H - 54}h${W}`} stroke="#d8c0a8" strokeWidth="2" />
      {Array.from({ length: 9 }).map((_, i) => (<line key={i} x1={i * 84} y1={H - 54} x2={i * 84 + 60} y2={H} stroke="#dcc5ad" strokeWidth="1" opacity="0.5" />))}
      {/* 城堡 */}
      <g>
        <rect x={238} y={196} width={206} height={188} fill="#e8d3d9" stroke={t.ink2} strokeWidth="1.6" />
        <rect x={238} y={196} width={206} height="10" fill="#d6bcc5" />
        <path d={`M238 196h206`} stroke={t.ink2} strokeWidth="1.6" />
        {/* 主塔 */}
        <rect x={312} y={132} width={58} height={252} fill="#f0dde2" stroke={t.ink2} strokeWidth="1.6" />
        <path d={`M312 132l29-42 29 42z`} fill={rose} stroke={t.ink2} strokeWidth="1.4" opacity="0.9" />
        <path d={`M341 90v-26l22 8-22 8`} fill={gold} stroke={gold} strokeWidth="1.2" />
        {/* 侧塔 */}
        <rect x={214} y={232} width={38} height={152} fill="#eed9df" stroke={t.ink2} strokeWidth="1.4" />
        <path d={`M214 232l19-26 19 26z`} fill={rose} opacity="0.85" stroke={t.ink2} strokeWidth="1.2" />
        <rect x={430} y={232} width={38} height={152} fill="#eed9df" stroke={t.ink2} strokeWidth="1.4" />
        <path d={`M430 232l19-26 19 26z`} fill={rose} opacity="0.85" stroke={t.ink2} strokeWidth="1.2" />
        {/* 窗 */}
        {[262, 292, 322, 352, 382].map((x) => (
          <rect key={x} x={x} y={222} width="14" height="22" rx="7" fill={gold} opacity="0.85" />
        ))}
        {[262, 322, 382].map((x) => (
          <rect key={`b${x}`} x={x} y={272} width="14" height="22" rx="7" fill={gold} opacity="0.7" />
        ))}
        {/* 门 */}
        <path d={`M324 384v-44a17 17 0 0 1 34 0v44z`} fill="#8d6470" stroke={t.ink2} strokeWidth="1.4" />
      </g>
      {/* 幕布 */}
      <path d={`M0 0h150c-6 82-40 132-92 156-30 14-52 12-58 6Z`} fill={rose} opacity="0.9" />
      <path d={`M0 0h150c-6 82-40 132-92 156`} fill="none" stroke="#a8455f" strokeWidth="1.4" opacity="0.7" />
      <path d={`M${W} 0H${W - 150}c6 82 40 132 92 156 30 14 52 12 58 6Z`} fill={rose} opacity="0.9" />
      <path d={`M${W} 0H${W - 150}c6 82 40 132 92 156`} fill="none" stroke="#a8455f" strokeWidth="1.4" opacity="0.7" />
      {/* 金线流苏 */}
      <path d={`M0 26q60 22 150 0`} fill="none" stroke={gold} strokeWidth="2.4" opacity="0.85" />
      <path d={`M${W} 26q-60 22-150 0`} fill="none" stroke={gold} strokeWidth="2.4" opacity="0.85" />
      <path d={`M34 0v120M64 0v96M96 0v66M${W - 34} 0v120M${W - 64} 0v96M${W - 96} 0v66`} stroke="#a8455f" strokeWidth="1.2" opacity="0.35" />
      <path d={`M${W} 12H${W - 118}`} stroke={gold} strokeWidth="2" opacity="0.8" />
      {/* 公主 */}
      <g transform="translate(196 300) scale(1.15)">
        <ellipse cx="0" cy="86" rx="92" ry="15" fill="#fff3d8" opacity="0.7" />
        {/* 裙摆 */}
        <path d="M-16 0h32l52 118H-68z" fill="#f8cddc" stroke={t.ink2} strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M-16 0L-46 118M-8 0L-26 118M0 0v118M8 0L26 118M16 0L46 118" stroke="#e0a7bb" strokeWidth="1" opacity="0.6" fill="none" />
        <ellipse cx="-12" cy="118" rx="56" ry="9" fill="#f8cddc" stroke={t.ink2} strokeWidth="1.6" />
        {/* 上身 */}
        <path d="M-13 -32h26l5 32h-36z" fill="#fbe2ea" stroke={t.ink2} strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M-13 -32q13 12 26 0" fill="none" stroke={gold} strokeWidth="1.5" />
        <path d="M-13 -26c-12 3-19 12-19 22" fill="none" stroke={t.ink2} strokeWidth="1.5" />
        <path d="M13 -26c12 3 19 12 19 22" fill="none" stroke={t.ink2} strokeWidth="1.5" />
        {/* 头 */}
        <circle cx="0" cy="-52" r="19" fill={t.warm} stroke={t.ink2} strokeWidth="1.7" />
        <path d="M-19 -54a19 19 0 0 1 38 0q-5-9-19-9t-19 9z" fill="#6b4a3a" />
        <path d="M-19 -50v10M19 -50v10" stroke="#6b4a3a" strokeWidth="6" strokeLinecap="round" />
        {/* 夸张表情 */}
        <ellipse cx="-7" cy="-52" rx="3.4" ry="4.2" fill={t.ink} />
        <ellipse cx="7" cy="-52" rx="3.4" ry="4.2" fill={t.ink} />
        <circle cx="-5.8" cy="-54.4" r="1.3" fill="#ffffff" />
        <circle cx="8.2" cy="-54.4" r="1.3" fill="#ffffff" />
        <path d="M-6 -44q6 7 12 0q-6 3 -12 0z" fill="#c2566f" stroke={t.ink2} strokeWidth="1.1" strokeLinejoin="round" />
        <circle cx="-13" cy="-46" r="3.8" fill="#f4a8b8" opacity="0.65" />
        <circle cx="13" cy="-46" r="3.8" fill="#f4a8b8" opacity="0.65" />
        {/* 皇冠 */}
        <path d="M-11 -70l4-10 7 8 7-8 4 10z" fill={gold} stroke={gold} strokeWidth="1.3" strokeLinejoin="round" />
        <circle cx="0" cy="-82" r="2.4" fill={rose} />
      </g>
      {/* 星点 */}
      {[
        [96, 210, 4],
        [560, 176, 5],
        [606, 300, 3.4],
        [110, 330, 3],
        [500, 92, 3],
        [380, 70, 2.6],
      ].map(([x, y, s], i) => (
        <path
          key={i}
          d={`M${x} ${y - s}L${x + s * 0.3} ${y - s * 0.3}L${x + s} ${y}L${x + s * 0.3} ${y + s * 0.3}L${x} ${y + s}L${x - s * 0.3} ${y + s * 0.3}L${x - s} ${y}L${x - s * 0.3} ${y - s * 0.3}Z`}
          fill={gold}
          opacity="0.75"
        />
      ))}
      {/* 地面 */}
      
    </g>
  )
}

export function UkiyoeCover({ t }: { t: Theme }) {
  const indigo = t.ink
  const deep = '#16304f'
  const foam = '#f2f6f7'
  return (
    <g>
      <rect width={W} height={H} fill="#dfe9ec" />
      {/* 天空分色 */}
      <rect width={W} height="150" fill="#c9dae2" />
      <rect y="150" width={W} height="120" fill="#dbe7ea" />
      {/* 红日 */}
      <circle cx="520" cy="118" r="54" fill={t.accent} opacity="0.92" />
      {/* 富士 */}
      <path d={`M300 300L420 128l120 172z`} fill="#5f7583" />
      <path d={`M420 128l34 49-20-6-14 12-14-12-20 6z`} fill={foam} opacity="0.95" />
      <path d={`M300 300h240l-30 14H330z`} fill="#4d6270" opacity="0.6" />
      {/* 远浪层 */}
      <path d={`M0 300q120-40 240 6t240-2 202 18v100H0z`} fill="#9fb8c6" opacity="0.55" />
      {/* 主浪 */}
      <path
        d={`M-20 470V300q60-120 176-120 78 0 108 54 22 40-10 62-30 20-56-4-18-18-4-34-40 6-46 46-8 54 40 92z`}
        fill={deep}
      />
      <path
        d={`M-20 470V330q54-104 156-104 66 0 92 46 18 32-8 50-24 16-44-4-14-14-4-26-32 6-38 40-6 44 30 76z`}
        fill="#25496b"
        opacity="0.85"
      />
      {/* 浪花 */}
      {[
        [58, 214],
        [92, 188],
        [126, 176],
        [160, 182],
        [196, 208],
        [226, 244],
        [40, 258],
        [72, 286],
        [104, 306],
      ].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={i % 3 === 0 ? 9 : 6} fill={foam} opacity="0.95" />
          <circle cx={x + 8} cy={y - 8} r="3" fill={foam} opacity="0.9" />
        </g>
      ))}
      {/* 浪脊线 */}
      <path
        d={`M-20 300q60-120 176-120 78 0 108 54`}
        fill="none"
        stroke={foam}
        strokeWidth="2"
        opacity="0.75"
      />
      {/* 前景浪纹 */}
      <path d={`M0 470q80-34 160 0t160 0 160 0 202 0V490H0z`} fill="#7f9aa8" opacity="0.45" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <path key={i} d={`M${-20 + i * 108} 452q26-18 54 0t54 0`} fill="none" stroke={indigo} strokeWidth="1.2" opacity="0.3" />
      ))}
      {/* 木刻横纹 */}
      {Array.from({ length: 20 }).map((_, i) => (
        <line key={i} x1="0" y1={12 + i * 24} x2={W} y2={12 + i * 24} stroke={indigo} strokeWidth="0.6" opacity="0.05" />
      ))}
      {/* 朱印 */}
      <rect x={600} y={392} width="46" height="46" fill={t.accent} />
      <text x="623" y="414" fontSize="18" textAnchor="middle" fill="#fbf7ee" fontFamily={t.fontTitle}>
        一
      </text>
      <text x="623" y="432" fontSize="18" textAnchor="middle" fill="#fbf7ee" fontFamily={t.fontTitle}>
        日
      </text>
    </g>
  )
}
