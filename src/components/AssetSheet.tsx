import { ASSETS, AssetGlyph, type AssetKind } from '../art/registry'
import { THEMES } from '../art/theme'
import { PAGE_W, PaperDefs } from '../views/parts'

const T = THEMES.line
const KINDS: AssetKind[] = ['scene', 'food', 'activity', 'object', 'weather', 'mood', 'person']
const LABELS: Record<AssetKind, string> = {
  scene: '场景',
  food: '食物',
  activity: '活动',
  object: '物件',
  weather: '天气',
  mood: '心情',
  person: '人物',
}

/** 绘画库一览：访问 ?sheet=1 查看 */
export function AssetSheet() {
  const cols = 5
  const cell = 148
  let y = 70
  const rows: JSX.Element[] = []

  for (const kind of KINDS) {
    const list = ASSETS.filter((a) => a.kind === kind)
    rows.push(
      <text key={`h-${kind}`} x={40} y={y} fontSize="13" fill={T.soft} fontFamily={T.fontBody}>
        {LABELS[kind]}（{list.length}）
      </text>,
    )
    y += 16
    list.forEach((a, i) => {
      const col = i % cols
      const row = Math.floor(i / cols)
      const x = 40 + col * cell
      const cy = y + row * cell
      rows.push(
        <g key={a.id}>
          <rect x={x} y={cy} width={cell - 10} height={cell - 30} fill={T.paperDeep} rx="6" opacity="0.5" />
          <AssetGlyph id={a.id} t={T} x={x + 20} y={cy + 12} w={cell - 50} h={cell - 55} />
          <text x={x + (cell - 10) / 2} y={cy + cell - 18} fontSize="10.5" textAnchor="middle" fill={T.ink2} fontFamily={T.fontBody}>
            {a.label}
          </text>
        </g>,
      )
    })
    y += Math.ceil(list.length / cols) * cell + 10
  }

  return (
    <div className="sheet">
      <svg viewBox={`0 0 ${PAGE_W} ${y + 20}`} width="100%">
        <PaperDefs t={T} />
        <rect width={PAGE_W} height={y + 20} fill={T.paper} />
        {rows}
      </svg>
    </div>
  )
}
