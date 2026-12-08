import { useEffect, useState } from 'react'
import { AssetGlyph, assetsOfKind, getAsset, isIndoorScene } from '../art/registry'
import { THEMES } from '../art/theme'
import { DEFAULT_STYLE, STYLE_PRESETS, buildPrompt } from '../data/styles'
import { deleteSceneArt, listSceneArt, putSceneArt } from '../lib/idb'
import { useApp } from '../store'
import { loadPrompts, savePrompts, type PromptItem } from '../lib/prompts'
import { SceneBlock } from './parts'
import { Button, SectionTitle } from '../components/Ui'

const SCENE_DESC: Record<string, string> = {
  'scene-classroom': '年轻女老师站在绿色黑板前，教室里有课桌和拱形窗',
  'scene-canteen': '学校食堂的打饭窗口，暖光，餐盘冒着热气',
  'scene-office': '办公室，书桌、电脑、一摞作业本、书柜',
  'scene-home': '温馨的客厅，沙发、落地灯、窗帘',
  'scene-playground': '操场跑道和教学楼，晴天',
  'scene-street': '小镇街道，两侧楼房和行道树',
  'scene-meeting': '会议室，长桌、投影幕、几位老师',
  'scene-lab': '实验室，实验台、烧瓶、器材架',
}

