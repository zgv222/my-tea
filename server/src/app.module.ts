import { Module } from '@nestjs/common'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { JwtModule } from '@nestjs/jwt'
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core'
import { PrismaModule } from './prisma/prisma.module'
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter'
import { ResponseInterceptor } from './common/interceptors/response.interceptor'
import { JwtGuard } from './common/guards/jwt.guard'
import { AuthModule } from './modules/auth/auth.module'
import { TeaModule } from './modules/tea/tea.module'
import { HomeModule } from './modules/home/home.module'
import { SearchModule } from './modules/search/search.module'
import { ContentModule } from './modules/content/content.module'
import { UserModule } from './modules/user/user.module'
import { GiftModule } from './modules/gift/gift.module'

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.get<string>('JWT_SECRET'),
        signOptions: { expiresIn: '7d' },
      }),
    }),
    PrismaModule,
    AuthModule,
    TeaModule,
    HomeModule,
    SearchModule,
    ContentModule,
    UserModule,
    GiftModule,
  ],
  providers: [
    { provide: APP_INTERCEPTOR, useClass: ResponseInterceptor },
    { provide: APP_FILTER, useClass: AllExceptionsFilter },
    { provide: APP_GUARD, useClass: JwtGuard },
  ],
})
export class AppModule {}
