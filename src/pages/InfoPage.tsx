import { masters, services } from '@/data';

export function InfoPage(): JSX.Element {
  const mastersWithDayOff = masters.filter((master) => master.dayOff);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">Информация</h1>
        <p className="mt-1 text-sm text-gray-500">
          Барбершоп «Брат» — онлайн-запись без регистрации и личного кабинета.
        </p>
      </div>

      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <h2 className="text-base font-semibold text-gray-900">Режим работы</h2>
        <dl className="mt-4 space-y-3 text-sm">
          <div className="flex justify-between gap-4 border-b border-gray-100 pb-2">
            <dt className="text-gray-500">Приём клиентов</dt>
            <dd className="font-medium text-gray-900">10:00–21:00</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-gray-100 pb-2">
            <dt className="text-gray-500">Обеденный перерыв</dt>
            <dd className="font-medium text-gray-900">14:00–15:00</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-gray-500">Выходной мастера</dt>
            <dd className="text-right font-medium text-gray-900">
              {mastersWithDayOff.length > 0
                ? mastersWithDayOff.map((master) => `${master.name} — понедельник`).join(', ')
                : 'Нет'}
            </dd>
          </div>
        </dl>
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <h2 className="text-base font-semibold text-gray-900">Услуги и цены</h2>
        <ul className="mt-4 divide-y divide-gray-100">
          {services.map((service) => (
            <li key={service.id} className="flex items-center justify-between gap-4 py-3 text-sm">
              <div>
                <p className="font-medium text-gray-900">{service.name}</p>
                <p className="text-gray-500">{service.duration} мин</p>
              </div>
              <p className="font-semibold text-amber-700">{service.price.toLocaleString()} ₸</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <h2 className="text-base font-semibold text-gray-900">Как работает запись</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-gray-600">
          <li>Выберите услугу, мастера, дату и свободное время.</li>
          <li>Записи доступны на сегодня и 7 дней вперёд с шагом 15 минут.</li>
          <li>Отменить запись можно не позднее чем за 2 часа до начала.</li>
          <li>Все записи сохраняются в браузере на текущем устройстве.</li>
        </ul>
      </section>
    </div>
  );
}
