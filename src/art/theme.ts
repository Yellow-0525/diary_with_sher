import type { SkinId } from '../types'

export type Deco = 'plain' | 'story' | 'ukiyoe'

export type Theme = {
  id: SkinId
  name: string
  deco: Deco
  paper: string
  paperDeep: string
  ink: string
  ink2: string
  soft: string
  accent: string
  accent2: string
  sky: string
  ground: string
  wood: string
  leaf: string
  warm: string
  cool: string
  blush: string
  white: string
  fontTitle: string
  fontBody: string
  fontHand: string
}

const FONT_SERIF = '"Noto Serif SC","Source Han Serif SC","Songti SC",SimSun,serif'
const FONT_UI = '"Microsoft YaHei","Noto Sans SC",sans-serif'
const FONT_HAND = 'KaiTi,"STKaiti","Noto Serif SC",serif'

export const THEMES: Record<SkinId, Theme> = {
  line: {
    id: 'line',
    name: '纸感线条',
    deco: 'plain',
    paper: '#f7f2e7',
    paperDeep: '#efe7d6',
    ink: '#2f2b27',
    ink2: '#574f45',
    soft: '#9b9085',
    accent: '#b5572f',
    accent2: '#4f6b5d',
    sky: '#ece5d5',
    ground: '#e4dac5',
    wood: '#e3d3b4',
    leaf: '#cdd8c0',
    warm: '#f2ddb9',
    cool: '#ccd9e1',
    blush: '#f2cfc2',
    white: '#fffdf7',
    fontTitle: FONT_SERIF,
    fontBody: FONT_UI,
    fontHand: FONT_HAND,
  },
  water: {
    id: 'water',
    name: '淡彩日系',
    deco: 'plain',
    paper: '#fffdf8',
    paperDeep: '#f7efe4',
    ink: '#3a3742',
    ink2: '#5b5662',
    soft: '#9a93a0',
    accent: '#e08a6a',
    accent2: '#7fa2a8',
    sky: '#dcebf3',
    ground: '#e3ead6',
    wood: '#f2d7b6',
    leaf: '#c6dcb8',
    warm: '#f9c9a3',
    cool: '#cfe0e8',
    blush: '#f7c9c4',
    white: '#ffffff',
    fontTitle: FONT_SERIF,
    fontBody: FONT_UI,
    fontHand: FONT_HAND,
  },
  story: {
    id: 'story',
    name: '童话歌剧',
    deco: 'story',
    paper: '#fdf7f0',
    paperDeep: '#f7e7df',
    ink: '#4a3244',
    ink2: '#6d4f63',
    soft: '#a58c9c',
    accent: '#c2607f',
    accent2: '#c99a4e',
    sky: '#f6dbe6',
    ground: '#f2e2d2',
    wood: '#e8cdb2',
    leaf: '#c3d3b6',
    warm: '#f7d9a6',
    cool: '#cfe0ee',
    blush: '#f7c3cf',
    white: '#fffdfa',
    fontTitle: '"Noto Serif SC","Songti SC",serif',
    fontBody: FONT_UI,
    fontHand: FONT_HAND,
  },
  ukiyoe: {
    id: 'ukiyoe',
    name: '浮世绘',
    deco: 'ukiyoe',
    paper: '#f2ead9',
    paperDeep: '#e6dbc4',
    ink: '#1e3552',
    ink2: '#3c5574',
    soft: '#7c8ea0',
    accent: '#b4402c',
    accent2: '#4a7a8c',
    sky: '#cfdfe6',
    ground: '#ddd3bf',
    wood: '#c8a97e',
    leaf: '#7f9a86',
    warm: '#e0c39a',
    cool: '#9fb8c6',
    blush: '#d9a08f',
    white: '#fbf7ee',
    fontTitle: '"Noto Serif SC","Songti SC",serif',
    fontBody: FONT_UI,
    fontHand: FONT_HAND,
  },
}

export const SKIN_LIST: { id: SkinId; label: string }[] = [
  { id: 'line', label: '纸感线条' },
  { id: 'water', label: '淡彩日系' },
  { id: 'story', label: '童话歌剧' },
  { id: 'ukiyoe', label: '浮世绘' },
]
