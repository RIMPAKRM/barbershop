import { useCallback, useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { AttendanceStatus, Booking } from '@/types';

const BOOKINGS_STORAGE_KEY = 'barbershop_bookings';

export interface UseBookingsReturn {
  bookings: Booking[];
  allBookings: Booking[];
  addBooking: (booking: Booking) => void;
  updateBooking: (id: string, updater: (booking: Booking) => Booking) => void;
  setAttendanceStatus: (id: string, status: AttendanceStatus) => void;
  removeBooking: (id: string) => void;
  getBookingById: (id: string) => Booking | undefined;
}

export function useBookings(clientPhone: string | null): UseBookingsReturn {
  const [allBookings, setAllBookings] = useLocalStorage<Booking[]>(BOOKINGS_STORAGE_KEY, []);

  const bookings = useMemo(() => {
    const sorted = [...allBookings].sort(
      (a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`),
    );
    if (!clientPhone) return sorted;
    return sorted.filter((b) => b.clientPhone === clientPhone);
  }, [allBookings, clientPhone]);

  const addBooking = useCallback(
    (booking: Booking) => {
      setAllBookings((prev) => [...prev, booking]);
    },
    [setAllBookings],
  );

  const updateBooking = useCallback(
    (id: string, updater: (booking: Booking) => Booking) => {
      setAllBookings((prev) => prev.map((booking) => (booking.id === id ? updater(booking) : booking)));
    },
    [setAllBookings],
  );

  const setAttendanceStatus = useCallback(
    (id: string, status: AttendanceStatus) => {
      updateBooking(id, (booking) => ({
        ...booking,
        attendanceStatus: status,
        attendanceUpdatedAt: new Date().toISOString(),
      }));
    },
    [updateBooking],
  );

  const removeBooking = useCallback(
    (id: string) => {
      setAllBookings((prev) => prev.filter((b) => b.id !== id));
    },
    [setAllBookings],
  );

  const getBookingById = useCallback(
    (id: string) => allBookings.find((b) => b.id === id),
    [allBookings],
  );

  return { bookings, allBookings, addBooking, updateBooking, setAttendanceStatus, removeBooking, getBookingById };
}
