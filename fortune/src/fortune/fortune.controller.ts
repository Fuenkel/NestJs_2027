import { Controller, Get, Param, Query } from '@nestjs/common';
import { FortuneService } from './fortune.service.js';

@Controller('fortune')
export class FortuneController {
  constructor(private readonly fortuneService: FortuneService) {}

  @Get()
  pick() {
    return this.fortuneService.getFortune();
  }
  // /fortune/조나단?time=[정수] {name : "조나단", fortune:[......]}
  // /fortune param
  @Get(':name')
  pick1(@Param('name') name: string) {
    return this.fortuneService.pickFor(name);
  }

  @Get('/many/name')
  pick2(@Param('name') name: string, @Query('time') time: string) {
    return this.fortuneService.pickWith(name, time);
  }
}
