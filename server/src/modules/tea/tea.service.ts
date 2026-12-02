import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../../prisma/prisma.service'
import { TeaQueryDto } from './dto/tea-query.dto'

@Injectable()
export class TeaService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: TeaQueryDto) {
    const { category, keyword, page = 1, pageSize = 20 } = query
    const where = {
      ...(category && category !== '全部' ? { category } : {}),
      ...(keyword
        ? {
            OR: [
              { name: { contains: keyword, mode: 'insensitive' as const } },
              { category: { contains: keyword, mode: 'insensitive' as const } },
              { origin: { contains: keyword, mode: 'insensitive' as const } },
              { flavors: { has: keyword } },
            ],
          }
        : {}),
    }
    const [items, total] = await Promise.all([
      this.prisma.tea.findMany({
        where,
        skip: (page - 1) * pageSize,
        take: pageSize,
        orderBy: { name: 'asc' },
      }),
      this.prisma.tea.count({ where }),
    ])
    return { items, total, page, pageSize }
  }

  async findOne(id: string) {
    const tea = await this.prisma.tea.findUnique({ where: { id } })
    if (!tea) throw new NotFoundException('茶品不存在')
    return tea
  }

  async categories() {
    const rows = await this.prisma.tea.findMany({
      distinct: ['category'],
      select: { category: true },
    })
    return rows.map((r) => r.category)
  }
}
