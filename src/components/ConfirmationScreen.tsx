import { Link, useNavigate } from 'react-router-dom';
import { format, parseISO } from 'date-fns';
import { ru } from 'date-fns/locale';
import { Service, Master } from '@/types';
import { useBooking } from '@/context/BookingContext';

interface ConfirmationScreenProps {
  service: Service;
  master: Master | null;
  date: string;
  time: string;
  onBack: () => void;
}

export function ConfirmationScreen({
  service,
  master,
  date,
  time,
  onBack,
}: ConfirmationScreenProps): JSX.Element {
  const navigate = useNavigate();
  const { createBooking, resetBooking } = useBooking();

  const handleConfirm = () => {
    const booking = createBooking();
    if (booking) {
      resetBooking();
      navigate(`/my-bookings?confirmed=${booking.id}`);
    }
  };

  const masterLabel = master ? master.name : 'Первый свободный мастер';

  return (
    <section className="max-w-xl mx-auto space-y-6 animate-fade-in">
      <div className="bg-white p-6 rounded-xl border border-amber-200 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Подтверждение записи</h2>
        <dl className="space-y-4 text-sm">
          <div className="flex justify-between border-b border-gray-100 pb-2">
            <dt className="text-gray-500">Услуга</dt>
            <dd className="font-medium text-gray-900">{service.name}</dd>
          </div>
          <div className="flex justify-between border-b border-gray-100 pb-2">
            <dt className="text-gray-500">Мастер</dt>
            <dd className="font-medium text-gray-900">{masterLabel}</dd>
          </div>
          <div className="flex justify-between border-b border-gray-100 pb-2">
            <dt className="text-gray-500">Дата</dt>
            <dd className="font-medium text-gray-900">{format(parseISO(date), 'dd MMMM yyyy', { locale: ru })}</dd>
          </div>
          <div className="flex justify-between border-b border-gray-100 pb-2">
            <dt className="text-gray-500">Время</dt>
            <dd className="font-medium text-gray-900">{time}</dd>
          </div>
          <div className="flex justify-between border-b border-gray-100 pb-2">
            <dt className="text-gray-500">Длительность</dt>
            <dd className="font-medium text-gray-900">{service.duration} мин</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-gray-500">Стоимость</dt>
            <dd className="font-bold text-amber-700">{service.price.toLocaleString()} ₸</dd>
          </div>
        </dl>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          to="/booking"
          className="flex-1 px-4 py-3 rounded-lg border border-gray-300 text-gray-700 font-semibold text-center hover:bg-gray-50 transition-colors"
          onClick={onBack}
        >
          Назад
        </Link>
        <button
          type="button"
          onClick={handleConfirm}
          className="flex-1 px-4 py-3 rounded-lg bg-amber-600 text-white font-semibold text-center hover:bg-amber-700 shadow-md transition-colors"
        >
          Подтвердить запись
        </button>
      </div>
    </section>
  );
}
