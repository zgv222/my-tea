import { Injectable } from '@nestjs/common'
import { PrismaService } from '../../prisma/prisma.service'

const SOLAR_TERMS = [
  { name: '小寒', month: 1, day: 5 },
  { name: '大寒', month: 1, day: 20 },
  { name: '立春', month: 2, day: 4 },
  { name: '雨水', month: 2, day: 19 },
  { name: '惊蛰', month: 3, day: 5 },
  { name: '春分', month: 3, day: 20 },
  { name: '清明', month: 4, day: 4 },
  { name: '谷雨', month: 4, day: 20 },
  { name: '立夏', month: 5, day: 5 },
  { name: '小满', month: 5, day: 21 },
  { name: '芒种', month: 6, day: 5 },
  { name: '夏至', month: 6, day: 21 },
  { name: '小暑', month: 7, day: 7 },
  { name: '大暑', month: 7, day: 22 },
  { name: '立秋', month: 8, day: 7 },
  { name: '处暑', month: 8, day: 23 },
  { name: '白露', month: 9, day: 7 },
  { name: '秋分', month: 9, day: 23 },
  { name: '寒露', month: 10, day: 8 },
  { name: '霜降', month: 10, day: 23 },
  { name: '立冬', month: 11, day: 7 },
  { name: '小雪', month: 11, day: 22 },
  { name: '大雪', month: 12, day: 7 },
  { name: '冬至', month: 12, day: 21 },
]

const DEFAULT_PROFILE = ['清甜', '鲜爽', '淡雅', '回甘']

@Injectable()
export class HomeService {
  constructor(private readonly prisma: PrismaService) {}

  async banners() {
    return this.prisma.banner.findMany({ where: { enabled: true }, orderBy: { sortOrder: 'asc' } })
  }

  async quickEntries() {
    return this.prisma.quickEntry.findMany({ orderBy: { sortOrder: 'asc' } })
  }

  async summary() {
    const [banners, quickEntries, cultures] = await Promise.all([
      this.banners(),
      this.quickEntries(),
      this.prisma.culture.findMany({ orderBy: { createdAt: 'asc' }, take: 2 }),
    ])
    return { banners, quickEntries, cultures }
  }

  async today() {
    const solarTerm = this.getSolarTerm(new Date())
    const tea = await this.prisma.tea.findFirst({ where: { season: solarTerm } })
    const fallback = tea ?? (await this.prisma.tea.findFirst({ orderBy: { name: 'asc' } }))
    return {
      solarTerm,
      slogan: `今日${solarTerm}，宜一盏应季好茶`,
      tea: fallback,
    }
  }

  async recommend(profile?: string[]) {
    const flavors = profile?.length ? profile : DEFAULT_PROFILE
    const all = await this.prisma.tea.findMany()
    const scored = all
      .map((tea) => ({ tea, score: tea.flavors.filter((f) => flavors.includes(f)).length }))
      .filter((s) => s.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((s) => s.tea)

    if (scored.length >= 4) return scored.slice(0, 4)
    const rest = all.filter((t) => !scored.includes(t))
    return [...scored, ...rest].slice(0, 4)
  }

  private getSolarTerm(date: Date): string {
    const m = date.getMonth() + 1
    const d = date.getDate()
    let current = SOLAR_TERMS[SOLAR_TERMS.length - 1]
    for (const term of SOLAR_TERMS) {
      if (m > term.month || (m === term.month && d >= term.day)) current = term
      else break
    }
    return current.name
  }
}
