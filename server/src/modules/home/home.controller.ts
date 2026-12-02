import { Controller, Get, Post } from '@nestjs/common'
import { HomeService } from './home.service'
import { Public } from '../../common/decorators/public.decorator'

@Controller('home')
export class HomeController {
  constructor(private readonly homeService: HomeService) {}

  @Public()
  @Get('summary')
  summary() {
    return this.homeService.summary()
  }

  @Public()
  @Get('banners')
  banners() {
    return this.homeService.banners()
  }

  @Public()
  @Get('quick-entries')
  quickEntries() {
    return this.homeService.quickEntries()
  }

  @Public()
  @Get('today')
  today() {
    return this.homeService.today()
  }

  // 暂不做鉴权：使用默认口味画像；后续接入登录后改为按用户画像推荐
  @Public()
  @Post('recommend')
  recommend() {
    return this.homeService.recommend()
  }
}
