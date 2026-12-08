import { useCallback, useEffect, useState } from 'react'
import type { CustomAsset } from '../art/registry'
import { listCustomAssets } from './idb'

export function useCustoms() {
  const [list, setList] = useState<CustomAsset[]>([])
  const reload = useCallback(async () => {
    setList(await listCustomAssets())
  }, [])
  useEffect(() => {
    void reload()
  }, [reload])
  return { list, reload }
}
