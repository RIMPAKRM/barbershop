import { addWeeks, format, parseISO } from 'date-fns';
import { ru } from 'date-fns/locale';
import { normalizeToWeekStart } from '@/lib/masterSchedule';

interface WeekNavigationProps {
  weekStart: string;
  weekEnd: string;
  onWeekChange: (weekStart: string) => void;
}

export function WeekNavigation({ weekStart, weekEnd, onWeekChange }: WeekNavigationProps): JSX.Element {
  const currentStart = parseISO(weekStart);
  const label = `${format(currentStart, 'd MMMM', { locale: ru })} — ${format(parseISO(weekEnd), 'd MMMM', { locale: ru })}`;

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-300">Неделя</p>
        <p className="mt-1 text-lg font-bold text-white">{label}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onWeekChange(format(addWeeks(currentStart, -1), 'yyyy-MM-dd'))}
          className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold text-gray-200 transition-all duration-200 hover:border-amber-300/40 hover:bg-white/10 hover:text-white"
        >
          ← Назад
        </button>
        <button
          type="button"
          onClick={() => onWeekChange(normalizeToWeekStart(new Date()))}
          className="rounded-lg border border-amber-300/30 bg-amber-300/10 px-3 py-2 text-sm font-semibold text-amber-200 transition-all duration-200 hover:border-amber-300/60 hover:bg-amber-300/20"
        >
          Текущая
        </button>
        <button
          type="button"
          onClick={() => onWeekChange(format(addWeeks(currentStart, 1), 'yyyy-MM-dd'))}
          className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold text-gray-200 transition-all duration-200 hover:border-amber-300/40 hover:bg-white/10 hover:text-white"
        >
          Вперёд →
        </button>
      </div>
    </div>
  );
}
