export interface MenuItem {
  id: string;
  name: string;
  englishName: string;
  description: string;
  price: string;
  imageUrl: string;
  tags: string[];
  bestFor: string;
  detail: string;
  isSignature?: boolean;
}

export interface ReservationData {
  name: string;
  phone: string;
  date: string;
  timeSlot: string;
  guests: number;
  specialRequest?: string;
  seatType: 'bar' | 'table';
}

export interface BranchInfo {
  name: string;
  address: string;
  roadAddress: string;
  phone: string;
  hours: {
    weekdays: string;
    weekends: string;
    breakTime: string;
    lastOrder: string;
  };
  notice: string;
  reservationGuide: string;
  groupGuide: string;
  parkingGuide: string;
  takeoutGuide: string;
  transitGuide: string;
}

export interface ExtraMenuItem {
  name: string;
  price: string;
  description: string;
}

export interface OperationItem {
  id: string;
  title: string;
  body: string;
  note: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
