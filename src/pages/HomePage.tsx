import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { services } from '@/data';
import { galleryItems } from '@/data/gallery';
import { MasterWorksCarousel } from '@/components/MasterWorksCarousel';

const aufPhrases = [
  'Ауф — это когда форма говорит раньше слов.',
  'Характер в деталях. Стиль в поведении.',
  'Чистый контур. Ясная голова. Твёрдая поступь.',
  'Не просто стрижка, а состояние брата.',
];

export function HomePage(): JSX.Element {
  const heroImage = galleryItems[0];
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return undefined;

    const timer = window.setTimeout(() => {
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    }, 100);

    return () => window.clearTimeout(timer);
  }, [location.hash]);

  return (
    <div className="bg-gray-950 text-white">
      <section className="relative isolate flex min-h-[calc(100vh-3rem)] items-center overflow-hidden">
        <img
          src={heroImage.imageUrl}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/85 to-red-950/40" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-gray-950 to-transparent" />
        <div className="absolute right-0 top-0 hidden h-full w-2 bg-gradient-to-b from-red-600 via-white/80 to-blue-700 opacity-70 lg:block" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.3em] text-red-300">
              <span className="h-2 w-2 rounded-full bg-red-500" />
              Барбершоп «Брат»
            </p>
            <h1 className="mt-7 text-5xl font-black uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              Стрижка — это{' '}
              <span className="bg-gradient-to-r from-amber-300 via-red-500 to-amber-500 bg-clip-text text-transparent">
                характер
              </span>
              , который видно сразу
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-gray-300 sm:text-lg">
              Мы не просто ровняем контур. Мы собираем образ, после которого мужчина выходит
              увереннее: с чистым фейдом, точной формой и внутренним спокойствием человека,
              который знает, кто он.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/booking"
                className="rounded-xl bg-red-600 px-7 py-4 text-center text-sm font-black uppercase tracking-[0.2em] text-white shadow-lg shadow-red-950/40 transition-colors hover:bg-red-500"
              >
                Записаться онлайн
              </Link>
              <a
                href="#works"
                className="rounded-xl border border-white/20 px-7 py-4 text-center text-sm font-black uppercase tracking-[0.2em] text-white transition-colors hover:border-amber-300 hover:text-amber-300"
              >
                Смотреть работы
              </a>
            </div>

            <div className="mt-12 grid max-w-2xl grid-cols-3 gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <p className="text-3xl font-black text-amber-300">3</p>
                <p className="mt-1 text-xs uppercase tracking-widest text-gray-400">мастера</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <p className="text-3xl font-black text-amber-300">15</p>
                <p className="mt-1 text-xs uppercase tracking-widest text-gray-400">минут шаг</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <p className="text-3xl font-black text-amber-300">7</p>
                <p className="mt-1 text-xs uppercase tracking-widest text-gray-400">дней вперёд</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="works" className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-9 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.35em] text-red-400">Превью работ</p>
              <h2 className="mt-3 text-3xl font-black uppercase tracking-tight sm:text-5xl">
                Форма, контур, характер
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-gray-400">
              Подборка стилей, которые делают наши мастера. Фотографии используются как
              внешние референсы и загружаются по URL с Unsplash.
            </p>
          </div>

          <MasterWorksCarousel />
        </div>
      </section>

      <section id="about" className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto flex min-h-[50vh] max-w-6xl overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-zinc-900 via-gray-950 to-red-950 shadow-2xl shadow-red-950/20">
          <div className="hidden w-3 bg-gradient-to-b from-red-600 via-white/80 to-blue-700 lg:block" />
          <div className="flex flex-1 flex-col justify-center p-6 sm:p-10 lg:p-14">
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-amber-300">Смысл места</p>
            <h2 className="mt-4 max-w-3xl text-3xl font-black uppercase leading-tight tracking-tight sm:text-5xl">
              Барбершоп — это место, где мужчина возвращает себе форму
            </h2>
            <p className="mt-6 max-w-3xl text-base leading-8 text-gray-300">
              Главная цель «Брата» — не просто закрыть потребность в стрижке, а дать человеку
              ощущение собранности. Сюда приходят за точностью, спокойствием и уважением к мужскому
              стилю. Выходят — с характером, который видно ещё до первых слов.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {aufPhrases.map((phrase) => (
                <blockquote
                  key={phrase}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-sm font-semibold leading-7 text-gray-100"
                >
                  <span className="mr-2 text-2xl leading-none text-red-500">“</span>
                  {phrase}
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="price" className="bg-gradient-to-b from-gray-950 to-black px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.35em] text-red-400">Прайс-лист</p>
              <h2 className="mt-3 text-3xl font-black uppercase tracking-tight sm:text-5xl">
                Услуги барбершопа
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-gray-400">
              Выберите услугу и запишитесь онлайн. Слоты доступны с шагом 15 минут,
              без звонков и ожидания ответа администратора.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service, index) => (
              <article
                key={service.id}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition-colors hover:border-red-500/50 hover:bg-red-950/20"
              >
                <div className="absolute -right-2 -top-5 text-7xl font-black text-white/[0.04] transition-colors group-hover:text-red-500/10">
                  {String(index + 1).padStart(2, '0')}
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-amber-300">
                  {service.duration} минут
                </p>
                <h3 className="mt-5 min-h-16 text-xl font-black uppercase leading-tight text-white">
                  {service.name}
                </h3>
                <p className="mt-7 text-3xl font-black text-red-400">
                  {service.price.toLocaleString()} ₸
                </p>
                <Link
                  to={`/booking?service=${service.id}`}
                  className="mt-7 inline-flex rounded-lg border border-white/15 px-4 py-2.5 text-xs font-black uppercase tracking-[0.2em] text-white transition-colors hover:border-red-500 hover:bg-red-600"
                >
                  Выбрать
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-black px-4 py-7 text-center text-xs uppercase tracking-[0.2em] text-gray-500">
        Работаем 10:00–21:00 · Обед 14:00–15:00 · Онлайн-запись на 7 дней вперёд
      </footer>
    </div>
  );
}
