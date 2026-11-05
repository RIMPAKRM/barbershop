import { useMemo } from 'react';
import { addDays, format, isSameDay, startOfDay } from 'date-fns';
import { Master } from '@/types';

const WORK_START_MINUTES = 10 * 60; // 10:00
const WORK_END_MINUTES = 21 * 60; // 21:00
const SLOT_STEP_MINUTES = 15;
const LUNCH_START_MINUTES = 14 * 60; // 14:00
const LUNCH_END_MINUTES = 15 * 60; // 15:00

function timeToMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

function minutesToTime(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export interface TimeSlot {
  time: string; // HH:mm
  available: boolean;
  assignedMasterId: number | null; // мастер, которому можно назначить слот (для «Любой мастера»)
}

export interface UseTimeSlotsOptions {
  masterId: number | null; // null = «Любой мастер»
  date: string; // YYYY-MM-DD
  duration: number; // минуты услуги
  masters: Master[];
  bookings: Array<{ masterId: number | null; date: string; time: string; duration: number }>;
}

export function useTimeSlots({
  masterId,
  date,
  duration,
  masters,
  bookings,
}: UseTimeSlotsOptions): {
  slots: TimeSlot[];
  dateDisabled: boolean;
  availableMasters: Master[];
} {
  const slots = useMemo<TimeSlot[]>(() => {
    const result: TimeSlot[] = [];

    // Проверка выходного дня конкретного мастера
    const isMasterDayOff = (m: Master): boolean =>
      m.dayOff !== null && new Date(date).getDay() === 1; // понедельник

    // Бронирования на выбранную дату
    const dayBookings = bookings.filter((b) => b.date === date);

    // Сегодня — блокируем прошедшие слоты
    const now = new Date();
    const isToday = isSameDay(new Date(date), startOfDay(now));
    const nowMinutes = isToday ? now.getHours() * 60 + now.getMinutes() : -1;

    // Генерация слотов с 10:00 до 21:00 с шагом 15 минут
    for (let start = WORK_START_MINUTES; start + duration <= WORK_END_MINUTES; start += SLOT_STEP_MINUTES) {
      const end = start + duration;
      const time = minutesToTime(start);

      // Блокировка обеда (пересечение с 14:00–15:00)
      const overlapsLunch = start < LUNCH_END_MINUTES && end > LUNCH_START_MINUTES;
      if (overlapsLunch) {
        result.push({ time, available: false, assignedMasterId: null });
        continue;
      }

      // Блокировка прошедшего времени для сегодня
      if (isToday && start <= nowMinutes) {
        result.push({ time, available: false, assignedMasterId: null });
        continue;
      }

      if (masterId !== null) {
        // Конкретный мастер
        const master = masters.find((m) => m.id === masterId);
        if (!master || isMasterDayOff(master)) {
          result.push({ time, available: false, assignedMasterId: null });
          continue;
        }

        const busy = dayBookings.some((b) => {
          if (b.masterId !== masterId) return false;
          const bStart = timeToMinutes(b.time);
          const bEnd = bStart + b.duration;
          return start < bEnd && bStart < end; // пересечение
        });

        result.push({ time, available: !busy, assignedMasterId: busy ? null : masterId });
      } else {
        // «Любой мастер» — слот доступен, если свободен хотя бы один мастер
        const availableMaster = masters.find((m) => {
          if (isMasterDayOff(m)) return false;
          const busy = dayBookings.some((b) => {
            if (b.masterId !== m.id) return false;
            const bStart = timeToMinutes(b.time);
            const bEnd = bStart + b.duration;
            return start < bEnd && bStart < end;
          });
          return !busy;
        });

        result.push({
          time,
          available: availableMaster !== undefined,
          assignedMasterId: availableMaster ? availableMaster.id : null,
        });
      }
    }

    return result;
  }, [masterId, date, duration, masters, bookings]);

  const dateDisabled = useMemo(() => {
    // Не блокируем даты как таковые (сегодня + 7 дней доступны по умолчанию)
    return false;
  }, [date]);

  const availableMasters = useMemo<Master[]>(() => {
    if (masterId !== null) {
      const m = masters.find((master) => master.id === masterId);
      return m && !isMasterDayOff(m) ? [m] : [];
    }
    return masters.filter((m) => !isMasterDayOff(m));
  }, [masterId, masters, date]);

  function isMasterDayOff(m: Master): boolean {
    return m.dayOff !== null && new Date(date).getDay() === 1;
  }

  return { slots, dateDisabled, availableMasters };
}

export function generateDates(daysAhead: number = 7): string[] {
  const dates: string[] = [];
  const today = startOfDay(new Date());
  for (let i = 0; i <= daysAhead; i += 1) {
    dates.push(format(addDays(today, i), 'yyyy-MM-dd'));
  }
  return dates;
}
