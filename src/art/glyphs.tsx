import type { Theme } from './theme'

export type AP = { t: Theme }
const SW = 2.6
const st = (c: string, w = SW) =>
  ({ stroke: c, strokeWidth: w, strokeLinecap: 'round', strokeLinejoin: 'round' }) as const

/* ---------------- 食物 ---------------- */

export const RiceBowl = ({ t }: AP) => (
  <g>
    <path d="M25 48h50c2.4 0 4.1 2.3 3.6 4.6l-4.6 18.8A13 13 0 0 1 61.1 82H38.9a13 13 0 0 1-12.9-10.6L21.4 52.6C20.9 50.3 22.6 48 25 48Z" fill={t.white} {...st(t.ink)} />
    <path d="M27 48c6-11 40-11 46 0" fill={t.white} {...st(t.ink)} />
    <path d="M36 46c4-6 24-6 28 0" {...st(t.soft, 2)} />
    <path d="M66 20 78 44M74 18 86 42" {...st(t.ink, 2.2)} />
  </g>
)

export const Noodles = ({ t }: AP) => (
  <g>
    <path d="M34 42q7-9 14 0t14 0 12 0" {...st(t.accent2, 2.6)} />
    <path d="M25 46h50c2.4 0 4.1 2.3 3.6 4.6L74 68.8A13 13 0 0 1 61 80H39A13 13 0 0 1 26 68.8L21.6 50.6C21.1 48.3 22.8 46 25 46Z" fill={t.white} {...st(t.ink)} />
    <circle cx="50" cy="34" r="10" fill={t.warm} {...st(t.ink, 2.2)} />
    <circle cx="50" cy="34" r="3.4" fill={t.accent} stroke="none" />
    <path d="M28 46h44" {...st(t.soft, 2)} />
  </g>
)

export const Hotpot = ({ t }: AP) => (
  <g>
    <path d="M40 32q-5-8 0-14M50 30q-5-8 0-14M60 32q-5-8 0-14" {...st(t.soft, 2.2)} />
    <path d="M18 50q-6 8 2 12M82 50q6 8-2 12" {...st(t.ink, 2.2)} />
    <path d="M24 48h52c3 0 5 2.4 4.6 5.4l-3.2 17C76.4 76 71 80 65 80H35c-6 0-11.4-4-12.4-9.6l-3.2-17C19 50.4 21 48 24 48Z" fill={t.accent} fillOpacity="0.28" {...st(t.ink)} />
    <path d="M21 62h58" {...st(t.ink, 2.4)} />
    <circle cx="36" cy="70" r="3.2" fill={t.warm} stroke="none" />
    <circle cx="49" cy="72" r="2.4" fill={t.white} stroke="none" />
    <circle cx="61" cy="69" r="2.8" fill={t.accent2} stroke="none" />
    <path d="M42 70q8-6 16 0" {...st(t.ink, 1.8)} />
  </g>
)

export const SpicyDish = ({ t }: AP) => (
  <g>
    <ellipse cx="50" cy="66" rx="32" ry="12" fill={t.white} {...st(t.ink)} />
    <path d="M36 62q6-6 12 0" {...st(t.accent, 2.4)} />
    <path d="M44 58c6-4 14-4 18 2-3 7-13 8-18 2z" fill={t.accent} fillOpacity="0.55" {...st(t.accent, 2)} />
    <path d="M62 56c5-3 11-1 12 4-4 5-11 4-13 0z" fill={t.accent2} fillOpacity="0.4" {...st(t.accent2, 2)} />
    <path d="M30 54q-4-7 1-12M68 52q4-7-1-12" {...st(t.soft, 2)} />
    <path d="M48 20l6 10M58 18l4 10" {...st(t.ink, 2.2)} />
  </g>
)

export const CanteenTray = ({ t }: AP) => (
  <g>
    <rect x="14" y="30" width="72" height="52" rx="7" fill={t.white} {...st(t.ink)} />
    <path d="M38 34v44M62 34v44" {...st(t.ink, 2)} />
    <path d="M22 52c4-5 10-5 14 0-2 5-12 5-14 0z" fill={t.accent2} fillOpacity="0.45" {...st(t.accent2, 1.8)} />
    <circle cx="50" cy="48" r="8" fill={t.warm} fillOpacity="0.6" {...st(t.ink, 1.8)} />
    <path d="M70 44c4 4 4 16 0 20" {...st(t.accent, 2.2)} />
    <path d="M22 72h12M46 72h10" {...st(t.soft, 2)} />
  </g>
)

export const TomatoEgg = ({ t }: AP) => (
  <g>
    <ellipse cx="50" cy="62" rx="33" ry="14" fill={t.white} {...st(t.ink)} />
    <path d="M32 58q-4 6 2 8h10q6-2 2-8z" fill={t.accent} fillOpacity="0.7" {...st(t.accent, 2)} />
    <path d="M48 52q-4 7 3 9h9q6-3 1-9z" fill={t.accent} fillOpacity="0.55" {...st(t.accent, 2)} />
    <path d="M40 68c4-4 10-4 13 0-3 4-10 4-13 0z" fill={t.warm} {...st(t.ink, 1.8)} />
    <path d="M56 68c4-4 10-4 13 0-3 4-10 4-13 0z" fill={t.warm} {...st(t.ink, 1.8)} />
    <path d="M34 40q6-8 14-4" {...st(t.soft, 2)} />
  </g>
)

export const Baozi = ({ t }: AP) => (
  <g>
    <path d="M26 68c0-17 11-28 24-28s24 11 24 28z" fill={t.white} {...st(t.ink)} />
    <path d="M50 40v-7" {...st(t.ink, 2.2)} />
    <path d="M50 42c-5 3-8 7-9 12M50 42c5 3 8 7 9 12M50 42c-7 1-11 5-13 10M50 42c7 1 11 5 13 10" {...st(t.soft, 1.9)} />
    <ellipse cx="50" cy="70" rx="27" ry="5" fill={t.paperDeep} {...st(t.soft, 1.8)} />
  </g>
)

export const Porridge = ({ t }: AP) => (
  <g>
    <path d="M24 46h52c2.4 0 4.1 2.3 3.6 4.6L75 68.8A13 13 0 0 1 62 80H38A13 13 0 0 1 25 68.8L21.6 50.6C21.1 48.3 22.8 46 24 46Z" fill={t.white} {...st(t.ink)} />
    <path d="M26 46q6-4 12 0t12 0 12 0 12 0" {...st(t.warm, 3)} />
    <path d="M64 20l10 20" {...st(t.ink, 2.2)} />
    <ellipse cx="72" cy="42" rx="5" ry="3.4" fill={t.white} {...st(t.ink, 1.8)} />
  </g>
)

export const Coffee = ({ t }: AP) => (
  <g>
    <path d="M28 40h36v22a12 12 0 0 1-12 12H40a12 12 0 0 1-12-12z" fill={t.white} {...st(t.ink)} />
    <path d="M64 46h6a8 8 0 0 1 0 16h-6" fill="none" {...st(t.ink)} />
    <path d="M26 78h44" {...st(t.ink, 2.6)} />
    <path d="M40 30q-4-7 0-12M50 30q-4-7 0-12" {...st(t.soft, 2)} />
    <path d="M34 52h24" {...st(t.warm, 3.4)} />
  </g>
)

export const MilkTea = ({ t }: AP) => (
  <g>
    <path d="M32 40h36l-5 40H37z" fill={t.white} {...st(t.ink)} />
    <path d="M32 40h36" {...st(t.ink, 2.6)} />
    <path d="M56 22l8 20" {...st(t.accent, 2.8)} />
    <circle cx="44" cy="70" r="3" fill={t.ink2} stroke="none" />
    <circle cx="54" cy="73" r="3" fill={t.ink2} stroke="none" />
    <circle cx="49" cy="62" r="2.6" fill={t.ink2} stroke="none" />
    <path d="M36 52h28" {...st(t.soft, 2)} />
  </g>
)

export const Fruit = ({ t }: AP) => (
  <g>
    <path d="M34 46c-8 0-14 8-14 17s10 19 20 19c4 0 6-2 10-2s6 2 10 2c10 0 20-10 20-19s-6-17-14-17c-5 0-8 3-16 3s-11-3-16-3z" fill={t.accent} fillOpacity="0.28" {...st(t.ink)} />
    <path d="M50 30c-2-8 2-12 8-13 1 7-2 12-8 13z" fill={t.leaf} {...st(t.accent2, 2)} />
    <path d="M50 30v10" {...st(t.ink, 2.2)} />
  </g>
)

