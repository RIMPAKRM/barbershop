import { format, parseISO, differenceInHours } from 'date-fns';
import { ru } from 'date-fns/locale';
import { Booking } from '@/types';
import { useBooking } from '@/context/BookingContext';

interface BookingCardProps {
  booking: Booking;
}

export function BookingCard({ booking }: BookingCardProps): JSX.Element {
  const { cancelBooking } = useBooking();

  const startDateTime = parseISO(`${booking.date}T${booking.time}`);
  const canCancel = differenceInHours(startDateTime, new Date()) >= 2;
  const startsIn = differenceInHours(startDateTime, new Date());

  const handleCancel = () => {
    if (!canCancel) return;
    if (window.confirm('Отменить запись?')) {
      cancelBooking(booking.id);
    }
  };

  const masterLabel = booking.masterId ? `Мастер #${booking.masterId}` : 'Мастер не назначен';

  return (
    <article className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-semibold text-gray-900">Запись #{booking.id.slice(0, 6)}</h3>
          <p className="text-sm text-gray-500 mt-1">
            {format(parseISO(booking.date), 'dd MMMM yyyy', { locale: ru })} в {booking.time}
          </p>
          <p className="text-sm text-gray-500">{masterLabel}</p>
          <p className="text-sm text-gray-500">{booking.duration} мин · {booking.price.toLocaleString()} ₸</p>
          {booking.comment && (
            <p className="text-sm text-gray-700 mt-1 italic">«{booking.comment}»</p>
          )}
        </div>
        <button
          type="button"
          onClick={handleCancel}
          disabled={!canCancel}
          className={`ml-3 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
            canCancel
              ? 'bg-red-50 text-red-600 border border-red-100 hover:bg-red-100'
              : 'bg-gray-100 text-gray-400 border border-gray-200 cursor-not-allowed'
          }`}
          title={!canCancel ? 'Отмена невозможна менее чем за 2 часа до начала' : 'Отменить запись'}
        >
          {canCancel ? 'Отменить' : 'Нельзя отменить'}
        </button>
      </div>
      {!canCancel && (
        <p className="mt-2 text-xs text-red-600">
          Отмена невозможна менее чем за 2 часа до начала (до записи осталось ≈{Math.max(0, Math.round(startsIn))} ч).
        </p>
      )}
    </article>
  );
}
