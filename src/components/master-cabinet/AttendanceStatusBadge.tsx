import { AttendanceStatus } from '@/types';

interface AttendanceStatusBadgeProps {
  status?: AttendanceStatus;
}

const statusStyles: Record<AttendanceStatus, { label: string; className: string }> = {
  unmarked: {
    label: 'не отмечено',
    className: 'border-white/15 bg-white/5 text-gray-300',
  },
  arrived: {
    label: 'пришёл',
    className: 'border-amber-300/40 bg-amber-300/10 text-amber-200',
  },
  no_show: {
    label: 'не пришёл',
    className: 'border-red-400/40 bg-red-500/10 text-red-300',
  },
};

export function AttendanceStatusBadge({ status = 'unmarked' }: AttendanceStatusBadgeProps): JSX.Element {
  const style = statusStyles[status];
  return (
    <span className={`inline-flex rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide ${style.className}`}>
      {style.label}
    </span>
  );
}
