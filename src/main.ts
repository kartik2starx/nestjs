import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { join } from 'path';
import { NestExpressApplication } from '@nestjs/platform-express';
import compression from 'compression';

async function bootstrap() {
  // 👇 Cast app to NestExpressApplication
  const app = await NestFactory.create<NestExpressApplication>(AppModule,{logger:['error','warn','log']});
  app.useStaticAssets(join(__dirname, '../uploads'), { prefix: '/uploads/' });
  app.useGlobalPipes(new ValidationPipe());
  app.use(compression())
  app.set('trust proxy',true)
  await app.listen(process.env.PORT ?? 3001);
}
bootstrap();
