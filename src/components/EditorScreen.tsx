import { useState } from 'react'
import { AssetGlyph, getAsset } from '../art/registry'
import { THEMES } from '../art/theme'
import { COURSES, ENTRY_TYPES, MEALS, MOODS, WEATHER_OPTIONS, emptyEntry, weatherKindOf } from '../data/catalog'
import { parseDiaryText } from '../lib/parser'
import { resolveEntryAsset } from '../lib/resolve'
import { nextStart, sortByStart } from '../lib/time'
import { CITIES, findCity } from '../data/cities'
import { DatePicker } from './DatePicker'
import { fetchWeather } from '../lib/weather'
import { useApp } from '../store'
import type { Entry } from '../types'
import { AssetPicker } from './AssetPicker'
import { ChatImport } from './ChatImport'
import { Button, Chip, Field, SectionTitle, Select, TextArea, TextInput } from './Ui'

const T = THEMES.line

export function EditorScreen({ onNext }: { onNext: () => void }) {
  const { state, current, updateDiary, addSample, goToDate } = useApp()
  const [text, setText] = useState('')
  const [msg, setMsg] = useState('')
  const [openId, setOpenId] = useState<string | null>(null)
  const [pickerFor, setPickerFor] = useState<string | null>(null)
  const [chatOpen, setChatOpen] = useState(false)
  const [weatherState, setWeatherState] = useState<{ loading: boolean; error?: string }>({ loading: false })

  if (!current) {
    return (
      <div className="screen">
        <p>还没有日记。</p>
        <Button onClick={() => addSample()}>生成一篇示例</Button>
      </div>
    )
  }

  const patch = (p: Parameters<typeof updateDiary>[1]) => updateDiary(current.id, p)
  const entries = sortByStart(current.entries)

  const patchEntry = (id: string, p: Partial<Entry>) => patch({ entries: current.entries.map((e) => (e.id === id ? { ...e, ...p } : e)) })
  const removeEntry = (id: string) => patch({ entries: current.entries.filter((e) => e.id !== id) })
  const addEntry = () => {
    const e = emptyEntry(nextStart(current.entries), '其他')
    patch({ entries: [...current.entries, e] })
    setOpenId(e.id)
  }

  // 没有时间点的事件：只记「今天发生了什么」，不占时间段
  const addEvent = () => {
    const e = emptyEntry('', '事件')
    patch({ entries: [...current.entries, e] })
    setOpenId(e.id)
  }

  const runParse = () => {
    const r = parseDiaryText(text, { role: state.profile.isHeadTeacher ? '老师' : '老师' })
    if (!r.entries.length) {
      setMsg('没认出时间或活动。试试「7点起床，8点到9点40上科学课」这样的写法。')
      return
    }
    patch({
      entries: [...current.entries, ...r.entries],
      mood: r.mood ?? current.mood,
      weather: current.weather ?? (r.weatherText ? { code: -1, text: r.weatherText, low: 0, high: 0, manual: true } : null),
    })
    setText('')
    setMsg(`已拆成 ${r.entries.length} 段，下面可以逐条改。`)
  }

  const autoWeather = async () => {
    setWeatherState({ loading: true })
    try {
      const lat = current.place?.lat ?? state.profile.lat
      const lon = current.place?.lon ?? state.profile.lon
      const w = await fetchWeather(lat, lon, current.date)
      patch({ weather: w })
      setWeatherState({ loading: false })
    } catch (e) {
      setWeatherState({ loading: false, error: '取不到天气（可能没联网），手动填一下就好。' })
    }
  }

  const w = current.weather
  const wKind = w ? weatherKindOf(w.text, w.code) : 'cloudy'

  return (
    <div className="screen">
      <SectionTitle sub="先写一段流水账让它拆，也可以一段一段手填。">记录今天</SectionTitle>

      <div className="card row-card">
        <Field label="日期" hint="换一天会自动归档上一篇">
          <DatePicker value={current.date} onChange={(d) => goToDate(d)} diaries={state.diaries} skin={state.profile.skin} />
        </Field>
        <Field label="今天在哪" hint="旅游/出差时换一个，天气按这里取">
          <Select
            value={current.place?.city ?? ''}
            onChange={(v) => {
              const c = findCity(v)
              patch({ place: c ? { city: c.name, lat: c.lat, lon: c.lon } : undefined })
            }}
            options={[
              { value: '', label: `跟随常住地（${state.profile.city || '未设'}）` },
              ...CITIES.map((c) => ({ value: c.name, label: c.name })),
            ]}
          />
        </Field>
        <div className="weather-box">
          <div className="weather-now">
            <svg viewBox="0 0 100 100" width="42" height="42">
              <AssetGlyph id={`weather-${wKind}`} t={T} x={0} y={0} w={100} h={100} />
            </svg>
            <div>
              <strong>{w ? w.text : '天气未记'}</strong>
              <span>{w ? `${w.low}° ~ ${w.high}°` : '点右边自动获取'}</span>
            </div>
          </div>
          <div className="weather-controls">
            <Select
              value={w?.text ?? ''}
              onChange={(v) =>
                patch({
                  weather: { code: -1, text: v, low: w?.low ?? 0, high: w?.high ?? 0, manual: true },
                })
              }
              options={[{ value: '', label: '手选天气…' }, ...WEATHER_OPTIONS.map((x) => ({ value: x, label: x }))]}
            />
            <TextInput
              type="number"
              className="mini"
              value={w?.low ?? 0}
              onChange={(e) => patch({ weather: { code: w?.code ?? -1, text: w?.text ?? '多云', low: Number(e.target.value), high: w?.high ?? 0, manual: true } })}
            />
            <TextInput
              type="number"
              className="mini"
              value={w?.high ?? 0}
              onChange={(e) => patch({ weather: { code: w?.code ?? -1, text: w?.text ?? '多云', low: w?.low ?? 0, high: Number(e.target.value), manual: true } })}
            />
            <Button onClick={autoWeather} disabled={weatherState.loading}>
              {weatherState.loading ? '获取中…' : '自动获取'}
            </Button>
          </div>
          {weatherState.error ? <p className="hint warn">{weatherState.error}</p> : null}
        </div>
      </div>

      <div className="card">
        <div className="import-card">
          <div>
            <h3>从微信聊天记录生成</h3>
            <p className="hint" style={{ marginTop: 2 }}>
              截图存进「聊天截图」文件夹 → 双击「聊天截图转文字.cmd」→ 导入生成的 txt；也可以直接粘贴复制出来的聊天。
            </p>
          </div>
          <Button variant="primary" onClick={() => setChatOpen(true)}>
            导入聊天记录
          </Button>
        </div>
      </div>

      <div className="card">
        <Field label="一段话" hint="不用管格式，写成流水账就行">
          <TextArea
            rows={4}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="例如：7点起床，8点到9点40上科学课，中午食堂吃了番茄炒蛋和米饭，下午批作业，晚上和同事吃了牛肉火锅，心情不错"
          />
        </Field>
        <div className="actions tight">
          <Button variant="primary" onClick={runParse} disabled={!text.trim()}>
            拆成时间轴
          </Button>
          <Button variant="ghost" onClick={() => setText('')}>
            清空
          </Button>
          {msg ? <span className="hint">{msg}</span> : null}
        </div>
      </div>

      <div className="list-head">
        <h3>这一天（{entries.length} 段）</h3>
        <div className="actions tight">
          <Button variant="ghost" onClick={addEvent}>
            + 记件事（不占时间）
          </Button>
          <Button variant="ghost" onClick={addEntry}>
            + 手填一段
          </Button>
        </div>
      </div>

      <div className="entries">
        {entries.map((e) => {
          const a = resolveEntryAsset(e, [])
          const def = getAsset(a.id)
          const open = openId === e.id
          return (
            <div key={e.id} className={'entry' + (open ? ' open' : '')}>
              <div className="entry-row" onClick={() => setOpenId(open ? null : e.id)}>
                <div className="entry-icon">
                  <svg viewBox="0 0 100 100" width="30" height="30">
                    <AssetGlyph id={a.id} custom={a.custom} t={T} x={0} y={0} w={100} h={100} />
                  </svg>
                </div>
                <div className="entry-time">{e.start || '事件'}</div>
                <div className="entry-main">
                  <div className="entry-title">
                    {e.title || def?.label || e.type}
                    {e.type !== e.title ? <span className="tag">{e.type}</span> : null}
                    {e.foods.length ? <span className="tag soft">{e.foods.join('、')}</span> : null}
                  </div>
                  <div className="entry-sub">
                    {[e.start && e.end ? `${e.start}–${e.end}` : '', e.place, e.people, e.className].filter(Boolean).join(' · ')}
                  </div>
                </div>
                <div className="entry-actions" onClick={(ev) => ev.stopPropagation()}>
                  <Button variant="ghost" onClick={() => setPickerFor(e.id)} title="换一张图">
                    换图
                  </Button>
                  <Button variant="ghost" onClick={() => removeEntry(e.id)} title="删除这一段">
                    删除
                  </Button>
                </div>
              </div>

              {open ? (
                <div className="entry-form">
                  <div className="grid-3">
                    <Field label="类型">
                      <Select value={e.type} onChange={(v) => patchEntry(e.id, { type: v as Entry['type'] })} options={ENTRY_TYPES.map((x) => ({ value: x, label: x }))} />
                    </Field>
                    <Field label="开始" hint="留空 = 当天的事件">
                      <TextInput type="time" value={e.start} onChange={(ev) => patchEntry(e.id, { start: ev.target.value, end: ev.target.value ? e.end : '' })} />
                    </Field>
                    <Field label="结束">
                      <TextInput type="time" value={e.end} onChange={(ev) => patchEntry(e.id, { end: ev.target.value })} />
                    </Field>
                  </div>
                  <Field label="一句话标题">
                    <TextInput value={e.title} onChange={(ev) => patchEntry(e.id, { title: ev.target.value })} placeholder="例如：给七（2）班上科学课" />
                  </Field>

                  {e.type === '上课' ? (
                    <div className="grid-3">
                      <Field label="课程">
                        <Select value={e.course ?? ''} onChange={(v) => patchEntry(e.id, { course: v })} options={[{ value: '', label: '选课程' }, ...COURSES.map((c) => ({ value: c, label: c }))]} />
                      </Field>
                      <Field label="我的角色">
                        <Select
                          value={e.myRole ?? '老师'}
                          onChange={(v) => patchEntry(e.id, { myRole: v as '老师' | '学生' })}
                          options={[
                            { value: '老师', label: '老师（我在讲）' },
                            { value: '学生', label: '学生（我在听）' },
                          ]}
                        />
                      </Field>
                      <Field label="班级">
                        <TextInput value={e.className ?? ''} onChange={(ev) => patchEntry(e.id, { className: ev.target.value })} placeholder="例如：七（2）班" />
                      </Field>
                    </div>
                  ) : null}

                  {e.type === '吃饭' ? (
                    <div className="grid-3">
                      <Field label="餐次">
                        <Select value={e.meal ?? '午餐'} onChange={(v) => patchEntry(e.id, { meal: v as Entry['meal'] })} options={MEALS.map((m) => ({ value: m, label: m }))} />
                      </Field>
                      <div className="span-2">
                        <Field label="吃了什么" hint="用顿号分开，例如：牛肉火锅、湘菜">
                          <TextInput
                            value={e.foods.join('、')}
                            onChange={(ev) =>
                              patchEntry(e.id, {
                                foods: ev.target.value
                                  .split(/[、,，\s]+/)
                                  .map((s) => s.trim())
                                  .filter(Boolean),
                              })
                            }
                          />
                        </Field>
                      </div>
                    </div>
                  ) : null}

                  <div className="grid-2">
                    <Field label="地点">
                      <TextInput value={e.place} onChange={(ev) => patchEntry(e.id, { place: ev.target.value })} placeholder="例如：教学楼三楼 / 学校食堂" />
                    </Field>
                    <Field label="和谁">
                      <TextInput value={e.people} onChange={(ev) => patchEntry(e.id, { people: ev.target.value })} placeholder="例如：同事 / 七（2）班" />
                    </Field>
                  </div>
                  <Field label="发生了什么 / 在想什么">
                    <TextArea rows={2} value={e.note} onChange={(ev) => patchEntry(e.id, { note: ev.target.value })} />
                  </Field>
                </div>
              ) : null}
            </div>
          )
        })}
        {!entries.length ? <p className="empty">还没有内容。上面写一段，或者点「手填一段」。</p> : null}
      </div>

      <div className="card">
        <Field label="心情变化" hint="一天里心情有过几次转折的话，记在这里，正文页会画成一条小色条">
          <div className="moodflow">
            {(current.moodFlow ?? []).map((f) => (
              <div key={f.id} className="moodflow-row">
                <input
                  className="input tiny"
                  value={f.time}
                  placeholder="14:00"
                  onChange={(e) => patch({ moodFlow: (current.moodFlow ?? []).map((x) => (x.id === f.id ? { ...x, time: e.target.value } : x)) })}
                />
                <select
                  className="input"
                  value={f.mood}
                  onChange={(e) => patch({ moodFlow: (current.moodFlow ?? []).map((x) => (x.id === f.id ? { ...x, mood: e.target.value } : x)) })}
                >
                  {MOODS.map((m) => (
                    <option key={m.key} value={m.key}>
                      {m.label}
                    </option>
                  ))}
                </select>
                <span className="mood-dot" style={{ background: MOODS.find((m) => m.key === f.mood)?.color }} />
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => patch({ moodFlow: (current.moodFlow ?? []).filter((x) => x.id !== f.id) })}
                >
                  删
                </button>
              </div>
            ))}
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => patch({ moodFlow: [...(current.moodFlow ?? []), { id: String(Date.now()), time: '', mood: current.mood }] })}
            >
              ＋ 加一次变化
            </button>
          </div>
        </Field>

        <Field label="今天的心情">
          <div className="moods">
            {MOODS.map((m) => (
              <button key={m.key} type="button" className={'mood' + (current.mood === m.key ? ' active' : '')} onClick={() => patch({ mood: m.key })}>
                <svg viewBox="0 0 100 100" width="28" height="28">
                  <AssetGlyph id={m.asset} t={T} x={0} y={0} w={100} h={100} />
                </svg>
                <span>{m.label}</span>
              </button>
            ))}
          </div>
        </Field>
        <Field label="强度" hint="1 弱，5 强">
          <div className="score">
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} type="button" className={'dot' + (current.moodScore >= n ? ' on' : '')} onClick={() => patch({ moodScore: n })}>
                {n}
              </button>
            ))}
          </div>
        </Field>
        <Field label="今天的一句话">
          <TextInput value={current.summary} onChange={(e) => patch({ summary: e.target.value })} placeholder="例如：雨下了一整天，但实验课上孩子们的眼睛是亮的。" />
        </Field>
        <Field label="想吃什么 / 想做什么">
          <TextArea rows={2} value={current.wants} onChange={(e) => patch({ wants: e.target.value })} placeholder="例如：想喝一杯热的桂花乌龙；想周末去江边走走。" />
        </Field>
      </div>

      <div className="actions">
        <Button variant="primary" onClick={onNext}>
          看这一天画成什么样
        </Button>
        <Button variant="ghost" onClick={() => addSample()}>
          换成示例看看
        </Button>
      </div>

      <AssetPicker
        open={!!pickerFor}
        onClose={() => setPickerFor(null)}
        onPick={(id) => {
          if (pickerFor) patchEntry(pickerFor, { assetId: id || undefined })
          setPickerFor(null)
        }}
      />

      <ChatImport
        open={chatOpen}
        onClose={() => setChatOpen(false)}
        onImport={(list) => {
          patch({ entries: [...current.entries, ...list] })
          setMsg(`从聊天记录导入了 ${list.length} 段，记得核对一下。`)
        }}
      />
    </div>
  )
}
