import { jsPDF } from 'jspdf'

function serialize(svg: SVGSVGElement, scale: number) {
  const vb = svg.viewBox.baseVal
  const w = vb.width || 794
  const h = vb.height || 1123
  const clone = svg.cloneNode(true) as SVGSVGElement
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
  clone.setAttribute('xmlns:xlink', 'http://www.w3.org/1999/xlink')
  clone.setAttribute('width', String(w))
  clone.setAttribute('height', String(h))
  clone.removeAttribute('style')
  const str = new XMLSerializer().serializeToString(clone)
  return { str, w, h, scale }
}

export async function svgToCanvas(svg: SVGSVGElement, scale = 3): Promise<HTMLCanvasElement> {
  const { str, w, h } = serialize(svg, scale)
  const img = new Image()
  img.decoding = 'sync'
  const src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(str)}`
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve()
    img.onerror = () => reject(new Error('SVG 渲染失败'))
    img.src = src
  })
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(w * scale)
  canvas.height = Math.round(h * scale)
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('无法创建画布')
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
  return canvas
}

function download(url: string, filename: string) {
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
}

export async function exportPng(svg: SVGSVGElement, filename: string) {
  const canvas = await svgToCanvas(svg, 3)
  const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, 'image/png'))
  if (!blob) throw new Error('导出失败')
  const url = URL.createObjectURL(blob)
  download(url, filename)
  setTimeout(() => URL.revokeObjectURL(url), 4000)
}

export async function exportPdf(svg: SVGSVGElement, filename: string) {
  return exportPdfPages([svg], filename)
}

/** 多页 PDF：每张 SVG 一页 A4 */
export async function exportPdfPages(svgs: SVGSVGElement[], filename: string) {
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true })
  for (let i = 0; i < svgs.length; i++) {
    if (i > 0) pdf.addPage()
    const canvas = await svgToCanvas(svgs[i], 3)
    const data = canvas.toDataURL('image/jpeg', 0.92)
    pdf.addImage(data, 'JPEG', 0, 0, 210, 297)
  }
  pdf.save(filename)
}

export function downloadJson(obj: unknown, filename: string) {
  const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  download(url, filename)
  setTimeout(() => URL.revokeObjectURL(url), 4000)
}
