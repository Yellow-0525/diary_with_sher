export type StylePreset = {
  id: string
  label: string
  note: string
  /** 拼在场景描述前面的风格词 */
  head: string
  /** 拼在后面的质感词 */
  tail: string
  sample: string
}

export const STYLE_PRESETS: StylePreset[] = [
  {
    id: 'disney',
    label: '迪士尼动画',
    note: '体积光 + 夸张表情，最接近动画电影',
    head: '迪士尼动画电影风格的插画，',
    tail: '柔和体积光，细腻上色，角色大眼表情生动，画面有景深',
    sample: '迪士尼动画电影风格的插画，教室，年轻女老师站在绿色黑板前…柔和体积光，细腻上色，角色大眼表情生动，画面有景深',
  },
  {
    id: 'ghibli',
    label: '吉卜力水彩',
    note: '手绘水彩背景，温暖自然光',
    head: '吉卜力动画风格的水彩插画，',
    tail: '手绘水彩质感，温暖自然光，云和植物的细节丰富，氛围宁静',
    sample: '吉卜力动画风格的水彩插画，教室，年轻女老师站在绿色黑板前…手绘水彩质感，温暖自然光',
  },
  {
    id: 'manga',
    label: '漫画分镜',
    note: '粗描边 + 网点阴影，有速度感',
    head: '日式漫画分镜插画，',
    tail: '粗黑描边，网点阴影，动态构图，速度线，黑白灰为主',
    sample: '日式漫画分镜插画，教室，年轻女老师站在绿色黑板前…粗黑描边，网点阴影，动态构图',
  },
  {
    id: 'game',
    label: '游戏立绘',
    note: '精致细节 + 边缘光，背景虚化',
    head: '游戏角色立绘风格，',
    tail: '精致细节，强烈边缘光，背景虚化，色彩浓郁，高完成度',
    sample: '游戏角色立绘风格，教室，年轻女老师站在绿色黑板前…精致细节，强烈边缘光，背景虚化',
  },
  {
    id: 'ukiyoe',
    label: '浮世绘',
    note: '靛蓝平涂 + 木刻纹理，最稳',
    head: '浮世绘木刻版画风格，',
    tail: '靛蓝与朱红配色，平面化色块层次，木刻纹理，粗黑轮廓线，和纸质感',
    sample: '浮世绘木刻版画风格，教室，年轻女老师站在绿色黑板前…靛蓝与朱红配色，平面化色块层次，木刻纹理',
  },
  {
    id: 'flat',
    label: '现代扁平',
    note: '几何色块，干净好出',
    head: '现代扁平风插画，',
    tail: '几何化色块，柔和撞色，极简构图，无渐变无纹理',
    sample: '现代扁平风插画，教室，年轻女老师站在绿色黑板前…几何化色块，柔和撞色，极简构图',
  },
]

export const DEFAULT_STYLE = STYLE_PRESETS[0]

export function buildPrompt(style: StylePreset, sceneDesc: string): string {
  return `${style.head}${sceneDesc}，${style.tail}，横版构图 5:3，画面里不要出现文字和水印`
}
