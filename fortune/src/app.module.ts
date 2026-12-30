import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { FortuneModule } from './fortune/fortune.module.js';
import { LunchModule } from './lunch/lunch.module.js';

@Module({
  imports: [FortuneModule, LunchModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
