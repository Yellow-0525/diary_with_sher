import React from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { AssetSheet } from './components/AssetSheet'
import { AppProvider } from './store'
import { applySeedAsync, applySeedSync, readSeed } from './lib/bundle'
import './styles.css'

// 转发来的文件里可能带着历史数据：本地没有日记时先灌进去，再渲染
const seed = readSeed()
if (seed && applySeedSync(seed)) {
  void applySeedAsync(seed)
}

const isSheet = new URLSearchParams(location.search).get('sheet') === '1'

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AppProvider>{isSheet ? <AssetSheet /> : <App />}</AppProvider>
  </React.StrictMode>,
)
