import { Module } from '@nestjs/common';
import { LunchService } from './lunch.service.js';
import { LunchController } from './lunch.controller.js';

@Module({
  controllers: [LunchController],
  providers: [LunchService],
})
export class LunchModule {}
