import { useCallback } from 'react';
import { Service, Master } from '@/types';
import { ServiceList } from './ServiceList';
import { MasterList } from './MasterList';

interface SelectionStepProps {
  service: Service | null;
  master: Master | null;
  onServiceSelect: (service: Service) => void;
  onMasterSelect: (master: Master | null) => void;
  onNext: () => void;
  canNext: boolean;
}

export function SelectionStep({
  service,
  master,
  onServiceSelect,
  onMasterSelect,
  onNext,
  canNext,
}: SelectionStepProps): JSX.Element {
  const handleNext = useCallback(() => {
    if (canNext) onNext();
  }, [canNext, onNext]);

  return (
    <section className="space-y-6 animate-fade-in">
      <ServiceList selectedService={service} onSelect={onServiceSelect} />
      <MasterList selectedMaster={master} onSelect={onMasterSelect} />

      <div className="pt-4 flex justify-end">
        <button
          type="button"
          onClick={handleNext}
          disabled={!canNext}
          className={`px-6 py-2.5 rounded-lg font-semibold text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
            canNext
              ? 'bg-amber-600 hover:bg-amber-700 shadow-md'
              : 'bg-gray-300 text-gray-500'
          }`}
        >
          Далее — выбор даты и времени
        </button>
      </div>
    </section>
  );
}
