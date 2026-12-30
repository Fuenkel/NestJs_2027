import { Module } from '@nestjs/common';
import { WordsService } from './words.service.js';
import { WordsController } from './words.controller.js';

@Module({
  controllers: [WordsController],
  providers: [WordsService],
})
export class WordsModule {}