export const Cake = ({ t }: AP) => (
  <g>
    <path d="M28 46h44v22a8 8 0 0 1-8 8H36a8 8 0 0 1-8-8z" fill={t.blush} fillOpacity="0.5" {...st(t.ink)} />
    <path d="M28 54q11 6 22 0t22 0" {...st(t.ink, 2)} />
    <path d="M50 26v14" {...st(t.ink, 2.2)} />
    <path d="M50 14c4 4 4 8 0 10-4-2-4-6 0-10z" fill={t.warm} {...st(t.accent, 1.8)} />
    <path d="M32 76h36" {...st(t.ink, 2)} />
  </g>
)

export const BBQ = ({ t }: AP) => (
  <g>
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <path d={`M16 ${38 + i * 17} h68`} {...st(t.ink, 2)} />
        {[0, 1, 2].map((j) => (
          <rect
            key={j}
            x={26 + j * 20}
            y={38 + i * 17 - 10}
            width="15"
            height="12"
            rx="3"
            fill={j % 2 ? t.accent : t.warm}
            fillOpacity="0.55"
            {...st(t.ink, 1.8)}
          />
        ))}
      </g>
    ))}
  </g>
)

export const Dumpling = ({ t }: AP) => (
  <g>
    <ellipse cx="50" cy="72" rx="35" ry="10" fill={t.white} {...st(t.ink, 2.2)} />
    {[
      [34, 56],
      [50, 50],
      [66, 56],
    ].map(([cx, cy], i) => (
      <g key={i}>
        <path d={`M${cx - 13} ${cy + 10} a13 12 0 0 1 26 0z`} fill={t.white} {...st(t.ink, 2.2)} />
        <path d={`M${cx - 7} ${cy + 10} l3-3 3 3 3-3 3 3`} {...st(t.soft, 1.7)} />
      </g>
    ))}
  </g>
)

export const Burger = ({ t }: AP) => (
  <g>
    <path d="M22 44c0-12 12-18 28-18s28 6 28 18z" fill={t.warm} {...st(t.ink)} />
    <path d="M22 48h56" {...st(t.ink, 2.4)} />
    <path d="M24 54h52v8H24z" fill={t.accent2} fillOpacity="0.45" {...st(t.accent2, 2)} />
    <path d="M22 66h56c0 7-6 10-14 10H36c-8 0-14-3-14-10z" fill={t.warm} {...st(t.ink)} />
    <circle cx="40" cy="34" r="1.6" fill={t.ink} stroke="none" />
    <circle cx="52" cy="30" r="1.6" fill={t.ink} stroke="none" />
    <circle cx="60" cy="36" r="1.6" fill={t.ink} stroke="none" />
  </g>
)

export const Salad = ({ t }: AP) => (
  <g>
    <path d="M22 56h56c0 14-12 22-28 22S22 70 22 56z" fill={t.white} {...st(t.ink)} />
    <path d="M32 54c-2-10 6-16 12-12 0-10 12-12 16-4 8-4 14 4 10 10 8 2 6 10-2 10z" fill={t.leaf} fillOpacity="0.65" {...st(t.accent2, 2)} />
    <circle cx="44" cy="48" r="3" fill={t.accent} stroke="none" />
    <circle cx="58" cy="44" r="2.6" fill={t.accent} stroke="none" />
    <path d="M26 78h48" {...st(t.ink, 2)} />
  </g>
)

export const Soup = ({ t }: AP) => (
  <g>
    <path d="M24 46h52c2.4 0 4.1 2.3 3.6 4.6L75 68.8A13 13 0 0 1 62 80H38A13 13 0 0 1 25 68.8L21.6 50.6C21.1 48.3 22.8 46 24 46Z" fill={t.white} {...st(t.ink)} />
    <path d="M28 50q10 6 20 0t22 0" {...st(t.warm, 3)} />
    <path d="M38 34q-4-7 0-12M50 32q-4-7 0-12M62 34q-4-7 0-12" {...st(t.soft, 2)} />
  </g>
)

export const PrettyMeal = ({ t }: AP) => (
  <g>
    <ellipse cx="50" cy="58" rx="34" ry="22" fill={t.white} {...st(t.ink)} />
    <ellipse cx="50" cy="58" rx="24" ry="13" {...st(t.soft, 1.8)} />
    <circle cx="50" cy="58" r="7" fill={t.warm} fillOpacity="0.75" {...st(t.accent, 1.8)} />
    <circle cx="32" cy="50" r="4" fill={t.accent2} fillOpacity="0.5" stroke="none" />
    <circle cx="68" cy="50" r="4" fill={t.accent} fillOpacity="0.5" stroke="none" />
    <circle cx="36" cy="68" r="3.4" fill={t.leaf} stroke="none" />
    <circle cx="66" cy="68" r="3.4" fill={t.leaf} stroke="none" />
    <path d="M50 30v-6" {...st(t.accent2, 2)} />
    <path d="M50 18c4 3 4 6 0 8-4-2-4-5 0-8z" fill={t.blush} {...st(t.accent, 1.6)} />
  </g>
)

/* ---------------- 活动 ---------------- */

export const Teach = ({ t }: AP) => (
  <g>
    <rect x="14" y="16" width="72" height="40" rx="4" fill={t.accent2} fillOpacity="0.12" {...st(t.ink, 2)} />
    <path d="M24 28h30M24 38h20" {...st(t.soft, 2)} />
    <circle cx="52" cy="66" r="8" fill={t.white} {...st(t.ink, 2.2)} />
    <path d="M52 74v14M52 78l-9 6M52 78l9 4M52 88l-7 10M52 88l7 10" {...st(t.ink, 2.2)} />
    <path d="M44 70l22-6" {...st(t.accent, 2.2)} />
    <circle cx="68" cy="62" r="2.2" fill={t.accent} stroke="none" />
  </g>
)

export const Grade = ({ t }: AP) => (
  <g>
    <rect x="20" y="34" width="46" height="54" rx="4" fill={t.white} {...st(t.ink, 2.2)} />
    <path d="M30 46h26M30 56h26M30 66h16" {...st(t.soft, 2)} />
    <path d="M58 74l8 8 14-18" {...st(t.accent, 3.4)} />
    <path d="M62 20l14 10-8 12-14-10z" fill={t.accent} fillOpacity="0.25" {...st(t.accent, 2)} />
  </g>
)

export const Prep = ({ t }: AP) => (
  <g>
    <path d="M22 44c8-6 16-6 24 0 8-6 16-6 24 0v34c-8-6-16-6-24 0-8-6-16-6-24 0z" fill={t.white} {...st(t.ink, 2.2)} />
    <path d="M46 44v34" {...st(t.ink, 2)} />
    <path d="M30 54h10M30 62h10M56 54h10" {...st(t.soft, 2)} />
    <path d="M66 34V22" {...st(t.accent, 2.4)} />
    <circle cx="66" cy="16" r="6" fill={t.warm} {...st(t.accent, 2)} />
  </g>
)

export const Meeting = ({ t }: AP) => (
  <g>
    <path d="M14 66h72v6H14z" fill={t.wood} {...st(t.ink, 2)} />
    <path d="M22 72v12M78 72v12" {...st(t.ink, 2)} />
    <circle cx="30" cy="46" r="7" fill={t.white} {...st(t.ink, 2)} />
    <circle cx="50" cy="42" r="7" fill={t.white} {...st(t.ink, 2)} />
    <circle cx="70" cy="46" r="7" fill={t.white} {...st(t.ink, 2)} />
    <path d="M30 66v-8M50 66v-8M70 66v-8" {...st(t.ink, 2)} />
    <path d="M34 34a16 8 0 0 1 32 0" {...st(t.soft, 2)} />
  </g>
)

export const Run = ({ t }: AP) => (
  <g>
    <circle cx="52" cy="22" r="7" fill={t.white} {...st(t.ink, 2.4)} />
    <path d="M52 30l-6 18 12 6" {...st(t.ink, 2.6)} />
    <path d="M46 48l-14 12M58 54l10 12" {...st(t.ink, 2.6)} />
    <path d="M50 36l14-6M50 36l-14 4" {...st(t.ink, 2.6)} />
    <path d="M24 82h52" {...st(t.soft, 2)} />
    <path d="M30 76q6-4 12 0" {...st(t.soft, 1.8)} />
  </g>
)

export const Walk = ({ t }: AP) => (
  <g>
    <circle cx="46" cy="24" r="7" fill={t.white} {...st(t.ink, 2.4)} />
    <path d="M46 32v22M46 54l-7 22M46 54l7 22M46 38l-12 8M46 38l12 8" {...st(t.ink, 2.6)} />
    <path d="M74 24v52" {...st(t.accent2, 3)} />
    <path d="M74 34c-8-6-16-4-18 4 8 4 16 2 18-4z" fill={t.leaf} fillOpacity="0.6" {...st(t.accent2, 2)} />
    <path d="M74 52c8-6 16-4 18 4-8 4-16 2-18-4z" fill={t.leaf} fillOpacity="0.6" {...st(t.accent2, 2)} />
    <path d="M20 82h60" {...st(t.soft, 2)} />
  </g>
)

