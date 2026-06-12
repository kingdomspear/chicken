import { MenuItem, BranchInfo } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'menu-1',
    name: '삼계닭칼국수',
    englishName: 'Samgye Chicken Kalguksu',
    price: '11,000원',
    description: '30년 전통의 진한 닭 육수에 푹 고아낸 닭가슴살 고명과 깃털처럼 쫄깃한 자가제면 칼국수가 어우러진 대표 보양식',
    imageUrl: '/src/assets/images/hero_noodles_1781227189505.jpg',
    tags: ['대표', '진한 육수', '보양식'],
    isPopular: true
  },
  {
    id: 'menu-2',
    name: '얼큰바지락칼국수',
    englishName: 'Spicy Clam Kalguksu',
    price: '10,500원',
    description: '산지 직송한 신선하고 싱싱한 바지락과 다시마를 우려내어 칼칼하고 깔끔하게 끓여낸 중독성 강한 얼큰 세원한 국물',
    imageUrl: '/src/assets/images/clam_kalguksu_1781227216785.jpg',
    tags: ['시원한 맛', '해장 추천', '매콤'],
    isPopular: true
  },
  {
    id: 'menu-3',
    name: '들깨수제비',
    englishName: 'Perilla Seed Sujebi',
    price: '10,000원',
    description: '구수하고 진한 100% 들깨 국물에 매일 손수 뜯어 만드는 얇고 깃털처럼 보드라운 반죽의 비법 들깨수제비',
    imageUrl: '/src/assets/images/sujebi_1781227231736.jpg',
    tags: ['구수한 맛', '전통 별미', '어른 입맛']
  },
  {
    id: 'menu-4',
    name: '직화 닭갈비 볶음밥',
    englishName: 'Spicy Chicken Fried Rice',
    price: '9,500원',
    description: '강력한 불맛을 입힌 매콤하고 짭조름한 닭갈비와 볶음밥의 조화에 신선한 날치알, 고소한 참기름과 계란 프라이가 가미된 식사',
    imageUrl: '/src/assets/images/bokkeumbap_1781227246280.jpg',
    tags: ['직화 불맛', '든든한 한끼', '가성비']
  }
];

export const EXTRA_MENU_ITEMS = [
  {
    name: '풍미 갈비만두',
    price: '6,500원',
    description: '은은한 숯불 갈비향 육즙이 가득 차 있는 얇은 피의 수제 물만두 (8pcs)'
  },
  {
    name: '한방 수육 한접시',
    price: '15,000원',
    description: '몸에 좋은 한약재로 푹 삶아내어 부드러움과 풍미를 살린 미니 수육 플레이트'
  },
  {
    name: '자가제면 메밀전병',
    price: '7,000원',
    description: '매콤하고 속이 꽉 찬 김치소를 쫄깃한 메밀 전병 피로 말아 노릇하게 구워낸 별미 (2줄)'
  }
];

export const BRANCH_DATA: BranchInfo = {
  name: '현풍닭칼국수 강남역삼점',
  address: '서울 강남구 테헤란로22길 12 1층 (역삼동 736-54)',
  roadAddress: '서울 강남구 테헤란로22길 12',
  phone: '02-6954-2118',
  hours: {
    weekdays: '오전 10:30 ~ 오후 21:30',
    weekends: '오전 11:00 ~ 오후 21:00',
    breakTime: '오후 15:30 ~ 오후 17:00 (평일만 적용)',
    lastOrder: '오후 21:00'
  },
  notice: '강남구 직장인 점심 피크 아워(11:30-13:00)에는 테이블 혼잡도가 높으니 모바일 예약을 추천드립니다. 혼밥 바 좌석이 따로 구비되어 있습니다.'
};

export const REVIEWS = [
  {
    name: '김*현',
    role: '강남역 IT 기업 개발자',
    rating: 5,
    text: '국물이 거의 삼계탕 수준으로 진해서 숙취 해소용 점심으로 최고입니다. 매일 무치는 매운 실비 김치가 기가 막히게 닭칼국수와 잘 어울려요. 벌써 주 3회 방문 중입니다.',
    date: '2026.06.05'
  },
  {
    name: '이*정',
    role: '역삼동 마케팅 본부 디자이너',
    rating: 5,
    text: '혼밥할 수 있는 바 좌석이 아늑하게 잘 되어 있어요. 바쁜 점심시간에도 메뉴가 금방 나와서 편하게 다녀왔네요. 들깨수제비가 너무 고소하고 소화도 잘 돼요!',
    date: '2026.05.28'
  },
  {
    name: '박*훈',
    role: '금융회사 기획 담당 대리',
    rating: 5,
    text: '사무실 근처에서 이보다 든든하고 가성비 좋은 곳을 보지 못했습니다. 미팅 가기 전 손님 모시고 수육이랑 칼국수 세트 시켰는데 다들 너무 흡족해하셨네요. 대기 없이 예약하길 천만다행!',
    date: '2026.06.10'
  }
];
