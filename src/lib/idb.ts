import type { CustomAsset } from '../art/registry'

const DB_NAME = 'rj-assets'
const STORE = 'assets'
const PHOTOS = 'photos'
const SCENE_ART = 'sceneArt'
const LIBRARY = 'library'

export function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 4)
    req.onupgradeneeded = () => {
      const db = req.result
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: 'id' })
      if (!db.objectStoreNames.contains(PHOTOS)) db.createObjectStore(PHOTOS, { keyPath: 'id' })
      if (!db.objectStoreNames.contains(SCENE_ART)) db.createObjectStore(SCENE_ART, { keyPath: 'id' })
      if (!db.objectStoreNames.contains(LIBRARY)) db.createObjectStore(LIBRARY, { keyPath: 'id' })
    }
    req.onsuccess = () => {
      const db = req.result
      // 别的标签页要升级时主动让路，避免卡在 blocked
      db.onversionchange = () => db.close()
      resolve(db)
    }
    req.onerror = () => reject(req.error)
  })
}

export async function listCustomAssets(): Promise<CustomAsset[]> {
  try {
    const db = await openDb()
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readonly')
      const req = tx.objectStore(STORE).getAll()
      req.onsuccess = () => resolve((req.result as CustomAsset[]) ?? [])
      req.onerror = () => reject(req.error)
    })
  } catch {
    return []
  }
}

export async function putCustomAsset(asset: CustomAsset): Promise<void> {
  const db = await openDb()
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE, 'readwrite')
    tx.objectStore(STORE).put(asset)
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
}

export async function deleteCustomAsset(id: string): Promise<void> {
  const db = await openDb()
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE, 'readwrite')
    tx.objectStore(STORE).delete(id)
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
}

/* ---------------- 照片 ---------------- */

export type StoredPhoto = { id: string; dataUrl: string; w: number; h: number }

export async function listPhotos(): Promise<StoredPhoto[]> {
  try {
    const db = await openDb()
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(PHOTOS, 'readonly')
      const req = tx.objectStore(PHOTOS).getAll()
      req.onsuccess = () => resolve((req.result as StoredPhoto[]) ?? [])
      req.onerror = () => reject(req.error)
    })
  } catch {
    return []
  }
}

export async function putPhoto(p: StoredPhoto): Promise<void> {
  const db = await openDb()
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(PHOTOS, 'readwrite')
    tx.objectStore(PHOTOS).put(p)
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
}

export async function deletePhoto(id: string): Promise<void> {
  const db = await openDb()
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(PHOTOS, 'readwrite')
    tx.objectStore(PHOTOS).delete(id)
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
}


/* ---------------- 场景插图（豆包等外部生成的图） ---------------- */

let sceneArtCache: Record<string, string> = {}

export const getSceneArt = (sceneId: string) => sceneArtCache[sceneId]

export function setSceneArtCache(m: Record<string, string>) {
  sceneArtCache = m
}

export async function listSceneArt(): Promise<Record<string, string>> {
  try {
    const db = await openDb()
    const rows = await new Promise<{ id: string; dataUrl: string }[]>((resolve, reject) => {
      const tx = db.transaction(SCENE_ART, 'readonly')
      const req = tx.objectStore(SCENE_ART).getAll()
      req.onsuccess = () => resolve((req.result as { id: string; dataUrl: string }[]) ?? [])
      req.onerror = () => reject(req.error)
    })
    const map: Record<string, string> = {}
    for (const r of rows) map[r.id] = r.dataUrl
    setSceneArtCache(map)
    return map
  } catch {
    return {}
  }
}

export async function putSceneArt(sceneId: string, dataUrl: string): Promise<void> {
  const db = await openDb()
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(SCENE_ART, 'readwrite')
    tx.objectStore(SCENE_ART).put({ id: sceneId, dataUrl })
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
  sceneArtCache = { ...sceneArtCache, [sceneId]: dataUrl }
}

export async function deleteSceneArt(sceneId: string): Promise<void> {
  const db = await openDb()
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(SCENE_ART, 'readwrite')
    tx.objectStore(SCENE_ART).delete(sceneId)
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
  const next = { ...sceneArtCache }
  delete next[sceneId]
  sceneArtCache = next
}
