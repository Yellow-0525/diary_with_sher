import { useState } from 'react'
import { EditorScreen } from './components/EditorScreen'
import { HistoryScreen } from './components/HistoryScreen'
import { ArtScreen } from './views/ArtScreen'
import { PageScreen } from './components/PageScreen'
import { ProfileScreen } from './components/ProfileScreen'
import { useApp } from './store'

type Tab = 'profile' | 'editor' | 'page' | 'art' | 'history'

const TABS: { key: Tab; idx: string; label: string }[] = [
  { key: 'profile', idx: '01', label: '我的身份' },
  { key: 'editor', idx: '02', label: '记录今天' },
  { key: 'page', idx: '03', label: '这一页' },
  { key: 'art', idx: '04', label: '插图' },
  { key: 'history', idx: '05', label: '过往' },
]

export function App() {
  const q = new URLSearchParams(location.search).get('tab') as Tab | null
  const [tab, setTab] = useState<Tab>(q && TABS.some((t) => t.key === q) ? q : 'editor')
  const { state, current } = useApp()

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <h1>一日一页</h1>
          <p>把今天画下来</p>
        </div>
        <nav>
          {TABS.map((t) => (
            <button key={t.key} className={'nav-item' + (tab === t.key ? ' active' : '')} onClick={() => setTab(t.key)}>
              <span className="idx">{t.idx}</span>
              {t.label}
            </button>
          ))}
        </nav>
        <div className="side-foot">
          {current ? <div>{current.date}</div> : null}
          <div>数据只存在这台电脑的浏览器里</div>
          <div>{state.diaries.length} 篇已存档</div>
        </div>
      </aside>

      <main className="main">
        {tab === 'profile' ? <ProfileScreen onNext={() => setTab('editor')} /> : null}
        {tab === 'editor' ? <EditorScreen onNext={() => setTab('page')} /> : null}
        {tab === 'page' ? <PageScreen /> : null}
        {tab === 'art' ? <ArtScreen /> : null}
        {tab === 'history' ? <HistoryScreen onOpen={() => setTab('page')} /> : null}
      </main>
    </div>
  )
}
