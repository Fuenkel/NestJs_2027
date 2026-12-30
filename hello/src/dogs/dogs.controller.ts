import { Controller, Get } from '@nestjs/common';
import { DogsService } from './dogs.service.js';

@Controller('dogs') // dogs 라우터 설정함
export class DogsController {
  constructor(private readonly dogsService: DogsService) {}

  @Get()
  pick() {
    return this.dogsService.getDog();
  }
}