export const Read = ({ t }: AP) => (
  <g>
    <path d="M18 30c10-5 22-5 32 0 10-5 22-5 32 0v40c-10-5-22-5-32 0-10-5-22-5-32 0z" fill={t.white} {...st(t.ink, 2.2)} />
    <path d="M50 30v40" {...st(t.ink, 2)} />
    <path d="M26 42h14M26 52h14M60 42h14M60 52h12" {...st(t.soft, 2)} />
  </g>
)

export const Phone = ({ t }: AP) => (
  <g>
    <rect x="34" y="16" width="32" height="58" rx="6" fill={t.white} {...st(t.ink, 2.4)} />
    <path d="M44 22h12" {...st(t.soft, 2)} />
    <path d="M50 44c-6-6-12-2-12 3s5 9 12 12c7-3 12-7 12-12s-6-9-12-3z" fill={t.blush} fillOpacity="0.7" {...st(t.accent, 2)} />
    <path d="M24 78q26 6 52 0" {...st(t.soft, 2)} />
  </g>
)

export const Sleep = ({ t }: AP) => (
  <g>
    <path d="M62 20a30 30 0 1 0 18 50 26 26 0 0 1-18-50z" fill={t.cool} fillOpacity="0.55" {...st(t.ink, 2.4)} />
    <path d="M70 30l8-8h-8M78 46l6-6h-6M52 16l6-6h-6" {...st(t.accent, 2.2)} />
  </g>
)

export const Alarm = ({ t }: AP) => (
  <g>
    <circle cx="50" cy="54" r="24" fill={t.white} {...st(t.ink, 2.6)} />
    <path d="M50 40v14l10 6" {...st(t.accent, 2.6)} />
    <path d="M30 30l-8-8M70 30l8-8" {...st(t.ink, 2.6)} />
    <path d="M32 20a10 10 0 0 1 14 2M68 20a10 10 0 0 0-14 2" {...st(t.soft, 2)} />
    <path d="M36 82l-6 8M64 82l6 8" {...st(t.ink, 2.4)} />
  </g>
)

export const Bus = ({ t }: AP) => (
  <g>
    <rect x="18" y="26" width="64" height="44" rx="8" fill={t.white} {...st(t.ink, 2.4)} />
    <path d="M26 34h20v14H26zM52 34h18v14H52z" fill={t.sky} {...st(t.ink, 1.8)} />
    <circle cx="34" cy="76" r="6" fill={t.paperDeep} {...st(t.ink, 2.2)} />
    <circle cx="66" cy="76" r="6" fill={t.paperDeep} {...st(t.ink, 2.2)} />
    <path d="M18 60h64" {...st(t.ink, 2)} />
    <path d="M84 50h6" {...st(t.accent, 2.4)} />
  </g>
)

export const Laptop = ({ t }: AP) => (
  <g>
    <path d="M28 24h44v34H28z" fill={t.white} {...st(t.ink, 2.4)} />
    <path d="M34 30h20M34 38h14" {...st(t.soft, 2)} />
    <path d="M20 58h60l6 12H14z" fill={t.paperDeep} {...st(t.ink, 2.2)} />
    <path d="M44 62h12" {...st(t.soft, 2)} />
  </g>
)

/* ---------------- 天气 ---------------- */

export const Sunny = ({ t }: AP) => (
  <g>
    <circle cx="50" cy="50" r="17" fill={t.warm} fillOpacity="0.85" {...st(t.accent, 2.6)} />
    <path d="M50 18v-6M50 82v6M18 50h-6M82 50h6M27 27l-5-5M73 27l5-5M27 73l-5 5M73 73l5 5" {...st(t.accent, 2.6)} />
  </g>
)

export const Cloudy = ({ t }: AP) => (
  <g>
    <circle cx="66" cy="34" r="12" fill={t.warm} fillOpacity="0.9" {...st(t.accent, 2.2)} />
    <path d="M25 64c-7 0-12-5-12-11 0-7 6-11 12-11 1-8 8-13 16-13 9 0 16 6 17 14 7-1 12 4 12 10 0 6-5 11-12 11z" fill={t.white} {...st(t.ink, 2.6)} />
  </g>
)

export const Overcast = ({ t }: AP) => (
  <g>
    <path d="M28 52c-6 0-10-4-10-9 0-6 5-9 10-9 1-7 7-11 14-11 8 0 14 5 14 12 6-1 10 3 10 8 0 5-4 9-10 9z" fill={t.paperDeep} {...st(t.soft, 2.4)} />
    <path d="M32 74c-8 0-14-5-14-12 0-8 7-13 14-13 1-8 9-14 18-14 10 0 18 6 19 15 8-1 14 5 14 12 0 7-6 12-14 12z" fill={t.white} {...st(t.ink, 2.6)} />
  </g>
)

export const Rain = ({ t }: AP) => (
  <g>
    <path d="M28 54c-8 0-14-5-14-12 0-8 7-13 14-13 1-8 9-14 18-14 10 0 18 6 19 15 8-1 14 5 14 12 0 7-6 12-14 12z" fill={t.white} {...st(t.ink, 2.6)} />
    <path d="M32 64l-4 12M50 64l-4 12M68 64l-4 12" {...st(t.accent, 2.8)} />
  </g>
)

export const Snow = ({ t }: AP) => (
  <g>
    <path d="M28 52c-8 0-14-5-14-12 0-8 7-13 14-13 1-8 9-14 18-14 10 0 18 6 19 15 8-1 14 5 14 12 0 7-6 12-14 12z" fill={t.white} {...st(t.ink, 2.6)} />
    <path d="M32 66v14M26 73h12M27 68l10 10M37 68l-10 10" {...st(t.cool, 2)} />
    <path d="M62 66v14M56 73h12M57 68l10 10M67 68l-10 10" {...st(t.cool, 2)} />
  </g>
)

export const Wind = ({ t }: AP) => (
  <g>
    <path d="M14 40h40c8 0 8-12 0-12-4 0-6 2-7 5" {...st(t.ink, 2.6)} />
    <path d="M14 56h52c10 0 10 14 0 14-5 0-8-2-9-6" {...st(t.ink, 2.6)} />
    <path d="M14 72h26" {...st(t.soft, 2.4)} />
    <path d="M72 30c8-4 14 0 12 6" {...st(t.leaf, 3)} />
  </g>
)

export const Storm = ({ t }: AP) => (
  <g>
    <path d="M28 48c-8 0-14-5-14-12 0-8 7-13 14-13 1-8 9-14 18-14 10 0 18 6 19 15 8-1 14 5 14 12 0 7-6 12-14 12z" fill={t.white} {...st(t.ink, 2.6)} />
    <path d="M52 54l-12 18h12l-6 16 18-22H52z" fill={t.warm} {...st(t.ink, 2.2)} />
  </g>
)

/* ---------------- 心情 ---------------- */

const face = (t: Theme, mouth: React.ReactNode, eyes?: React.ReactNode) => (
  <g>
    <circle cx="50" cy="50" r="30" fill={t.white} {...st(t.ink, 2.8)} />
    {eyes ?? (
      <g>
        <circle cx="40" cy="44" r="3" fill={t.ink} stroke="none" />
        <circle cx="60" cy="44" r="3" fill={t.ink} stroke="none" />
      </g>
    )}
    {mouth}
  </g>
)

export const MoodHappy = ({ t }: AP) => face(t, <path d="M38 58q12 12 24 0" {...st(t.ink, 2.6)} />)
export const MoodCalm = ({ t }: AP) => face(t, <path d="M40 62h20" {...st(t.ink, 2.6)} />, (
  <g>
    <path d="M34 44q6-5 12 0M54 44q6-5 12 0" {...st(t.ink, 2.6)} />
  </g>
))
export const MoodTired = ({ t }: AP) =>
  face(
    t,
    <path d="M40 64q10-6 20 0" {...st(t.ink, 2.6)} />,
    <g>
      <path d="M34 44h12M54 44h12" {...st(t.ink, 2.6)} />
      <path d="M34 38l-4 4M66 38l4 4" {...st(t.soft, 1.8)} />
    </g>,
  )
export const MoodDown = ({ t }: AP) => face(t, <path d="M38 66q12-10 24 0" {...st(t.ink, 2.6)} />)
export const MoodExcited = ({ t }: AP) =>
  face(
    t,
    <path d="M36 58q14 16 28 0z" fill={t.blush} fillOpacity="0.7" {...st(t.ink, 2.6)} />,
    <g>
      <path d="M32 44q8-7 16 0M52 44q8-7 16 0" {...st(t.ink, 2.6)} />
    </g>,
  )
