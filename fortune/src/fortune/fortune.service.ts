import { Injectable } from '@nestjs/common';

@Injectable()
export class FortuneService {
  list: string[] = [
    '개조심하세요.',
    '사람조심하세요.',
    '차조심하세요.',
    '로또사세요.',
    '낯선사람에게 말걸어보세요.',
    '오늘은 치킨 드세요.',
    '지갑 잘 챙기세요.',
    '뒤를 돌아보세요.',
    '물 한 잔 드세요.',
    '오늘 커피는 얻어 마실 운입니다.',
    '충동구매 조심하세요.',
    '월급은 스쳐 지나갑니다.',
    '커밋하고 퇴근하세요.',
    '금요일엔 배포하지 마세요.',
    '세미콜론을 확인하세요.',
    '오래된 친구에게 연락해보세요.',
    '우산 챙기세요.',
    '계단 조심하세요.',
    '오늘은 일찍 주무세요.',
    '뜻밖의 돈이 들어옵니다.',
    '엘리베이터 말고 계단을 타세요.',
    '점심 메뉴는 직감대로 고르세요.',
    '말 한마디가 복을 부릅니다.',
    '휴대폰 떨어뜨리지 않게 조심하세요.',
    '오늘은 새로운 길로 가보세요.',
    '귀인이 가까이에 있습니다.',
    '냉장고를 열어보세요. 답이 있습니다.',
    '단체 카톡방 잘못 보내기 조심하세요.',
    '미뤄둔 일을 오늘 끝내세요.',
    '아무것도 안 해도 되는 날입니다.',
  ];
  getFortune() {
    const index = Math.floor(Math.random() * this.list.length);
    return { fortune: this.list[index] };
  }

  pickFor(name: string) {
    return { name, ...this.getFortune() };
  }

  pickWith(name1: string, time: string) {
    return { name1, ...this.getFortune() };
  }
}
