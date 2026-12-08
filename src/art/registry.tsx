import type { JSX } from 'react'
import * as G from './glyphs'
import * as S from './scenes'
import * as E from './events'
import { STORY_SCENES, StoryTrain } from './film'
import { getSceneArt } from '../lib/idb'
import type { Theme } from './theme'
import type { EntryType } from '../types'

export type AssetKind = 'food' | 'scene' | 'weather' | 'mood' | 'activity' | 'object' | 'person'
export type Box = [number, number]

export type AssetDef = {
  id: string
  kind: AssetKind
  label: string
  tags: string[]
  box: Box
  render: (p: { t: Theme }) => JSX.Element
}

export type CustomAsset = {
  id: string
  kind: AssetKind
  label: string
  tags: string[]
  dataUrl: string
  mime: string
}

const IBOX: Box = [100, 100]
const SBOX: Box = [200, 120]

const A = (id: string, kind: AssetKind, label: string, tags: string[], render: AssetDef['render'], box: Box = IBOX): AssetDef => ({
  id,
  kind,
  label,
  tags,
  box,
  render,
})

export const ASSETS: AssetDef[] = [
  // 食物
  A('food-rice', 'food', '米饭', ['米饭', '白饭', '盖饭', '饭', '米'], G.RiceBowl),
  A('food-noodles', 'food', '面条', ['面条', '拉面', '拌面', '粉', '意面'], G.Noodles),
  A('food-malatang', 'food', '麻辣烫', ['麻辣烫', '冒菜', '串串', '冷锅串', '钵钵鸡'], G.Malatang),
  A('food-crayfish', 'food', '小龙虾', ['小龙虾', '龙虾', '油焖大虾', '虾尾'], G.Crayfish),
  A('food-fish', 'food', '酸菜鱼', ['酸菜鱼', '水煮鱼', '烤鱼', '鱼片', '鱼'], G.FishDish),
  A('food-grill', 'food', '烤肉', ['烤肉', '铁板烧', '韩式烤肉', '烤炉', '牛排'], G.BBQMeat),
  A('food-pizza', 'food', '披萨', ['披萨', 'pizza', '意式', '芝士'], G.Pizza),
  A('food-sushi', 'food', '寿司', ['寿司', '手卷', '刺身', '日料', '饭团'], G.Sushi),
  A('food-fried-chicken', 'food', '炸鸡', ['炸鸡', '鸡翅', '鸡腿', '肯德基', '麦乐鸡'], G.FriedChicken),
  A('food-jianbing', 'food', '煎饼', ['煎饼', '手抓饼', '卷饼', '鸡蛋灌饼', '早餐饼'], G.Jianbing),
  A('food-soymilk', 'food', '豆浆', ['豆浆', '豆奶', '油条', '豆花'], G.SoyMilk),
  A('food-icecream', 'food', '冰淇淋', ['冰淇淋', '雪糕', '冰激凌', '甜筒'], G.IceCream),
  A('food-drink', 'food', '小酒', ['小酒', '啤酒', '梅见', '果酒', '梅酒', '酒'], G.Drink),
  A('food-tangyuan', 'food', '汤圆', ['汤圆', '元宵', '麻薯', '糯米团'], G.Tangyuan),
  A('food-beef-noodle', 'food', '牛杂面', ['牛杂面', '牛杂', '牛腩面', '肥肠面', '牛肉面', '牛杂粉'], G.BeefNoodle),
  A('food-chicken-feet', 'food', '傣式捣鸡爪', ['鸡爪', '凤爪', '捣鸡爪', '舂鸡爪', '傣式', '舂', '凉拌鸡爪', '无骨鸡爪'], G.ChickenFeet),
  A('food-oyster', 'food', '牡蛎煎', ['牡蛎煎', '海蛎煎', '蚵仔煎', '蚝烙', '生蚝', '牡蛎', '海蛎'], G.OysterOmelette),
  A('food-hotpot', 'food', '牛肉火锅', ['火锅', '牛肉火锅', '涮锅', '麻辣烫', '锅子'], G.Hotpot),
  A('food-spicy', 'food', '湘菜', ['湘菜', '剁椒', '鱼头', '川菜', '辣椒', '辣'], G.SpicyDish),
  A('food-tray', 'food', '食堂餐', ['食堂餐', '打饭', '盒饭', '快餐', '套餐', '窗口'], G.CanteenTray),
  A('food-tomato', 'food', '番茄炒蛋', ['番茄炒蛋', '西红柿炒蛋', '番茄', '炒蛋', '家常菜'], G.TomatoEgg),
  A('food-baozi', 'food', '包子', ['包子', '馒头', '花卷', '早点'], G.Baozi),
  A('food-porridge', 'food', '粥', ['粥', '稀饭', '小米粥', '瘦肉粥'], G.Porridge),
  A('food-coffee', 'food', '咖啡', ['咖啡', '拿铁', '美式', '星巴克'], G.Coffee),
  A('food-milktea', 'food', '奶茶', ['奶茶', '珍珠奶茶', '果茶', '饮料'], G.MilkTea),
  A('food-fruit', 'food', '水果', ['水果', '苹果', '橘子', '葡萄', '西瓜'], G.Fruit),
  A('food-cake', 'food', '蛋糕', ['蛋糕', '甜品', '甜点', '面包', '生日'], G.Cake),
  A('food-bbq', 'food', '烧烤', ['烧烤', '烤串', '烤肉', '夜宵'], G.BBQ),
  A('food-dumpling', 'food', '饺子', ['饺子', '水饺', '馄饨', '锅贴'], G.Dumpling),
  A('food-burger', 'food', '汉堡', ['汉堡', '炸鸡', '薯条', '肯德基', '麦当劳'], G.Burger),
  A('food-salad', 'food', '沙拉', ['沙拉', '轻食', '蔬菜', '减脂'], G.Salad),
  A('food-soup', 'food', '汤', ['汤', '紫菜汤', '鸡汤', '排骨汤'], G.Soup),
  A('food-pretty', 'food', '漂亮饭', ['漂亮饭', '便当', '日料', '寿司', '摆盘', '精致'], G.PrettyMeal),
  A('food-fried-noodle', 'food', '炒面', ['炒面', '炒面条', '炒方便面', '干拌面'], G.FriedNoodles),
  A('food-fried-rice-noodle', 'food', '炒粉', ['炒粉', '炒米粉', '河粉', '干炒牛河', '米粉', '炒粉干'], G.FriedRiceNoodles),
  // 活动
  A('act-teach', 'activity', '上课', ['上课', '讲课', '教学', '课堂', '公开课', '讲台', '上课中'], G.Teach),
  A('act-grade', 'activity', '批改', ['批改', '改作业', '批作业', '作业', '阅卷', '批卷'], G.Grade),
  A('act-prep', 'activity', '备课', ['备课', '教案', '课件', '准备'], G.Prep),
  A('act-meeting', 'activity', '开会', ['开会', '会议', '例会', '教研', '培训'], G.Meeting),
  A('act-run', 'activity', '跑步', ['跑步', '运动', '锻炼', '跑操', '打球'], G.Run),
  A('act-walk', 'activity', '散步', ['散步', '走走', '遛弯', '家访'], G.Walk),
  A('act-read', 'activity', '看书', ['看书', '阅读', '读书', '图书馆'], G.Read),
  A('act-phone', 'activity', '刷手机', ['刷手机', '手机', '刷视频', '刷剧', '看剧'], G.Phone),
  A('act-sleep', 'activity', '睡觉', ['睡觉', '睡了', '入睡', '晚安', '休息'], G.Sleep),
  A('act-alarm', 'activity', '起床', ['起床', '闹钟', '醒了', '早起'], G.Alarm),
  A('act-bus', 'activity', '通勤', ['通勤', '上班', '下班', '公交', '地铁', '骑车', '开车'], G.Bus),
  A('act-laptop', 'activity', '电脑办公', ['电脑', '办公', '写材料', '网课', '写稿'], G.Laptop),
  A('act-shower', 'activity', '洗澡', ['洗澡', '冲澡', '淋浴', '洗漱', '泡澡'], G.Shower),
  A('act-hike', 'activity', '爬山', ['爬山', '登山', '上山', '攀岩'], G.Hiking),
  A('act-trek', 'activity', '徒步', ['徒步', '远足', '步行', '健走', '走山路'], G.Trekking),
  A('act-swim', 'activity', '游泳', ['游泳', '泳池', '下水', '戏水'], G.Swimming),
  A('act-desk', 'activity', '办公', ['办公', '电脑前', '坐班', '写材料', '做表格', '加班'], G.DeskWork),
  A('act-yoga', 'activity', '瑜伽', ['瑜伽', '冥想', '打坐', '拉伸'], G.Yoga),
  A('act-gym', 'activity', '健身', ['健身', '撸铁', '健身房', '举铁'], G.Gym),
  A('act-dog', 'activity', '遛狗', ['遛狗', '遛弯', '带狗'], G.DogWalk),
  A('act-cook', 'activity', '做饭', ['做饭', '下厨', '炒菜', '煮饭', '烧菜'], G.Cooking),
  A('act-clean', 'activity', '打扫', ['打扫', '收拾', '拖地', '扫地', '整理房间'], G.Cleaning),
  A('act-game', 'activity', '打游戏', ['打游戏', '游戏', '开黑', '手游'], G.Gamepad),
  A('act-photo', 'activity', '拍照', ['拍照', '拍片', '出片', '摄影', '合影'], G.Camera),
  A('act-train', 'activity', '高铁/火车', ['高铁', '火车', '动车', '列车', '城际', '火车上'], G.Train),
  A('act-subway', 'activity', '地铁', ['地铁', '轻轨', '轨道交通', '乘地铁'], G.Subway),
  A('act-plane', 'activity', '飞机', ['飞机', '航班', '登机', '机场', '飞'], G.Plane),
  A('act-taxi', 'activity', '打车', ['打车', '网约车', '出租车', '滴滴', '的士', '叫车'], G.Taxi),
  A('act-bike', 'activity', '骑车', ['骑车', '单车', '自行车', '共享单车', '骑行'], G.Bike),
  A('act-coach', 'activity', '大巴', ['大巴', '长途车', '客车', '班车', '校车'], G.Coach),
  A('act-boat', 'activity', '船', ['船', '轮渡', '游船', '坐船', '码头'], G.Boat),
  A('act-car', 'activity', '开车', ['开车', '开车上班', '开车回家', '自驾', '驾驶', '停车', '堵车', '车程'], G.Car),
  A('act-scooter', 'activity', '电动车', ['电动车', '电瓶车', '小电驴', '摩托', '骑电瓶车'], G.Scooter),
  A('act-morning-read', 'activity', '早读', ['早读', '晨读', '早自习', '看早读', '早读课'], G.MorningRead),
  A('act-patrol', 'activity', '巡班', ['巡班', '巡课', '值班', '查课', '查寝', '巡查', '巡视'], G.Patrol),
  A('act-exam', 'activity', '监考', ['监考', '考务', '考试监考'], G.Exam),
  A('act-visit', 'activity', '家访', ['家访', '走访', '上门家访'], G.HomeVisit),
  A('act-paperwork', 'activity', '写材料', ['写材料', '填表', '写总结', '报表', '写报告', '做表', '台账'], G.Paperwork),
  A('act-ball', 'activity', '打球', ['打球', '篮球', '羽毛球', '乒乓球', '踢球', '排球'], G.Ball),
  A('act-grocery', 'activity', '买菜', ['买菜', '超市', '购物', '菜市场', '逛超市'], G.Grocery),
  // 天气
  A('weather-sunny', 'weather', '晴', ['晴', '晴天', '太阳'], G.Sunny),
  A('weather-cloudy', 'weather', '多云', ['多云', '云'], G.Cloudy),
  A('weather-overcast', 'weather', '阴', ['阴', '阴天', '雾'], G.Overcast),
  A('weather-rain', 'weather', '雨', ['雨', '下雨', '小雨', '大雨', '阵雨', '毛毛雨'], G.Rain),
  A('weather-snow', 'weather', '雪', ['雪', '下雪', '小雪', '大雪'], G.Snow),
  A('weather-wind', 'weather', '风', ['风', '大风', '起风'], G.Wind),
  A('weather-storm', 'weather', '雷雨', ['雷', '雷雨', '暴雨', '闪电'], G.Storm),
  // 心情
  A('mood-happy', 'mood', '开心', ['开心', '高兴', '快乐'], G.MoodHappy),
  A('mood-calm', 'mood', '平静', ['平静', '一般', '还好', '普通'], G.MoodCalm),
  A('mood-tired', 'mood', '疲惫', ['累', '疲惫', '困', '乏'], G.MoodTired),
  A('mood-down', 'mood', '有点丧', ['丧', '难过', '低落', '郁闷', 'emo'], G.MoodDown),
  A('mood-excited', 'mood', '兴奋', ['兴奋', '激动', '期待'], G.MoodExcited),
  A('mood-anxious', 'mood', '焦虑', ['焦虑', '紧张', '担心', '烦躁'], G.MoodAnxious),
  A('mood-angry', 'mood', '生气', ['生气', '恼火', '气死'], G.MoodAngry),
  A('mood-warm', 'mood', '满足', ['满足', '温暖', '幸福', '充实'], G.MoodWarm),
  // 物件
  A('obj-umbrella', 'object', '雨伞', ['伞', '雨伞', '撑伞'], G.Umbrella),
  A('obj-chalk', 'object', '黑板', ['黑板', '粉笔', '板书'], G.Chalkboard),
  A('obj-notebook', 'object', '作业本', ['作业本', '本子', '笔记', '听课本'], G.Notebook),
  A('obj-book', 'object', '书', ['书', '教材', '课本'], G.Book),
  A('obj-cup', 'object', '杯子', ['杯子', '热水', '保温杯'], G.Cup),
  A('obj-flower', 'object', '花', ['花', '绿植', '盆栽'], G.Flower),
  A('obj-cat', 'object', '猫', ['猫', '小猫', '橘猫'], G.Cat),
  A('obj-lamp', 'object', '台灯', ['台灯', '灯', '晚自习'], G.Lamp),
  // 人物
  A('person-teacher', 'person', '老师', ['老师', '我', '教师', '班主任'], G.TeacherPerson),
  A('person-student', 'person', '学生', ['学生', '孩子', '同学'], G.StudentPerson),
  // 场景
  A('scene-classroom', 'scene', '教室', ['教室', '课堂', '上课', '讲台', '教学楼'], S.Classroom, SBOX),
  A('scene-canteen', 'scene', '食堂', ['食堂', '学校食堂', '餐厅', '吃饭'], S.Canteen, SBOX),
  A('scene-office', 'scene', '办公室', ['办公室', '工位', '批改', '备课'], S.Office, SBOX),
  A('scene-home', 'scene', '家', ['家', '家里', '卧室', '客厅', '宿舍'], S.HomeRoom, SBOX),
  A('scene-playground', 'scene', '操场', ['操场', '跑道', '校园', '运动'], S.Playground, SBOX),
  A('scene-street', 'scene', '街道', ['街道', '路上', '街', '通勤', '镇上'], S.Street, SBOX),
  A('scene-meeting', 'scene', '会议室', ['会议室', '开会', '报告厅'], S.MeetingRoom, SBOX),
  A('scene-lab', 'scene', '实验室', ['实验室', '实验', '器材', '做实验'], S.Lab, SBOX),
  // 班会 / 处理类事件的完整场景
  A('scene-romance', 'scene', '抓早恋', ['早恋', '谈恋爱', '牵手', '小情侣', '情信', '搂搂抱抱'], E.SceneRomance, SBOX),
  A('scene-phone', 'scene', '抓私下交易', ['卖手机', '买手机', '倒卖', '私下交易', '没收手机', '二手手机'], E.ScenePhoneDeal, SBOX),
  A('scene-train', 'scene', '高铁上', ['高铁', '动车', '火车', '车厢', '候车', '站台'], StoryTrain, SBOX),
  A('scene-drive', 'scene', '开车路上', ['开车', '开车上班', '开车回家', '自驾', '堵车', '车程'], S.Drive, SBOX),
  A('scene-crowd', 'scene', '处理聚众', ['围堵', '聚众', '堵门', '打群架', '冲突', '闹事', '起哄', '围观'], E.SceneCrowd, SBOX),
  A('scene-experiment', 'scene', '带学生做实验', ['带学生做实验', '演示实验', '分组实验', '实验课', '做实验'], E.SceneExperiment, SBOX),
  // 事件类图标
  A('event-heart', 'activity', '早恋', ['早恋', '谈恋爱', '牵手', '小情侣', '情书'], E.IconHeart),
  A('event-phone', 'activity', '私卖手机', ['卖手机', '买手机', '倒卖', '私下交易', '没收手机'], E.IconPhoneDeal),
  A('event-crowd', 'activity', '聚众围堵', ['围堵', '聚众', '堵门', '打架', '冲突', '闹事', '围观'], E.IconCrowd),
  A('event-flask', 'activity', '做实验', ['做实验', '演示实验', '分组实验', '实验课'], E.IconFlask),
  A('event-talk', 'activity', '谈话', ['谈话', '批评', '谈心', '家访', '做工作', '处理'], E.IconTalk),
]