export const MoodAnxious = ({ t }: AP) =>
  face(
    t,
    <path d="M38 64q6-5 12 0t12 0" {...st(t.ink, 2.6)} />,
    <g>
      <circle cx="40" cy="44" r="3" fill={t.ink} stroke="none" />
      <circle cx="60" cy="44" r="3" fill={t.ink} stroke="none" />
      <path d="M30 32l6 4M70 32l-6 4" {...st(t.soft, 2)} />
    </g>,
  )
export const MoodAngry = ({ t }: AP) =>
  face(
    t,
    <path d="M38 66q12-8 24 0" {...st(t.ink, 2.6)} />,
    <g>
      <circle cx="40" cy="46" r="3" fill={t.ink} stroke="none" />
      <circle cx="60" cy="46" r="3" fill={t.ink} stroke="none" />
      <path d="M32 38l12 4M68 38l-12 4" {...st(t.ink, 2.8)} />
    </g>,
  )
export const MoodWarm = ({ t }: AP) =>
  face(
    t,
    <path d="M38 60q12 10 24 0" {...st(t.ink, 2.6)} />,
    <g>
      <path d="M34 46q6-6 12 0M54 46q6-6 12 0" {...st(t.ink, 2.6)} />
      <circle cx="34" cy="56" r="4" fill={t.blush} fillOpacity="0.7" stroke="none" />
      <circle cx="66" cy="56" r="4" fill={t.blush} fillOpacity="0.7" stroke="none" />
    </g>,
  )

/* ---------------- 物件 ---------------- */

export const Umbrella = ({ t }: AP) => (
  <g>
    <path d="M14 50c0-20 16-32 36-32s36 12 36 32z" fill={t.cool} fillOpacity="0.5" {...st(t.ink, 2.6)} />
    <path d="M50 50v28a8 8 0 0 0 16 0" {...st(t.ink, 2.6)} />
    <path d="M32 50c0-10 8-14 18-14s18 4 18 14" {...st(t.soft, 2)} />
    <path d="M22 74l-4 10M40 74l-4 10M58 74l-4 10" {...st(t.cool, 2.2)} />
  </g>
)

export const Chalkboard = ({ t }: AP) => (
  <g>
    <rect x="12" y="20" width="76" height="48" rx="3" fill={t.accent2} fillOpacity="0.14" {...st(t.ink, 2.6)} />
    <path d="M22 34h28M22 44h20" {...st(t.soft, 2.2)} />
    <path d="M62 38h16M62 46h10" {...st(t.accent, 2.2)} />
    <rect x="12" y="70" width="76" height="6" rx="2" fill={t.wood} {...st(t.ink, 2)} />
    <path d="M30 73h10" {...st(t.white, 3)} />
  </g>
)

export const Notebook = ({ t }: AP) => (
  <g>
    <rect x="24" y="16" width="52" height="68" rx="4" fill={t.white} {...st(t.ink, 2.6)} />
    <path d="M34 10v80" {...st(t.accent, 2.2)} />
    <path d="M44 32h24M44 44h24M44 56h16" {...st(t.soft, 2)} />
    <path d="M44 70l8 6 12-14" {...st(t.accent, 3)} />
  </g>
)

export const Book = ({ t }: AP) => (
  <g>
    <path d="M18 26h30c4 0 6 2 6 6v46c0-4-2-6-6-6H18z" fill={t.white} {...st(t.ink, 2.4)} />
    <path d="M82 26H52c-4 0-6 2-6 6v46c0-4 2-6 6-6h30z" fill={t.paperDeep} {...st(t.ink, 2.4)} />
    <path d="M26 38h16M26 48h12M58 38h16M58 48h12" {...st(t.soft, 2)} />
  </g>
)

export const Cup = ({ t }: AP) => (
  <g>
    <path d="M30 34h34v26a12 12 0 0 1-12 12H42a12 12 0 0 1-12-12z" fill={t.white} {...st(t.ink, 2.6)} />
    <path d="M64 40h6a9 9 0 0 1 0 18h-6" {...st(t.ink, 2.4)} />
    <path d="M30 46h34" {...st(t.warm, 4)} />
    <path d="M40 24q-4-6 0-10M50 24q-4-6 0-10" {...st(t.soft, 2)} />
  </g>
)

export const Flower = ({ t }: AP) => (
  <g>
    <path d="M50 52v38" {...st(t.accent2, 2.6)} />
    <path d="M50 70c-9 0-14-4-16-9 9-1 14 2 16 9zM50 78c9 0 14-4 16-9-9-1-14 2-16 9z" fill={t.leaf} fillOpacity="0.75" {...st(t.accent2, 2)} />
    {[0, 72, 144, 216, 288].map((deg) => (
      <ellipse key={deg} cx="50" cy="18" rx="7.5" ry="10" fill={t.blush} fillOpacity="0.6" {...st(t.accent, 2)} transform={`rotate(${deg} 50 34)`} />
    ))}
    <circle cx="50" cy="34" r="6" fill={t.warm} {...st(t.accent, 2)} />
  </g>
)

export const Cat = ({ t }: AP) => (
  <g>
    <path d="M28 40l-4-16 16 8M72 40l4-16-16 8" fill={t.warm} fillOpacity="0.6" {...st(t.ink, 2.4)} />
    <path d="M26 44c0-12 10-20 24-20s24 8 24 20c0 16-10 26-24 26S26 60 26 44z" fill={t.white} {...st(t.ink, 2.6)} />
    <circle cx="40" cy="44" r="3" fill={t.ink} stroke="none" />
    <circle cx="60" cy="44" r="3" fill={t.ink} stroke="none" />
    <path d="M50 50l-4 5h8z" fill={t.accent} {...st(t.accent, 1.6)} />
    <path d="M50 55q-6 6-11 0M50 55q6 6 11 0" {...st(t.ink, 2)} />
    <path d="M24 50h-8M24 56l-8 3M76 50h8M76 56l8 3" {...st(t.soft, 1.8)} />
  </g>
)

export const Lamp = ({ t }: AP) => (
  <g>
    <path d="M36 26h28l14 26H22z" fill={t.warm} fillOpacity="0.75" {...st(t.ink, 2.4)} />
    <path d="M50 52v22" {...st(t.ink, 2.6)} />
    <path d="M34 80h32" {...st(t.ink, 2.8)} />
    <path d="M34 60l-6 6M66 60l6 6" {...st(t.accent, 2)} />
  </g>
)

/* ---------------- 人物 ---------------- */

export const TeacherPerson = ({ t }: AP) => (
  <g>
    <circle cx="44" cy="22" r="9" fill={t.white} {...st(t.ink, 2.6)} />
    <path d="M36 16c4-6 12-6 16 0" {...st(t.ink, 2.2)} />
    <path d="M44 31v24" {...st(t.ink, 2.8)} />
    <path d="M44 55l-9 23M44 55l9 23" {...st(t.ink, 2.8)} />
    <path d="M44 36l-12 8M44 36l14 6" {...st(t.ink, 2.8)} />
    <path d="M58 42l14-10" {...st(t.accent, 2.4)} />
    <circle cx="74" cy="30" r="2" fill={t.accent} stroke="none" />
  </g>
)

export const StudentPerson = ({ t }: AP) => (
  <g>
    <circle cx="40" cy="24" r="9" fill={t.white} {...st(t.ink, 2.6)} />
    <path d="M32 18c4-6 12-6 16 0" {...st(t.ink, 2.2)} />
    <path d="M40 33v20" {...st(t.ink, 2.8)} />
    <path d="M40 40l16 10" {...st(t.ink, 2.6)} />
    <rect x="54" y="50" width="34" height="4" rx="1" fill={t.wood} {...st(t.ink, 2)} />
    <path d="M60 54v22M84 54v22" {...st(t.ink, 2)} />
    <path d="M28 58h12" {...st(t.wood, 6)} />
    <path d="M30 58v18" {...st(t.ink, 2.2)} />
  </g>
)




/* ---------------- 更多活动 ---------------- */

export const Shower = ({ t }: AP) => (
  <g>
    <path d="M30 18h32a10 10 0 0 1 10 10v6H20v-6a10 10 0 0 1 10-10z" fill={t.white} {...st(t.ink, 2.4)} />
    <path d="M24 34v6M34 34v8M44 34v6M54 34v8M64 34v6M70 34v8" {...st(t.cool, 2.4)} />
    <circle cx="50" cy="64" r="9" fill={t.white} {...st(t.ink, 2.2)} />
    <path d="M32 84q8-10 18-10t18 10" fill={t.white} {...st(t.ink, 2.2)} />
    <circle cx="30" cy="52" r="3" fill={t.white} {...st(t.ink, 1.4)} />
    <circle cx="70" cy="50" r="2.4" fill={t.white} {...st(t.ink, 1.4)} />
  </g>
)

