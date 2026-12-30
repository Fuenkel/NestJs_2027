import { Injectable } from '@nestjs/common';

@Injectable()
export class DogsService {
  getDog(): string {
    return '바둑이 ㅎㅇ';
  }
}
