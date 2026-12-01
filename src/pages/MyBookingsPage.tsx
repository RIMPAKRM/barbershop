import { useMemo } from 'react';
import { parseISO, differenceInHours } from 'date-fns';
import { useBookings } from '@/hooks/useBookings';
import { BookingCard } from '@/components/BookingCard';

export function MyBookingsPage(): JSX.Element {
  const { bookings } = useBookings(null);

  const today = startOfDay(new Date());

  const upcomingBookings = useMemo(() => {
    return bookings
      .filter((b) => {
        const bDateTime = parseISO(`${b.date}T${b.time}`);
        return bDateTime >= today;
      })
      .sort(
        (a, b) =>
          `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`) ||
          differenceInHours(parseISO(`${a.date}T${a.time}`), parseISO(`${b.date}T${b.time}`)),
      );
  }, [bookings]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-semibold text-gray-900">Мои записи</h1>
        <p className="text-sm text-gray-500">
          Здесь отображаются все будущие записи. Без авторизации записи определяются по телефону.
        </p>
      </div>

      {upcomingBookings.length === 0 ? (
        <div className="bg-white p-8 rounded-xl border border-gray-200 text-center">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Записей нет</h2>
          <p className="text-gray-500">Вы ещё не записались. Перейдите на страницу записи, чтобы оформить запись.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {upcomingBookings.map((booking) => (
            <BookingCard key={booking.id} booking={booking} />
          ))}
        </div>
      )}
    </div>
  );
}

function startOfDay(date: Date): Date {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}
