/** 自由排版的每张照片位置（页面坐标，794×1123） */
export type PhotoPos = { x: number; y: number; w: number; h: number; rot: number }

export const AREA = { x: 56, y: 186, w: 682, h: 844 }
const GAP = 14

/**
 * 自动铺满：按张数选行列，格子尽量填满版面；
 * 每张照片按自己的宽高比塞进格子（不裁切），并给一点交替的倾斜。
 */
export function autoFill(count: number, ratios: number[], tilt = 0): PhotoPos[] {
  if (!count) return []
  const cols = Math.max(1, Math.min(4, Math.ceil(Math.sqrt(count))))
  const rows = Math.ceil(count / cols)
  const cellW = (AREA.w - (cols - 1) * GAP) / cols
  const cellH = (AREA.h - (rows - 1) * GAP) / rows
  const out: PhotoPos[] = []
  for (let i = 0; i < count; i++) {
    const c = i % cols
    const r = Math.floor(i / cols)
    const ratio = ratios[i] && ratios[i] > 0 ? ratios[i] : 1.4
    // 在格子里按比例放到最大
    let w = cellW
    let h = w / ratio
    if (h > cellH) {
      h = cellH
      w = h * ratio
    }
    const cx = AREA.x + c * (cellW + GAP) + cellW / 2
    const cy = AREA.y + r * (cellH + GAP) + cellH / 2
    const dir = i % 2 === 0 ? 1 : -1
    out.push({ x: cx - w / 2, y: cy - h / 2, w, h, rot: tilt * dir })
  }
  return out
}

export const defaultPos = (count: number, ratios: number[], index: number): PhotoPos => {
  const all = autoFill(count, ratios, 0)
  return all[index] ?? { x: AREA.x, y: AREA.y, w: 300, h: 200, rot: 0 }
}
