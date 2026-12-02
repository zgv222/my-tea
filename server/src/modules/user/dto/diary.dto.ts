import { IsInt, IsNotEmpty, IsOptional, IsString, Max, Min } from 'class-validator'

export class CreateDiaryDto {
  @IsString()
  @IsNotEmpty({ message: '茶品名称不能为空' })
  teaName: string

  @IsOptional()
  @IsString()
  teaId?: string

  @IsString()
  @IsNotEmpty({ message: '日记内容不能为空' })
  content: string

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(5)
  rating?: number
}

export class UpdateDiaryDto {
  @IsOptional()
  @IsString()
  teaName?: string

  @IsOptional()
  @IsString()
  content?: string

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(5)
  rating?: number
}