export const Hiking = ({ t }: AP) => (
  <g>
    <path d="M10 78l24-34 16 22 12-14 28 26z" fill={t.leaf} fillOpacity="0.45" {...st(t.accent2, 2.2)} />
    <path d="M34 44V26l12 6-12 6" fill={t.accent} fillOpacity="0.75" {...st(t.accent, 1.4)} />
    <path d="M34 44v34" {...st(t.ink, 2)} />
    <circle cx="62" cy="52" r="6" fill={t.white} {...st(t.ink, 2)} />
    <path d="M62 58v14M62 64l-7 5M62 64l8 4M62 72l-6 12M62 72l7 12" {...st(t.ink, 2.2)} />
  </g>
)

export const Trekking = ({ t }: AP) => (
  <g>
    <circle cx="46" cy="26" r="8" fill={t.white} {...st(t.ink, 2.2)} />
    <path d="M46 34v22M46 40l-9 8M46 40l10 6" {...st(t.ink, 2.4)} />
    <path d="M46 56l-8 24M46 56l10 22" {...st(t.ink, 2.4)} />
    <rect x="56" y="32" width="16" height="20" rx="4" fill={t.warm} fillOpacity="0.6" {...st(t.ink, 2)} />
    <path d="M56 38h16" {...st(t.ink, 1.4)} />
    <path d="M20 86q10-6 20 0t20 0" fill="none" {...st(t.soft, 1.6)} />
  </g>
)

export const Swimming = ({ t }: AP) => (
  <g>
    <circle cx="54" cy="40" r="8" fill={t.white} {...st(t.ink, 2.2)} />
    <path d="M54 48q-8 4-14 0" fill="none" {...st(t.ink, 2.2)} />
    <path d="M62 46q10-8 18 2" fill="none" {...st(t.ink, 2.2)} />
    <path d="M8 64q10-8 20 0t20 0 20 0 20 0" fill="none" {...st(t.cool, 3)} />
    <path d="M8 76q10-8 20 0t20 0 20 0 20 0" fill="none" {...st(t.cool, 2.4)} opacity="0.7" />
  </g>
)

export const DeskWork = ({ t }: AP) => (
  <g>
    <circle cx="42" cy="26" r="9" fill={t.white} {...st(t.ink, 2.2)} />
    <path d="M42 35v10" {...st(t.ink, 2.2)} />
    <rect x="46" y="40" width="26" height="18" rx="2" fill={t.white} {...st(t.ink, 2.2)} />
    <path d="M59 58v6" {...st(t.ink, 1.8)} />
    <path d="M20 68h64M28 68v16M76 68v16" {...st(t.wood, 3)} />
    <rect x="26" y="52" width="16" height="6" rx="1" fill={t.cool} {...st(t.ink, 1.6)} />
    <rect x="12" y="44" width="8" height="24" rx="3" fill={t.ink2} fillOpacity="0.3" {...st(t.ink, 1.6)} />
  </g>
)

export const Yoga = ({ t }: AP) => (
  <g>
    <circle cx="50" cy="26" r="9" fill={t.white} {...st(t.ink, 2.2)} />
    <path d="M50 35v16" {...st(t.ink, 2.2)} />
    <path d="M50 40l-14 8M50 40l14 8" {...st(t.ink, 2)} />
    <path d="M50 51q-16 6-18 16h36q-2-10-18-16z" fill={t.white} {...st(t.ink, 2.2)} />
    <path d="M32 74h36" {...st(t.ink, 2.6)} />
  </g>
)

export const Gym = ({ t }: AP) => (
  <g>
    <rect x="14" y="40" width="72" height="10" rx="4" fill={t.ink2} fillOpacity="0.35" {...st(t.ink, 2.4)} />
    <rect x="8" y="34" width="10" height="22" rx="3" fill={t.ink2} fillOpacity="0.55" {...st(t.ink, 2.2)} />
    <rect x="82" y="34" width="10" height="22" rx="3" fill={t.ink2} fillOpacity="0.55" {...st(t.ink, 2.2)} />
    <rect x="20" y="36" width="7" height="18" rx="2" fill={t.ink2} fillOpacity="0.45" {...st(t.ink, 1.8)} />
    <rect x="73" y="36" width="7" height="18" rx="2" fill={t.ink2} fillOpacity="0.45" {...st(t.ink, 1.8)} />
    <path d="M42 70h16" {...st(t.soft, 2)} opacity="0.6" />
  </g>
)

export const DogWalk = ({ t }: AP) => (
  <g>
    {/* 身体 */}
    <path d="M34 60q0-12 14-12h14q10 0 12 9l2 9q1 6-6 6H42q-8 0-8-12z" fill={t.warm} fillOpacity="0.55" {...st(t.ink, 2.2)} />
    {/* 头 */}
    <circle cx="80" cy="46" r="10" fill={t.warm} fillOpacity="0.55" {...st(t.ink, 2.2)} />
    {/* 耳朵 */}
    <path d="M74 38l-3-9 9 4z" fill={t.ink2} {...st(t.ink, 1.6)} />
    {/* 眼睛 + 鼻子 */}
    <circle cx="84" cy="44" r="1.8" fill={t.ink} />
    <circle cx="90" cy="49" r="2.2" fill={t.ink} />
    {/* 尾巴 */}
    <path d="M34 54q-8-8-2-14" fill="none" {...st(t.ink, 2.4)} strokeLinecap="round" />
    {/* 腿 */}
    <path d="M44 72v12M56 72v12M68 72v12M80 70v14" {...st(t.ink, 2.2)} strokeLinecap="round" />
    <path d="M40 84h6M52 84h6M64 84h6M76 84h7" {...st(t.ink, 2.4)} strokeLinecap="round" />
    {/* 牵引绳 + 手 */}
    <path d="M70 58q-16 6-26 12" fill="none" {...st(t.ink, 1.4)} opacity="0.75" />
    <circle cx="20" cy="74" r="6" fill={t.white} {...st(t.ink, 1.8)} />
  </g>
)

export const Cooking = ({ t }: AP) => (
  <g>
    <path d="M16 52h52v14a12 12 0 0 1-12 12H28a12 12 0 0 1-12-12z" fill={t.white} {...st(t.ink, 2.4)} />
    <path d="M68 56h14" {...st(t.ink, 3.4)} strokeLinecap="round" />
    <path d="M26 44q-4-8 0-12M40 42q-4-8 0-12M54 44q-4-8 0-12" {...st(t.soft, 1.8)} />
    <path d="M22 52h40" {...st(t.ink, 2.6)} />
  </g>
)

export const Cleaning = ({ t }: AP) => (
  <g>
    <path d="M62 16l-8 44" {...st(t.wood, 4)} />
    <path d="M44 58l20-2 6 26-28 2z" fill={t.warm} fillOpacity="0.6" {...st(t.ink, 2.2)} />
    <path d="M48 66l-2 14M56 65l-1 14M64 64l0 14" {...st(t.ink, 1.6)} />
    <circle cx="26" cy="34" r="3" fill={t.soft} opacity="0.6" />
    <circle cx="34" cy="24" r="2" fill={t.soft} opacity="0.5" />
  </g>
)

export const Gamepad = ({ t }: AP) => (
  <g>
    <path d="M24 34h52q10 0 12 12l4 24q2 12-8 12-6 0-10-8l-4-8H32l-4 8q-4 8-10 8-10 0-8-12l4-24q2-12 10-12z" fill={t.white} {...st(t.ink, 2.4)} />
    <path d="M34 52h10M39 47v10" {...st(t.ink, 2.2)} />
    <circle cx="64" cy="50" r="3" fill={t.ink2} />
    <circle cx="72" cy="58" r="3" fill={t.accent} />
  </g>
)

export const Camera = ({ t }: AP) => (
  <g>
    <rect x="12" y="34" width="76" height="44" rx="6" fill={t.white} {...st(t.ink, 2.4)} />
    <rect x="34" y="26" width="22" height="9" rx="3" fill={t.white} {...st(t.ink, 2)} />
    <circle cx="50" cy="56" r="14" fill={t.cool} fillOpacity="0.4" {...st(t.ink, 2.2)} />
    <circle cx="50" cy="56" r="7" fill={t.cool} {...st(t.ink, 1.8)} />
    <circle cx="76" cy="44" r="3" fill={t.accent} fillOpacity="0.7" {...st(t.accent, 1.2)} />
  </g>
)

/* ---------------- 更多出行 ---------------- */

export const Train = ({ t }: AP) => (
  <g>
    <path d="M24 34q0-12 12-12h28q12 0 12 12v36H24z" fill={t.white} {...st(t.ink, 2.6)} />
    <path d="M31 32h12v12H31zM45 32h12v12H45zM59 32h10v12H59z" fill={t.cool} {...st(t.ink, 1.8)} />
    <circle cx="36" cy="56" r="3" fill={t.warm} {...st(t.ink, 1.6)} />
    <circle cx="64" cy="56" r="3" fill={t.warm} {...st(t.ink, 1.6)} />
    <path d="M22 70h56" {...st(t.ink, 2.4)} />
    <path d="M16 78h68M24 74v8M40 74v8M56 74v8M72 74v8" {...st(t.ink, 2)} />
  </g>
)

