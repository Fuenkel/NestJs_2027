import { Injectable } from '@nestjs/common';

@Injectable()
export class LunchService {
  menuList = [
    // 한식
    { id: 13, name: '된장찌개', category: '한식' },
    { id: 14, name: '순두부찌개', category: '한식' },
    { id: 15, name: '부대찌개', category: '한식' },
    { id: 16, name: '삼겹살', category: '한식' },
    { id: 17, name: '불고기', category: '한식' },
    { id: 18, name: '냉면', category: '한식' },
    { id: 19, name: '칼국수', category: '한식' },
    { id: 20, name: '갈비탕', category: '한식' },
    { id: 21, name: '닭갈비', category: '한식' },
    { id: 22, name: '보쌈', category: '한식' },
    // 중식
    { id: 23, name: '볶음밥', category: '중식' },
    { id: 24, name: '탕수육', category: '중식' },
    { id: 25, name: '마파두부', category: '중식' },
    { id: 26, name: '양꼬치', category: '중식' },
    { id: 27, name: '꿔바로우', category: '중식' },
    { id: 28, name: '잡채밥', category: '중식' },
    // 일식
    { id: 29, name: '우동', category: '일식' },
    { id: 30, name: '소바', category: '일식' },
    { id: 31, name: '규동', category: '일식' },
    { id: 32, name: '가츠동', category: '일식' },
    { id: 33, name: '텐동', category: '일식' },
    { id: 34, name: '오코노미야키', category: '일식' },
    // 양식
    { id: 35, name: '피자', category: '양식' },
    { id: 36, name: '스테이크', category: '양식' },
    { id: 37, name: '리조또', category: '양식' },
    { id: 38, name: '샌드위치', category: '양식' },
    { id: 39, name: '샐러드', category: '양식' },
    // 분식
    { id: 40, name: '떡볶이', category: '분식' },
    { id: 41, name: '김밥', category: '분식' },
    { id: 42, name: '라면', category: '분식' },
    { id: 43, name: '순대', category: '분식' },
    { id: 44, name: '쫄면', category: '분식' },
    // 아시안
    { id: 45, name: '쌀국수', category: '아시안' },
    { id: 46, name: '팟타이', category: '아시안' },
    { id: 47, name: '분짜', category: '아시안' },
    { id: 48, name: '나시고랭', category: '아시안' },
    { id: 49, name: '카레', category: '아시안' },
    { id: 50, name: '똠얌꿍', category: '아시안' },
  ];

  //   getMenu() {
  //     const index = Math.floor(Math.random() * this.menuList.length);
  //     return { menu: this.menuList[index].name };
  //   }

  //   getMenuOnCategory(cat: string) {
  //     const menus = this.menuList.filter((item) => item.category === cat);
  //     if (menus.length === 0) {
  //       return { category: cat, menu: null };
  //     }
  //     const index = Math.floor(Math.random() * menus.length);
  //     return { category: cat, menu: menus[index].name };
  //   }

  getMenu() {
    const index = Math.floor(Math.random() * this.menuList.length);
    return { menu: this.menuList[index].name };
  }

  getMenuOnCategory(cat: string) {
    const menus = this.menuList.filter((item) => item.category === cat);
    if (menus.length === 0) {
      return { category: cat, menu: null };
    }
    const index = Math.floor(Math.random() * menus.length);
    return { category: cat, menu: menus[index].name };
  }
}