const BY_ID = new Map(ASSETS.map((a) => [a.id, a]))

export const getAsset = (id?: string) => (id ? BY_ID.get(id) : undefined)

export const assetsOfKind = (kind: AssetKind) => ASSETS.filter((a) => a.kind === kind)

export const ENTRY_TYPE_ASSET: Record<EntryType, string> = {
  起床: 'act-alarm',
  上课: 'act-teach',
  备课: 'act-prep',
  批改: 'act-grade',
  开会: 'act-meeting',
  吃饭: 'food-tray',
  通勤: 'act-bus',
  运动: 'act-run',
  午休: 'act-sleep',
  休闲: 'act-phone',
  家务: 'obj-cup',
  事件: 'event-talk',
  其他: 'obj-notebook',
  睡觉: 'act-sleep',
}

const norm = (s: string) => s.toLowerCase().replace(/[\s，。、·,.!！?？()（）]/g, '')

/** 把一段文字匹配到最合适的素材；命中越具体（标签越长）得分越高 */
export function matchAsset(texts: string[], kind?: AssetKind, customs: CustomAsset[] = []): { id?: string; custom?: CustomAsset } {
  const hay = norm(texts.filter(Boolean).join('|'))
  if (!hay) return {}
  let best: { score: number; id?: string; custom?: CustomAsset } = { score: 0 }
  for (const a of ASSETS) {
    if (kind && a.kind !== kind) continue
    for (const tag of a.tags) {
      const t = norm(tag)
      if (!t) continue
      if (hay.includes(t)) {
        const score = t.length * 2 + 1
        if (score > best.score) best = { score, id: a.id }
      } else if (t.includes(hay) && hay.length >= 2) {
        const score = hay.length
        if (score > best.score) best = { score, id: a.id }
      }
    }
  }
  for (const c of customs) {
    if (kind && c.kind !== kind) continue
    for (const tag of c.tags) {
      const t = norm(tag)
      if (t && hay.includes(t)) {
        const score = t.length * 2 + 2
        if (score > best.score) best = { score, custom: c }
      }
    }
  }
  return best.score > 0 ? { id: best.id, custom: best.custom } : {}
}

