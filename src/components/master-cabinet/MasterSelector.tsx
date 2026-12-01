import { Link } from 'react-router-dom';
import { Master } from '@/types';

interface MasterSelectorProps {
  masters: Master[];
  unassignedCount: number;
}

export function MasterSelector({ masters, unassignedCount }: MasterSelectorProps): JSX.Element {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {masters.map((master) => (
        <Link
          key={master.id}
          to={`/master/${master.id}`}
          className="group rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-300/40 hover:bg-white/[0.07]"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-300">Мастер</p>
          <h2 className="mt-2 text-2xl font-black text-white transition-colors group-hover:text-amber-200">
            {master.name}
          </h2>
          <p className="mt-3 text-sm text-gray-400">
            {master.dayOff === 'Monday' ? 'Постоянный выходной: понедельник' : 'Без постоянного выходного'}
          </p>
        </Link>
      ))}

      <Link
        to="/master/unassigned"
        className="rounded-2xl border border-dashed border-red-400/30 bg-red-500/[0.05] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-red-400/60 hover:bg-red-500/10"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-red-300">Без мастера</p>
        <h2 className="mt-2 text-2xl font-black text-white">Не назначено</h2>
        <p className="mt-3 text-sm text-gray-400">
          {unassignedCount === 0 ? 'Нет старых записей без мастера' : `Записей: ${unassignedCount}`}
        </p>
      </Link>
    </div>
  );
}
