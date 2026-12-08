/** 常用城市：选中即带经纬度，不用手查 */
export type City = { name: string; lat: number; lon: number }

export const CITIES: City[] = [
  { name: '杭州市', lat: 30.274, lon: 120.155 },
  { name: '宁波市', lat: 29.868, lon: 121.544 },
  { name: '温州市', lat: 27.994, lon: 120.699 },
  { name: '金华市', lat: 29.078, lon: 119.647 },
  { name: '绍兴市', lat: 30.002, lon: 120.581 },
  { name: '嘉兴市', lat: 30.752, lon: 120.755 },
  { name: '湖州市', lat: 30.894, lon: 120.086 },
  { name: '台州市', lat: 28.656, lon: 121.421 },
  { name: '舟山市', lat: 29.985, lon: 122.207 },
  { name: '丽水市', lat: 28.452, lon: 119.923 },
  { name: '衢州市', lat: 28.935, lon: 118.859 },
  { name: '上海市', lat: 31.230, lon: 121.474 },
  { name: '南京市', lat: 32.060, lon: 118.796 },
  { name: '苏州市', lat: 31.299, lon: 120.585 },
  { name: '合肥市', lat: 31.821, lon: 117.227 },
  { name: '武汉市', lat: 30.593, lon: 114.305 },
  { name: '长沙市', lat: 28.228, lon: 112.939 },
  { name: '成都市', lat: 30.573, lon: 104.066 },
  { name: '重庆市', lat: 29.563, lon: 106.551 },
  { name: '西安市', lat: 34.341, lon: 108.940 },
  { name: '北京市', lat: 39.904, lon: 116.407 },
  { name: '广州市', lat: 23.129, lon: 113.264 },
  { name: '深圳市', lat: 22.543, lon: 114.058 },
  { name: '厦门市', lat: 24.480, lon: 118.089 },
  { name: '青岛市', lat: 36.067, lon: 120.383 },
  { name: '昆明市', lat: 25.038, lon: 102.718 },
  { name: '丽江市', lat: 26.872, lon: 100.233 },
  { name: '三亚市', lat: 18.253, lon: 109.512 },
  { name: '大连市', lat: 38.914, lon: 121.615 },
  { name: '哈尔滨市', lat: 45.803, lon: 126.535 },
]

export const findCity = (name: string) => CITIES.find((c) => c.name === name)
