import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service.js';

// controller (문지기/안내자)
// service(비지니스 "로직")

// app.get
// app.post
// app.delete

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
