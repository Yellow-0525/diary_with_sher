import { COURSES } from '../data/catalog'
import { CITIES, findCity } from '../data/cities'
import { useApp } from '../store'
import type { SkinId } from '../types'
import { Button, Chip, Field, SectionTitle, Segment, TextInput } from './Ui'

export function ProfileScreen({ onNext }: { onNext: () => void }) {
  const { state, setProfile } = useApp()
  const p = state.profile

  const toggleSubject = (s: string) => {
    const has = p.subject.includes(s)
    setProfile({ ...p, subject: has ? p.subject.filter((x) => x !== s) : [...p.subject, s] })
  }

  const identity = [p.org, p.subject.join('/'), p.isHeadTeacher ? '班主任' : ''].filter(Boolean).join(' · ')

  return (
    <div className="screen">
      <SectionTitle sub="设置一次，以后每次打开日记都会自动带上。这些字会印在每一页的页眉上。">我是谁</SectionTitle>

      <div className="card">
        <div className="grid-2">
          <Field label="称呼" hint="页脚落款">
            <TextInput value={p.name} onChange={(e) => setProfile({ ...p, name: e.target.value })} placeholder="例如：小林老师" />
          </Field>
          <Field label="身份" hint="会出现在页眉">
            <TextInput value={p.role} onChange={(e) => setProfile({ ...p, role: e.target.value })} placeholder="例如：科学老师 · 班主任" />
          </Field>
        </div>

        <Field label="单位 / 学校">
          <TextInput value={p.org} onChange={(e) => setProfile({ ...p, org: e.target.value })} placeholder="例如：示例市第一中学" />
        </Field>

        <Field label="任教学科" hint="可多选">
          <div className="chips">
            {COURSES.map((c) => (
              <Chip key={c} active={p.subject.includes(c)} onClick={() => toggleSubject(c)}>
                {c}
              </Chip>
            ))}
          </div>
        </Field>

        <Field label="班主任">
          <button type="button" className={'switch' + (p.isHeadTeacher ? ' on' : '')} onClick={() => setProfile({ ...p, isHeadTeacher: !p.isHeadTeacher })}>
            <span />
            {p.isHeadTeacher ? '是，我带班' : '不是班主任'}
          </button>
        </Field>

        <div className="grid-2">
          <Field label="常住地" hint="用于自动取天气，可下拉选择">
            <select
              className="input"
              value={findCity(p.city) ? p.city : '__custom'}
              onChange={(e) => {
                const c = findCity(e.target.value)
                if (c) setProfile({ ...p, city: c.name, lat: c.lat, lon: c.lon })
                else setProfile({ ...p, city: e.target.value })
              }}
            >
              {CITIES.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.name}
                </option>
              ))}
              <option value="__custom">{findCity(p.city) ? '其他（手动输入）' : p.city || '其他（手动输入）'}</option>
            </select>
          </Field>
          <div className="grid-2 tight">
            <Field label="纬度">
              <TextInput type="number" step="0.01" value={p.lat} onChange={(e) => setProfile({ ...p, lat: Number(e.target.value) })} />
            </Field>
            <Field label="经度">
              <TextInput type="number" step="0.01" value={p.lon} onChange={(e) => setProfile({ ...p, lon: Number(e.target.value) })} />
            </Field>
          </div>
        </div>

        <Field label="画风皮肤" hint="同一套元件，两种气质">
          <Segment<SkinId>
            value={p.skin}
            options={[
              { value: 'line', label: '纸感线条' },
              { value: 'water', label: '淡彩日系' },
            ]}
            onChange={(v) => setProfile({ ...p, skin: v })}
          />
        </Field>
      </div>

      <div className="preview-line">
        <span className="preview-label">页眉会这样写</span>
        <span className="preview-value">{identity || '（还没填）'}</span>
      </div>

      <div className="actions">
        <Button variant="primary" onClick={onNext}>
          去记录今天
        </Button>
        <span className="saved">修改自动保存</span>
      </div>
    </div>
  )
}
