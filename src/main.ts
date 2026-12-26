import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { validate } from 'class-validator';
import { ValidationPipe } from '@nestjs/common';
import { interceptorLogging } from './common/interceptor/loggin.interceptor.js';

async function bootstrap() {
  
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe( { whitelist:true , transform:true}))

  app.useGlobalInterceptors(new interceptorLogging())
    
  
  await app.listen(process.env.PORT ?? 3001);
}
await bootstrap();
