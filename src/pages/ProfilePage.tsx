import { Link } from 'react-router-dom';
import { format, parseISO } from 'date-fns';
import { ru } from 'date-fns/locale';
import { useBooking } from '@/context/BookingContext';

export function ProfilePage(): JSX.Element {
  const { bookings } = useBooking();
  const now = new Date();

  const upcomingBookings = bookings
    .filter((booking) => parseISO(`${booking.date}T${booking.time}`) >= now)
    .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));
  const latestBooking = [...bookings].sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0];
  const nearestBooking = upcomingBookings[0];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">Профиль</h1>
        <p className="mt-1 text-sm text-gray-500">
          Записи хранятся локально на этом устройстве, регистрация не требуется.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-semibold text-gray-900">Данные клиента</h2>
          {latestBooking ? (
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between gap-4 border-b border-gray-100 pb-2">
                <dt className="text-gray-500">Имя</dt>
                <dd className="font-medium text-gray-900">{latestBooking.clientName}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-gray-500">Телефон</dt>
                <dd className="font-medium text-gray-900">{latestBooking.clientPhone}</dd>
              </div>
            </dl>
          ) : (
            <p className="mt-4 text-sm text-gray-500">
              Данные появятся после первой оформленной записи.
            </p>
          )}
        </section>

        <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-semibold text-gray-900">Записи</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between gap-4 border-b border-gray-100 pb-2">
              <dt className="text-gray-500">Всего записей</dt>
              <dd className="font-medium text-gray-900">{bookings.length}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-gray-100 pb-2">
              <dt className="text-gray-500">Предстоящие</dt>
              <dd className="font-medium text-gray-900">{upcomingBookings.length}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-gray-500">Ближайшая</dt>
              <dd className="text-right font-medium text-gray-900">
                {nearestBooking
                  ? format(parseISO(`${nearestBooking.date}T${nearestBooking.time}`), 'dd MMMM yyyy в HH:mm', { locale: ru })
                  : 'Нет'}
              </dd>
            </div>
          </dl>
        </section>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Link
          to="/my-bookings"
          className="flex-1 rounded-lg bg-amber-600 px-4 py-3 text-center font-semibold text-white shadow-md transition-colors hover:bg-amber-700"
        >
          Мои записи
        </Link>
        <Link
          to="/booking"
          className="flex-1 rounded-lg border border-gray-300 px-4 py-3 text-center font-semibold text-gray-700 transition-colors hover:bg-gray-50"
        >
          Новая запись
        </Link>
      </div>
    </div>
  );
}
