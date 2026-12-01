import { bookingTimeRange } from '@/lib/masterSchedule';
import { AttendanceStatus, Booking, Service } from '@/types';
import { AttendanceControls } from './AttendanceControls';
import { AttendanceStatusBadge } from './AttendanceStatusBadge';

interface BookingScheduleItemProps {
  booking: Booking;
  service?: Service;
  canMarkAttendance: boolean;
  onAttendanceChange?: (bookingId: string, status: AttendanceStatus) => void;
}

export function BookingScheduleItem({
  booking,
  service,
  canMarkAttendance,
  onAttendanceChange,
}: BookingScheduleItemProps): JSX.Element {
  const status = booking.attendanceStatus ?? 'unmarked';

  return (
    <article className="space-y-3 rounded-xl border border-white/10 bg-gray-950/80 p-4 transition-all duration-200 hover:border-amber-300/30 hover:bg-white/[0.06]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-lg font-black text-white">{bookingTimeRange(booking)}</p>
          <p className="mt-1 text-sm font-semibold text-amber-300">
            {service?.name ?? `Услуга #${booking.serviceId}`} · {booking.duration} мин
          </p>
        </div>
        <AttendanceStatusBadge status={status} />
      </div>

      <div className="text-sm text-gray-300">
        <p className="font-semibold text-white">{booking.clientName}</p>
        <p className="text-gray-400">{booking.clientPhone}</p>
      </div>

      {onAttendanceChange && (
        <AttendanceControls
          status={status}
          disabled={!canMarkAttendance}
          onChange={(nextStatus) => onAttendanceChange(booking.id, nextStatus)}
        />
      )}
      {!canMarkAttendance && (
        <p className="text-xs text-gray-500">Отметка станет доступна в день записи.</p>
      )}
    </article>
  );
}
