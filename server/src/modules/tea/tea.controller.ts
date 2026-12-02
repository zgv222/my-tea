import { Controller, Get, Param, Query } from '@nestjs/common'
import { TeaService } from './tea.service'
import { TeaQueryDto } from './dto/tea-query.dto'
import { Public } from '../../common/decorators/public.decorator'

@Controller('teas')
export class TeaController {
  constructor(private readonly teaService: TeaService) {}

  @Public()
  @Get()
  findAll(@Query() query: TeaQueryDto) {
    return this.teaService.findAll(query)
  }

  @Public()
  @Get('categories')
  categories() {
    return this.teaService.categories()
  }

  @Public()
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.teaService.findOne(id)
  }
}
