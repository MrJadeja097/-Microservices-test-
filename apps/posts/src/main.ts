import { NestFactory } from '@nestjs/core';
import { PostsModule } from './posts.module';
import { RmqService } from '@app/common';

async function bootstrap() {
  const app = await NestFactory.create(PostsModule);
  const rmqServices = app.get<RmqService>(RmqService);
  app.connectMicroservice(rmqServices.getOptoins('POSTS'))
  await app.listen(3001);
}
bootstrap();
