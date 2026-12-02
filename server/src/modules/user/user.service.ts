import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../../prisma/prisma.service'
import { CreateDiaryDto, UpdateDiaryDto } from './dto/diary.dto'
import { UpdateFlavorDto, UpdateProfileDto } from './dto/profile.dto'

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  async profile(userId: string) {
    const [user, diaryCount, favoriteCount, historyCount] = await Promise.all([
      this.prisma.user.findUnique({ where: { id: userId } }),
      this.prisma.diary.count({ where: { userId } }),
      this.prisma.favorite.count({ where: { userId } }),
      this.prisma.history.count({ where: { userId } }),
    ])
    if (!user) throw new NotFoundException('用户不存在')
    const { openid: _openid, ...safe } = user
    return { ...safe, stats: { diaries: diaryCount, favorites: favoriteCount, tastings: historyCount } }
  }

  async updateProfile(userId: string, dto: UpdateProfileDto) {
    return this.prisma.user.update({ where: { id: userId }, data: dto })
  }

  async updateFlavor(userId: string, dto: UpdateFlavorDto) {
    return this.prisma.user.update({
      where: { id: userId },
      data: { flavorProfile: dto.flavorProfile },
    })
  }

  async diaries(userId: string) {
    return this.prisma.diary.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    })
  }

  async createDiary(userId: string, dto: CreateDiaryDto) {
    return this.prisma.diary.create({ data: { ...dto, userId } })
  }

  async updateDiary(userId: string, id: string, dto: UpdateDiaryDto) {
    await this.assertOwner(userId, id)
    return this.prisma.diary.update({ where: { id }, data: dto })
  }

  async deleteDiary(userId: string, id: string) {
    await this.assertOwner(userId, id)
    return this.prisma.diary.delete({ where: { id } })
  }

  private async assertOwner(userId: string, diaryId: string) {
    const diary = await this.prisma.diary.findUnique({ where: { id: diaryId } })
    if (!diary) throw new NotFoundException('日记不存在')
    if (diary.userId !== userId) throw new ForbiddenException('无权操作该日记')
  }

  async favorites(userId: string) {
    const rows = await this.prisma.favorite.findMany({
      where: { userId },
      include: { tea: true },
      orderBy: { createdAt: 'desc' },
    })
    return rows.map((r) => r.tea)
  }

  async addFavorite(userId: string, teaId: string) {
    const tea = await this.prisma.tea.findUnique({ where: { id: teaId } })
    if (!tea) throw new NotFoundException('茶品不存在')
    await this.prisma.favorite.upsert({
      where: { userId_teaId: { userId, teaId } },
      update: {},
      create: { userId, teaId },
    })
    return { teaId, favorited: true }
  }

  async removeFavorite(userId: string, teaId: string) {
    await this.prisma.favorite.deleteMany({ where: { userId, teaId } })
    return { teaId, favorited: false }
  }

  async addHistory(userId: string, teaId: string) {
    const tea = await this.prisma.tea.findUnique({ where: { id: teaId } })
    if (!tea) throw new NotFoundException('茶品不存在')
    return this.prisma.history.create({ data: { userId, teaId } })
  }
}
