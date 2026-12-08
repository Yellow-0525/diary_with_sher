import type { Theme } from './theme'
import { TeacherMe } from './character'
import { Car } from './glyphs'

export type AP = { t: Theme }
const SW = 0.9
const st = (c: string, w = SW) =>
  ({ stroke: c, strokeWidth: w, strokeLinecap: 'round', strokeLinejoin: 'round' }) as const

/** 场景统一画布：200 × 120 */

/** 开车上下班：远山、公路、小车、速度线 */
export const Drive = ({ t }: AP) => (
  <g>
    <path d="M30 26a9 9 0 0 1 9-9 10 10 0 0 1 19 3 8 8 0 0 1 1 15H32a9 9 0 0 1-2-9z" fill={t.white} fillOpacity="0.85" {...st(t.cool, 0.8)} />
    <path d="M0 96l24-22 18 14 20-26 22 24 18-10 14 12" fill={t.leaf} fillOpacity="0.38" {...st(t.accent2, 0.8)} />
    <rect x="0" y="96" width="200" height="24" fill={t.paperDeep} {...st(t.ink, 0.9)} />
    <path d="M8 108h18M40 108h18M72 108h18M104 108h18M136 108h18M168 108h18" {...st(t.white, 2.2)} />
    <g transform="translate(44 40) scale(0.95)">
      <Car t={t} />
    </g>
    <path d="M18 72h14M12 82h18" {...st(t.soft, 1.1)} />
    <path d="M182 96V72" {...st(t.ink, 1.2)} />
    <circle cx="182" cy="64" r="12" fill={t.leaf} fillOpacity="0.6" {...st(t.accent2, 0.9)} />
  </g>
)

export const Classroom = ({ t }: AP) => (
  <g>
    <rect x="18" y="12" width="102" height="48" rx="2" fill={t.accent2} fillOpacity="0.14" {...st(t.ink)} />
    <path d="M26 24h46M26 34h62M26 44h30" {...st(t.soft, 1.2)} />
    <path d="M86 20l6-4M86 32l12-6" {...st(t.accent, 1.2)} />
    <path d="M18 63h102" {...st(t.ink, 0.9)} />
    <path d="M28 60h14M50 60h8" {...st(t.white, 2.4)} />
    <rect x="134" y="12" width="52" height="40" rx="2" fill={t.sky} {...st(t.ink)} />
    <path d="M160 12v40M134 32h52" {...st(t.ink, 0.8)} />
    {/* 讲台前的「我」：先画人再画讲台，让讲台挡住下半身 */}
    <g transform="translate(20 50) scale(0.5)">
      <TeacherMe t={t} pose="point" />
    </g>
    <rect x="14" y="80" width="52" height="7" rx="2" fill={t.wood} {...st(t.ink, 0.9)} />
    <rect x="17" y="87" width="46" height="8" fill={t.paperDeep} {...st(t.ink, 0.9)} />
    <path d="M20 95v9M60 95v9" {...st(t.ink, 0.9)} />
    <path d="M26 75h24v5H26z" fill={t.white} {...st(t.ink, 0.7)} />
    <rect x="92" y="88" width="40" height="6" rx="2" fill={t.wood} {...st(t.ink, 0.9)} />
    <rect x="146" y="88" width="40" height="6" rx="2" fill={t.wood} {...st(t.ink, 0.9)} />
    <path d="M98 94v13M126 94v13M152 94v13M180 94v13" {...st(t.ink, 0.8)} />
    <path d="M106 88v-7h6v7M160 88v-7h6v7" {...st(t.soft, 0.8)} />
  </g>
)

export const Canteen = ({ t }: AP) => (
  <g>
    <rect x="52" y="8" width="96" height="20" rx="2" fill={t.paperDeep} {...st(t.ink, 0.9)} />
    <path d="M62 15h30M62 21h20M104 15h34M104 21h22" {...st(t.soft, 0.9)} />
    <rect x="10" y="46" width="180" height="8" rx="2" fill={t.wood} {...st(t.ink, 0.9)} />
    <path d="M18 54v26M182 54v26" {...st(t.ink, 0.9)} />
    <path d="M10 66h180" {...st(t.soft, 0.7)} />
    <ellipse cx="30" cy="42" rx="12" ry="4" fill={t.white} {...st(t.ink, 0.8)} />
    <ellipse cx="62" cy="42" rx="12" ry="4" fill={t.white} {...st(t.ink, 0.8)} />
    <path d="M24 34q3-6 0-10M34 34q3-6 0-10M56 34q3-6 0-10" {...st(t.soft, 0.9)} />
    <path d="M120 36h44v6h-44z" fill={t.white} {...st(t.ink, 0.8)} />
    <path d="M126 30h12v6h-12z" fill={t.warm} fillOpacity="0.75" {...st(t.ink, 0.7)} />
    <path d="M144 32h12v4h-12z" fill={t.accent2} fillOpacity="0.45" {...st(t.ink, 0.7)} />
    <rect x="28" y="86" width="58" height="6" rx="2" fill={t.wood} {...st(t.ink, 0.9)} />
    <path d="M34 92v16M80 92v16" {...st(t.ink, 0.9)} />
    <path d="M44 80v6M62 80v6" {...st(t.ink, 0.8)} />
    <ellipse cx="53" cy="78" rx="11" ry="3" fill={t.white} {...st(t.ink, 0.8)} />
    <rect x="112" y="86" width="58" height="6" rx="2" fill={t.wood} {...st(t.ink, 0.9)} />
    <path d="M118 92v16M164 92v16" {...st(t.ink, 0.9)} />
    <ellipse cx="141" cy="78" rx="11" ry="3" fill={t.white} {...st(t.ink, 0.8)} />
    <path d="M132 74q3-6 0-10M150 74q3-6 0-10" {...st(t.soft, 0.8)} />
  </g>
)

