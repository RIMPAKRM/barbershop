import { useMemo } from 'react';
import { addDays, format, isSameDay, parseISO } from 'date-fns';
import {
  buildWeekDates,
  getEffectiveMasterId,
  isPastDate,
  normalizeToWeekStart,
  weekdayLabel,
} from '@/lib/masterSchedule';
import { Booking, Master, MasterDayOff, MasterWeekSchedule, ScheduleDay } from '@/types';

function isRecurringDayOff(master: Master, date: string): boolean {
  return master.dayOff === 'Monday' && parseISO(date).getDay() === 1;
}

export function useMasterSchedule(
  masterId: number,
  week: string,
  bookings: Booking[],
  masters: Master[],
  dayOffs: MasterDayOff[],
): MasterWeekSchedule | null {
  return useMemo(() => {
    const master = masters.find((item) => item.id === masterId);
    if (!master) return null;

    const weekStart = normalizeToWeekStart(week);
    const dates = buildWeekDates(weekStart);
    const today = new Date();

    const days: ScheduleDay[] = dates.map((date) => {
      const dayBookings = bookings
        .filter(
          (booking) =>
            booking.date === date && getEffectiveMasterId(booking) === masterId,
        )
        .sort((a, b) => a.time.localeCompare(b.time));

      const recurringDayOff = isRecurringDayOff(master, date);
      const customDayOff = dayOffs.some(
        (dayOff) => dayOff.masterId === masterId && dayOff.date === date,
      );
      const dayOff = recurringDayOff || customDayOff;
      const isPast = isPastDate(date, today);

      return {
        date,
        weekdayLabel: weekdayLabel(date),
        isToday: isSameDay(parseISO(date), today),
        isPast,
        isRecurringDayOff: recurringDayOff,
        isCustomDayOff: customDayOff,
        isDayOff: dayOff,
        hasLunch: !dayOff,
        bookings: dayBookings,
        hasConflictingBookings: dayOff && dayBookings.length > 0,
      };
    });

    return {
      masterId,
      weekStart,
      weekEnd: format(addDays(parseISO(weekStart), 6), 'yyyy-MM-dd'),
      days,
      bookingCount: days.reduce((sum, day) => sum + day.bookings.length, 0),
      unmarkedCount: days.reduce(
        (sum, day) =>
          sum +
          day.bookings.filter(
            (booking) =>
              (day.isToday || day.isPast) &&
              (booking.attendanceStatus ?? 'unmarked') === 'unmarked',
          ).length,
        0,
      ),
      conflictCount: days.filter((day) => day.hasConflictingBookings).length,
    };
  }, [masterId, week, bookings, masters, dayOffs]);
}
