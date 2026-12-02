import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common'
import { Reflector } from '@nestjs/core'
import { JwtService } from '@nestjs/jwt'
import { ConfigService } from '@nestjs/config'
import { IS_PUBLIC_KEY } from '../decorators/public.decorator'

@Injectable()
export class JwtGuard implements CanActivate {
  constructor(
    private readonly jwtService: JwtService,
    private readonly reflector: Reflector,
    private readonly config: ConfigService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ])
    if (isPublic) return true

    const request = context.switchToHttp().getRequest()
    const token = this.extractToken(request)
    if (!token) throw new UnauthorizedException('请先登录')

    try {
      const payload = await this.jwtService.verifyAsync<{ sub: string; openid: string }>(token, {
        secret: this.config.get<string>('JWT_SECRET'),
      })
      request.user = { ...payload, id: payload.sub }
    } catch {
      throw new UnauthorizedException('登录已过期，请重新登录')
    }
    return true
  }

  private extractToken(request: { headers: Record<string, string | undefined> }): string | null {
    const auth = request.headers.authorization
    if (!auth) return null
    const [type, token] = auth.split(' ')
    return type === 'Bearer' && token ? token : null
  }
}
