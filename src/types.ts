export type SkinId = 'line' | 'water' | 'story' | 'ukiyoe'

export type Profile = {
  name: string
  role: string
  org: string
  subject: string[]
  isHeadTeacher: boolean
  city: string
  lat: number
  lon: number
  skin: SkinId
}

export type EntryType =
  | '起床'
  | '上课'
  | '备课'
  | '批改'
  | '开会'
  | '吃饭'
  | '通勤'
  | '运动'
  | '午休'
  | '休闲'
  | '家务'
  | '事件'
  | '其他'
  | '睡觉'

export type Meal = '早餐' | '午餐' | '晚餐' | '加餐'

export type Entry = {
  id: string
  start: string
  end: string
  type: EntryType
  title: string
  place: string
  people: string
  note: string
  course?: string
  myRole?: '老师' | '学生'
  className?: string
  meal?: Meal
  foods: string[]
  assetId?: string
  /** 事件配图的缩放/旋转/位移 */
  artAdjust?: ImgAdjust
}

/** 插画微调：缩放 / 旋转 / 位移 */
export type ImgAdjust = { scale?: number; rot?: number; dx?: number; dy?: number }

export type Weather = {
  code: number
  text: string
  low: number
  high: number
  manual?: boolean
}

/** 某一天所在的地点（旅游时和常住地不同） */
export type Place = { city: string; lat: number; lon: number }

export type Diary = {
  id: string
  date: string
  weather: Weather | null
  entries: Entry[]
  /** 这一天在哪；不填就用常住地 */
  place?: Place
  mood: string
  moodScore: number
  /** 一天里的心情变化 */
  moodFlow?: { id: string; time: string; mood: string }[]
  summary: string
  wants: string
  albums: AlbumPage[]
  /** 手动指定的主场景（覆盖自动挑选） */
  heroScene?: string
  /** 主图右侧的竖排大标题（默认用场景名） */
  heroTitle?: string
  heroTitleFamily?: 'title' | 'serif' | 'sans' | 'hand'
  heroTitleSize?: number
  /** 右栏自定义：起点 x、字号倍率、各块上下浮动 */
  side?: { x?: number; scale?: number; dy?: Record<string, number>; dx?: Record<string, number>; hide?: string[] }
  /** 主场景换成自己的图（照片表里的 id） */
  heroPhotoId?: string

  heroAdjust?: ImgAdjust
  /** 正文页字号倍率 */
  typeScale?: number
  /** 封面插图换成自己的图（照片表 id） */
  coverPhotoId?: string
  createdAt: number
  updatedAt: number
}

export type AlbumLayout = 'one' | 'two' | 'four' | 'film' | 'six' | 'nine' | 'free'
export type AlbumKind = 'album' | 'day' | 'ootd' | 'stats' | 'text' | 'entry'
export type DayStats = { steps?: number; sleep?: number; exercise?: number }
export type DayScores = { ootd?: number; taste?: number; energy?: number; workload?: number }

/** 相册里的一张照片：photoId 指向 IndexedDB 里的原图 */
export type PhotoItem = {
  id: string
  photoId: string
  title: string
  caption: string
  /** 原图宽高比（w/h），自由排版按它铺 */
  ratio?: number
  /** 自由排版下的位置 */
  pos?: { x: number; y: number; w: number; h: number; rot: number }
}

/** 相册页：一页放几张照片 + 排版方式 */
export type AlbumPage = {
  id: string
  kind: AlbumKind
  title: string
  layout: AlbumLayout
  photos: PhotoItem[]
  /** 今日三维数据（步数 / 睡眠小时 / 运动分钟） */
  stats?: DayStats
  /** 四项主观评分（1-5），用来画雷达 */
  scores?: DayScores
  /** 整页注释字号倍率（0.85 / 1 / 1.25） */
  captionScale?: number
  /** 长文页的正文 */
  text?: string
  /** 长文页字体：衬线 / 黑体 / 楷体 */
  textFamily?: 'serif' | 'sans' | 'hand'
  /** 长文页字号 */
  textSize?: number
  /** 正文分页：这一页展示哪些条目 */
  entryIds?: string[]
  /** 正文分页自己的主场景 */
  heroScene?: string
  /** 主图右侧的竖排大标题（默认用场景名） */
  heroTitle?: string
  heroTitleFamily?: 'title' | 'serif' | 'sans' | 'hand'
  heroTitleSize?: number
  /** 右栏自定义：起点 x、字号倍率、各块上下浮动 */
  side?: { x?: number; scale?: number; dy?: Record<string, number>; dx?: Record<string, number>; hide?: string[] }
  heroPhotoId?: string
  /** 这一正文页自己隐藏的右栏块 */
  sideHide?: string[]
  sideOffsets?: { dx?: Record<string, number>; dy?: Record<string, number> }
  /** 正文分页覆盖：今日一句 / 想吃 / 心情 */
  summaryOverride?: string
  wantsOverride?: string
  moodOverride?: string
  moodScoreOverride?: number
}

export type LayoutId = 'timeline' | 'comic'