export const Office = ({ t }: AP) => (
  <g>
    <rect x="124" y="12" width="60" height="42" rx="2" fill={t.sky} {...st(t.ink)} />
    <path d="M154 12v42M124 33h60" {...st(t.ink, 0.8)} />
    <path d="M132 18l50 32M132 32l20 12" {...st(t.cool, 1)} />
    <rect x="12" y="58" width="112" height="7" rx="2" fill={t.wood} {...st(t.ink, 0.9)} />
    <path d="M18 65v30M118 65v30" {...st(t.ink, 0.9)} />
    <rect x="30" y="38" width="34" height="20" rx="1" fill={t.white} {...st(t.ink, 0.8)} />
    <path d="M22 58h50l-3 5H25z" fill={t.paperDeep} {...st(t.ink, 0.7)} />
    <rect x="70" y="48" width="26" height="10" rx="1" fill={t.white} {...st(t.ink, 0.7)} />
    <path d="M74 51h18" {...st(t.soft, 0.7)} />
    <path d="M104 48h8v10h-8z" fill={t.white} {...st(t.ink, 0.7)} />
    <path d="M108 44q-3-4 0-7" {...st(t.soft, 0.8)} />
    <ellipse cx="82" cy="86" rx="14" ry="7" fill={t.paperDeep} {...st(t.soft, 0.8)} />
    <path d="M68 86v10M96 86v10" {...st(t.ink, 0.8)} />
    <rect x="140" y="66" width="50" height="34" rx="2" fill={t.paperDeep} {...st(t.soft, 0.7)} />
    <path d="M148 76h34M148 86h22" {...st(t.soft, 0.7)} />
    <rect x="10" y="104" width="180" height="8" rx="2" fill={t.paperDeep} {...st(t.soft, 0.6)} />
  </g>
)

export const HomeRoom = ({ t }: AP) => (
  <g>
    <rect x="14" y="12" width="54" height="40" rx="2" fill={t.cool} fillOpacity="0.65" {...st(t.ink)} />
    <path d="M41 12v40M14 32h54" {...st(t.ink, 0.8)} />
    <circle cx="30" cy="24" r="5" fill={t.warm} fillOpacity="0.85" {...st(t.warm, 0.6)} />
    <path d="M90 12h40v6H90z" fill={t.wood} {...st(t.ink, 0.8)} />
    <path d="M96 18v10M124 18v10" {...st(t.soft, 0.7)} />
    <path d="M84 62h74v30H84z" fill={t.white} {...st(t.ink, 0.9)} />
    <path d="M84 72h74" {...st(t.soft, 0.8)} />
    <rect x="78" y="54" width="18" height="8" rx="2" fill={t.blush} fillOpacity="0.7" {...st(t.ink, 0.7)} />
    <path d="M84 62v-8h6" {...st(t.ink, 0.7)} />
    <ellipse cx="120" cy="104" rx="40" ry="7" fill={t.paperDeep} {...st(t.soft, 0.6)} />
    <path d="M164 40h14v58h-14z" fill={t.wood} fillOpacity="0.4" {...st(t.ink, 0.8)} />
    <path d="M168 34q8-4 6 6" {...st(t.leaf, 1.4)} />
    <path d="M170 50h4M170 62h4M170 74h4" {...st(t.soft, 0.7)} />
  </g>
)

