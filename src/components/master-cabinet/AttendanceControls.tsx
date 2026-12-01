import { AttendanceStatus } from '@/types';

interface AttendanceControlsProps {
  status?: AttendanceStatus;
  disabled?: boolean;
  onChange: (status: AttendanceStatus) => void;
}

const actions: Array<{ status: Exclude<AttendanceStatus, 'unmarked'>; label: string }> = [
  { status: 'arrived', label: 'Пришёл' },
  { status: 'no_show', label: 'Не пришёл' },
];

export function AttendanceControls({
  status = 'unmarked',
  disabled = false,
  onChange,
}: AttendanceControlsProps): JSX.Element {
  return (
    <div className="flex flex-wrap gap-2" aria-label="Отметка посещения">
      {actions.map((action) => {
        const active = status === action.status;
        return (
          <button
            key={action.status}
            type="button"
            disabled={disabled}
            aria-pressed={active}
            onClick={() => onChange(action.status)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-40 ${
              action.status === 'arrived'
                ? active
                  ? 'border-amber-300 bg-amber-300 text-gray-950'
                  : 'border-amber-300/30 bg-amber-300/10 text-amber-200 hover:border-amber-300/60 hover:bg-amber-300/20'
                : active
                  ? 'border-red-400 bg-red-500 text-white'
                  : 'border-red-400/30 bg-red-500/10 text-red-300 hover:border-red-400/60 hover:bg-red-500/20'
            }`}
          >
            {action.label}
          </button>
        );
      })}
    </div>
  );
}
