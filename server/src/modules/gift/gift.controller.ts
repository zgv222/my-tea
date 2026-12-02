import { Body, Controller, Get, Param, Post } from '@nestjs/common'
import { GiftService } from './gift.service'
import { CurrentUser } from '../user/current-user.decorator'
import { Public } from '../../common/decorators/public.decorator'
import { CreateOrderDto } from './dto/order.dto'

@Controller()
export class GiftController {
  constructor(private readonly giftService: GiftService) {}

  @Public()
  @Get('gifts')
  gifts() {
    return this.giftService.gifts()
  }

  @Public()
  @Get('gifts/:id')
  gift(@Param('id') id: string) {
    return this.giftService.gift(id)
  }

  @Post('orders')
  createOrder(@CurrentUser('id') userId: string, @Body() dto: CreateOrderDto) {
    return this.giftService.createOrder(userId, dto.giftId)
  }

  @Get('orders')
  orders(@CurrentUser('id') userId: string) {
    return this.giftService.orders(userId)
  }
}
