import { IsArray, IsOptional, IsString } from 'class-validator'

export class UpdateProfileDto {
  @IsOptional()
  @IsString()
  nickname?: string

  @IsOptional()
  @IsString()
  avatar?: string
}

export class UpdateFlavorDto {
  @IsArray()
  @IsString({ each: true })
  flavorProfile: string[]
}