export const Subway = ({ t }: AP) => (
  <g>
    <circle cx="50" cy="50" r="28" fill={t.white} {...st(t.ink, 2.6)} />
    <path d="M37 64V34l13 17 13-17v30" fill="none" {...st(t.accent2, 5)} />
  </g>
)

export const Plane = ({ t }: AP) => (
  <g>
    <path d="M50 16c3.6 0 5.6 4 5.6 9.6V40l24 13v7.6l-24-6.4v13l8 6v5.6L50 74l-13.6 4.8V73l8-6V54l-24 6.4V53l24-13V25.6C44.4 20 46.4 16 50 16z" fill={t.white} {...st(t.ink, 2.4)} />
    <path d="M50 22v10" {...st(t.cool, 3)} />
  </g>
)

export const Taxi = ({ t }: AP) => (
  <g>
    <path d="M14 62h72v8a6 6 0 0 1-6 6H20a6 6 0 0 1-6-6z" fill={t.warm} {...st(t.ink, 2.4)} />
    <path d="M30 62l7-16h26l7 16z" fill={t.white} {...st(t.ink, 2.4)} />
    <path d="M38 48l4-8h16l4 8z" fill={t.cool} {...st(t.ink, 1.6)} />
    <rect x="42" y="20" width="16" height="9" rx="2" fill={t.ink} {...st(t.ink, 1.8)} />
    <path d="M46 24h8" stroke={t.paper} strokeWidth="2" />
    <circle cx="30" cy="70" r="8" fill={t.paperDeep} {...st(t.ink, 2.4)} />
    <circle cx="70" cy="70" r="8" fill={t.paperDeep} {...st(t.ink, 2.4)} />
  </g>
)

export const Bike = ({ t }: AP) => (
  <g>
    <circle cx="28" cy="66" r="16" fill="none" {...st(t.ink, 2.4)} />
    <circle cx="72" cy="66" r="16" fill="none" {...st(t.ink, 2.4)} />
    <path d="M28 66l14-26h16l14 26" fill="none" {...st(t.ink, 2.4)} />
    <path d="M42 40h16M58 40l8 26" {...st(t.ink, 2.2)} />
    <path d="M36 34h12" {...st(t.ink, 3)} />
    <path d="M50 34v8" {...st(t.ink, 2.2)} />
  </g>
)

export const Coach = ({ t }: AP) => (
  <g>
    <rect x="10" y="30" width="80" height="34" rx="5" fill={t.white} {...st(t.ink, 2.4)} />
    <path d="M16 36h18v12H16zM38 36h18v12H38zM60 36h24v12H60z" fill={t.cool} {...st(t.ink, 1.6)} />
    <path d="M10 58h80" {...st(t.ink, 2)} />
    <circle cx="30" cy="68" r="8" fill={t.paperDeep} {...st(t.ink, 2.4)} />
    <circle cx="70" cy="68" r="8" fill={t.paperDeep} {...st(t.ink, 2.4)} />
  </g>
)

export const Boat = ({ t }: AP) => (
  <g>
    <path d="M14 62h72l-8 16H22z" fill={t.wood} {...st(t.ink, 2.4)} />
    <path d="M50 16v44M50 20l22 34H50z" fill={t.white} {...st(t.ink, 2.2)} />
    <path d="M50 24l-16 28h16z" fill={t.cool} {...st(t.ink, 1.8)} />
    <path d="M10 84q10-6 20 0t20 0 20 0 20 0" fill="none" {...st(t.ink, 2)} />
  </g>
)

/* ---------------- 更多吃的 ---------------- */

export const Malatang = ({ t }: AP) => (
  <g>
    <path d="M22 50h56c0 20-12 32-28 32S22 70 22 50z" fill={t.white} {...st(t.ink, 2.4)} />
    <path d="M16 50h68" {...st(t.ink, 2.6)} />
    <path d="M36 46V24M50 46V18M64 46V24" {...st(t.wood, 2.6)} />
    <circle cx="36" cy="22" r="5" fill={t.accent} fillOpacity="0.6" {...st(t.ink, 1.4)} />
    <circle cx="50" cy="16" r="5" fill={t.warm} fillOpacity="0.8" {...st(t.ink, 1.4)} />
    <circle cx="64" cy="22" r="5" fill={t.leaf} fillOpacity="0.7" {...st(t.ink, 1.4)} />
  </g>
)

export const Crayfish = ({ t }: AP) => (
  <g>
    <path d="M34 44q10-10 22-4t12 18q-2 12-16 12t-20-10q-4-8 2-16z" fill={t.accent} fillOpacity="0.55" {...st(t.ink, 2.2)} />
    <path d="M34 44q-10-6-14 2t6 12" fill="none" {...st(t.accent, 2.4)} />
    <path d="M68 44q10-6 14 2t-6 12" fill="none" {...st(t.accent, 2.4)} />
    <path d="M40 66q4 8 12 8t12-8" fill="none" {...st(t.ink, 1.8)} />
    <circle cx="46" cy="48" r="2" fill={t.ink} />
    <circle cx="58" cy="48" r="2" fill={t.ink} />
    <path d="M36 36l-8-8M64 36l8-8" {...st(t.ink, 1.6)} />
  </g>
)

export const FishDish = ({ t }: AP) => (
  <g>
    {/* 汤碗 */}
    <path d="M18 52h64c0 18-12 28-32 28S18 70 18 52z" fill={t.white} {...st(t.ink, 2.4)} />
    <path d="M14 52h72" {...st(t.ink, 2.6)} />
    {/* 汤 */}
    <path d="M26 58q24 8 48 0" fill="none" {...st(t.warm, 5)} opacity="0.55" />
    {/* 鱼片 */}
    <path d="M30 46q8-8 16-2t14 0" fill={t.white} {...st(t.ink, 1.8)} />
    <path d="M40 40q7-6 14-1" fill={t.white} {...st(t.ink, 1.6)} />
    {/* 酸菜 */}
    <path d="M56 44q7-5 13 1M60 40q6-4 11 1" fill="none" {...st(t.leaf, 2.6)} />
    {/* 辣椒 */}
    <path d="M72 44c3-3 7-1 6 3-3 2-6 0-6-3z" fill={t.accent} fillOpacity="0.8" {...st(t.accent, 1.2)} />
  </g>
)

export const BBQMeat = ({ t }: AP) => (
  <g>
    <rect x="16" y="52" width="68" height="9" rx="3" fill={t.ink2} fillOpacity="0.3" {...st(t.ink, 2.2)} />
    <path d="M24 52v-8M38 52v-8M52 52v-8M66 52v-8" {...st(t.ink, 1.6)} />
    <path d="M28 40q6-6 12 0t12 0 12 0" fill={t.warm} fillOpacity="0.7" {...st(t.warm, 3)} />
    <path d="M16 70h68" {...st(t.ink, 2.4)} />
    <path d="M30 26q-4-6 0-10M52 24q-4-6 0-10" {...st(t.soft, 1.6)} />
  </g>
)

export const Pizza = ({ t }: AP) => (
  <g>
    <path d="M50 18l30 56H20z" fill={t.warm} {...st(t.ink, 2.4)} />
    <path d="M22 74h56" {...st(t.ink, 3)} />
    <circle cx="46" cy="46" r="5" fill={t.accent} fillOpacity="0.6" {...st(t.accent, 1.2)} />
    <circle cx="58" cy="58" r="5" fill={t.accent} fillOpacity="0.6" {...st(t.accent, 1.2)} />
    <circle cx="42" cy="62" r="4" fill={t.accent} fillOpacity="0.5" {...st(t.accent, 1.2)} />
  </g>
)

export const Sushi = ({ t }: AP) => (
  <g>
    {/* 饭团 + 鱼片 */}
    <path d="M20 66q0-10 14-10t14 10q0 8-14 8t-14-8z" fill={t.white} {...st(t.ink, 2)} />
    <path d="M19 58q15-12 30 0q-8 6-15 6t-15-6z" fill={t.blush} fillOpacity="0.85" {...st(t.ink, 1.8)} />
    <path d="M26 52l3-3M34 50l3-3" {...st(t.white, 1.6)} />
    {/* 卷寿司 */}
    <circle cx="66" cy="60" r="14" fill={t.white} {...st(t.ink, 2)} />
    <path d="M66 46a14 14 0 0 1 0 28" fill={t.ink2} fillOpacity="0.55" {...st(t.ink, 1.4)} />
    <circle cx="66" cy="60" r="6" fill={t.leaf} fillOpacity="0.8" {...st(t.accent2, 1.2)} />
  </g>
)

