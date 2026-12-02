import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { JwtService } from '@nestjs/jwt'
import { PrismaService } from '../../prisma/prisma.service'
import { LoginDto } from './dto/login.dto'

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
  ) {}

  async login(dto: LoginDto) {
    const appid = this.config.get<string>('WECHAT_APPID')
    const secret = this.config.get<string>('WECHAT_SECRET')

    let openid: string
    if (appid && secret) {
      openid = await this.code2session(dto.code, appid, secret)
    } else {
      // 本地开发：没有微信凭据时，把 code 当 openid 用
      openid = `mock_${dto.code}`
    }

    let user = await this.prisma.user.findUnique({ where: { openid } })
    if (!user) {
      user = await this.prisma.user.create({
        data: { openid, flavorProfile: ['清甜', '鲜爽', '淡雅', '回甘'] },
      })
    }

    const token = await this.jwt.signAsync(
      { sub: user.id, openid: user.openid },
      { secret: this.config.get<string>('JWT_SECRET') },
    )

    return { token, user }
  }

  private async code2session(code: string, appid: string, secret: string): Promise<string> {
    const url = `https://api.weixin.qq.com/sns/jscode2session?appid=${appid}&secret=${secret}&js_code=${code}&grant_type=authorization_code`
    const res = await fetch(url)
    const data = (await res.json()) as { openid?: string; errcode?: number; errmsg?: string }
    if (!data.openid) throw new Error(`微信登录失败: ${data.errcode} ${data.errmsg}`)
    return data.openid
  }
}
