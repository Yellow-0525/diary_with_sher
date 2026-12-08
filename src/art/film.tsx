import type { Theme } from './theme'

/**
 * 动画电影风插画：渐变塑形、明暗分层、边缘光。
 * 和上一版的区别不在配色，在画法本身——每个形体都有亮面/暗面/高光。
 * 坐标：200×120，脚底为原点向上为负。
 */

const C = {
  line: '#5b3346',
  skin: '#ffdcc4',
  skinD: '#eda87f',
  skinL: '#fff0e2',
  hair: '#3d2130',
  hairD: '#241019',
  hairL: '#7a4a5e',
  dress: '#fff8f5',
  dressD: '#e8ccd6',
  dressS: '#c9a3b4',
  rose: '#d8617f',
  roseD: '#a13f58',
  roseL: '#f6b9c9',
  gold: '#e0ab55',
  mint: '#b7dbc8',
  mintD: '#84b39c',
  wall: '#fdeee2',
  wallD: '#f2d3c2',
  floor: '#efd9c2',
  floorD: '#d8b795',
  wood: '#e3c39f',
  woodD: '#bc9070',
  white: '#ffffff',
  shadow: '#8a5568',
}

const Grads = () => (
  <defs>
    <radialGradient id="fxSkin" cx="38%" cy="30%" r="78%">
      <stop offset="0%" stopColor={C.skinL} />
      <stop offset="55%" stopColor={C.skin} />
      <stop offset="100%" stopColor={C.skinD} />
    </radialGradient>
    <linearGradient id="fxHair" x1="0" y1="0" x2="0.7" y2="1">
      <stop offset="0%" stopColor={C.hairL} />
      <stop offset="45%" stopColor={C.hair} />
      <stop offset="100%" stopColor={C.hairD} />
    </linearGradient>
    <linearGradient id="fxDress" x1="0.1" y1="0" x2="0.9" y2="1">
      <stop offset="0%" stopColor="#ffffff" />
      <stop offset="60%" stopColor={C.dress} />
      <stop offset="100%" stopColor={C.dressD} />
    </linearGradient>
    <linearGradient id="fxRose" x1="0" y1="0" x2="0.3" y2="1">
      <stop offset="0%" stopColor={C.roseL} />
      <stop offset="55%" stopColor={C.rose} />
      <stop offset="100%" stopColor={C.roseD} />
    </linearGradient>
    <linearGradient id="fxWall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#fff6ec" />
      <stop offset="70%" stopColor={C.wall} />
      <stop offset="100%" stopColor={C.wallD} />
    </linearGradient>
    <linearGradient id="fxFloor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor={C.floorD} />
      <stop offset="35%" stopColor={C.floor} />
      <stop offset="100%" stopColor="#e7cdb0" />
    </linearGradient>
    <linearGradient id="fxSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#dcefff" />
      <stop offset="100%" stopColor="#fdf1f4" />
    </linearGradient>
    <radialGradient id="fxCheek" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#f58fa8" stopOpacity="0.55" />
      <stop offset="100%" stopColor="#f58fa8" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="fxLight" cx="50%" cy="0%" r="80%">
      <stop offset="0%" stopColor="#fff8e2" stopOpacity="0.7" />
      <stop offset="100%" stopColor="#fff8e2" stopOpacity="0" />
    </radialGradient>
  </defs>
)

type Pose = 'stand' | 'point' | 'cross' | 'wave' | 'flask' | 'sing'
type Mood = 'smile' | 'joy' | 'angry' | 'surprise'

