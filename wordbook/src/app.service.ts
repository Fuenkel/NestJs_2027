import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return '일본어 단어장 어서오세요';
  }
}
