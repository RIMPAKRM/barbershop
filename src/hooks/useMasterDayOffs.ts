import { useCallback, useMemo } from 'react';
import { isValid, parseISO } from 'date-fns';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { generateUuid } from '@/lib/uuid';
import { getEffectiveMasterId, isPastDate } from '@/lib/masterSchedule';
import { Booking, MasterDayOff } from '@/types';

const MASTER_DAY_OFFS_STORAGE_KEY = 'barbershop_master_day_offs';
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export interface DayOffOperationResult {
  ok: boolean;
  message?: string;
}

export interface UseMasterDayOffsReturn {
  dayOffs: MasterDayOff[];
  isDayOff: (masterId: number, date: string) => boolean;
  getDayOffForDate: (masterId: number, date: string) => MasterDayOff | undefined;
  hasBookingsForMasterOnDate: (masterId: number, date: string) => boolean;
  addDayOff: (masterId: number, date: string, reason?: string) => DayOffOperationResult;
  removeDayOff: (masterId: number, date: string) => DayOffOperationResult;
}

function isValidDayOffDate(date: string): boolean {
  return DATE_PATTERN.test(date) && isValid(parseISO(date));
}

export function useMasterDayOffs(bookings: Booking[] = []): UseMasterDayOffsReturn {
  const [storedDayOffs, setStoredDayOffs] = useLocalStorage<MasterDayOff[]>(
    MASTER_DAY_OFFS_STORAGE_KEY,
    [],
  );

  const dayOffs = useMemo(() => {
    if (!Array.isArray(storedDayOffs)) return [];
    const seen = new Set<string>();
    return storedDayOffs.filter((dayOff) => {
      const key = `${dayOff.masterId}:${dayOff.date}`;
      const valid =
        typeof dayOff.id === 'string' &&
        typeof dayOff.masterId === 'number' &&
        isValidDayOffDate(dayOff.date) &&
        typeof dayOff.createdAt === 'string' &&
        !seen.has(key);
      if (valid) seen.add(key);
      return valid;
    });
  }, [storedDayOffs]);

  const getDayOffForDate = useCallback(
    (masterId: number, date: string) =>
      dayOffs.find((dayOff) => dayOff.masterId === masterId && dayOff.date === date),
    [dayOffs],
  );

  const isDayOff = useCallback(
    (masterId: number, date: string) => getDayOffForDate(masterId, date) !== undefined,
    [getDayOffForDate],
  );

  const hasBookingsForMasterOnDate = useCallback(
    (masterId: number, date: string) =>
      bookings.some(
        (booking) => booking.date === date && getEffectiveMasterId(booking) === masterId,
      ),
    [bookings],
  );

  const validateEditableDate = useCallback(
    (masterId: number, date: string): DayOffOperationResult | null => {
      if (!isValidDayOffDate(date)) {
        return { ok: false, message: 'Некорректная дата выходного.' };
      }
      if (isPastDate(date)) {
        return { ok: false, message: 'Прошедшие даты доступны только для просмотра.' };
      }
      if (hasBookingsForMasterOnDate(masterId, date)) {
        return { ok: false, message: 'На эту дату уже есть записи клиентов.' };
      }
      return null;
    },
    [hasBookingsForMasterOnDate],
  );

  const addDayOff = useCallback(
    (masterId: number, date: string, reason?: string): DayOffOperationResult => {
      const validationError = validateEditableDate(masterId, date);
      if (validationError) return validationError;
      if (getDayOffForDate(masterId, date)) {
        return { ok: false, message: 'Эта дата уже отмечена как выходная.' };
      }

      const dayOff: MasterDayOff = {
        id: generateUuid(),
        masterId,
        date,
        reason: reason?.trim() || undefined,
        createdAt: new Date().toISOString(),
      };
      setStoredDayOffs((prev) => [...(Array.isArray(prev) ? prev : []), dayOff]);
      return { ok: true };
    },
    [getDayOffForDate, setStoredDayOffs, validateEditableDate],
  );

  const removeDayOff = useCallback(
    (masterId: number, date: string): DayOffOperationResult => {
      const validationError = validateEditableDate(masterId, date);
      if (validationError) return validationError;
      if (!getDayOffForDate(masterId, date)) {
        return { ok: false, message: 'Эта дата не отмечена как выходная.' };
      }

      setStoredDayOffs((prev) =>
        (Array.isArray(prev) ? prev : []).filter(
          (dayOff) => !(dayOff.masterId === masterId && dayOff.date === date),
        ),
      );
      return { ok: true };
    },
    [getDayOffForDate, setStoredDayOffs, validateEditableDate],
  );

  return {
    dayOffs,
    isDayOff,
    getDayOffForDate,
    hasBookingsForMasterOnDate,
    addDayOff,
    removeDayOff,
  };
}
