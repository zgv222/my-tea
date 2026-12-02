import { IsNotEmpty, IsString } from 'class-validator'

export class CreateOrderDto {
  @IsString()
  @IsNotEmpty({ message: '礼盒 id 不能为空' })
  giftId: string
}