export const Playground = ({ t }: AP) => (
  <g>
    <path d="M4 96h192" {...st(t.ink)} />
    <ellipse cx="96" cy="104" rx="72" ry="12" fill={t.accent2} fillOpacity="0.12" {...st(t.soft, 0.7)} />
    <ellipse cx="96" cy="104" rx="46" ry="7" {...st(t.soft, 0.6)} />
    <path d="M26 40v56M26 40h6M34 40h6" {...st(t.ink, 1.4)} />
    <path d="M34 36v10" {...st(t.ink, 1.2)} />
    <path d="M30 62c-8-8-6-18 4-20 10 2 12 12 4 20z" fill={t.leaf} fillOpacity="0.55" {...st(t.accent2, 1.2)} />
    <path d="M170 46v50" {...st(t.ink, 1.4)} />
    <path d="M170 60c-10-8-8-22 4-24 12 2 14 16 4 24z" fill={t.leaf} fillOpacity="0.55" {...st(t.accent2, 1.2)} />
    <path d="M60 96V80h8v16M128 96V80h8v16" {...st(t.ink, 1.2)} />
    <path d="M74 96V86h10v10" {...st(t.soft, 1)} />
    <path d="M96 96V72" {...st(t.ink, 1.2)} />
    <path d="M96 84c-10 0-14-6-14-10 10-2 14 2 14 10zM96 84c10 0 14-6 14-10-10-2-14 2-14 10z" {...st(t.accent2, 1.4)} />
  </g>
)

export const Street = ({ t }: AP) => (
  <g>
    <path d="M10 74h180" {...st(t.ink)} />
    <path d="M6 74v-24h34v24M46 74V38h30v36M82 74V30h34v44M122 74V44h28v30M156 74V36h30v38" fill={t.paperDeep} {...st(t.ink, 0.9)} />
    <path d="M14 56h8v8h-8zM24 56h8v8h-8zM52 48h8v8h-8zM64 48h8v8h-8zM90 40h8v8h-8zM102 40h8v8h-8zM130 54h8v8h-8zM164 46h8v8h-8z" fill={t.white} {...st(t.soft, 0.7)} />
    <path d="M10 94h180" {...st(t.soft, 0.7)} />
    <path d="M24 104h14M56 104h14M88 104h14M120 104h14M152 104h14" {...st(t.white, 2)} />
    <circle cx="72" cy="92" r="7" {...st(t.ink, 1.1)} />
    <path d="M79 92h22l6-8 8 8" {...st(t.accent, 1.4)} />
    <ellipse cx="150" cy="92" rx="12" ry="3" fill={t.cool} fillOpacity="0.7" {...st(t.cool, 0.7)} />
    <path d="M20 20q6-8 14-4" {...st(t.soft, 0.8)} />
  </g>
)

export const MeetingRoom = ({ t }: AP) => (
  <g>
    <rect x="120" y="10" width="66" height="38" rx="2" fill={t.white} {...st(t.ink, 0.9)} />
    <path d="M128 40v-8l9-7 9 10 9-12 9 17z" fill={t.accent2} fillOpacity="0.35" {...st(t.accent2, 0.8)} />
    <path d="M126 20h48" {...st(t.soft, 0.7)} />
    {[34, 62, 90, 118].map((x) => (
      <g key={x}>
        <circle cx={x} cy="50" r="7" fill={t.white} {...st(t.ink, 0.9)} />
        <path d={`M${x - 11} 74c0-7 5-12 11-12s11 5 11 12`} fill={t.paperDeep} {...st(t.ink, 0.9)} />
      </g>
    ))}
    <rect x="16" y="76" width="168" height="7" rx="2" fill={t.wood} {...st(t.ink, 0.9)} />
    <path d="M22 83v20M178 83v20" {...st(t.ink, 0.9)} />
    <path d="M44 72h12M100 72h12" {...st(t.soft, 0.8)} />
  </g>
)

export const Lab = ({ t }: AP) => (
  <g>
    <rect x="14" y="14" width="46" height="30" rx="2" fill={t.cool} fillOpacity="0.5" {...st(t.ink, 0.9)} />
    <path d="M22 22h30M22 30h30M22 38h20" {...st(t.soft, 0.7)} />
    <rect x="10" y="64" width="180" height="7" rx="2" fill={t.wood} {...st(t.ink, 0.9)} />
    <path d="M16 71v29M184 71v29" {...st(t.ink, 0.9)} />
    <path d="M40 64v-10h14v10" fill={t.white} {...st(t.ink, 0.9)} />
    <path d="M40 54h14l4 10H36z" fill={t.cool} fillOpacity="0.6" {...st(t.ink, 0.8)} />
    <path d="M64 64V50h10v14" fill={t.white} {...st(t.ink, 0.9)} />
    <circle cx="69" cy="56" r="3" fill={t.accent} fillOpacity="0.5" stroke="none" />
    <path d="M96 64v-8h4v8M104 64v-8h4v8" {...st(t.ink, 0.8)} />
    <path d="M128 46v18M120 46h16M132 40l8-8" {...st(t.ink, 0.9)} />
    <circle cx="142" cy="30" r="4" {...st(t.ink, 0.9)} />
    <path d="M160 64v-22h18v22" fill={t.white} {...st(t.ink, 0.9)} />
    <path d="M160 52h18" {...st(t.soft, 0.7)} />
    <path d="M10 100h180" {...st(t.soft, 0.7)} />
  </g>
)
