import { useEffect, useState } from 'react';
import { galleryItems } from '@/data/gallery';

export function MasterWorksCarousel(): JSX.Element {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % galleryItems.length);
    }, 5200);

    return () => window.clearInterval(timer);
  }, [activeIndex, isPaused]);

  const showPrevious = () => {
    setActiveIndex((current) => (current - 1 + galleryItems.length) % galleryItems.length);
  };

  const showNext = () => {
    setActiveIndex((current) => (current + 1) % galleryItems.length);
  };

  return (
    <div
      className="space-y-5"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        className="relative h-[430px] overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-900 shadow-2xl shadow-black/50 sm:h-[540px] lg:h-[620px]"
        aria-roledescription="carousel"
        aria-label="Карусель работ мастеров"
      >
        {galleryItems.map((item, index) => {
          const isActive = index === activeIndex;

          return (
            <article
              key={item.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ${
                isActive ? 'z-10 opacity-100' : 'z-0 opacity-0'
              }`}
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                loading={index === 0 ? 'eager' : 'lazy'}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 lg:p-10">
                <div className="max-w-2xl">
                  <p className="text-xs font-bold uppercase tracking-[0.3em] text-red-400">
                    {item.masterName} · работа {index + 1}/{galleryItems.length}
                  </p>
                  <h3 className="mt-3 text-2xl font-black uppercase tracking-tight text-white sm:text-4xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-6 text-gray-200 sm:text-base">
                    {item.description}
                  </p>
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    tabIndex={isActive ? 0 : -1}
                    className="mt-4 inline-flex text-xs font-medium text-gray-300 underline decoration-gray-500 underline-offset-4 transition-colors hover:text-white"
                  >
                    Фото: {item.photographer} / Unsplash
                  </a>
                </div>
              </div>
            </article>
          );
        })}

        <button
          type="button"
          onClick={showPrevious}
          aria-label="Предыдущая работа"
          className="absolute left-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/45 text-3xl text-white backdrop-blur transition-colors hover:bg-red-600"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={showNext}
          aria-label="Следующая работа"
          className="absolute right-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/45 text-3xl text-white backdrop-blur transition-colors hover:bg-red-600"
        >
          ›
        </button>
      </div>

      <div className="flex justify-center gap-2">
        {galleryItems.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Показать работу ${index + 1}`}
            aria-current={index === activeIndex}
            className={`h-2.5 rounded-full transition-all ${
              index === activeIndex ? 'w-9 bg-red-500' : 'w-2.5 bg-white/30 hover:bg-white/60'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
