import { useState } from 'react'
import { ASSETS, AssetGlyph, getAsset, type AssetKind } from '../art/registry'
import { THEMES } from '../art/theme'
import { uid } from '../data/catalog'
import { putCustomAsset, deleteCustomAsset } from '../lib/idb'
import { useCustoms } from '../lib/useCustoms'
import { Button, Field, Modal, Select, TextInput } from './Ui'

const T = THEMES.line

const KINDS: { value: AssetKind | 'all'; label: string }[] = [
  { value: 'all', label: '全部' },
  { value: 'scene', label: '场景' },
  { value: 'food', label: '食物' },
  { value: 'activity', label: '活动' },
  { value: 'object', label: '物件' },
  { value: 'weather', label: '天气' },
  { value: 'mood', label: '心情' },
  { value: 'person', label: '人物' },
]

export function AssetPicker({ open, onClose, onPick }: { open: boolean; onClose: () => void; onPick: (id: string) => void }) {
  const [kind, setKind] = useState<AssetKind | 'all'>('all')
  const { list, reload } = useCustoms()
  const [pending, setPending] = useState<{ dataUrl: string; mime: string; name: string } | null>(null)
  const [label, setLabel] = useState('')
  const [importKind, setImportKind] = useState<AssetKind>('object')

  const builtins = kind === 'all' ? ASSETS : ASSETS.filter((a) => a.kind === kind)
  const customs = kind === 'all' ? list : list.filter((c) => c.kind === kind)

  const readFile = (f: File | undefined) => {
    if (!f) return
    const reader = new FileReader()
    reader.onload = () => {
      setPending({ dataUrl: String(reader.result), mime: f.type, name: f.name.replace(/\.[^.]+$/, '') })
      setLabel(f.name.replace(/\.[^.]+$/, ''))
    }
    reader.readAsDataURL(f)
  }

  const savePending = async () => {
    if (!pending) return
    const id = `custom-${uid()}`
    await putCustomAsset({
      id,
      kind: importKind,
      label: label || pending.name,
      tags: [label || pending.name, pending.name].filter(Boolean),
      dataUrl: pending.dataUrl,
      mime: pending.mime,
    })
    await reload()
    setPending(null)
    onPick(id)
  }

  return (
    <Modal open={open} title="从绘画库挑一张" onClose={onClose}>
      <div className="chips">
        {KINDS.map((k) => (
          <button key={k.value} type="button" className={'chip' + (kind === k.value ? ' active' : '')} onClick={() => setKind(k.value)}>
            {k.label}
          </button>
        ))}
        <button type="button" className="chip" onClick={() => onPick('')}>恢复自动匹配</button>
      </div>

      <div className="asset-grid">
        {customs.map((c) => (
          <div key={c.id} className="asset-cell">
            <button type="button" className="asset-btn" onClick={() => onPick(c.id)}>
              <img src={c.dataUrl} alt={c.label} />
              <span>{c.label}</span>
            </button>
            <button
              type="button"
              className="asset-del"
              title="从库中删除"
              onClick={async () => {
                await deleteCustomAsset(c.id)
                await reload()
              }}
            >
              ×
            </button>
          </div>
        ))}
        {builtins.map((a) => (
          <button key={a.id} type="button" className="asset-btn" onClick={() => onPick(a.id)}>
            <svg viewBox="0 0 100 100" width="44" height="44">
              <AssetGlyph id={a.id} t={T} x={0} y={0} w={100} h={100} />
            </svg>
            <span>{a.label}</span>
          </button>
        ))}
      </div>

      <details className="import">
        <summary>把我自己的图加进绘画库（豆包出的图、自己画的都行）</summary>
        <div className="import-body">
          <input type="file" accept="image/png,image/jpeg,image/svg+xml,image/webp" onChange={(e) => readFile(e.target.files?.[0])} />
          {pending ? (
            <>
              <img className="import-preview" src={pending.dataUrl} alt="预览" />
              <div className="grid-2">
                <Field label="给它起个名字" hint="日记里写到这个词就会用它">
                  <TextInput value={label} onChange={(e) => setLabel(e.target.value)} />
                </Field>
                <Field label="属于哪一类">
                  <Select
                    value={importKind}
                    onChange={(v) => setImportKind(v as AssetKind)}
                    options={KINDS.filter((k) => k.value !== 'all').map((k) => ({ value: k.value, label: k.label }))}
                  />
                </Field>
              </div>
              <Button variant="primary" onClick={savePending}>
                存进绘画库并选用
              </Button>
            </>
          ) : (
            <p className="hint">支持 PNG / JPG / SVG。存进来以后，日记里出现这个名字就会自动用它。</p>
          )}
        </div>
      </details>

      <p className="hint">
        当前一共 {ASSETS.length + list.length} 张：内置 {ASSETS.length} 张，自有 {list.length} 张。
        {getAsset('food-hotpot') ? ' 例如「牛肉火锅」「湘菜」「学校食堂」都能对上号。' : ''}
      </p>
    </Modal>
  )
}
