import { formatDateLabel } from '@/lib/masterSchedule';
import { AttendanceStatus, ScheduleDay, Service } from '@/types';
import { BookingScheduleItem } from './BookingScheduleItem';
import { DayOffControls } from './DayOffControls';

interface ScheduleDayCardProps {
  day: ScheduleDay;
  services: Service[];
  dayOffMessage?: string | null;
  onAttendanceChange?: (bookingId: string, status: AttendanceStatus) => void;
  onToggleDayOff?: () => void;
}

export function ScheduleDayCard({
  day,
  services,
  dayOffMessage,
  onAttendanceChange,
  onToggleDayOff,
}: ScheduleDayCardProps): JSX.Element {
  const canMarkAttendance = day.isToday || day.isPast;

  return (
    <article
      className={`flex min-h-[18rem] flex-col rounded-2xl border p-4 transition-all duration-200 ${
        day.isToday
          ? 'border-amber-300/40 bg-amber-300/[0.06]'
          : day.isDayOff
            ? 'border-red-400/20 bg-red-500/[0.04]'
            : 'border-white/10 bg-white/[0.04]'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
            {day.weekdayLabel}
          </p>
          <h3 className="mt-1 text-xl font-black text-white">{formatDateLabel(day.date)}</h3>
        </div>
        {day.isToday && (
          <span className="rounded-full bg-amber-300 px-2.5 py-1 text-[11px] font-black uppercase text-gray-950">
            сегодня
          </span>
        )}
      </div>

      <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-semibold uppercase tracking-wide">
        {day.isDayOff && (
          <span className="rounded-full border border-red-400/30 bg-red-500/10 px-2.5 py-1 text-red-300">
            выходной
          </span>
        )}
        {day.hasConflictingBookings && (
          <span className="rounded-full border border-red-400/40 bg-red-500/20 px-2.5 py-1 text-red-200">
            конфликт
          </span>
        )}
        {day.hasLunch && (
          <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-gray-400">
            обед 14:00–15:00
          </span>
        )}
      </div>

      <div className="mt-4 flex-1 space-y-3">
        {day.bookings.length === 0 ? (
          <div className="rounded-xl border border-dashed border-white/10 p-4 text-sm text-gray-500">
            {day.isDayOff ? 'Нерабочий день' : 'Записей нет'}
          </div>
        ) : (
          day.bookings.map((booking) => (
            <BookingScheduleItem
              key={booking.id}
              booking={booking}
              service={services.find((service) => service.id === booking.serviceId)}
              canMarkAttendance={canMarkAttendance}
              onAttendanceChange={onAttendanceChange}
            />
          ))
        )}
      </div>

      {onToggleDayOff && (
        <div className="mt-4 border-t border-white/10 pt-4">
          <DayOffControls day={day} message={dayOffMessage} onToggle={onToggleDayOff} />
        </div>
      )}
    </article>
  );
}
