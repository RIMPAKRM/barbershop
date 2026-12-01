import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { services } from '@/data';
import { useBookings } from '@/hooks/useBookings';
import { bookingTimeRange, formatDateLabel, getEffectiveMasterId } from '@/lib/masterSchedule';
import { AttendanceStatusBadge } from '@/components/master-cabinet/AttendanceStatusBadge';

export function UnassignedBookingsPage(): JSX.Element {
  const { allBookings } = useBookings(null);

  const unassignedBookings = useMemo(
    () =>
      allBookings
        .filter((booking) => getEffectiveMasterId(booking) === null)
        .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`)),
    [allBookings],
  );

  return (
    <div className="min-h-[calc(100vh-3rem)] bg-gray-950 px-4 py-8 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <div>
          <Link
            to="/master"
            className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-300 transition-colors hover:text-amber-200"
          >
            ← Кабинет мастера
          </Link>
          <h1 className="mt-3 text-3xl font-black sm:text-4xl">Записи без мастера</h1>
          <p className="mt-2 max-w-2xl text-sm text-gray-400">
            Старые записи с опцией «Любой мастер», для которых не был сохранён фактически назначенный мастер.
          </p>
        </div>

        {unassignedBookings.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-8 text-center">
            <h2 className="text-xl font-bold">Неназначенных записей нет</h2>
            <p className="mt-2 text-sm text-gray-400">Все записи привязаны к конкретному мастеру.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {unassignedBookings.map((booking) => {
              const service = services.find((item) => item.id === booking.serviceId);
              return (
                <article
                  key={booking.id}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-all duration-200 hover:border-red-400/30 hover:bg-white/[0.06]"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-lg font-black text-white">
                        {formatDateLabel(booking.date)} · {bookingTimeRange(booking)}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-amber-300">
                        {service?.name ?? `Услуга #${booking.serviceId}`}
                      </p>
                    </div>
                    <AttendanceStatusBadge status={booking.attendanceStatus} />
                  </div>
                  <div className="mt-3 text-sm text-gray-300">
                    <p className="font-semibold text-white">{booking.clientName}</p>
                    <p className="text-gray-400">{booking.clientPhone}</p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
