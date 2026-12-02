import { Body, Controller, Get, Post } from '@nestjs/common'
import { HomeService } from './home.service'
import { Public } from '../../common/decorators/public.decorator'
import { CurrentUser } from '../user/current-user.decorator'

@Controller('home')
export class HomeController {
  constructor(private readonly homeService: HomeService) {}

  @Public()
  @Get('summary')
  summary() {
    return this.homeService.summary()
  }

  @Public()
  @Get('today')
  today() {
    return this.homeService.today()
  }

  @Post('recommend')
  async recommend(@CurrentUser('id') userId: string) {
    const user = await this.homeService.getUserProfile(userId)
    return this.homeService.recommend(user?.flavorProfile)
  }
}
