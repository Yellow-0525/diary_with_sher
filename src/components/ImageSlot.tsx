import { useState } from 'react'
import { dataUrlToFile, useImageLibrary } from '../lib/library'

/** 上传按钮 + 图片库下拉：两者最终都交出一个 File */
export function ImageSlot({
  onPick,
  label = '上传',
  disabled,
  compact,
}: {
  onPick: (f: File) => void
  label?: string
  disabled?: boolean
  compact?: boolean
}) {
  const { list } = useImageLibrary()
  const [picking, setPicking] = useState(false)

  return (
    <span className="img-slot">
      <label className={'btn btn-ghost file-btn' + (compact ? ' compact' : '')}>
        {label}
        <input
          type="file"
          accept="image/*"
          disabled={disabled}
          onChange={(e) => {
            const f = e.target.files?.[0]
            if (f) onPick(f)
            e.currentTarget.value = ''
          }}
        />
      </label>
      {list.length ? (
        <select
          className="input img-lib"
          value=""
          disabled={disabled}
          title="从图片库选一张"
          onChange={async (e) => {
            const el = e.currentTarget
            const item = list.find((i) => i.id === el.value)
            if (!item) return
            setPicking(true)
            try {
              onPick(await dataUrlToFile(item.dataUrl, item.name))
            } finally {
              setPicking(false)
              el.value = ''
            }
          }}
        >
          <option value="">{picking ? '读取中…' : '图片库…'}</option>
          {list.map((i) => (
            <option key={i.id} value={i.id}>
              {i.name}
            </option>
          ))}
        </select>
      ) : null}
    </span>
  )
}


/** 配图下拉：自动 / 图片库 / 已上传 / 内置，全部合在一个菜单里 */
export function ArtSelect({
  value,
  onChange,
  onLibPick,
  groups,
}: {
  value?: string
  onChange: (id?: string) => void
  onLibPick: (f: File, name: string) => void
  groups: { label: string; items: { id: string; label: string }[] }[]
}) {
  const { list: lib } = useImageLibrary()
  return (
    <select
      className="input"
      value={value ?? ''}
      onChange={async (ev) => {
        const el = ev.currentTarget
        const v = el.value
        if (v.startsWith('lib:')) {
          const item = lib.find((i) => i.id === v.slice(4))
          el.value = value ?? ''
          if (item) onLibPick(await dataUrlToFile(item.dataUrl, item.name), item.name)
          return
        }
        onChange(v || undefined)
      }}
    >
      <option value="">自动配图</option>
      {lib.length ? (
        <optgroup label="图片库">
          {lib.map((i) => (
            <option key={i.id} value={'lib:' + i.id}>
              {i.name}
            </option>
          ))}
        </optgroup>
      ) : null}
      {groups.map((g) =>
        g.items.length ? (
          <optgroup key={g.label} label={g.label}>
            {g.items.map((o) => (
              <option key={o.id} value={o.id}>
                {o.label}
              </option>
            ))}
          </optgroup>
        ) : null,
      )}
    </select>
  )
}
