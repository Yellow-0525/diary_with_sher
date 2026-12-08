import { useState } from 'react'
import type { Entry } from '../types'
import { draftToEntry, parseChat, type ChatDraft } from '../lib/wechat'
import { useApp } from '../store'
import { Button, Modal } from './Ui'

export function ChatImport({ open, onClose, onImport }: { open: boolean; onClose: () => void; onImport: (entries: Entry[]) => void }) {
  const { state } = useApp()
  const [text, setText] = useState('')
  const [drafts, setDrafts] = useState<ChatDraft[] | null>(null)
  const [picked, setPicked] = useState<Set<string>>(new Set())
  const [info, setInfo] = useState('')
  const [basisOpen, setBasisOpen] = useState<string | null>(null)

  const run = (src?: string) => {
    const body = (src ?? text).trim()
    if (!body) return
    const r = parseChat(body, { myName: state.profile.name, role: '老师' })
    if (!r.drafts.length) {
      setInfo('没读出消息。确认粘贴的是聊天内容，或者先用「聊天截图转文字.cmd」把截图转成 txt 再导入。')
      return
    }
    setDrafts(r.drafts)
    setPicked(new Set(r.drafts.filter((d) => d.confidence >= 1).map((d) => d.id)))
    setInfo(`识别 ${r.total} 条消息 → 合并成 ${r.drafts.length} 段，勾选你要留下的`)
  }

  const readFile = (f?: File) => {
    if (!f) return
    const reader = new FileReader()
    reader.onload = () => {
      const t = String(reader.result).replace(/^\uFEFF/, '')
      setText(t)
      run(t)
    }
    reader.readAsText(f, 'utf-8')
  }

  const toggle = (id: string) => {
    const next = new Set(picked)
    next.has(id) ? next.delete(id) : next.add(id)
    setPicked(next)
  }

  const doImport = () => {
    if (!drafts) return
    const entries = drafts.filter((d) => picked.has(d.id)).map(draftToEntry)
    if (!entries.length) return
    onImport(entries)
    setDrafts(null)
    setText('')
    setInfo('')
    onClose()
  }

  const close = () => {
    setDrafts(null)
    setInfo('')
    onClose()
  }

  return (
    <Modal open={open} title="从微信聊天记录生成" onClose={close}>
      {!drafts ? (
        <div className="chat-step">
          <p className="hint" style={{ margin: 0 }}>
            两种来源：
            <br />
            ① 微信里 <b>多选消息 → 复制</b>，粘贴到下面；
            <br />
            ② 截图存进「聊天截图」文件夹 → 双击运行 <b>聊天截图转文字.cmd</b> → 把生成的
            <b>聊天文字.txt</b> 选进来。
          </p>

          <textarea
            className="input textarea"
            rows={10}
            placeholder={'八年三班家长群（48）\n今天 09:12\n王梓涵妈妈\n老师，孩子今天发烧请假一天\n@me 好的，作业我让同桌带回去'}
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <div className="actions tight">
            <Button variant="primary" onClick={() => run()} disabled={!text.trim()}>
              解析聊天记录
            </Button>
            <label className="btn btn-ghost file-btn">
              选择 txt 文件
              <input type="file" accept=".txt,text/plain" onChange={(e) => readFile(e.target.files?.[0])} />
            </label>
            {info ? <span className="hint">{info}</span> : null}
          </div>
        </div>
      ) : (
        <div className="chat-step">
          <div className="chat-summary">
            <span>{info}</span>
            <span className="hint">勾选后才写进今天的时间轴，随时可以再改。</span>
          </div>

          <div className="chat-list">
            {drafts.map((d) => {
              const on = picked.has(d.id)
              return (
                <div key={d.id} className={'chat-draft' + (on ? ' on' : '')}>
                  <input type="checkbox" checked={on} onChange={() => toggle(d.id)} />
                  <div className="cd-time">
                    {d.start}
                    {d.end ? <em>–{d.end}</em> : null}
                  </div>
                  <div className="cd-main">
                    <div className="cd-title">
                      {d.title}
                      <span className="tag">{d.type}</span>
                      {d.mine ? <span className="tag soft">我说过</span> : null}
                      {d.confidence === 0 ? <span className="tag soft">把握不大</span> : null}
                    </div>
                    <div className="cd-sub">
                      {[d.place, d.people, d.foods.join('、'), d.className].filter(Boolean).join(' · ') || '　'}
                    </div>
                    <div className="cd-basis">
                      <button type="button" className="link-btn" onClick={() => setBasisOpen(basisOpen === d.id ? null : d.id)}>
                        {basisOpen === d.id ? '收起' : `依据 ${d.basis.length} 条消息`}
                      </button>
                      {basisOpen === d.id ? (
                        <div className="cd-basis-body">
                          {d.basis.map((b, i) => (
                            <p key={i}>{b}</p>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="actions">
            <Button
              variant="primary"
              onClick={doImport}
              disabled={!picked.size}
            >
              导入所选 {picked.size} 段
            </Button>
            <Button
              variant="ghost"
              onClick={() => setPicked(new Set(drafts.map((d) => d.id)))}
            >
              全选
            </Button>
            <Button variant="ghost" onClick={() => setPicked(new Set())}>
              全不选
            </Button>
            <Button variant="ghost" onClick={() => setDrafts(null)}>
              返回重新粘贴
            </Button>
          </div>
        </div>
      )}
    </Modal>
  )
}
