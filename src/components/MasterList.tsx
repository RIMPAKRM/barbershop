import { Master } from '@/types';
import { masters } from '@/data';

interface MasterListProps {
  selectedMaster: Master | null;
  onSelect: (master: Master | null) => void;
}

export function MasterList({ selectedMaster, onSelect }: MasterListProps): JSX.Element {
  const isAnyMasterSelected = selectedMaster === null;

  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold text-gray-900">2. Выберите мастера</h2>
      <p className="text-sm text-gray-600 mb-4">
        Выберите конкретного мастера или опцию «Любой мастер».
      </p>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <button
          type="button"
          onClick={() => onSelect(null)}
          className={`flex flex-col items-center justify-center p-4 border rounded-xl transition-colors ${
            isAnyMasterSelected
              ? 'border-amber-500 bg-amber-50 ring-2 ring-amber-500'
              : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
          }`}
        >
          <span className="text-xs font-semibold text-gray-900 uppercase tracking-wider">Любой</span>
          <span className="mt-1 text-sm font-bold text-amber-700">мастер</span>
        </button>
        {masters.map((master) => {
          const dayOffLabel = master.dayOff ? `выходной: ${master.dayOff}` : 'без выходных';
          return (
            <button
              key={master.id}
              type="button"
              onClick={() => onSelect(master)}
              className={`flex flex-col items-center p-4 border rounded-xl transition-colors ${
                selectedMaster?.id === master.id
                  ? 'border-amber-500 bg-amber-50 ring-2 ring-amber-500'
                  : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
              }`}
            >
              <span className="text-base font-semibold text-gray-900">{master.name}</span>
              <span className="mt-1 text-xs text-gray-500">{dayOffLabel}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
