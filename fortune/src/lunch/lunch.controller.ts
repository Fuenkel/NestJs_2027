import { BadRequestException, Controller, Get, Query } from '@nestjs/common';
import { LunchService } from './lunch.service.js';

@Controller('lunch')
export class LunchController {
  constructor(private readonly lunchService: LunchService) {}

  @Get()
  pick(@Query('category') category: string) {
    if (category) return this.lunchService.getMenuOnCategory(category);
    return this.lunchService.getMenu();
  }
}
