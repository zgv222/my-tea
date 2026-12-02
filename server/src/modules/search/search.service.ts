import { Injectable } from '@nestjs/common'
import { PrismaService } from '../../prisma/prisma.service'

@Injectable()
export class SearchService {
  constructor(private readonly prisma: PrismaService) {}

  async search(q: string) {
    if (!q?.trim()) return { teas: [], cultures: [] }
    const kw = q.trim()
    const [teas, cultures] = await Promise.all([
      this.prisma.tea.findMany({
        where: {
          OR: [
            { name: { contains: kw, mode: 'insensitive' as const } },
            { category: { contains: kw, mode: 'insensitive' as const } },
            { origin: { contains: kw, mode: 'insensitive' as const } },
            { flavors: { has: kw } },
          ],
        },
      }),
      this.prisma.culture.findMany({
        where: {
          OR: [
            { title: { contains: kw, mode: 'insensitive' as const } },
            { summary: { contains: kw, mode: 'insensitive' as const } },
            { tag: { contains: kw, mode: 'insensitive' as const } },
          ],
        },
      }),
    ])
    return { teas, cultures }
  }

  async hotWords() {
    return ['西湖龙井', '安吉白茶', '铁观音', '大红袍', '工夫茶', '白毫银针']
  }
}
