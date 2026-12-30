import { Post } from './entities/post.entity.js';

export const dummyPosts: Post[] = [
  { id: 1, name: '민지', text: '첫 글이에요! 방명록 열린 거 축하해요' },
  { id: 2, name: '준호', text: '지나가다 들렀어요. 사이트 깔끔하네요' },
  { id: 3, name: '서연', text: '오늘 Nest 처음 배웠는데 재밌어요' },
  {
    id: 4,
    name: '태윤',
    text: '컨트롤러랑 서비스를 왜 나누는지 이제 알 것 같아요',
  },
  { id: 5, name: '하은', text: '점심 뭐 먹을지 추천 받아요' },
  { id: 6, name: '준호', text: '저는 돈까스요' },
  { id: 7, name: '지우', text: 'PATCH 로 글 고치는 거 테스트 중이에요' },
  { id: 8, name: '도현', text: '이 글은 곧 지워질 예정이에요' },
  { id: 9, name: '유나', text: '다들 수고 많으셨어요. 내일 또 봐요' },
  { id: 10, name: '민지', text: '방명록이 벌써 열 개나 찼네요' },
];
