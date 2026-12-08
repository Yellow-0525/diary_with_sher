import type { Theme } from './theme'

export type Pose = 'stand' | 'point' | 'cross' | 'phone' | 'beaker' | 'wave'
export type Mood = 'happy' | 'stern' | 'proud'

/**
 * 「我」—— 可爱的女老师（chibi 约 3 头身，齐刘海 + 呆毛 + 蝴蝶结）。
 * 画在 100×100 的方框里，调用方用 x/y/w/h 缩放。
 */
export function TeacherMe({ t, pose = 'stand', mood = 'happy' }: { t: Theme; pose?: Pose; mood?: Mood }) {
  const ink = t.ink
  const hair = t.ink2
  const sw = 2.4

  return (
    <g>
      {/* 小腿 + 白袜 + 玛丽珍鞋 */}
      <path d="M45 70v10M55 70v10" stroke={t.warm} strokeWidth={sw} strokeLinecap="round" />
      <path d="M45 77v4M55 77v4" stroke={t.white} strokeWidth={5.5} strokeLinecap="round" />
      <path d="M40.5 82.5h9M50.5 82.5h9" stroke={ink} strokeWidth={3.2} strokeLinecap="round" />
      <path d="M47 79.5h2M57 79.5h2" stroke={ink} strokeWidth={1.2} />

      {/* 连衣裙：A 字 + 三道褶 */}
      <path d="M39 46h22l5 25H34z" fill={t.white} stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
      <path d="M45 61l-2 10M50 61v10M55 61l2 10" stroke={t.soft} strokeWidth={1.1} opacity="0.9" />
      {/* 彼得潘领 */}
      <path d="M42 46.5q4 5 8 5t8-5" fill={t.white} stroke={ink} strokeWidth={1.8} strokeLinejoin="round" />
      {/* 蝴蝶结 */}
      <path d="M50 53.5l-5-3.2v6.4zM50 53.5l5-3.2v6.4z" fill={t.accent} stroke={t.accent} strokeWidth={1.6} strokeLinejoin="round" />
      <circle cx="50" cy="53.5" r="1.5" fill={t.accent} />
      {/* 泡泡袖 */}
      <path d="M38.5 47c-3.5 1.5-5 5-4.5 8" stroke={ink} strokeWidth={2.2} strokeLinecap="round" />
      <path d="M61.5 47c3.5 1.5 5 5 4.5 8" stroke={ink} strokeWidth={2.2} strokeLinecap="round" />

      {/* 手臂（按姿势） */}
      {pose === 'stand' && (
        <>
          <path d="M39 56l-4 12" stroke={ink} strokeWidth={sw} strokeLinecap="round" />
          <path d="M61 56l4 12" stroke={ink} strokeWidth={sw} strokeLinecap="round" />
          <circle cx="34.6" cy="69" r="2.1" fill={t.warm} stroke={ink} strokeWidth={1.6} />
          <circle cx="65.4" cy="69" r="2.1" fill={t.warm} stroke={ink} strokeWidth={1.6} />
        </>
      )}
      {pose === 'point' && (
        <>
          <path d="M39 56l-4 11" stroke={ink} strokeWidth={sw} strokeLinecap="round" />
          <circle cx="34.6" cy="68" r="2.1" fill={t.warm} stroke={ink} strokeWidth={1.6} />
          <path d="M61 54l12-7" stroke={ink} strokeWidth={sw} strokeLinecap="round" />
          <circle cx="74.5" cy="46" r="2.3" fill={t.warm} stroke={ink} strokeWidth={1.6} />
          <path d="M76 44.5l3-1.5" stroke={ink} strokeWidth={1.6} strokeLinecap="round" />
        </>
      )}
      {pose === 'cross' && (
        <>
          <path d="M41 55.5h17" stroke={ink} strokeWidth={2.2} strokeLinecap="round" />
          <path d="M59 51.5l-16 8.5" stroke={ink} strokeWidth={2.2} strokeLinecap="round" />
          <circle cx="40" cy="56" r="2" fill={t.warm} stroke={ink} strokeWidth={1.5} />
          <circle cx="60" cy="60" r="2" fill={t.warm} stroke={ink} strokeWidth={1.5} />
        </>
      )}
      {pose === 'wave' && (
        <>
          <path d="M39 56l-4 11" stroke={ink} strokeWidth={sw} strokeLinecap="round" />
          <circle cx="34.6" cy="68" r="2.1" fill={t.warm} stroke={ink} strokeWidth={1.6} />
          <path d="M61 54l7-13" stroke={ink} strokeWidth={sw} strokeLinecap="round" />
          <circle cx="68.5" cy="39.5" r="2.6" fill={t.warm} stroke={ink} strokeWidth={1.6} />
          <path d="M66 36.5l-1.5-3M69.5 36l.5-3.2M72 37.5l2.5-2" stroke={ink} strokeWidth={1.4} strokeLinecap="round" />
        </>
      )}
      {pose === 'phone' && (
        <>
          <path d="M39 56l-4 11" stroke={ink} strokeWidth={sw} strokeLinecap="round" />
          <circle cx="34.6" cy="68" r="2.1" fill={t.warm} stroke={ink} strokeWidth={1.6} />
          <path d="M61 56l9 4" stroke={ink} strokeWidth={sw} strokeLinecap="round" />
          <rect x="68" y="46" width="9.5" height="15" rx="2.2" fill={t.cool} stroke={ink} strokeWidth={1.9} />
          <path d="M70.5 50.5h4.5M70.5 53h3" stroke={ink} strokeWidth={1} />
          <circle cx="70.5" cy="70" r="2.2" fill={t.warm} stroke={ink} strokeWidth={1.6} />
        </>
      )}
      {pose === 'beaker' && (
        <>
          <path d="M39 56l-4 11" stroke={ink} strokeWidth={sw} strokeLinecap="round" />
          <circle cx="34.6" cy="68" r="2.1" fill={t.warm} stroke={ink} strokeWidth={1.6} />
          <path d="M61 56l9 5" stroke={ink} strokeWidth={sw} strokeLinecap="round" />
          <path d="M70 49h9l3.5 12.5H66.5z" fill={t.cool} fillOpacity="0.75" stroke={ink} strokeWidth={1.9} strokeLinejoin="round" />
          <path d="M68.5 55.5h11" stroke={t.accent2} strokeWidth={2} strokeLinecap="round" />
          <circle cx="70.5" cy="68" r="2.2" fill={t.warm} stroke={ink} strokeWidth={1.6} />
        </>
      )}

      {/* 头 */}
      <circle cx="50" cy="28" r="16" fill={t.warm} stroke={ink} strokeWidth={sw} />
      {/* 刘海 + 侧发绺 */}
      <path
        d="M34 27c1-10 7.5-16 16-16s15 6 16 16c-3.5-5.5-6.5-7.5-9.5-4.5-2-3-4-4.2-6.5-4.2s-4.5 1.2-6.5 4.2c-3-3-6-1-9.5 4.5z"
        fill={hair}
      />
      <path d="M35 28c-2 4.5-1.8 9 .5 13M65 28c2 4.5 1.8 9-.5 13" stroke={hair} strokeWidth={4.4} strokeLinecap="round" fill="none" />
      {/* 呆毛 */}
      <path d="M52 12.5q1.5-6 6.5-6.5" stroke={hair} strokeWidth={2.2} strokeLinecap="round" fill="none" />
      {/* 发卡 */}
      <path d="M58 18.5l4.5-2.5" stroke={t.accent} strokeWidth={2.4} strokeLinecap="round" />

      {/* 眉毛 */}
      {mood === 'stern' ? (
        <path d="M39.5 24.5l5.5 1.6M60.5 24.5L55 26.1" stroke={ink} strokeWidth={1.5} strokeLinecap="round" />
      ) : (
        <path d="M40 24.8q3-1.6 5.5 0M54.5 24.8q3-1.6 5.5 0" stroke={ink} strokeWidth={1.4} strokeLinecap="round" fill="none" />
      )}

      {/* 眼睛 */}
      {mood === 'proud' ? (
        <>
          <path d="M40.5 31.5q3-3 6 0M53.5 31.5q3-3 6 0" stroke={ink} strokeWidth={2} strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <ellipse cx="43.5" cy="31" rx="2.7" ry="3.1" fill={ink} />
          <ellipse cx="56.5" cy="31" rx="2.7" ry="3.1" fill={ink} />
          <circle cx="44.6" cy="29.8" r="1.05" fill={t.white} />
          <circle cx="57.6" cy="29.8" r="1.05" fill={t.white} />
        </>
      )}

      {/* 嘴 */}
      {mood === 'stern' ? (
        <path d="M47 38h6" stroke={ink} strokeWidth={1.6} strokeLinecap="round" />
      ) : (
        <path d="M46.8 36.4q3.2 3 6.4 0" stroke={ink} strokeWidth={1.6} strokeLinecap="round" fill="none" />
      )}

      {/* 腮红 */}
      <ellipse cx="37.4" cy="34.6" rx="3" ry="1.9" fill={t.blush} opacity="0.55" />
      <ellipse cx="62.6" cy="34.6" rx="3" ry="1.9" fill={t.blush} opacity="0.55" />
    </g>
  )
}

