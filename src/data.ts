import heroImage from './assets/images/hero_noodles_1781227189505.jpg';
import clamImage from './assets/images/clam_kalguksu_1781227216785.jpg';
import sujebiImage from './assets/images/sujebi_1781227231736.jpg';
import friedRiceImage from './assets/images/bokkeumbap_1781227246280.jpg';
import {
  BranchInfo,
  ExtraMenuItem,
  FaqItem,
  MenuItem,
  OperationItem,
} from './types';

export const HERO_IMAGE = heroImage;

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'menu-1',
    name: '삼계닭칼국수',
    englishName: 'Samgye Chicken Kalguksu',
    price: '11,000원',
    description: '진한 닭 육수와 부드럽게 풀린 닭고기 고명이 어우러지는 대표 한 그릇입니다.',
    imageUrl: heroImage,
    tags: ['대표 메뉴', '진한 국물', '보양식'],
    bestFor: '처음 방문하는 손님, 든든한 한 끼가 필요한 점심',
    detail: '맑지만 깊은 육수에 자가제면 면발이 잘 어울려 국물까지 천천히 즐기기 좋습니다.',
    isSignature: true,
  },
  {
    id: 'menu-2',
    name: '얼큰바지락칼국수',
    englishName: 'Spicy Clam Kalguksu',
    price: '10,500원',
    description: '바지락의 시원한 감칠맛에 칼칼한 양념이 더해져 해장용으로도 잘 찾는 메뉴입니다.',
    imageUrl: clamImage,
    tags: ['칼칼한 국물', '해장 추천', '바지락'],
    bestFor: '얼큰한 국물을 찾는 손님, 비 오는 날 방문',
    detail: '바지락 향과 매운맛이 과하지 않게 조화를 이루는 스타일이라 부담이 적습니다.',
    isSignature: true,
  },
  {
    id: 'menu-3',
    name: '들깨수제비',
    englishName: 'Perilla Seed Sujebi',
    price: '10,000원',
    description: '고소한 들깨 국물과 부드러운 수제비 반죽이 어우러져 편안한 맛을 선호하는 손님께 잘 맞습니다.',
    imageUrl: sujebiImage,
    tags: ['고소한 국물', '수제비', '담백한 선택'],
    bestFor: '맵지 않은 메뉴를 찾는 손님, 부드러운 식감 선호',
    detail: '들깨 향이 진하지만 무겁지 않아 점심과 저녁 모두 무난하게 선택하기 좋습니다.',
  },
  {
    id: 'menu-4',
    name: '직화 닭갈비 볶음밥',
    englishName: 'Spicy Chicken Fried Rice',
    price: '9,500원',
    description: '직화 풍미가 살아 있는 볶음밥 메뉴로 면 대신 밥 메뉴를 원하는 손님에게 적합합니다.',
    imageUrl: friedRiceImage,
    tags: ['직화 풍미', '밥 메뉴', '든든한 식사'],
    bestFor: '면보다 밥을 선호하는 손님, 빠른 식사',
    detail: '칼국수와 함께 주문해 나눠 먹기 좋고, 매콤한 한 끼를 원하는 팀 식사에 잘 어울립니다.',
  },
];

export const EXTRA_MENU_ITEMS: ExtraMenuItem[] = [
  {
    name: '풍미 갈비만두',
    price: '6,500원',
    description: '칼국수와 함께 곁들이기 좋은 사이드 메뉴입니다. 나눠 먹기 편한 8pcs 구성입니다.',
  },
  {
    name: '한방 수육 한접시',
    price: '15,000원',
    description: '점심 미팅이나 2~3인 식사에 곁들이기 좋은 추가 메뉴입니다.',
  },
  {
    name: '자가제면 메밀전병',
    price: '7,000원',
    description: '가볍게 나눠 먹기 좋은 전병 메뉴입니다. 매콤한 김치소가 들어갑니다.',
  },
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
    lastOrder: '오후 21:00',
  },
  notice: '점심 피크타임인 11:30~13:00에는 대기 가능성이 높아 방문 전 전화 문의를 권장합니다.',
  reservationGuide:
    '현재 웹 페이지에서는 예약 요청 내용을 정리할 수 있으며, 최종 좌석 확정은 매장 전화 확인 기준으로 진행하는 구성을 권장합니다.',
  groupGuide:
    '6인 이상 단체 방문이나 포장 수량이 많은 주문은 당일 오전 중 전화 문의가 가장 안정적입니다.',
  parkingGuide:
    '주차 가능 여부와 인근 주차 안내는 실시간 상황이 달라질 수 있으니 방문 전에 전화로 확인하는 편이 안전합니다.',
  takeoutGuide:
    '포장 가능 여부와 소요 시간은 매장 혼잡도에 따라 달라질 수 있으므로 주문 전 확인이 필요합니다.',
  transitGuide:
    '역삼역 3번 출구에서 테헤란로22길 방향으로 이동하면 도보 3분 내외 거리에서 매장을 찾을 수 있습니다.',
};

export const OPERATIONS: OperationItem[] = [
  {
    id: 'operation-1',
    title: '점심 피크타임 안내',
    body: '점심 시간대에는 회전이 빠르지만 대기가 생길 수 있습니다. 방문 시간이 고정되어 있으면 도착 전 전화 문의가 가장 확실합니다.',
    note: '11:30~13:00 문의 집중',
  },
  {
    id: 'operation-2',
    title: '혼밥과 소규모 방문',
    body: '1~2인 방문 손님을 고려한 좌석 문의가 가능하다는 점을 전면에 안내하면 평일 점심 유입에 도움이 됩니다.',
    note: '1~2인 방문 정보 강조',
  },
  {
    id: 'operation-3',
    title: '단체 방문과 포장',
    body: '대량 주문과 단체 좌석은 즉시 확정 버튼보다 전화 안내 중심이 더 운영 친화적입니다. 현장 상황에 따라 응답 시간을 조정할 수 있습니다.',
    note: '6인 이상은 전화 우선',
  },
  {
    id: 'operation-4',
    title: '웹 페이지 역할 명확화',
    body: '자동 문자 발송이나 실시간 좌석 확정처럼 보이는 문구는 제거하고, 실제 가능한 문의 절차만 남기는 것이 신뢰도에 유리합니다.',
    note: '허위 신호 제거',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: '웹에서 바로 예약이 확정되나요?',
    answer:
      '아닙니다. 현재 페이지는 메뉴 확인과 문의 내용 정리를 돕는 용도이며, 최종 좌석 확정은 매장 전화 확인 기준으로 안내하는 구성이 안전합니다.',
  },
  {
    question: '단체 방문은 어떻게 문의하면 되나요?',
    answer:
      '6인 이상 방문, 회식, 점심 모임은 오전 중 전화 문의를 권장합니다. 시간대와 인원에 따라 가장 빠른 응대 방법이 달라질 수 있습니다.',
  },
  {
    question: '포장 주문도 가능한가요?',
    answer:
      '포장 가능 여부와 예상 소요 시간은 매장 상황에 따라 달라질 수 있어, 주문 전 전화 확인이 가장 정확합니다.',
  },
  {
    question: '입력한 문의 내용은 저장되나요?',
    answer:
      '아니요. 이 페이지의 문의 도우미는 브라우저 안에서만 동작하며 서버에 저장하거나 자동 전송하지 않도록 구성하는 편이 안전합니다.',
  },
];
