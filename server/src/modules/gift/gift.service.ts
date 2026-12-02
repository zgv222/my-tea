import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../../prisma/prisma.service'

@Injectable()
export class GiftService {
  constructor(private readonly prisma: PrismaService) {}

  gifts() {
    return this.prisma.gift.findMany({ orderBy: { sortOrder: 'asc' } })
  }

  async gift(id: string) {
    const item = await this.prisma.gift.findUnique({ where: { id } })
    if (!item) throw new NotFoundException('礼盒不存在')
    return item
  }

  async createOrder(userId: string, giftId: string) {
    const gift = await this.gift(giftId)
    return this.prisma.order.create({
      data: { userId, giftId, amount: gift.price, status: 'pending' },
    })
  }

  orders(userId: string) {
    return this.prisma.order.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: { user: false },
    })
  }
}
