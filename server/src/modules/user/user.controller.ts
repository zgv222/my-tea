import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common'
import { UserService } from './user.service'
import { CurrentUser } from './current-user.decorator'
import { CreateDiaryDto, UpdateDiaryDto } from './dto/diary.dto'
import { UpdateFlavorDto, UpdateProfileDto } from './dto/profile.dto'

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('profile')
  profile(@CurrentUser('id') userId: string) {
    return this.userService.profile(userId)
  }

  @Put('profile')
  updateProfile(@CurrentUser('id') userId: string, @Body() dto: UpdateProfileDto) {
    return this.userService.updateProfile(userId, dto)
  }

  @Put('flavor-profile')
  updateFlavor(@CurrentUser('id') userId: string, @Body() dto: UpdateFlavorDto) {
    return this.userService.updateFlavor(userId, dto)
  }

  @Get('diaries')
  diaries(@CurrentUser('id') userId: string) {
    return this.userService.diaries(userId)
  }

  @Post('diaries')
  createDiary(@CurrentUser('id') userId: string, @Body() dto: CreateDiaryDto) {
    return this.userService.createDiary(userId, dto)
  }

  @Put('diaries/:id')
  updateDiary(
    @CurrentUser('id') userId: string,
    @Param('id') id: string,
    @Body() dto: UpdateDiaryDto,
  ) {
    return this.userService.updateDiary(userId, id, dto)
  }

  @Delete('diaries/:id')
  deleteDiary(@CurrentUser('id') userId: string, @Param('id') id: string) {
    return this.userService.deleteDiary(userId, id)
  }

  @Get('favorites')
  favorites(@CurrentUser('id') userId: string) {
    return this.userService.favorites(userId)
  }

  @Post('favorites/:teaId')
  addFavorite(@CurrentUser('id') userId: string, @Param('teaId') teaId: string) {
    return this.userService.addFavorite(userId, teaId)
  }

  @Delete('favorites/:teaId')
  removeFavorite(@CurrentUser('id') userId: string, @Param('teaId') teaId: string) {
    return this.userService.removeFavorite(userId, teaId)
  }

  @Post('history')
  addHistory(@CurrentUser('id') userId: string, @Body('teaId') teaId: string) {
    return this.userService.addHistory(userId, teaId)
  }
}