export const FriedChicken = ({ t }: AP) => (
  <g>
    <path d="M56 22q12-8 20 2t-6 20q-8 6-16 0-6-6-2-14z" fill={t.warm} fillOpacity="0.75" {...st(t.ink, 2.2)} />
    <path d="M50 40L30 62" {...st(t.ink, 7)} />
    <path d="M50 40L30 62" {...st(t.paperDeep, 4.6)} />
    <circle cx="30" cy="62" r="6" fill={t.white} {...st(t.ink, 2)} />
  </g>
)

export const Jianbing = ({ t }: AP) => (
  <g>
    {/* 卷起来的饼 */}
    <path d="M28 34h44q8 0 8 10v30q0 10-10 10H34q-10 0-10-10V44q0-10 4-10z" fill={t.warm} fillOpacity="0.75" {...st(t.ink, 2.4)} />
    <path d="M24 62q26 8 52 0" fill="none" {...st(t.accent, 2.4)} />
    <path d="M24 52q26 8 52 0" fill="none" {...st(t.leaf, 2.2)} />
    {/* 切口露馅 */}
    <ellipse cx="30" cy="44" rx="6" ry="9" fill={t.white} {...st(t.ink, 1.8)} />
    <circle cx="30" cy="42" r="2.4" fill={t.warm} {...st(t.ink, 1)} />
  </g>
)

export const SoyMilk = ({ t }: AP) => (
  <g>
    <path d="M30 34h40l-4 44H34z" fill={t.white} {...st(t.ink, 2.4)} />
    <path d="M30 34h40" {...st(t.ink, 2.6)} />
    <path d="M50 14v18" {...st(t.ink, 2.6)} />
    <path d="M28 58h44" {...st(t.warm, 3)} />
    <path d="M22 74q10-10 22-4" fill={t.warm} fillOpacity="0.6" {...st(t.warm, 3)} />
  </g>
)

export const IceCream = ({ t }: AP) => (
  <g>
    <path d="M34 52h32l-14 32z" fill={t.warm} fillOpacity="0.6" {...st(t.ink, 2.4)} />
    <path d="M34 52q0-10 8-10t8 10q0-8 8-8t8 8" fill={t.blush} fillOpacity="0.8" {...st(t.ink, 2.2)} />
    <circle cx="50" cy="20" r="7" fill={t.accent} fillOpacity="0.6" {...st(t.ink, 1.8)} />
  </g>
)

export const Drink = ({ t }: AP) => (
  <g>
    <path d="M32 34h30l-4 46H36z" fill={t.warm} fillOpacity="0.35" {...st(t.ink, 2.4)} />
    <path d="M38 50h20l-3 26H41z" fill={t.accent} fillOpacity="0.55" />
    <path d="M46 34V16" {...st(t.ink, 2.2)} />
    <path d="M32 34h30" {...st(t.ink, 2.6)} />
  </g>
)

export const Tangyuan = ({ t }: AP) => (
  <g>
    <ellipse cx="50" cy="64" rx="32" ry="14" fill={t.white} {...st(t.ink, 2.2)} />
    <circle cx="38" cy="58" r="9" fill={t.white} {...st(t.ink, 1.8)} />
    <circle cx="54" cy="54" r="9" fill={t.white} {...st(t.ink, 1.8)} />
    <circle cx="64" cy="62" r="8" fill={t.white} {...st(t.ink, 1.8)} />
    <path d="M34 46q-4-6 0-10M62 40q-4-6 0-10" {...st(t.soft, 1.6)} />
  </g>
)

/* ---------------- 地方小吃 ---------------- */

export const BeefNoodle = ({ t }: AP) => (
  <g>
    {/* 碗身 */}
    <path d="M22 52h56c0 20-12 30-28 30S22 72 22 52z" fill={t.white} {...st(t.ink, 2.4)} />
    {/* 碗里的面 */}
    <path d="M29 58q7-6 14 0t14 0M31 64q7-5 13 0t12 0M34 70q6-4 11 0" {...st(t.warm, 2.2)} />
    {/* 牛杂块 */}
    <path d="M33 44h11v9H33z" fill={t.ink2} fillOpacity="0.45" {...st(t.ink, 1.7)} />
    <path d="M52 42h11v10H52z" fill={t.ink2} fillOpacity="0.45" {...st(t.ink, 1.7)} />
    <path d="M66 47h9v7h-9z" fill={t.ink2} fillOpacity="0.4" {...st(t.ink, 1.5)} />
    {/* 碗沿 */}
    <path d="M18 52h64" {...st(t.ink, 2.8)} />
    {/* 葱花 + 辣椒 */}
    <path d="M40 38l3-3M58 37l3-3" {...st(t.accent2, 2)} />
    <path d="M76 30c4-3 8 0 7 4-3 3-7 0-7-4z" fill={t.accent} fillOpacity="0.8" {...st(t.accent, 1.3)} />
    {/* 热气 */}
    <path d="M36 26q-4-6 0-10M48 24q-4-6 0-10" {...st(t.soft, 1.8)} />
  </g>
)

export const ChickenFeet = ({ t }: AP) => (
  <g>
    {/* 石臼：宽口 + 厚沿 */}
    <path d="M22 44h56l-7 26c-2 7-6 10-11 10H40c-5 0-9-3-11-10z" fill={t.ink2} fillOpacity="0.14" {...st(t.ink, 2.4)} />
    <path d="M20 44q30 9 60 0" fill={t.white} {...st(t.ink, 2.2)} />
    {/* 鸡爪：三趾，圆头 */}
    <g>
      <path d="M38 42v-9" {...st(t.warm, 3.2)} />
      <path d="M38 33l-6-6M38 33l6-6M38 33v-8" {...st(t.warm, 2.8)} />
      <circle cx="32" cy="26" r="2" fill={t.warm} {...st(t.ink, 1.1)} />
      <circle cx="44" cy="26" r="2" fill={t.warm} {...st(t.ink, 1.1)} />
      <circle cx="38" cy="24" r="2" fill={t.warm} {...st(t.ink, 1.1)} />
    </g>
    <g>
      <path d="M58 42v-8" {...st(t.warm, 3.2)} />
      <path d="M58 34l-5-6M58 34l5-6" {...st(t.warm, 2.8)} />
      <circle cx="53" cy="27" r="1.9" fill={t.warm} {...st(t.ink, 1.1)} />
      <circle cx="63" cy="27" r="1.9" fill={t.warm} {...st(t.ink, 1.1)} />
    </g>
    {/* 辣椒 + 青柠 */}
    <path d="M68 36c4-2 7 1 6 5-3 2-7-1-6-5z" fill={t.accent} fillOpacity="0.85" {...st(t.accent, 1.3)} />
    <path d="M20 30a6 6 0 1 0 12 0a6 6 0 1 0-12 0" fill={t.leaf} fillOpacity="0.55" {...st(t.accent2, 1.4)} />
    <path d="M26 24v12M20 30h12" {...st(t.accent2, 0.9)} />
    {/* 杵 */}
    <path d="M76 66l9-12" {...st(t.ink, 6)} />
    <path d="M76 66l9-12" {...st(t.wood, 4)} />
  </g>
)

export const OysterOmelette = ({ t }: AP) => (
  <g>
    {/* 盘 */}
    <ellipse cx="50" cy="64" rx="40" ry="13" fill={t.white} {...st(t.ink, 2.2)} />
    {/* 蛋饼 */}
    <ellipse cx="50" cy="57" rx="34" ry="13" fill={t.warm} fillOpacity="0.9" {...st(t.ink, 2)} />
    <path d="M26 55q24-9 48 0" {...st(t.warm, 1.4)} opacity="0.8" />
    {/* 牡蛎：不规则小团 */}
    <path d="M34 54q5-5 10-1t-2 6q-6 2-8-5z" fill={t.ink2} fillOpacity="0.35" {...st(t.ink, 1.3)} />
    <path d="M52 58q5-4 9 0t-2 5q-6 1-7-5z" fill={t.ink2} fillOpacity="0.35" {...st(t.ink, 1.3)} />
    <path d="M62 50q4-3 7 0t-1 4q-5 1-6-4z" fill={t.ink2} fillOpacity="0.3" {...st(t.ink, 1.2)} />
    {/* 青菜 */}
    <path d="M44 62q6-7 12-3" fill="none" {...st(t.accent2, 2.4)} />
    <path d="M30 60q4-5 8-2" fill="none" {...st(t.accent2, 2)} />
    {/* 酱汁 */}
    <path d="M38 66q12-3 24 1" fill="none" {...st(t.accent, 2.4)} />
    {/* 热气 */}
    <path d="M34 34q-4-6 0-10M50 32q-4-6 0-10" {...st(t.soft, 1.8)} />
  </g>
)

/* ---------------- 出行 ---------------- */

