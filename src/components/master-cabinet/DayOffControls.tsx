import { ScheduleDay } from '@/types';

interface DayOffControlsProps {
  day: ScheduleDay;
  message?: string | null;
  onToggle: () => void;
}

export function DayOffControls({ day, message, onToggle }: DayOffControlsProps): JSX.Element {
  const disabled = day.isPast || day.hasConflictingBookings || day.isRecurringDayOff;

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        {day.isRecurringDayOff ? (
          <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-gray-300">
            Постоянный выходной
          </span>
        ) : (
          <button
            type="button"
            disabled={disabled}
            onClick={onToggle}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-40 ${
              day.isCustomDayOff
                ? 'border-amber-300/40 bg-amber-300/10 text-amber-200 hover:border-amber-300/70 hover:bg-amber-300/20'
                : 'border-red-400/40 bg-red-500/10 text-red-200 hover:border-red-400/70 hover:bg-red-500/20'
            }`}
          >
            {day.isCustomDayOff ? 'Снять выходной' : 'Отметить выходной'}
          </button>
        )}
      </div>
      {day.hasConflictingBookings && (
        <p className="text-xs text-red-300">
          На эту дату уже есть записи — выходной нельзя изменить, пока конфликт не решён.
        </p>
      )}
      {message && <p className="text-xs text-red-300">{message}</p>}
    </div>
  );
}
