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

@Module({
  imports: [ScheduleModule.forRoot(),CacheModule.register({isGlobal:true,ttl:30*1000}),
    MongooseModule.forRoot('mongodb://127.0.0.1/nestjs_tutorial'),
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
