import { Controller, Get, Param } from '@nestjs/common'
import { ContentService } from './content.service'
import { Public } from '../../common/decorators/public.decorator'

@Controller()
export class ContentController {
  constructor(private readonly contentService: ContentService) {}

  @Public()
  @Get('cultures')
  cultures() {
    return this.contentService.cultures()
  }

  @Public()
  @Get('cultures/:id')
  culture(@Param('id') id: string) {
    return this.contentService.culture(id)
  }

  @Public()
  @Get('courses')
  courses() {
    return this.contentService.courses()
  }
}
