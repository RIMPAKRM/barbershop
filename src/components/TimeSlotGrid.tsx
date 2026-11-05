import { TimeSlot } from '@/hooks/useTimeSlots';
import { useCallback } from 'react';

interface TimeSlotGridProps {
  slots: TimeSlot[];
  date: string | null;
  onSlotSelect: (time: string, assignedMasterId: number | null) => void;
}

export function TimeSlotGrid({
  slots,
  date,
  onSlotSelect,
}: TimeSlotGridProps): JSX.Element {
  const handleSlotClick = useCallback(
    (time: string, assignedMasterId: number | null) => {
      const slot = slots.find((s) => s.time === time);
      if (slot?.available) {
        onSlotSelect(time, assignedMasterId);
      }
    },
    [slots, onSlotSelect],
  );

  if (!date) {
    return (
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-gray-900">3. Выберите время</h2>
        <p className="text-sm text-gray-500">Сначала выберите дату.</p>
      </section>
    );
  }

  const availableCount = slots.filter((s) => s.available).length;
  const dayLabel = new Date(date).toLocaleDateString('ru-RU', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  return (
    <section className="space-y-3 animate-fade-in">
      <h2 className="text-lg font-semibold text-gray-900">3. Выберите время</h2>
      <p className="text-sm text-gray-600">
        {dayLabel}, шаг 15 мин, работаем 10:00–21:00
      </p>

      {slots.length === 0 && (
        <p className="text-sm text-gray-500">Нет доступных слотов на эту дату.</p>
      )}
      {slots.length > 0 && availableCount === 0 && (
        <p className="text-sm text-gray-500">Все слоты заняты на эту дату.</p>
      )}

      <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
        {slots.map((slot) => (
          <button
            key={slot.time}
            type="button"
            disabled={!slot.available}
            onClick={() => handleSlotClick(slot.time, slot.assignedMasterId)}
            className={`h-10 rounded-lg text-xs font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${
              slot.available
                ? 'bg-white border border-gray-200 text-gray-700 hover:bg-amber-50 hover:border-amber-300 hover:text-amber-700 shadow-sm'
                : 'bg-gray-100 border border-gray-100 text-gray-400'
            }`}
          >
            {slot.time}
          </button>
        ))}
      </div>

      <p className="text-[11px] text-gray-400">
        Серые слоты недоступны: обед 14:00–15:00, выходной мастера, занятость или прошедшее время.
      </p>
    </section>
  );
}
