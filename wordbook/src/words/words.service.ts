import { Injectable } from '@nestjs/common';
import { CreateWordDto } from './dto/create-word.dto.js';
import { UpdateWordDto } from './dto/update-word.dto.js';
import { dummyWords, Word } from './words.data.js';

@Injectable()
export class WordsService {
  private words: Word[] = dummyWords;

  findAll(level?: string) {
    return level ? this.words.filter((v) => v.level == level) : this.words;
  }

  findOne(id: number) {
    const target = this.words.find((v) => v.id == id);
    return target ?? '없음';
  }

  create(body: Omit<Word, 'id' | 'wrong'>) {
    this.words.push({
      id: this.words[this.words.length - 1].id + 1,
      ...body,
      wrong: 0,
    });
    return '생성됨';
  }

  update(id: number, body: Partial<Omit<Word, 'id'>>) {
    const target = this.findOne(id);
    Object.assign(target, body);
    return target;
  }

  remove(id: number) {
    const index = this.words.findIndex((v) => v.id == id);
    this.words.splice(index, 1);
    return '삭제됨';
  }
}
