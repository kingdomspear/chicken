export interface MenuItem {
  id: string;
  name: string;
  englishName: string;
  description: string;
  price: string;
  imageUrl: string;
  tags: string[];
  isPopular?: boolean;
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
}
