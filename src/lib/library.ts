import { useCallback, useEffect, useState } from 'react'

import { openDb } from './idb'

const STORE = 'library'

export type LibImage = { id: string; name: string; dataUrl: string; w: number; h: number }

export async function listLibrary(): Promise<LibImage[]> {
  try {
    const db = await openDb()
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readonly')
      const req = tx.objectStore(STORE).getAll()
      req.onsuccess = () => resolve((req.result as LibImage[]) ?? [])
      req.onerror = () => reject(req.error)
    })
  } catch {
    return []
  }
}

export async function putLibraryItem(item: LibImage): Promise<void> {
  const db = await openDb()
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE, 'readwrite')
    tx.objectStore(STORE).put(item)
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
}

export async function clearLibrary(): Promise<void> {
  const db = await openDb()
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE, 'readwrite')
    tx.objectStore(STORE).clear()
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
}

/** 把文件缩到最长边 max，返回 dataURL */
export function shrinkFile(file: File, max = 1600): Promise<{ dataUrl: string; w: number; h: number }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('读文件失败'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('图片解码失败'))
      img.onload = () => {
        const scale = Math.min(1, max / Math.max(img.width, img.height))
        const w = Math.round(img.width * scale)
        const h = Math.round(img.height * scale)
        const c = document.createElement('canvas')
        c.width = w
        c.height = h
        const ctx = c.getContext('2d')
        if (!ctx) return reject(new Error('画布不可用'))
        ctx.drawImage(img, 0, 0, w, h)
        resolve({ dataUrl: c.toDataURL('image/jpeg', 0.86), w, h })
      }
      img.src = String(reader.result)
    }
    reader.readAsDataURL(file)
  })
}

/** dataURL → File，好复用现有的上传逻辑 */
export async function dataUrlToFile(dataUrl: string, name: string): Promise<File> {
  const res = await fetch(dataUrl)
  const blob = await res.blob()
  return new File([blob], name || 'image.jpg', { type: blob.type || 'image/jpeg' })
}

let cache: LibImage[] = []
const subs = new Set<(v: LibImage[]) => void>()

export function setLibraryCache(v: LibImage[]) {
  cache = v
  for (const s of subs) s(v)
}

export function getLibraryCache() {
  return cache
}

export function useImageLibrary() {
  const [list, setList] = useState<LibImage[]>(cache)
  useEffect(() => {
    subs.add(setList)
    if (!cache.length) void listLibrary().then(setLibraryCache)
    return () => {
      subs.delete(setList)
    }
  }, [])
  const reload = useCallback(async () => {
    setLibraryCache(await listLibrary())
  }, [])
  return { list, reload }
}
