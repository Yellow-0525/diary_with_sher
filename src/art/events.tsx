import type { Theme } from './theme'
import { Student, TeacherMe } from './character'

export type AP = { t: Theme }
const SW = 0.9
const st = (c: string, w = SW) =>
  ({ stroke: c, strokeWidth: w, strokeLinecap: 'round', strokeLinejoin: 'round' }) as const

const Heart = ({ t, x, y, s = 1 }: { t: Theme; x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 3c-3-5-9-2-9 3 0 5 9 9 9 9s9-4 9-9c0-5-6-8-9-3z" fill={t.blush} fillOpacity="0.8" {...st(t.accent, 1.4)} />
  </g>
)

const Bang = ({ t, x, y, s = 1 }: { t: Theme; x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0v8" stroke={t.accent} strokeWidth={3.4} strokeLinecap="round" />
    <circle cx="0" cy="13" r="1.7" fill={t.accent} />
  </g>
)

const Teacher = ({ t, x, y, s, pose, mood = 'happy' }: { t: Theme; x: number; y: number; s: number; pose: any; mood?: any }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <TeacherMe t={t} pose={pose} mood={mood} />
  </g>
)

/** 抓早恋：围墙、树、牵手的小情侣、抱臂盯着他们的老师 */
export const SceneRomance = ({ t }: AP) => (
  <g>
    {/* 天 */}
    <path d="M28 22a8 8 0 0 1 8-8 9 9 0 0 1 17 3 7 7 0 0 1 1 13H30a8 8 0 0 1-2-8z" fill={t.white} fillOpacity="0.8" {...st(t.cool, 0.8)} />
    <path d="M150 18a6 6 0 0 1 6-6 7 7 0 0 1 13 2 5 5 0 0 1 1 10h-20a6 6 0 0 1 0-6z" fill={t.white} fillOpacity="0.8" {...st(t.cool, 0.7)} />
    <path d="M96 16q4-4 8 0M106 20q3-3 6 0" {...st(t.soft, 0.8)} />
    {/* 围墙 */}
    <rect x="0" y="40" width="200" height="64" fill={t.paperDeep} fillOpacity="0.9" />
    <path d="M0 40h200" {...st(t.ink, 0.9)} />
    <path d="M0 58h200M0 76h200" {...st(t.soft, 0.55)} />
    <path d="M46 40v64M96 40v64M146 40v64" {...st(t.soft, 0.55)} />
    {/* 墙上的标语 */}
    <rect x="104" y="46" width="34" height="12" fill={t.white} {...st(t.soft, 0.6)} />
    <path d="M109 52h24" {...st(t.soft, 0.6)} />
    {/* 树 */}
    <path d="M180 104V74" {...st(t.ink, 1.3)} />
    <circle cx="180" cy="62" r="19" fill={t.leaf} fillOpacity="0.6" {...st(t.accent2, 1)} />
    <path d="M171 54q4-5 9-3M184 52q5-2 8 3" {...st(t.accent2, 0.8)} />
    {/* 小情侣 */}
    <Student t={t} hair="short" x={124} y={70} s={0.95} arm="hand" />
    <Student t={t} hair="pony" x={148} y={70} s={0.95} arm="hand" />
    <path d="M130 82h10" {...st(t.ink, 1.5)} />
    <Heart t={t} x={136} y={40} s={1.1} />
    {/* 老师：抱臂 */}
    <Teacher t={t} x={26} y={33} s={0.82} pose="cross" mood="stern" />
    <Bang t={t} x={62} y={30} s={0.95} />
    <path d="M96 52q7 5 3 11" {...st(t.cool, 1.5)} />
  </g>
)

/** 私下买卖手机：走廊里一手交钱一手交货，老师伸手叫停 */
export const ScenePhoneDeal = ({ t }: AP) => (
  <g>
    {/* 走廊窗 */}
    <rect x="0" y="16" width="200" height="26" fill={t.sky} fillOpacity="0.85" />
    <path d="M0 16h200M0 42h200" {...st(t.ink, 0.9)} />
    <path d="M52 16v26M104 16v26M156 16v26" {...st(t.ink, 0.7)} />
    {/* 地面 */}
    <path d="M0 100h200" {...st(t.ink, 0.9)} />
    {/* 储物柜 */}
    <rect x="6" y="54" width="26" height="46" fill={t.wood} fillOpacity="0.55" {...st(t.ink, 0.8)} />
    <path d="M12 92h14M19 92v-6" {...st(t.ink, 0.7)} />
    {/* 两个学生 */}
    <Student t={t} hair="short" x={86} y={70} s={0.95} arm="hand" />
    <Student t={t} hair="pony" x={114} y={70} s={0.95} arm="hand" />
    {/* 手机 + 钞票 */}
    <rect x="96" y="72" width="10" height="15" rx="2" fill={t.cool} {...st(t.ink, 1.2)} />
    <rect x="106" y="76" width="13" height="8" rx="1" fill={t.warm} {...st(t.accent2, 1)} />
    <path d="M108 80h9" {...st(t.accent2, 0.8)} />
    {/* 老师：伸手制止 */}
    <Teacher t={t} x={130} y={34} s={0.8} pose="point" mood="stern" />
    <Bang t={t} x={190} y={30} s={0.95} />
  </g>
)

/** 学生聚众围堵：一群脑袋挤在走廊里，老师拦在前面 */
export const SceneCrowd = ({ t }: AP) => (
  <g>
    <rect x="0" y="10" width="200" height="26" fill={t.paperDeep} fillOpacity="0.55" />
    <path d="M0 36h200" {...st(t.soft, 0.7)} />
    <path d="M0 100h200" {...st(t.ink, 0.9)} />
    {/* 围观的学生（前后错落） */}
    <Student t={t} hair="short" x={112} y={74} s={0.9} arm="up" />
    <Student t={t} hair="pony" x={132} y={68} s={0.92} />
    <Student t={t} hair="short" x={152} y={74} s={0.9} arm="up" />
    <Student t={t} hair="pony" x={172} y={69} s={0.92} />
    <Student t={t} hair="short" x={190} y={75} s={0.9} />
    {/* 被围在中间的那个（略小、靠后） */}
    <Student t={t} hair="short" x={142} y={62} s={0.7} />
    {/* 起哄的线条 */}
    <path d="M120 48q6-6 12 0" {...st(t.accent, 1.2)} />
    <path d="M166 46q6-6 12 0" {...st(t.accent, 1.2)} />
    {/* 老师：张手拦在中间 */}
    <Teacher t={t} x={22} y={33} s={0.84} pose="wave" mood="stern" />
    <Bang t={t} x={104} y={26} s={0.95} />
    <path d="M96 50q7 5 3 11" {...st(t.cool, 1.4)} />
  </g>
)

/** 带学生做实验：实验台、器材、两个学生、老师举着烧杯讲解 */
export const SceneExperiment = ({ t }: AP) => (
  <g>
    {/* 器材架 */}
    <rect x="0" y="16" width="200" height="20" fill={t.paperDeep} fillOpacity="0.7" />
    <path d="M0 36h200" {...st(t.ink, 0.9)} />
    <path d="M30 18v16M66 18v16M102 18v16M138 18v16M174 18v16" {...st(t.ink, 0.6)} />
    <rect x="36" y="21" width="7" height="13" fill={t.accent} fillOpacity="0.55" {...st(t.ink, 0.6)} />
    <rect x="72" y="23" width="6" height="11" fill={t.accent2} fillOpacity="0.55" {...st(t.ink, 0.6)} />
    <rect x="108" y="23" width="6" height="11" fill={t.cool} fillOpacity="0.9" {...st(t.ink, 0.6)} />
    <rect x="144" y="21" width="7" height="13" fill={t.warm} fillOpacity="0.8" {...st(t.ink, 0.6)} />
    {/* 实验台 */}
    <rect x="0" y="86" width="200" height="7" fill={t.wood} {...st(t.ink, 0.9)} />
    <path d="M10 93v11M190 93v11" {...st(t.ink, 0.9)} />
    {/* 两个学生 */}
    <Student t={t} hair="short" x={104} y={52} s={0.92} arm="hand" />
    <Student t={t} hair="pony" x={146} y={52} s={0.92} arm="hand" />
    {/* 器材 */}
    <path d="M66 66h16l4 20H62z" fill={t.cool} fillOpacity="0.8" {...st(t.ink, 1.1)} />
    <path d="M66 76h16" {...st(t.accent2, 1)} />
    <circle cx="72" cy="62" r="1.8" fill={t.accent} stroke="none" />
    <circle cx="78" cy="56" r="1.4" fill={t.accent} stroke="none" />
    <path d="M124 68v18M119 86h10" {...st(t.ink, 0.9)} />
    <circle cx="124" cy="72" r="3.2" fill={t.accent} fillOpacity="0.65" stroke="none" />
    {/* 老师：举着烧杯 */}
    <Teacher t={t} x={12} y={30} s={0.84} pose="beaker" />
    <path d="M64 44q10 4 5 12" {...st(t.accent2, 1.3)} />
  </g>
)

/* ---------------- 事件小图标（时间轴/卡片角标用） ---------------- */

export const IconHeart = ({ t }: AP) => (
  <g>
    <path d="M50 78C30 64 22 52 22 42c0-10 8-16 16-14 5 1 9 5 12 10 3-5 7-9 12-10 8-2 16 4 16 14 0 10-8 22-28 36z" fill={t.blush} fillOpacity="0.6" {...st(t.accent, 2.6)} />
    <circle cx="40" cy="40" r="2.4" fill={t.ink} />
    <circle cx="60" cy="40" r="2.4" fill={t.ink} />
    <path d="M43 50q7 6 14 0" {...st(t.ink, 2.2)} />
  </g>
)

export const IconPhoneDeal = ({ t }: AP) => (
  <g>
    <rect x="34" y="18" width="30" height="50" rx="4" fill={t.cool} fillOpacity="0.7" {...st(t.ink, 2.6)} />
    <path d="M43 24h12" {...st(t.ink, 2)} />
    <rect x="52" y="56" width="26" height="15" rx="2" fill={t.warm} {...st(t.accent2, 2.2)} />
    <path d="M58 63h14" {...st(t.accent2, 1.8)} />
    <path d="M74 40l10-6M78 48h10" {...st(t.accent, 2.4)} />
  </g>
)

export const IconCrowd = ({ t }: AP) => (
  <g>
    <circle cx="34" cy="46" r="11" fill={t.warm} {...st(t.ink, 2.4)} />
    <circle cx="60" cy="38" r="12" fill={t.warm} {...st(t.ink, 2.4)} />
    <circle cx="86" cy="46" r="11" fill={t.warm} {...st(t.ink, 2.4)} />
    <path d="M22 78c0-8 5-14 12-14s12 6 12 14" {...st(t.ink, 2.2)} />
    <path d="M48 78c0-9 5-16 12-16s12 7 12 16" {...st(t.ink, 2.2)} />
    <path d="M74 78c0-8 5-14 12-14s12 6 12 14" {...st(t.ink, 2.2)} />
  </g>
)

export const IconFlask = ({ t }: AP) => (
  <g>
    <path d="M42 20h16v22l14 30a8 8 0 0 1-7 11H35a8 8 0 0 1-7-11l14-30z" fill={t.cool} fillOpacity="0.55" {...st(t.ink, 2.6)} />
    <path d="M40 62h22" {...st(t.accent2, 2.4)} />
    <path d="M44 26h12" {...st(t.ink, 2)} />
    <circle cx="46" cy="72" r="2.6" fill={t.accent} stroke="none" />
    <circle cx="56" cy="78" r="2" fill={t.accent} stroke="none" />
  </g>
)

export const IconTalk = ({ t }: AP) => (
  <g>
    <path d="M16 30h44a8 8 0 0 1 8 8v22a8 8 0 0 1-8 8H34l-12 12V68h-6a8 8 0 0 1-8-8V38a8 8 0 0 1 8-8z" fill={t.white} {...st(t.ink, 2.6)} />
    <path d="M26 44h26M26 54h18" {...st(t.soft, 2.2)} />
    <circle cx="76" cy="66" r="9" fill={t.warm} {...st(t.ink, 2.4)} />
    <path d="M66 88c0-6 4-11 10-11s10 5 10 11" {...st(t.ink, 2.2)} />
  </g>
)
