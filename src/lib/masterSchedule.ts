import { addDays, format, isBefore, isValid, parseISO, startOfDay, startOfWeek } from 'date-fns';
import { ru } from 'date-fns/locale';
import { Booking } from '@/types';

export const WEEKDAY_SHORT_LABELS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

export function normalizeToWeekStart(dateInput: string | Date): string {
  const parsed = typeof dateInput === 'string' ? parseISO(dateInput) : dateInput;
  const safeDate = isValid(parsed) ? parsed : new Date();
  return format(startOfWeek(safeDate, { weekStartsOn: 1 }), 'yyyy-MM-dd');
}

export function buildWeekDates(weekStart: string): string[] {
  const start = parseISO(weekStart);
  return Array.from({ length: 7 }, (_, index) => format(addDays(start, index), 'yyyy-MM-dd'));
}

export function getEffectiveMasterId(booking: Pick<Booking, 'masterId' | 'assignedMasterId'>): number | null {
  return booking.assignedMasterId ?? booking.masterId;
}

export function bookingEndTime(time: string, duration: number): string {
  const [hours, minutes] = time.split(':').map(Number);
  const totalMinutes = hours * 60 + minutes + duration;
  const endHours = Math.floor(totalMinutes / 60);
  const endMinutes = totalMinutes % 60;
  return `${String(endHours).padStart(2, '0')}:${String(endMinutes).padStart(2, '0')}`;
}

export function bookingTimeRange(booking: Pick<Booking, 'time' | 'duration'>): string {
  return `${booking.time}–${bookingEndTime(booking.time, booking.duration)}`;
}

export function bookingsOverlap(
  first: Pick<Booking, 'time' | 'duration'>,
  second: Pick<Booking, 'time' | 'duration'>,
): boolean {
  const firstStart = timeToMinutes(first.time);
  const firstEnd = firstStart + first.duration;
  const secondStart = timeToMinutes(second.time);
  const secondEnd = secondStart + second.duration;
  return firstStart < secondEnd && secondStart < firstEnd;
}

export function isPastDate(date: string, today: Date = new Date()): boolean {
  return isBefore(parseISO(date), startOfDay(today));
}

export function weekdayLabel(date: string): string {
  const parsed = parseISO(date);
  const day = (parsed.getDay() + 6) % 7;
  return WEEKDAY_SHORT_LABELS[day];
}

export function formatDateLabel(date: string): string {
  return format(parseISO(date), 'd MMMM', { locale: ru });
}

function timeToMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}
