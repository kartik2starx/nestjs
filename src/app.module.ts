import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { MongooseModule } from '@nestjs/mongoose';
import { ScheduleModule } from '@nestjs/schedule';
import { AuthModule } from './auth/auth.module';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { ThrottlerBehindProxyGuard } from './auth/guards/throttler-behind-proxy.guard';
import { CacheModule } from '@nestjs/cache-manager';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [ConfigModule.forRoot({
    isGlobal:true,
  }) ,ScheduleModule.forRoot(),CacheModule.register({isGlobal:true,ttl:30*1000}),
    MongooseModule.forRootAsync({
      imports:[ConfigModule],
      inject:[ConfigService],
      useFactory: (config:ConfigService) => ({
        uri: config.get<string>('MONGODB'),
      }),
    }),
    ThrottlerModule.forRoot({
      throttlers:[{
        ttl:6000,
        limit:8,
      }]
    }),
    UserModule,
    AuthModule],
  controllers: [AppController],
  providers: [AppService,{
    provide:'APP_GUARD',
    useClass: ThrottlerBehindProxyGuard,
  }],
})
export class AppModule {}