/** 当天主场景：按优先级挑一个场景素材 */
export function pickScene(entries: { type: EntryType; place: string; title: string; course?: string }[]): string {
  const has = (t: EntryType) => entries.some((e) => e.type === t)
  if (has('上课')) return 'scene-classroom'
  if (entries.some((e) => /实验/.test(e.title + (e.course ?? '')))) return 'scene-lab'
  if (entries.some((e) => e.type === '吃饭' && /食堂/.test(e.place))) return 'scene-canteen'
  if (has('批改') || has('备课')) return 'scene-office'
  if (has('运动')) return 'scene-playground'
  if (has('通勤')) return 'scene-street'
  if (has('开会')) return 'scene-meeting'
  return 'scene-home'
}

const INDOOR_SCENES = new Set([
  'scene-classroom',
  'scene-canteen',
  'scene-office',
  'scene-home',
  'scene-meeting',
  'scene-lab',
  'scene-experiment',
  'scene-phone',
])
export const isIndoorScene = (id: string) => INDOOR_SCENES.has(id)

export function AssetGlyph({
  id,
  custom,
  t,
  x = 0,
  y = 0,
  w = 100,
  h = 100,
  cover = false,
}: {
  id?: string
  custom?: CustomAsset
  t: Theme
  x?: number
  y?: number
  w?: number
  h?: number
  cover?: boolean
}) {
  if (custom) {
    return (
      <svg x={x} y={y} width={w} height={h}>
        <image href={custom.dataUrl} x="0" y="0" width={w} height={h} preserveAspectRatio="xMidYMid meet" />
      </svg>
    )
  }
  const def = getAsset(id)
  if (!def) return null
  const over = def.kind === 'scene' ? getSceneArt(def.id) : undefined
  if (over) {
    return (
      <svg x={x} y={y} width={w} height={h}>
        <image href={over} x="0" y="0" width={w} height={h} preserveAspectRatio="xMidYMid meet" />
      </svg>
    )
  }
  const Story = STORY_SCENES[def.id]
  if (Story) {
    return (
      <svg x={x} y={y} width={w} height={h} viewBox={`0 0 ${def.box[0]} ${def.box[1]}`} preserveAspectRatio={cover ? 'xMidYMid slice' : 'xMidYMid meet'} overflow="visible">
        <Story t={t} />
      </svg>
    )
  }
  return (
    <svg x={x} y={y} width={w} height={h} viewBox={`0 0 ${def.box[0]} ${def.box[1]}`} overflow="visible">
      <g fill="none">{def.render({ t })}</g>
    </svg>
  )
}
