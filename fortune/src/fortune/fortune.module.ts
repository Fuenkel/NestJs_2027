import { Module } from '@nestjs/common';
import { FortuneService } from './fortune.service.js';
import { FortuneController } from './fortune.controller.js';

@Module({
  controllers: [FortuneController],
  providers: [FortuneService],
})
export class FortuneModule {}
