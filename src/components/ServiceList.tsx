import { Service } from '@/types';
import { services } from '@/data';

interface ServiceListProps {
  selectedService: Service | null;
  onSelect: (service: Service) => void;
}

export function ServiceList({ selectedService, onSelect }: ServiceListProps): JSX.Element {
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold text-gray-900">1. Выберите услугу</h2>
      <p className="text-sm text-gray-600 mb-4">
        Ознакомьтесь с перечнем услуг, длительностью и стоимостью.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {services.map((service) => (
          <button
            key={service.id}
            type="button"
            onClick={() => onSelect(service)}
            className={`flex flex-col items-start p-4 border rounded-xl transition-colors ${
              selectedService?.id === service.id
                ? 'border-amber-500 bg-amber-50 ring-2 ring-amber-500'
                : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
            }`}
          >
            <span className="text-base font-semibold text-gray-900">{service.name}</span>
            <span className="mt-1 text-sm text-gray-500">
              {service.duration} мин
            </span>
            <span className="mt-auto text-lg font-bold text-amber-700">{service.price.toLocaleString()} ₸</span>
          </button>
        ))}
      </div>
    </section>
  );
}
