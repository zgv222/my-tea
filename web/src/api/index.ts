import { request, requestWithFallback } from '@/utils/request'
import {
  banners,
  quickEntries,
  teaCultures,
  teas,
  todayRecommend,
  guessLike,
} from '@/data/teas'
import type { BannerItem, QuickEntry, Tea, TeaCulture } from '@/types'

interface HomeSummary {
  banners: BannerItem[]
  quickEntries: QuickEntry[]
  cultures: TeaCulture[]
}

interface TodayRecommend {
  solarTerm: string
  slogan: string
  tea: Tea
}

interface TeaListResult {
  items: Tea[]
  total: number
  page: number
  pageSize: number
}

interface SearchResult {
  teas: Tea[]
  cultures: TeaCulture[]
}

/** 首页聚合：banners + quickEntries + cultures */
export const getHomeSummary = () =>
  requestWithFallback<HomeSummary>({
    url: '/home/summary',
    fallback: { banners, quickEntries, cultures: teaCultures },
  })

/** 今日宜饮 */
export const getToday = () =>
  requestWithFallback<TodayRecommend>({ url: '/home/today', fallback: todayRecommend })

/** 猜你喜欢（后端改为公开，用默认口味画像） */
export const getRecommend = () =>
  requestWithFallback<Tea[]>({
    url: '/home/recommend',
    method: 'POST',
    fallback: guessLike,
  })

/** 茶品列表（可选分类筛选） */
export const getTeas = (category?: string) =>
  requestWithFallback<TeaListResult>({
    url: category ? `/teas?category=${encodeURIComponent(category)}` : '/teas',
    fallback: {
      items: category && category !== '全部' ? teas.filter((t) => t.category === category) : teas,
      total: teas.length,
      page: 1,
      pageSize: 20,
    },
  })

/** 茶品详情 */
export const getTeaDetail = (id: string) =>
  request<Tea>({ url: `/teas/${id}`, silent: true })

/** 搜索（茶品 + 文化文章） */
export const search = (q: string) =>
  requestWithFallback<SearchResult>({
    url: `/search?q=${encodeURIComponent(q)}`,
    fallback: {
      teas: teas.filter(
        (t) =>
          t.name.includes(q) ||
          t.category.includes(q) ||
          t.origin.includes(q) ||
          t.flavors.some((f) => f.includes(q)),
      ),
      cultures: [],
    },
  })

/** 热门搜索词 */
export const getHotWords = () =>
  requestWithFallback<string[]>({
    url: '/search/hot-words',
    fallback: ['西湖龙井', '安吉白茶', '铁观音', '大红袍', '工夫茶', '白毫银针'],
  })

/** 文化文章列表 */
export const getCultures = () =>
  requestWithFallback<TeaCulture[]>({ url: '/cultures', fallback: teaCultures })

/** 文化文章详情 */
export const getCultureDetail = (id: string) =>
  request<TeaCulture>({ url: `/cultures/${id}`, silent: true })

/** 课程列表 */
export interface Course {
  id: string
  title: string
  desc: string
  icon: string
  sortOrder: number
}
export const getCourses = () =>
  requestWithFallback<Course[]>({
    url: '/courses',
    fallback: [
      { id: '1', title: '零基础识茶入门', desc: '10 分钟看懂六大茶类', icon: '🍃', sortOrder: 0 },
      { id: '2', title: '盖碗冲泡十二式', desc: '手把手教你泡好一壶茶', icon: '🫖', sortOrder: 1 },
      { id: '3', title: '茶礼与待客之道', desc: '送对茶，更送心意', icon: '🎁', sortOrder: 2 },
      { id: '4', title: '我的茶日记', desc: '记录每日一盏清欢', icon: '📔', sortOrder: 3 },
    ],
  })
