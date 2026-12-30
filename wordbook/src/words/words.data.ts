export type Word = {
  id: number;
  word: string; // 約束
  reading: string; // やくそく
  meaning: string; // 약속
  level: 'N1' | 'N2' | 'N3' | 'N4' | 'N5'; // N3
  wrong: number; // 틀린 횟수
};

export const dummyWords: Word[] = [
  // N5
  {
    id: 1,
    word: '学校',
    reading: 'がっこう',
    meaning: '학교',
    level: 'N5',
    wrong: 0,
  },
  {
    id: 2,
    word: '先生',
    reading: 'せんせい',
    meaning: '선생님',
    level: 'N5',
    wrong: 0,
  },
  {
    id: 3,
    word: '友達',
    reading: 'ともだち',
    meaning: '친구',
    level: 'N5',
    wrong: 1,
  },
  {
    id: 4,
    word: '電車',
    reading: 'でんしゃ',
    meaning: '전철',
    level: 'N5',
    wrong: 0,
  },

  // N4
  {
    id: 5,
    word: '準備',
    reading: 'じゅんび',
    meaning: '준비',
    level: 'N4',
    wrong: 0,
  },
  {
    id: 6,
    word: '説明',
    reading: 'せつめい',
    meaning: '설명',
    level: 'N4',
    wrong: 2,
  },
  {
    id: 7,
    word: '予約',
    reading: 'よやく',
    meaning: '예약',
    level: 'N4',
    wrong: 0,
  },
  {
    id: 8,
    word: '趣味',
    reading: 'しゅみ',
    meaning: '취미',
    level: 'N4',
    wrong: 0,
  },

  // N3
  {
    id: 9,
    word: '約束',
    reading: 'やくそく',
    meaning: '약속',
    level: 'N3',
    wrong: 3,
  },
  {
    id: 10,
    word: '経験',
    reading: 'けいけん',
    meaning: '경험',
    level: 'N3',
    wrong: 0,
  },
  {
    id: 11,
    word: '習慣',
    reading: 'しゅうかん',
    meaning: '습관',
    level: 'N3',
    wrong: 1,
  },
  {
    id: 12,
    word: '相談',
    reading: 'そうだん',
    meaning: '상담',
    level: 'N3',
    wrong: 0,
  },
  {
    id: 13,
    word: '感動',
    reading: 'かんどう',
    meaning: '감동',
    level: 'N3',
    wrong: 0,
  },

  // N2
  {
    id: 14,
    word: '影響',
    reading: 'えいきょう',
    meaning: '영향',
    level: 'N2',
    wrong: 5,
  },
  {
    id: 15,
    word: '状況',
    reading: 'じょうきょう',
    meaning: '상황',
    level: 'N2',
    wrong: 0,
  },
  {
    id: 16,
    word: '貢献',
    reading: 'こうけん',
    meaning: '공헌',
    level: 'N2',
    wrong: 2,
  },
  {
    id: 17,
    word: '矛盾',
    reading: 'むじゅん',
    meaning: '모순',
    level: 'N2',
    wrong: 0,
  },

  // N1
  {
    id: 18,
    word: '曖昧',
    reading: 'あいまい',
    meaning: '애매',
    level: 'N1',
    wrong: 4,
  },
  {
    id: 19,
    word: '妥協',
    reading: 'だきょう',
    meaning: '타협',
    level: 'N1',
    wrong: 0,
  },
  {
    id: 20,
    word: '把握',
    reading: 'はあく',
    meaning: '파악',
    level: 'N1',
    wrong: 1,
  },
];
