# Барбершоп «Брат» — онлайн-запись

Приложение для онлайн-записи в барбершоп. Клиент сам выбирает услугу, мастера, дату и время, вводит контактные данные и получает подтверждение записи. Все данные хранятся в `localStorage` (без бэкенда).

## Возможности

- **Выбор услуги и мастера** — 4 услуги из `services.json`, 3 мастера из `masters.json`, опция «Любой мастер»
- **Выбор даты и времени** — сегодня + 7 дней, слоты с шагом 15 мин, работа 10:00–21:00, обед 14:00–15:00, выходной мастера (понедельник), блокировка занятых слотов
- **Оформление записи** — форма с валидацией телефона (`+7XXXXXXXXXX` через Zod), экран подтверждения, сохранение в localStorage с UUID
- **Мои записи** — список будущих записей, отмена с правилом «не менее 2 часов до начала»

## Стек технологий

- React 18 + TypeScript (strict mode)
- Vite (сборка)
- React Router 6 (маршрутизация)
- React Context API (состояние записи)
- Tailwind CSS (стилизация, адаптив)
- date-fns (даты и время)
- Zod (валидация форм)
- localStorage (хранение, без бэкенда)

## Структура проекта

```
barbershop/
├── public/                # статические файлы
├── src/
│   ├── components/        # UI-компоненты
│   ├── context/           # BookingContext
│   ├── data/              # masters.json, services.json, index.ts
│   ├── hooks/             # useLocalStorage, useTimeSlots, useBookings
│   ├── lib/               # validation.ts, uuid.ts
│   ├── pages/             # BookingPage, MyBookingsPage
│   ├── routes/            # маршрутизация
│   ├── types/             # Service, Master, Booking
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── .github/skills/        # навыки Open Code / Spec Kit
├── .opencode/skills/      # навыки Open Code (дубликат)
├── .specify/              # Git Spec Kit (спецификация, шаблоны, скрипты)
├── spec.md                # функциональная спецификация
├── tasks.md               # задачи T001–T047 (все выполнены)
├── JOURNAL.md             # журнал изменений
├── AGENTS.md              # правила для агентов
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
└── README.md
```

## Маршруты

| Путь | Описание |
|------|----------|
| `/` | Страница записи (выбор услуги → мастера → даты/времени → данных → подтверждение) |
| `/my-bookings` | Мои записи (список и отмена) |

## Как запустить

### Установка зависимостей

```bash
npm install
```

### Режим разработки

```bash
npm run dev
```

Приложение будет доступно по адресу `http://localhost:5173`.

### Production-сборка

```bash
npm run build
```

### Проверка типов

```bash
npx tsc --noEmit
```

### Линтинг

```bash
npm run lint
```

## Пользовательские истории

- **US1** — Выбор услуги и мастера (P1, MVP)
- **US2** — Выбор даты и времени с ограничениями (P1, MVP)
- **US3** — Оформление записи и подтверждение (P1, MVP)
- **US4** — Мои записи и отмена (P2)

Все 47 задач из `tasks.md` выполнены. Проверка типов `npx tsc --noEmit` и producción-сборка `npm run build` проходят без ошибок.

## Лицензия

MIT