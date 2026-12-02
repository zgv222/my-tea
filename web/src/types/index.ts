// 茶语小程序的全局类型定义

/** 茶品六大基础分类 */
export type TeaCategory = '绿茶' | '白茶' | '黄茶' | '青茶' | '红茶' | '黑茶'

/** 茶品信息 */
export interface Tea {
  id: string
  name: string
  category: TeaCategory
  /** 产地 */
  origin: string
  /** 一句话简介 */
  summary: string
  /** 详细介绍 */
  description: string
  /** 口味标签，用于「猜你喜欢」画像匹配 */
  flavors: string[]
  /** 封面用 emoji 或 emoji 组合（无图片资源时优雅降级） */
  cover: string
  /** 主题色，用于卡片渐变 */
  color: string
  /** 适宜节气 */
  season?: string
  /** 参考价格（元 / 50g） */
  price?: number
  /** 建议冲泡水温 */
  brewTemp?: string
  /** 建议冲泡时间 */
  brewTime?: string
}

/** 首页 Banner：今日推荐（节气茶 / 新品 / 活动） */
export interface BannerItem {
  id: string
  /** 推荐类型 */
  type: '节气茶' | '新品' | '活动'
  title: string
  subtitle: string
  /** 角标文案，例如「小暑」 */
  tag: string
  /** 背景渐变主题色 */
  color: string
  /** 点击跳转的目标路径 */
  path: string
}

/** 快捷入口：识茶 / 泡茶 / 茶礼 / 日记 */
export interface QuickEntry {
  id: string
  name: string
  icon: string
  path: string
  color: string
}

/** 今日宜饮 */
export interface TodayRecommend {
  /** 当前节气 */
  solarTerm: string
  /** 推荐语 */
  slogan: string
  /** 推荐的茶品 */
  tea: Tea
}

/** 茶文化精选文章 */
export interface TeaCulture {
  id: string
  title: string
  author?: string
  cover: string
  color: string
  summary: string
  /** 文章标签 */
  tag: string
  /** 正文段落 */
  content: string[]
}
