import { weatherFromCode } from '../data/catalog'
import type { Weather } from '../types'

/** Open-Meteo：无需 Key，按经纬度与日期取当天天气 */
export async function fetchWeather(lat: number, lon: number, date: string): Promise<Weather> {
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=Asia%2FShanghai` +
    `&start_date=${date}&end_date=${date}`
  const ctl = new AbortController()
  const timer = setTimeout(() => ctl.abort(), 9000)
  try {
    const res = await fetch(url, { signal: ctl.signal })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const json = await res.json()
    const d = json?.daily
    const code = Number(d?.weather_code?.[0] ?? -1)
    const high = Number(d?.temperature_2m_max?.[0])
    const low = Number(d?.temperature_2m_min?.[0])
    if (!Number.isFinite(high) || !Number.isFinite(low)) throw new Error('no data')
    const { text } = weatherFromCode(code)
    return { code, text, high: Math.round(high), low: Math.round(low) }
  } finally {
    clearTimeout(timer)
  }
}
