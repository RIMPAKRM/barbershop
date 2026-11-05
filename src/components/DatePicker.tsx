import { format, parseISO, isToday, isPast, addDays } from 'date-fns';
import { useCallback } from 'react';

interface DatePickerProps {
  selectedDate: string | null;
  onDateSelect: (date: string) => void;
  disabledDates?: string[];
}

export function DatePicker({
  selectedDate,
  onDateSelect,
  disabledDates = [],
}: DatePickerProps): JSX.Element {
  const dates = useCallback(() => {
    const result: string[] = [];
    const today = new Date();
    for (let i = 0; i <= 7; i += 1) {
      result.push(format(addDays(today, i), 'yyyy-MM-dd'));
    }
    return result;
  }, []);

  const handleSelect = useCallback(
    (date: string) => {
      if (disabledDates.includes(date)) return;
      onDateSelect(date);
    },
    [onDateSelect, disabledDates],
  );

  const isDisabled = useCallback(
    (date: string) => disabledDates.includes(date) || isPast(parseISO(date)),
    [disabledDates],
  );

  return (
    <section className="space-y-3 animate-fade-in">
      <h2 className="text-lg font-semibold text-gray-900">3. Выберите дату</h2>
      <p className="text-sm text-gray-600">
        Доступны сегодня и ближайшие 7 дней.
      </p>
      <div className="flex flex-wrap gap-2">
        {dates().map((date) => {
          const d = parseISO(date);
          const selected = selectedDate === date;
          const disabled = isDisabled(date);
          return (
            <button
              key={date}
              type="button"
              onClick={() => handleSelect(date)}
              disabled={disabled}
              className={`flex flex-col items-center p-3 rounded-xl border transition-colors text-sm ${
                selected
                  ? 'border-amber-500 bg-amber-50 ring-2 ring-amber-500 text-amber-700'
                  : disabled
                  ? 'border-gray-100 bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <span className="text-xs font-semibold uppercase tracking-wider">
                {format(d, 'EEE').toUpperCase()}
              </span>
              <span className="mt-0.5 font-medium">{format(d, 'dd MMM')}</span>
              {isToday(d) && (
                <span className="mt-0.5 text-[10px] bg-gray-900 text-white px-1.5 py-0.5 rounded-full">
                  Сегодня
                </span>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
