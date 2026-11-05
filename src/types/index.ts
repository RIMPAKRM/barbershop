export interface Service {
  id: number;
  name: string;
  duration: number; // минуты
  price: number; // ₸
}

export interface Master {
  id: number;
  name: string;
  dayOff: 'Monday' | null;
}

export interface Booking {
  id: string; // UUID
  serviceId: number;
  masterId: number | null; // null — «Любой мастер»
  clientName: string;
  clientPhone: string;
  comment: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  duration: number;
  price: number;
  createdAt: string; // ISO
}

export interface BookingFormValues {
  clientName: string;
  clientPhone: string;
  comment: string;
}