/** 学生：短发 / 马尾，带表情，用于群像 */
export function Student({
  t,
  hair = 'short',
  x = 0,
  y = 0,
  s = 1,
  arm = 'down',
  mood = 'calm',
}: {
  t: Theme
  hair?: 'short' | 'pony'
  x?: number
  y?: number
  s?: number
  arm?: 'down' | 'up' | 'hand'
  mood?: 'calm' | 'happy' | 'sad'
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-3 26v5M3 26v5" stroke={t.ink} strokeWidth={2.2} strokeLinecap="round" />
      <path d="M-6 31h5M1 31h5" stroke={t.ink} strokeWidth={2.6} strokeLinecap="round" />
      {/* 校服：短袖 + 短裤 */}
      <path d="M-6.5 9h13l2 12h-17z" fill={t.white} stroke={t.ink} strokeWidth={2.1} strokeLinejoin="round" />
      <path d="M-8 21h16v5.5h-16z" fill={t.cool} fillOpacity="0.6" stroke={t.ink} strokeWidth={1.9} strokeLinejoin="round" />
      <path d="M-2.6 9l2.6 3 2.6-3" fill="none" stroke={t.ink} strokeWidth={1.3} strokeLinejoin="round" />
      <path d="M-2 12.4h4" stroke={t.accent2} strokeWidth={2.2} strokeLinecap="round" />
      <circle cx="0" cy="0" r="8" fill={t.warm} stroke={t.ink} strokeWidth={2.2} />
      {hair === 'short' ? (
        <path d="M-8 0a8 8 0 0 1 16 0v1h-3c1-5-2-7-5-7s-6 2-5 7h-3z" fill={t.ink2} />
      ) : (
        <>
          <path d="M-8 0a8 8 0 0 1 16 0v1h-3c1-5-2-7-5-7s-6 2-5 7h-3z" fill={t.ink2} />
          <path d="M7.2 0q4.4 4.4 2 10.5" stroke={t.ink2} strokeWidth={3.2} strokeLinecap="round" fill="none" />
        </>
      )}
      <circle cx="-3" cy="0.5" r="1.1" fill={t.ink} />
      <circle cx="3" cy="0.5" r="1.1" fill={t.ink} />
      {mood === 'happy' && <path d="M-2.4 3.6q2.4 2 4.8 0" stroke={t.ink} strokeWidth={1.2} strokeLinecap="round" fill="none" />}
      {mood === 'sad' && <path d="M-2.2 4.6q2.2-2 4.4 0" stroke={t.ink} strokeWidth={1.2} strokeLinecap="round" fill="none" />}
      {arm === 'down' && <path d="M-6.5 13l-3.5 8M6.5 13l3.5 8" stroke={t.ink} strokeWidth={2.1} strokeLinecap="round" />}
      {arm === 'up' && <path d="M-6.5 13l-3.5 8M6.5 13l6-6" stroke={t.ink} strokeWidth={2.1} strokeLinecap="round" />}
      {arm === 'hand' && <path d="M-6.5 13l-3.5 8M6.5 13l8 2" stroke={t.ink} strokeWidth={2.1} strokeLinecap="round" />}
    </g>
  )
}