/** 主角：大眼、渐变皮肤、有体积的裙摆、边缘光 */
export function Heroine({
  x,
  y,
  s = 1,
  pose = 'stand',
  mood = 'smile',
  flip = false,
}: {
  x: number
  y: number
  s?: number
  pose?: Pose
  mood?: Mood
  flip?: boolean
}) {
  const eye = (cx: number) => (
    <g>
      <path d={`M${cx - 4.6} -60.5q4.6-4.4 9.2 0q-4.6 5.2-9.2 0z`} fill={C.white} />
      <ellipse cx={cx} cy={-60.2} rx="2.9" ry="3.4" fill={C.hairD} />
      <ellipse cx={cx} cy={-59.6} rx="2.9" ry="2.4" fill="#6d3b52" />
      <circle cx={cx + 0.9} cy={-61.4} r="1.15" fill={C.white} />
      <circle cx={cx - 1.2} cy={-59.2} r="0.65" fill={C.white} opacity="0.85" />
      <path d={`M${cx - 4.8} -61q4.8-4.8 9.6 0`} fill="none" stroke={C.hairD} strokeWidth="1.5" strokeLinecap="round" />
    </g>
  )
  return (
    <g transform={`translate(${x} ${y}) scale(${s})${flip ? ' scale(-1 1)' : ''}`}>
      <Grads />
      <ellipse cx="0" cy="0.5" rx="21" ry="4.2" fill={C.shadow} opacity="0.2" />
      {/* 裙摆 */}
      <path d="M-10 -26q-7 14-15 24.5q25 5.5 50 0Q17 -12 10 -26z" fill="url(#fxDress)" stroke={C.line} strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M-8 -24q-4 12-9 21M0 -25v22M8 -24q4 12 9 21" fill="none" stroke={C.dressS} strokeWidth="1.1" opacity="0.55" />
      <path d="M-24 -3q24 5.5 48 0" fill="none" stroke={C.dressS} strokeWidth="1.6" opacity="0.7" />
      {/* 上身 */}
      <path d="M-9.5 -40q9.5 5 19 0l1.5 14q-11 3.5-22 0z" fill="url(#fxDress)" stroke={C.line} strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M-9.5 -40q9.5 5 19 0" fill="none" stroke={C.rose} strokeWidth="2" strokeLinecap="round" />
      <path d="M-11 -27q11 3 22 0l0.6 3.4q-11.6 3-23.2 0z" fill="url(#fxRose)" />
      <circle cx="0" cy="-24.6" r="1.9" fill={C.gold} />
      {/* 手臂 */}
      {pose === 'stand' && (
        <>
          <path d="M-9.5 -39q-7.5 5-8.5 15" fill="none" stroke="url(#fxSkin)" strokeWidth="4.6" strokeLinecap="round" />
          <path d="M9.5 -39q7.5 5 8.5 15" fill="none" stroke="url(#fxSkin)" strokeWidth="4.6" strokeLinecap="round" />
        </>
      )}
      {pose === 'cross' && (
        <>
          <path d="M-9.5 -38q-8 4-8 12" fill="none" stroke="url(#fxSkin)" strokeWidth="4.6" strokeLinecap="round" />
          <path d="M9.5 -38q8 4 8 12" fill="none" stroke="url(#fxSkin)" strokeWidth="4.6" strokeLinecap="round" />
          <path d="M-13 -26.5q13 3 26 0" fill="none" stroke={C.skin} strokeWidth="4.2" strokeLinecap="round" />
        </>
      )}
      {pose === 'point' && (
        <>
          <path d="M-9.5 -39q-7.5 5-8.5 14" fill="none" stroke="url(#fxSkin)" strokeWidth="4.6" strokeLinecap="round" />
          <path d="M9.5 -41q10 0 18.5-7" fill="none" stroke="url(#fxSkin)" strokeWidth="4.6" strokeLinecap="round" />
          <circle cx="29" cy="-49" r="2.9" fill={C.skin} />
        </>
      )}
      {pose === 'wave' && (
        <>
          <path d="M-9.5 -39q-7.5 5-8.5 14" fill="none" stroke="url(#fxSkin)" strokeWidth="4.6" strokeLinecap="round" />
          <path d="M9.5 -41q9-7 10.5-18" fill="none" stroke="url(#fxSkin)" strokeWidth="4.6" strokeLinecap="round" />
          <circle cx="20.6" cy="-60" r="3.1" fill={C.skin} />
        </>
      )}
      {pose === 'sing' && (
        <>
          <path d="M-9.5 -40q-8-6-11-16" fill="none" stroke="url(#fxSkin)" strokeWidth="4.6" strokeLinecap="round" />
          <path d="M9.5 -40q8-6 11-16" fill="none" stroke="url(#fxSkin)" strokeWidth="4.6" strokeLinecap="round" />
        </>
      )}
      {pose === 'flask' && (
        <>
          <path d="M-9.5 -39q-7.5 5-8.5 14" fill="none" stroke="url(#fxSkin)" strokeWidth="4.6" strokeLinecap="round" />
          <path d="M9.5 -39q8 2 11 7" fill="none" stroke="url(#fxSkin)" strokeWidth="4.6" strokeLinecap="round" />
          <path d="M18 -33h9l4.5 12.5H13.5z" fill="#d9f0f7" stroke={C.line} strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M16 -26.5h13" stroke={C.mintD} strokeWidth="3.2" strokeLinecap="round" />
          <path d="M21 -35.5v-3.5" stroke={C.line} strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {/* 头发（后层） */}
      <path d="M-15 -58q-4 16 1 26q4 5 9 1q-6-12-2-27z" fill="url(#fxHair)" />
      <path d="M15 -58q4 16-1 26q-4 5-9 1q6-12 2-27z" fill="url(#fxHair)" />
      {/* 脖子 + 头 */}
      <path d="M-3.6 -49h7.2v9h-7.2z" fill={C.skinD} />
      <g transform="translate(0 -3) scale(0.94)">
      <path d="M0 -72q13 0 14 14q1 9-6 13q-4 2.5-8 2.5t-8-2.5q-7-4-6-13q1-14 14-14z" fill="url(#fxSkin)" stroke={C.line} strokeWidth="1.2" />
      {/* 刘海 */}
      <path
        d="M-14.5 -62q-1.5-13 14.5-13t14.5 13q-3-9-8-6.5q-2-4.5-6.5-4.5t-6.5 4.5q-5-2.5-8 6.5z"
        fill="url(#fxHair)"
        stroke={C.line}
        strokeWidth="0.9"
      />
      <path d="M-6 -74q5-3 9-1" fill="none" stroke={C.hairL} strokeWidth="1.8" strokeLinecap="round" opacity="0.9" />
      <path d="M12 -66q3 6 1 12" fill="none" stroke={C.hairL} strokeWidth="1.4" strokeLinecap="round" opacity="0.8" />
      {eye(-6)}
      {eye(6)}
      {mood === 'angry' ? (
        <path d="M-10 -66.5l6 1.6M10 -66.5l-6 1.6" stroke={C.hairD} strokeWidth="1.5" strokeLinecap="round" />
      ) : (
        <path d="M-10 -66.8q4-2.2 7.4-0.6M10 -66.8q-4-2.2-7.4-0.6" fill="none" stroke={C.hairD} strokeWidth="1.4" strokeLinecap="round" />
      )}
      <ellipse cx="0" cy="-56" rx="0.9" ry="0.7" fill={C.skinD} opacity="0.8" />
      {mood === 'surprise' ? (
        <ellipse cx="0" cy="-51.6" rx="2.1" ry="2.6" fill="#b85775" />
      ) : mood === 'angry' ? (
        <path d="M-3 -52q3-1.6 6 0" fill="none" stroke={C.line} strokeWidth="1.4" strokeLinecap="round" />
      ) : mood === 'joy' ? (
        <path d="M-4 -52.6q4 4.4 8 0q-4 1.6-8 0z" fill="#c05c78" />
      ) : (
        <path d="M-3.4 -52.4q3.4 3 6.8 0" fill="none" stroke={C.line} strokeWidth="1.5" strokeLinecap="round" />
      )}
      <ellipse cx="-9.4" cy="-55.4" rx="4.4" ry="3" fill="url(#fxCheek)" />
      <ellipse cx="9.4" cy="-55.4" rx="4.4" ry="3" fill="url(#fxCheek)" />
      </g>
      <path d="M9 -70l4.6-2.2" stroke={C.gold} strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="14" cy="-72.6" r="1.5" fill={C.gold} />
      <path d="M-15 -64q-1 10 2 15" fill="none" stroke="#fff6ea" strokeWidth="1.4" opacity="0.65" strokeLinecap="round" />
    </g>
  )
}

/** 学生 */
export function Kid({ x, y, s = 1, pony = false, arm = 'down', mood = 'smile' }: { x: number; y: number; s?: number; pony?: boolean; arm?: 'down' | 'up'; mood?: Mood }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="0.5" rx="13" ry="3" fill={C.shadow} opacity="0.18" />
      <path d="M-3.5 -15v13M3.5 -15v13" stroke={C.skin} strokeWidth="4.4" strokeLinecap="round" />
      <path d="M-7 -2.6q3.4-1.6 6 0.6M2 -1.6q3-2 6 0" fill={C.line} opacity="0.85" />
      <path d="M-8 -32q-3 12-3.4 16q11.4 3 22.8 0Q11 -20 8 -32z" fill={C.mint} stroke={C.line} strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M-6 -31q-2 10-2.4 14" fill="none" stroke={C.mintD} strokeWidth="1.4" opacity="0.7" />
      <path d="M-8 -44q8 4 16 0l0.4 12q-8.4 3-16.8 0z" fill="url(#fxDress)" stroke={C.line} strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M-2 -44l2 3.4 2-3.4" fill="none" stroke={C.rose} strokeWidth="1.8" strokeLinejoin="round" />
      {arm === 'down' ? (
        <path d="M-8 -42q-6 4-6.4 11M8 -42q6 4 6.4 11" fill="none" stroke={C.skin} strokeWidth="3.8" strokeLinecap="round" />
      ) : (
        <path d="M-8 -42q-6 4-6.4 11M8 -43q6-5 6.6-12" fill="none" stroke={C.skin} strokeWidth="3.8" strokeLinecap="round" />
      )}
      <ellipse cx="0" cy="-55" rx="10.6" ry="11" fill="url(#fxSkin)" stroke={C.line} strokeWidth="1.1" />
      <path d="M-10.6 -56q-1-11 10.6-11t10.6 11q-2.6-7-6-4.6q-1.6-3.6-4.6-3.6t-4.6 3.6q-3.4-2.4-6 4.6z" fill="url(#fxHair)" stroke={C.line} strokeWidth="0.8" />
      {pony && <path d="M9.6 -59q5.4 4 3.4 12" fill="none" stroke="url(#fxHair)" strokeWidth="5.4" strokeLinecap="round" />}
      <ellipse cx="-4" cy="-54" rx="3.1" ry="3.6" fill={C.white} />
      <ellipse cx="4" cy="-54" rx="3.1" ry="3.6" fill={C.white} />
      <ellipse cx="-3.9" cy="-53.6" rx="2" ry="2.4" fill={C.hairD} />
      <ellipse cx="4.1" cy="-53.6" rx="2" ry="2.4" fill={C.hairD} />
      <circle cx="-3.2" cy="-54.6" r="0.85" fill={C.white} />
      <circle cx="4.8" cy="-54.6" r="0.85" fill={C.white} />
      <path d="M-7.4 -55.4q3.4-3 6.8 0" fill="none" stroke={C.hairD} strokeWidth="1.2" strokeLinecap="round" />
      <path d="M0.6 -55.4q3.4-3 6.8 0" fill="none" stroke={C.hairD} strokeWidth="1.2" strokeLinecap="round" />
      {mood === 'joy' ? <path d="M-2.6 -48.6q2.6 2.6 5.2 0q-2.6 1.2-5.2 0z" fill="#c05c78" /> : <path d="M-2.2 -48.8q2.2 2 4.4 0" fill="none" stroke={C.line} strokeWidth="1.2" strokeLinecap="round" />}
      <ellipse cx="-6.8" cy="-50.6" rx="2.8" ry="1.8" fill="url(#fxCheek)" />
      <ellipse cx="6.8" cy="-50.6" rx="2.8" ry="1.8" fill="url(#fxCheek)" />
    </g>
  )
}

/* ---------------- 场景零件 ---------------- */

const Room = ({ beam = true }: { beam?: boolean }) => (
  <g>
    <Grads />
    <rect width="200" height="120" fill="url(#fxWall)" />
    <rect y="78" width="200" height="42" fill="url(#fxFloor)" />
    <path d="M0 78h200" stroke={C.floorD} strokeWidth="1.6" opacity="0.8" />
    <rect y="70" width="200" height="8" fill={C.wallD} opacity="0.55" />
    <path d="M0 70h200" stroke={C.woodD} strokeWidth="1.2" opacity="0.5" />
    {beam && <rect width="200" height="120" fill="url(#fxLight)" opacity="0.45" />}
  </g>
)

const Win = ({ x, y, w = 42, h = 36 }: { x: number; y: number; w?: number; h?: number }) => (
  <g>
    <path d={`M${x} ${y + h}v${-h + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0v${h - w / 2}z`} fill="url(#fxSky)" />
    <path d={`M${x} ${y + h}v${-h + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0v${h - w / 2}z`} fill="none" stroke={C.woodD} strokeWidth="2.4" />
    <path d={`M${x + w / 2} ${y + h}V${y + w / 2}`} stroke={C.woodD} strokeWidth="1.6" />
    <path d={`M${x} ${y + h * 0.6}h${w}`} stroke={C.woodD} strokeWidth="1.6" />
    <ellipse cx={x + w * 0.72} cy={y + h * 0.3} rx="8" ry="5" fill={C.white} opacity="0.55" />
  </g>
)

const Plant = ({ x, y }: { x: number; y: number }) => (
  <g>
    <path d={`M${x} ${y}v-11`} stroke={C.woodD} strokeWidth="2" />
    <path d={`M${x - 8} ${y - 15}q8-10 16 0q-8 6-16 0z`} fill={C.mint} />
    <path d={`M${x} ${y - 22}q-7-9 0-13q7 4 0 13z`} fill={C.mintD} opacity="0.9" />
    <path d={`M${x - 5} ${y}h10l-2 7h-6z`} fill={C.roseL} stroke={C.woodD} strokeWidth="1.1" />
  </g>
)

const Tree = ({ x, y }: { x: number; y: number }) => (
  <g>
    <path d={`M${x} ${y}v-14`} stroke={C.woodD} strokeWidth="3.4" />
    <circle cx={x} cy={y - 24} r="13" fill={C.mint} />
    <circle cx={x - 7} cy={y - 19} r="8" fill={C.mintD} opacity="0.75" />
    <circle cx={x + 6} cy={y - 21} r="7" fill="#d4ead9" opacity="0.9" />
  </g>
)

const Heart = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 4q-6-6-9-1.6q-2.6 4 1.6 8L0 15l7.4-4.6q4.2-4 1.6-8Q6-2 0 4z" fill="url(#fxRose)" />
)

/* ---------------- 13 个场景 ---------------- */

export function StoryClassroom({ t: _t }: { t: Theme }) {
  return (
    <g>
      <Room />
      <Win x={128} y={14} w={46} h={40} />
      <rect x="16" y="16" width="86" height="46" rx="5" fill="#4f7d63" stroke={C.woodD} strokeWidth="3" />
      <rect x="16" y="16" width="86" height="46" rx="5" fill="#000" opacity="0.06" />
      <path d="M26 30h36M26 39h52M26 48h26" stroke={C.white} strokeWidth="2" opacity="0.9" strokeLinecap="round" />
      <Heroine x={74} y={88} s={0.95} pose="point" />
      <rect x="40" y="88" width="64" height="9" rx="4" fill={C.wood} stroke={C.woodD} strokeWidth="1.6" />
      <rect x="120" y="82" width="34" height="7" rx="3" fill={C.wood} stroke={C.woodD} strokeWidth="1.4" />
      <path d="M124 89v9M150 89v9" stroke={C.woodD} strokeWidth="2.2" />
      <rect x="162" y="82" width="30" height="7" rx="3" fill={C.wood} stroke={C.woodD} strokeWidth="1.4" />
      <path d="M166 89v9M188 89v9" stroke={C.woodD} strokeWidth="2.2" />
      <Plant x={12} y={88} />
    </g>
  )
}

export function StoryCanteen({ t: _t }: { t: Theme }) {
  return (
    <g>
      <Room />
      <Win x={70} y={10} w={62} h={34} />
      <rect x="0" y="62" width="200" height="14" fill={C.wood} stroke={C.woodD} strokeWidth="1.8" />
      <rect x="0" y="76" width="200" height="7" fill={C.woodD} opacity="0.45" />
      <ellipse cx="46" cy="62" rx="16" ry="5" fill={C.white} stroke={C.woodD} strokeWidth="1.2" />
      <ellipse cx="46" cy="60" rx="9" ry="3" fill={C.roseL} />
      <ellipse cx="94" cy="62" rx="14" ry="4.5" fill={C.white} stroke={C.woodD} strokeWidth="1.2" />
      <path d="M87 60q7-5 14 0" stroke={C.gold} strokeWidth="3.4" fill="none" />
      <path d="M60 52q-6-9 0-14M72 50q-6-9 0-14" stroke={C.white} strokeWidth="2.2" fill="none" opacity="0.85" />
      <rect x="20" y="92" width="72" height="7" rx="3.5" fill={C.wood} stroke={C.woodD} strokeWidth="1.4" />
      <path d="M28 99v10M84 99v10" stroke={C.woodD} strokeWidth="2.4" />
      <rect x="110" y="92" width="72" height="7" rx="3.5" fill={C.wood} stroke={C.woodD} strokeWidth="1.4" />
      <path d="M118 99v10M174 99v10" stroke={C.woodD} strokeWidth="2.4" />
      <Kid x={40} y={92} s={0.9} />
      <Kid x={64} y={92} s={0.9} pony mood="joy" />
      <Plant x={190} y={88} />
    </g>
  )
}

export function StoryOffice({ t: _t }: { t: Theme }) {
  return (
    <g>
      <Room />
      <Win x={142} y={12} w={42} h={36} />
      <rect x="8" y="22" width="34" height="48" rx="3" fill={C.wood} stroke={C.woodD} strokeWidth="1.8" />
      <path d="M8 42h34M8 58h34" stroke={C.woodD} strokeWidth="1.6" />
      <rect x="12" y="28" width="6" height="12" fill={C.roseL} />
      <rect x="20" y="30" width="6" height="10" fill={C.mint} />
      <rect x="28" y="26" width="6" height="14" fill={C.gold} opacity="0.75" />
      <rect x="52" y="68" width="106" height="9" rx="4" fill={C.wood} stroke={C.woodD} strokeWidth="1.8" />
      <path d="M62 77v18M146 77v18" stroke={C.woodD} strokeWidth="2.6" />
      <rect x="106" y="52" width="36" height="16" rx="2" fill={C.white} stroke={C.line} strokeWidth="1.3" />
      <path d="M120 68h8" stroke={C.line} strokeWidth="2.4" />
      <rect x="66" y="62" width="26" height="8" rx="1" fill={C.white} stroke={C.woodD} strokeWidth="1.1" />
      <path d="M71 66h15" stroke={C.roseL} strokeWidth="2" />
      <Plant x={186} y={88} />
    </g>
  )
}

export function StoryHome({ t: _t }: { t: Theme }) {
  return (
    <g>
      <Room />
      <Win x={126} y={12} w={46} h={38} />
      <path d="M122 10q-7 32 2 48h7q-9-24-2-48z" fill={C.roseL} opacity="0.85" />
      <path d="M176 10q7 32-2 48h-7q9-24 2-48z" fill={C.roseL} opacity="0.85" />
      <rect x="16" y="68" width="78" height="24" rx="9" fill={C.mint} stroke={C.line} strokeWidth="1.4" />
      <rect x="24" y="58" width="62" height="16" rx="7" fill="#cbe7d7" stroke={C.line} strokeWidth="1.4" />
      <path d="M28 92v10M82 92v10" stroke={C.line} strokeWidth="2.4" />
      <path d="M108 92V58" stroke={C.line} strokeWidth="2.2" />
      <path d="M97 58h22l-4.4-13h-13.2z" fill={C.gold} opacity="0.9" stroke={C.line} strokeWidth="1.1" />
      <ellipse cx="55" cy="108" rx="54" ry="8" fill={C.roseL} opacity="0.55" />
      <Plant x={190} y={88} />
    </g>
  )
}

export function StoryPlayground({ t: _t }: { t: Theme }) {
  return (
    <g>
      <Grads />
      <rect width="200" height="120" fill="url(#fxSky)" />
      <circle cx="166" cy="22" r="13" fill={C.gold} opacity="0.55" />
      <path d="M0 68h200v52H0z" fill={C.mint} />
      <path d="M0 68h200v14H0z" fill={C.mintD} opacity="0.5" />
      <rect x="18" y="30" width="90" height="40" rx="4" fill="url(#fxWall)" stroke={C.woodD} strokeWidth="1.6" />
      <path d="M18 40h90M18 54h90" stroke={C.woodD} strokeWidth="1" opacity="0.45" />
      {[26, 42, 58, 74, 90].map((x) => (
        <rect key={x} x={x} y="44" width="9" height="10" rx="1.5" fill="url(#fxSky)" stroke={C.woodD} strokeWidth="1" />
      ))}
      <ellipse cx="100" cy="96" rx="88" ry="18" fill="none" stroke={C.white} strokeWidth="2.6" opacity="0.9" />
      <ellipse cx="100" cy="96" rx="72" ry="13" fill="none" stroke={C.white} strokeWidth="1.6" opacity="0.7" />
      <Kid x={62} y={100} s={0.95} arm="up" mood="joy" />
      <Kid x={82} y={98} s={0.95} pony />
      <Heroine x={152} y={100} s={0.9} pose="wave" mood="joy" />
    </g>
  )
}

export function StoryStreet({ t: _t }: { t: Theme }) {
  return (
    <g>
      <Grads />
      <rect width="200" height="120" fill="url(#fxSky)" />
      <circle cx="30" cy="20" r="11" fill={C.gold} opacity="0.5" />
      <rect x="8" y="30" width="34" height="44" rx="3" fill={C.wallD} stroke={C.woodD} strokeWidth="1.4" />
      <rect x="48" y="22" width="30" height="52" rx="3" fill="url(#fxWall)" stroke={C.woodD} strokeWidth="1.4" />
      <rect x="84" y="34" width="26" height="40" rx="3" fill={C.roseL} stroke={C.woodD} strokeWidth="1.4" />
      {[14, 22, 52, 60, 68, 90, 98].map((x) => (
        <rect key={x} x={x} y="40" width="6" height="8" rx="1" fill="url(#fxSky)" />
      ))}
      <rect y="74" width="200" height="46" fill={C.floorD} />
      <rect y="74" width="200" height="10" fill="#e9cba8" />
      <path d="M0 74h200" stroke={C.white} strokeWidth="2.6" opacity="0.9" />
      {[10, 58, 106, 154].map((x) => (
        <rect key={x} x={x} y="96" width="26" height="4" rx="2" fill={C.white} opacity="0.9" />
      ))}
      <Tree x={176} y={74} />
      <Heroine x={132} y={98} s={0.9} />
    </g>
  )
}

export function StoryMeeting({ t: _t }: { t: Theme }) {
  return (
    <g>
      <Room />
      <rect x="58" y="12" width="84" height="30" rx="3" fill={C.white} stroke={C.woodD} strokeWidth="1.8" />
      <path d="M66 22h60M66 30h44" stroke={C.roseL} strokeWidth="2.4" strokeLinecap="round" />
      <Kid x={56} y={74} s={0.92} />
      <Kid x={84} y={74} s={0.92} pony />
      <Kid x={112} y={74} s={0.92} />
      <Kid x={140} y={74} s={0.92} pony />
      <rect x="22" y="74" width="156" height="9" rx="4.5" fill={C.wood} stroke={C.woodD} strokeWidth="1.8" />
      <path d="M40 83v14M160 83v14" stroke={C.woodD} strokeWidth="2.4" />
      <Heroine x={20} y={88} s={0.88} pose="point" />
    </g>
  )
}

export function StoryLab({ t: _t }: { t: Theme }) {
  return (
    <g>
      <Room />
      <Win x={134} y={12} w={42} h={34} />
      <rect x="10" y="30" width="74" height="6" rx="2" fill={C.wood} />
      <rect x="14" y="18" width="9" height="12" rx="2" fill={C.mint} stroke={C.line} strokeWidth="1" />
      <rect x="30" y="20" width="9" height="10" rx="2" fill={C.roseL} stroke={C.line} strokeWidth="1" />
      <rect x="46" y="18" width="9" height="12" rx="2" fill={C.gold} stroke={C.line} strokeWidth="1" />
      <rect x="62" y="20" width="9" height="10" rx="2" fill="#d9f0f7" stroke={C.line} strokeWidth="1" />
      <rect x="8" y="68" width="124" height="9" rx="4" fill={C.wood} stroke={C.woodD} strokeWidth="1.8" />
      <path d="M20 77v18M120 77v18" stroke={C.woodD} strokeWidth="2.4" />
      <path d="M70 52h12l7 16H63z" fill="#d9f0f7" stroke={C.line} strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M68 60h16" stroke={C.mintD} strokeWidth="3.4" strokeLinecap="round" />
      <circle cx="72" cy="46" r="2.2" fill={C.white} opacity="0.9" />
      <circle cx="83" cy="42" r="1.6" fill={C.white} opacity="0.75" />
      <Kid x={152} y={88} s={0.92} arm="up" mood="joy" />
      <Heroine x={30} y={88} s={0.95} pose="flask" mood="joy" />
    </g>
  )
}


export function StoryTrain({ t: _t }: { t: Theme }) {
  return (
    <g>
      <Grads />
      <rect width="200" height="120" fill="#fdf3e8" />
      <rect width="200" height="9" fill="#e9dccb" />
      {/* 车窗：两扇，带雨丝 */}
      {[
        { x: 14, w: 74 },
        { x: 100, w: 74 },
      ].map((win) => (
        <g key={win.x}>
          <rect x={win.x} y="16" width={win.w} height="42" rx="5" fill="url(#fxSky)" stroke={C.woodD} strokeWidth="2.4" />
          <path d={`M${win.x + 4} 54q18-14 34-4t32-6`} fill="none" stroke={C.mint} strokeWidth="5" opacity="0.55" />
          {[8, 20, 32, 44, 56, 68].map((dx) => (
            <line key={dx} x1={win.x + dx} y1="18" x2={win.x + dx - 5} y2="34" stroke="#bcd9e8" strokeWidth="1.2" opacity="0.75" />
          ))}
        </g>
      ))}
      {/* 行李架 */}
      <rect x="0" y="9" width="200" height="4" fill={C.wood} opacity="0.7" />
      {/* 座椅靠背 */}
      <rect x="6" y="58" width="52" height="40" rx="7" fill={C.roseL} opacity="0.9" stroke={C.line} strokeWidth="1.2" />
      <rect x="62" y="58" width="52" height="40" rx="7" fill={C.roseL} opacity="0.9" stroke={C.line} strokeWidth="1.2" />
      <rect x="146" y="58" width="52" height="40" rx="7" fill={C.roseL} opacity="0.9" stroke={C.line} strokeWidth="1.2" />
      {/* 批卷子的我 */}
      <Heroine x={96} y={84} s={0.8} pose="point" mood="joy" />
      {/* 小桌板 + 卷子 */}
      <rect x="58" y="70" width="80" height="7" rx="3" fill={C.wood} stroke={C.woodD} strokeWidth="1.4" />
      <rect x="64" y="66" width="30" height="5" rx="1" fill={C.white} stroke={C.woodD} strokeWidth="0.8" />
      <path d="M67 68h22M67 69.4h14" stroke={C.roseL} strokeWidth="1" />
      <path d="M70 66l-4-9" stroke={C.gold} strokeWidth="2" strokeLinecap="round" />
      <rect x="100" y="66" width="26" height="5" rx="1" fill={C.white} stroke={C.woodD} strokeWidth="0.8" />
      {/* 地板 */}
      <rect y="98" width="200" height="22" fill={C.floorD} opacity="0.55" />
      <path d="M0 98h200" stroke={C.woodD} strokeWidth="1.4" opacity="0.5" />
    </g>
  )
}

export function StoryDrive({ t: _t }: { t: Theme }) {
  return (
    <g>
      <Grads />
      <rect width="200" height="120" fill="url(#fxSky)" />
      <circle cx="158" cy="24" r="14" fill={C.gold} opacity="0.6" />
      <ellipse cx="40" cy="30" rx="19" ry="7" fill={C.white} opacity="0.85" />
      <ellipse cx="64" cy="25" rx="12" ry="5" fill={C.white} opacity="0.7" />
      <path d="M0 66l28-22 24 22 22-16 26 16z" fill={C.mint} opacity="0.75" />
      <rect y="66" width="200" height="54" fill={C.mint} opacity="0.5" />
      <rect y="84" width="200" height="36" fill={C.floorD} />
      <rect y="84" width="200" height="7" fill="#e9cba8" />
      <path d="M0 84h200" stroke={C.white} strokeWidth="2.2" opacity="0.9" />
      {[12, 62, 112, 162].map((x) => (
        <rect key={x} x={x} y="100" width="24" height="4" rx="2" fill={C.white} opacity="0.9" />
      ))}
      <g transform="translate(64 60)">
        <path d="M-30 16h60q8 0 7-8l-4-10q-2-6-9-6h-16l-10-10h-8q-7 0-9 7l-6 12q-2 8 5 15z" fill="url(#fxRose)" stroke={C.line} strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M-5 -2h11l6 8h-17zM-18 -2h11v8h-14z" fill="#d9f0f7" stroke={C.line} strokeWidth="1.1" />
        <circle cx="-10" cy="2.5" r="3.2" fill={C.skin} stroke={C.line} strokeWidth="0.7" />
        <circle cx="6.5" cy="2.5" r="3.2" fill={C.skin} stroke={C.line} strokeWidth="0.7" />
        <circle cx="-22" cy="16" r="7.4" fill={C.white} stroke={C.line} strokeWidth="1.5" />
        <circle cx="-22" cy="16" r="2.8" fill={C.line} opacity="0.65" />
        <circle cx="24" cy="16" r="7.4" fill={C.white} stroke={C.line} strokeWidth="1.5" />
        <circle cx="24" cy="16" r="2.8" fill={C.line} opacity="0.65" />
        <circle cx="35" cy="4" r="2.4" fill={C.gold} stroke={C.line} strokeWidth="0.9" />
      </g>
      <Tree x={18} y={84} />
      <Tree x={186} y={84} />
    </g>
  )
}

export function StoryRomance({ t: _t }: { t: Theme }) {
  return (
    <g>
      <Grads />
      <rect width="200" height="120" fill="url(#fxSky)" />
      <path d="M0 64q60-12 100 2t100-4v58H0z" fill={C.mint} opacity="0.6" />
      <path d="M0 76h200v44H0z" fill={C.mint} opacity="0.85" />
      <rect x="0" y="58" width="200" height="20" fill={C.wallD} />
      <path d="M0 58h200" stroke={C.woodD} strokeWidth="2" />
      <Tree x={176} y={58} />
      <Kid x={92} y={86} s={0.98} arm="up" mood="joy" />
      <Kid x={112} y={86} s={0.98} pony mood="joy" />
      <Heart x={102} y={34} s={1.2} />
      <Heroine x={34} y={86} s={0.94} pose="cross" mood="angry" />
      <path d="M62 30h4v12h-4zM62 46h4v4h-4z" fill={C.rose} />
    </g>
  )
}

export function StoryPhone({ t: _t }: { t: Theme }) {
  return (
    <g>
      <Room />
      <Win x={54} y={14} w={40} h={34} />
      <Win x={110} y={14} w={40} h={34} />
      <rect x="6" y="56" width="26" height="44" rx="3" fill={C.mint} stroke={C.woodD} strokeWidth="1.6" />
      <path d="M6 72h26M6 86h26" stroke={C.woodD} strokeWidth="1.4" />
      <Kid x={92} y={88} s={0.98} arm="up" />
      <Kid x={112} y={88} s={0.98} pony arm="up" />
      <rect x="102" y="66" width="7" height="12" rx="2" fill="#d9f0f7" stroke={C.line} strokeWidth="1.1" />
      <Heroine x={150} y={88} s={0.92} pose="point" mood="angry" flip />
      <path d="M178 32h4v12h-4zM178 48h4v4h-4z" fill={C.rose} />
    </g>
  )
}

export function StoryCrowd({ t: _t }: { t: Theme }) {
  return (
    <g>
      <Room />
      <Kid x={92} y={90} s={0.92} arm="up" />
      <Kid x={110} y={86} s={0.92} pony />
      <Kid x={128} y={90} s={0.92} arm="up" />
      <Kid x={146} y={86} s={0.92} pony arm="up" />
      <Kid x={164} y={92} s={0.92} />
      <Kid x={128} y={96} s={0.88} />
      <Heroine x={38} y={90} s={0.94} pose="wave" mood="angry" />
      <path d="M62 30h4v12h-4zM62 46h4v4h-4z" fill={C.rose} />
      <path d="M74 38l9-4M74 44l9 4" stroke={C.rose} strokeWidth="2.4" strokeLinecap="round" />
    </g>
  )
}

export function StoryExperiment({ t: _t }: { t: Theme }) {
  return (
    <g>
      <Room />
      <rect x="96" y="24" width="88" height="6" rx="2" fill={C.wood} />
      <rect x="100" y="12" width="8" height="12" rx="2" fill={C.mint} stroke={C.line} strokeWidth="1" />
      <rect x="114" y="14" width="8" height="10" rx="2" fill={C.roseL} stroke={C.line} strokeWidth="1" />
      <rect x="128" y="12" width="8" height="12" rx="2" fill={C.gold} stroke={C.line} strokeWidth="1" />
      <rect x="142" y="14" width="8" height="10" rx="2" fill="#d9f0f7" stroke={C.line} strokeWidth="1" />
      <rect x="84" y="68" width="112" height="9" rx="4" fill={C.wood} stroke={C.woodD} strokeWidth="1.8" />
      <path d="M96 77v18M186 77v18" stroke={C.woodD} strokeWidth="2.4" />
      <path d="M138 54h11l6.5 14H131z" fill="#d9f0f7" stroke={C.line} strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M136 62h15" stroke={C.mintD} strokeWidth="3.2" strokeLinecap="round" />
      <Kid x={162} y={88} s={0.94} arm="up" mood="joy" />
      <Kid x={112} y={88} s={0.94} pony arm="up" mood="joy" />
      <Heroine x={38} y={88} s={0.96} pose="flask" mood="joy" />
    </g>
  )
}

/** 场景 id → 绘制函数（AssetGlyph 无条件优先使用） */
export const STORY_SCENES: Record<string, (p: { t: Theme }) => JSX.Element> = {
  'scene-classroom': StoryClassroom,
  'scene-canteen': StoryCanteen,
  'scene-office': StoryOffice,
  'scene-home': StoryHome,
  'scene-playground': StoryPlayground,
  'scene-street': StoryStreet,
  'scene-meeting': StoryMeeting,
  'scene-lab': StoryLab,
  'scene-drive': StoryDrive,
  'scene-train': StoryTrain,
  'scene-romance': StoryRomance,
  'scene-phone': StoryPhone,
  'scene-crowd': StoryCrowd,
  'scene-experiment': StoryExperiment,
}
