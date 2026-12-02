import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../../prisma/prisma.service'

@Injectable()
export class ContentService {
  constructor(private readonly prisma: PrismaService) {}

  async cultures() {
    return this.prisma.culture.findMany({ orderBy: { createdAt: 'asc' } })
  }

  async culture(id: string) {
    const item = await this.prisma.culture.findUnique({ where: { id } })
    if (!item) throw new NotFoundException('文章不存在')
    return item
  }

  async courses() {
    return this.prisma.course.findMany({ orderBy: { sortOrder: 'asc' } })
  }
}