export function ArtScreen() {
  const { state } = useApp()
  const diary = state.diaries.find((d) => d.id === state.activeId) ?? state.diaries[0]
  const theme = THEMES[state.profile.skin]
  const [style, setStyle] = useState(DEFAULT_STYLE)
  const [sceneArt, setSceneArt] = useState<Record<string, string>>({})
  const [copied, setCopied] = useState('')
  const [msg, setMsg] = useState('')
  const [prompts, setPrompts] = useState<PromptItem[]>(() => loadPrompts())
  const [editing, setEditing] = useState<string | null>(null)
  const [draftName, setDraftName] = useState('')
  const [draftText, setDraftText] = useState('')

  const commit = (list: PromptItem[]) => {
    setPrompts(list)
    savePrompts(list)
  }
  const startNew = () => {
    setEditing('new')
    setDraftName('')
    setDraftText('')
  }
  const startEdit = (it: PromptItem) => {
    setEditing(it.id)
    setDraftName(it.name)
    setDraftText(it.text)
  }
  const submit = () => {
    const name = draftName.trim() || '未命名风格'
    const text = draftText.trim()
    if (!text) return
    if (editing === 'new') commit([{ id: String(Date.now()), name, text }, ...prompts])
    else commit(prompts.map((x) => (x.id === editing ? { ...x, name, text } : x)))
    setEditing(null)
    setMsg(`已保存「${name}」`)
  }

  const reload = async () => setSceneArt(await listSceneArt())
  useEffect(() => {
    void reload()
  }, [])

  const copy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(key)
      setTimeout(() => setCopied(''), 1600)
    } catch {
      setMsg('浏览器不让我写剪贴板，请手动选中复制')
    }
  }

  const upload = async (id: string, file: File) => {
    const fr = new FileReader()
    fr.onload = async () => {
      await putSceneArt(id, String(fr.result))
      await reload()
      setMsg(`「${getAsset(id)?.label ?? id}」已换成你的图`)
    }
    fr.readAsDataURL(file)
  }

  const total = assetsOfKind('scene').length
  const done = Object.keys(sceneArt).length

  return (
    <div className="screen">
      <SectionTitle sub="这里集中管插画：挑风格、复制提示词去豆包出图，再把图贴回来。换一次，所有日记页都用这张。">
        插图与出图
      </SectionTitle>

      <div className="card">
        <div className="field-label">出图风格</div>
        <div className="style-picker">
          {STYLE_PRESETS.map((sp) => (
            <button key={sp.id} className={'chip' + (style.id === sp.id ? ' active' : '')} onClick={() => setStyle(sp)}>
              {sp.label}
              <em>{sp.note}</em>
            </button>
          ))}
        </div>
        <p className="hint style-sample">示例：{style.sample}</p>
        {msg ? <p className="hint">{msg}</p> : null}
      </div>

      <div className="card">
        <div className="field-label">提示词库（{prompts.length}）</div>
        <p className="hint">自己攒的风格提示词，存着下次直接用。点「复制」粘到豆包。</p>
        {editing ? (
          <div style={{ marginBottom: 10 }}>
            <input
              className="input"
              placeholder="风格名称，例如「胶片颗粒感」"
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
              style={{ marginBottom: 6 }}
            />
            <textarea
              className="input"
              rows={4}
              placeholder="把整段提示词贴进来"
              value={draftText}
              onChange={(e) => setDraftText(e.target.value)}
              style={{ width: '100%', lineHeight: 1.7 }}
            />
            <div className="actions" style={{ marginTop: 6 }}>
              <Button variant="primary" onClick={submit}>
                保存
              </Button>
              <Button variant="ghost" onClick={() => setEditing(null)}>
                取消
              </Button>
            </div>
          </div>
        ) : (
          <Button variant="ghost" onClick={startNew}>
            ＋ 新建提示词
          </Button>
        )}
        <div className="prompt-list">
          {prompts.map((it) => (
            <div key={it.id} className="prompt-row">
              <div className="prompt-main">
                <div className="prompt-name">
                  {it.name}
                  {it.builtin ? <em className="prompt-tag">内置</em> : null}
                </div>
                <div className="prompt-text">{it.text}</div>
              </div>
              <div className="prompt-ops">
                <button className="btn btn-ghost" onClick={() => void copy(it.text, it.id)}>
                  {copied === it.id ? '已复制' : '复制'}
                </button>
                <button className="btn btn-ghost" onClick={() => startEdit(it)}>
                  编辑
                </button>
                <button className="btn btn-ghost" onClick={() => commit(prompts.filter((x) => x.id !== it.id))}>
                  删
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="field-label">
          场景插图（{done}/{total} 已换成自己的图）
        </div>
        <p className="hint">
          豆包桌面版没有对外 API，所以流程是「复制提示词 → 豆包生成 → 图贴回来」。生成一次，这个场景以后一直用。
        </p>
        <div className="art-grid">
          {assetsOfKind('scene').map((sc) => {
            const has = !!sceneArt[sc.id]
            const prompt = buildPrompt(style, `${sc.label}，${SCENE_DESC[sc.id] ?? ''}`)
            return (
              <div key={sc.id} className={'art-card' + (has ? ' own' : '')}>
                <div className="art-thumb">
                  <SceneBlock
                    x={0}
                    y={0}
                    w={260}
                    h={156}
                    t={theme}
                    kind="cloudy"
                    indoor={isIndoorScene(sc.id)}
                    scene={<AssetGlyph id={sc.id} t={theme} x={14} y={8} w={232} h={140} />}
                  />
                </div>
                <div className="art-meta">
                  <span className="art-name">{sc.label}</span>
                  <span className={'sa-state' + (has ? ' ok' : '')}>{has ? '你的图' : '内置'}</span>
                </div>
                <div className="actions">
                  <button className="btn btn-ghost" onClick={() => void copy(prompt, sc.id)}>
                    {copied === sc.id ? '已复制' : '复制提示词'}
                  </button>
                  <label className="btn btn-ghost file-btn">
                    换图
                    <input type="file" accept="image/*" onChange={(e) => { const f = e.target.files?.[0]; if (f) void upload(sc.id, f) }} />
                  </label>
                  {has ? (
                    <button className="btn btn-ghost" onClick={async () => { await deleteSceneArt(sc.id); await reload() }}>
                      还原
                    </button>
                  ) : null}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="card">
        <div className="field-label">这一天的插画</div>
        {diary ? (
          <p className="hint">
            「{diary.date}」用的是「{getAsset(diary.heroScene ?? '')?.label ?? '自动挑选的场景'}」。
            单个事件想换图，去「这一页」右键那张图，或在事件里选配图。
          </p>
        ) : (
          <p className="hint">还没有日记。</p>
        )}
        <Button
          variant="default"
          onClick={() => {
            const data = assetsOfKind('scene').map((sc) => ({
              id: sc.id,
              label: sc.label,
              prompt: buildPrompt(style, `${sc.label}，${SCENE_DESC[sc.id] ?? ''}`),
            }))
            const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
            const url = URL.createObjectURL(blob)
            const a = document.createElement('a')
            a.href = url
            a.download = 'scenes.json'
            a.click()
            setTimeout(() => URL.revokeObjectURL(url), 3000)
          }}
        >
          下载全部提示词（给脚本用）
        </Button>
      </div>
    </div>
  )
}
