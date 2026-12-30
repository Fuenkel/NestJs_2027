import { Injectable } from '@nestjs/common';

@Injectable()
export class CatsService {
  getCat() {
    return '삼식이 ㅎㅇ';
  }
}
