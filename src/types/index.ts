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

export type AttendanceStatus = 'unmarked' | 'arrived' | 'no_show';

export interface Booking {
  id: string; // UUID
  serviceId: number;
  masterId: number | null; // запрошенный мастер, null — «Любой мастер»
  assignedMasterId?: number | null; // фактический мастер для выбранного слота
  clientName: string;
  clientPhone: string;
  comment: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  duration: number;
  price: number;
  createdAt: string; // ISO
  attendanceStatus?: AttendanceStatus;
  attendanceUpdatedAt?: string; // ISO
}

export interface MasterDayOff {
  id: string;
  masterId: number;
  date: string; // YYYY-MM-DD
  reason?: string;
  createdAt: string; // ISO
}

export interface ScheduleDay {
  date: string; // YYYY-MM-DD
  weekdayLabel: string;
  isToday: boolean;
  isPast: boolean;
  isRecurringDayOff: boolean;
  isCustomDayOff: boolean;
  isDayOff: boolean;
  hasLunch: boolean;
  bookings: Booking[];
  hasConflictingBookings: boolean;
}

export interface MasterWeekSchedule {
  masterId: number;
  weekStart: string; // Monday YYYY-MM-DD
  weekEnd: string; // Sunday YYYY-MM-DD
  days: ScheduleDay[];
  bookingCount: number;
  unmarkedCount: number;
  conflictCount: number;
}

export interface BookingFormValues {
  clientName: string;
  clientPhone: string;
  comment: string;
}