export const Car = ({ t }: AP) => (
  <g>
    {/* 车身 */}
    <path d="M10 50h80v9a7 7 0 0 1-7 7H17a7 7 0 0 1-7-7z" fill={t.accent} fillOpacity="0.26" {...st(t.ink, 2.6)} />
    {/* 车顶 */}
    <path d="M30 50l8-14h24l10 14z" fill={t.white} {...st(t.ink, 2.6)} />
    {/* 车窗 */}
    <path d="M36 48l6-10h7v10zM55 48V38h6l6 10z" fill={t.cool} fillOpacity="0.9" {...st(t.ink, 1.8)} />
    {/* 轮子 */}
    <circle cx="30" cy="68" r="9" fill={t.paperDeep} {...st(t.ink, 2.6)} />
    <circle cx="30" cy="68" r="3.4" fill={t.white} {...st(t.ink, 1.8)} />
    <circle cx="70" cy="68" r="9" fill={t.paperDeep} {...st(t.ink, 2.6)} />
    <circle cx="70" cy="68" r="3.4" fill={t.white} {...st(t.ink, 1.8)} />
    {/* 车灯 */}
    <path d="M86 54h6v5h-6z" fill={t.warm} {...st(t.ink, 1.6)} />
  </g>
)

export const Scooter = ({ t }: AP) => (
  <g>
    <circle cx="28" cy="68" r="11" fill={t.paperDeep} {...st(t.ink, 2.6)} />
    <circle cx="72" cy="68" r="11" fill={t.paperDeep} {...st(t.ink, 2.6)} />
    <path d="M28 68l14-22h18l10 22" {...st(t.ink, 2.6)} />
    <path d="M42 46l-4-12h10" {...st(t.ink, 2.6)} />
    <rect x="48" y="42" width="18" height="9" rx="3" fill={t.accent} fillOpacity="0.35" {...st(t.ink, 2)} />
    <path d="M72 68l6-16" {...st(t.ink, 2.2)} />
  </g>
)

/* ---------------- 吃的 ---------------- */

export const FriedNoodles = ({ t }: AP) => (
  <g>
    <ellipse cx="50" cy="62" rx="34" ry="16" fill={t.white} {...st(t.ink, 2.4)} />
    {/* 面：卷曲的面条 */}
    <path d="M28 58q7-7 14 0t14 0t14 0" {...st(t.accent, 2.6)} />
    <path d="M32 50q7-6 14 0t14 0" {...st(t.accent, 2.2)} />
    <path d="M38 44q6-5 12 0t12 0" {...st(t.accent, 1.9)} />
    {/* 青菜 / 蛋丝 */}
    <circle cx="42" cy="54" r="3.2" fill={t.accent2} fillOpacity="0.6" stroke="none" />
    <circle cx="62" cy="52" r="2.6" fill={t.warm} stroke="none" />
    <path d="M70 62q-3 3-6 2" {...st(t.ink, 1.6)} />
    {/* 筷子 */}
    <path d="M66 22l12 22M74 20l8 22" {...st(t.ink, 2)} />
    {/* 热气 */}
    <path d="M38 34q-4-6 0-10M48 32q-4-6 0-10" {...st(t.soft, 1.8)} />
  </g>
)

export const FriedRiceNoodles = ({ t }: AP) => (
  <g>
    <ellipse cx="50" cy="62" rx="34" ry="16" fill={t.white} {...st(t.ink, 2.4)} />
    {/* 粉：扁平的宽条 */}
    <path d="M24 60q8-5 14 1M38 58q8-5 14 1M52 59q8-5 14 1M62 55q7-5 13 0" {...st(t.warm, 4.2)} />
    <path d="M28 52q8-4 14 1M44 51q8-4 14 1M58 52q8-4 12 1" {...st(t.warm, 3.8)} />
    {/* 豆芽 + 辣椒 */}
    <path d="M34 66q4-3 7 0M56 68q4-3 7 0" {...st(t.ink, 1.6)} />
    <path d="M66 58c4-3 8-1 7 3-3 3-7 1-7-3z" fill={t.accent} fillOpacity="0.75" {...st(t.accent, 1.4)} />
    {/* 筷子 */}
    <path d="M20 24l10 22M28 22l6 22" {...st(t.ink, 2)} />
    <path d="M40 34q-4-6 0-10M50 32q-4-6 0-10" {...st(t.soft, 1.8)} />
  </g>
)

/* ---------------- 老师日常 ---------------- */

export const MorningRead = ({ t }: AP) => (
  <g>
    <path d="M20 40c9-4 19-4 28 0 9-4 19-4 28 0v34c-9-4-19-4-28 0-9-4-19-4-28 0z" fill={t.white} {...st(t.ink, 2.4)} />
    <path d="M48 40v34" {...st(t.ink, 2)} />
    <path d="M28 50h14M28 58h14M58 50h14M58 58h11" {...st(t.soft, 1.9)} />
    <circle cx="76" cy="24" r="10" fill={t.warm} fillOpacity="0.85" {...st(t.accent, 2.2)} />
    <path d="M76 8v-3M90 24h3M62 24h-3M86 14l2-2" {...st(t.accent, 2)} />
  </g>
)

export const Patrol = ({ t }: AP) => (
  <g>
    <rect x="52" y="20" width="26" height="34" rx="2" fill={t.white} {...st(t.ink, 2.2)} />
    <path d="M58 28h14M58 34h14M58 40h9" {...st(t.soft, 1.9)} />
    <circle cx="32" cy="26" r="8" fill={t.warm} {...st(t.ink, 2.4)} />
    <path d="M32 34v22" {...st(t.ink, 2.6)} />
    <path d="M32 56l-7 18M32 56l7 18" {...st(t.ink, 2.6)} />
    <path d="M32 38l-8 10M32 38l10 6" {...st(t.ink, 2.4)} />
    <path d="M14 80h40" {...st(t.soft, 2)} />
  </g>
)

export const Exam = ({ t }: AP) => (
  <g>
    <rect x="18" y="42" width="46" height="34" rx="2" fill={t.white} {...st(t.ink, 2.4)} />
    <path d="M26 52h30M26 60h22M26 68h14" {...st(t.soft, 1.9)} />
    <path d="M70 30a14 14 0 1 1-28 0 14 14 0 0 1 28 0z" fill={t.paperDeep} {...st(t.ink, 2.2)} />
    <path d="M56 24v7l5 3" {...st(t.accent, 2.2)} />
    <path d="M24 82h36" {...st(t.soft, 2)} />
  </g>
)

export const HomeVisit = ({ t }: AP) => (
  <g>
    <path d="M14 50L38 28l24 22" fill="none" {...st(t.ink, 2.6)} />
    <path d="M20 46v34h36V46" fill={t.white} {...st(t.ink, 2.4)} />
    <rect x="32" y="60" width="12" height="20" fill={t.wood} fillOpacity="0.5" {...st(t.ink, 1.8)} />
    <circle cx="66" cy="52" r="8" fill={t.warm} {...st(t.ink, 2.4)} />
    <path d="M66 60v16" {...st(t.ink, 2.6)} />
    <path d="M66 82l-6 8M66 82l6 8" {...st(t.ink, 2.4)} />
    <path d="M66 64l-9 4M66 64l9 4" {...st(t.ink, 2.2)} />
  </g>
)

export const Paperwork = ({ t }: AP) => (
  <g>
    <path d="M26 14h36l12 12v58H26z" fill={t.white} {...st(t.ink, 2.4)} />
    <path d="M62 14v12h12" fill="none" {...st(t.ink, 2.2)} />
    <path d="M34 34h26M34 44h26M34 54h18" {...st(t.soft, 1.9)} />
    <path d="M44 72l22-22 8 8-22 22-11 3z" fill={t.warm} fillOpacity="0.7" {...st(t.ink, 2.2)} />
    <path d="M58 58l8 8" {...st(t.ink, 1.8)} />
  </g>
)

export const Ball = ({ t }: AP) => (
  <g>
    <circle cx="50" cy="50" r="28" fill={t.warm} fillOpacity="0.55" {...st(t.ink, 2.6)} />
    <path d="M22 50h56M50 22v56" {...st(t.ink, 2)} />
    <path d="M30 30q20 12 40 0M30 70q20-12 40 0" {...st(t.ink, 2)} />
  </g>
)

export const Grocery = ({ t }: AP) => (
  <g>
    <path d="M24 34h52l-6 46H30z" fill={t.white} {...st(t.ink, 2.4)} />
    <path d="M38 34c0-10 5-16 12-16s12 6 12 16" fill="none" {...st(t.ink, 2.2)} />
    <path d="M34 48q6-6 12 0" {...st(t.accent2, 3)} />
    <circle cx="58" cy="50" r="7" fill={t.accent} fillOpacity="0.5" {...st(t.accent, 1.8)} />
    <path d="M56 43q3-5 6-1" {...st(t.accent2, 1.8)} />
  </g>
)
