# AUDIT.md — аудит версий и устаревших паттернов

Дата: 2026-11-29
Проект: barbershop-booking (React + TypeScript + Vite)

Практика: проверка проекта на соответствие актуальным версиям библиотек и отсутствие устаревших API.

---

## 1. Версии зависимостей

Из `package.json` (установленные версии) и `npm outdated` (актуальные latest на 2026-11-29):

| Пакет | Установлено | Latest | Комментарий |
|---|---|---|---|
| react / react-dom | 18.3.1 | 19.3.1 | React 18 поддерживается, major отстаёт |
| react-router-dom | 6.30.6 | 7.18.7 | v7 — текущая; в v6 есть future-флаги |
| Стейт-менеджер | Context API (без библиотеки) | — | соответствует AGENTS.md / spec.md |
| vite | 5.4.21 | 8.4.0 | major отстаёт |
| @vitejs/plugin-react | 4.7.0 | 6.3.0 | пара к Vite 5 |
| tailwindcss | 3.4.19 | 4.3.5 | v4 — CSS-first конфиг; у нас корректный v3-стиль |
| zod | 3.25.76 | 4.6.7 | v4 вышла, API в основном совместим |
| date-fns | 3.6.0 | 4.4.0 | используемые функции актуальны |
| typescript | 5.5.4 | 7.0.2 | |
| eslint | 9.39.5 | 10.16.0 | npm помечает 9.39.5 как deprecated |
| Тесты | отсутствуют | — | нет runner'а, нет test-скрипта |

## 2. Поиск устаревших паттернов

Проверено по всему `src/`:

| Паттерн | Результат |
|---|---|
| `class ` (class-компоненты) | не найдено |
| `componentDidMount` / `componentWillUnmount` / `componentDidUpdate` | не найдено |
| `createStore` / `configureStore` / redux | не найдено |
| `Switch` (React Router v5) | не найдено |
| `react-scripts` (CRA) | не найдено |
| `fetch(` / axios | не найдено (данные в localStorage/JSON) |
| `useEffect` | не найдено вообще |

Код на функциональных компонентах, `createBrowserRouter` + `RouterProvider`, `ReactDOM.createRoot`, Context API — все паттерны актуальны.

## 3. Проверки запуска

- `npm run build` (`tsc && vite build`) — чисто, 0 ошибок и предупреждений.
- `npm run lint` — **падает**: отсутствует `eslint.config.js` (ESLint 9 требует flat config).
- Консоль браузера (headless Edge + `npm run dev`):
  - `React Router Future Flag Warning: v7_startTransition` — единственное предупреждение приложения.
  - `Download the React DevTools` — информационное.
  - React-специфичных deprecation-предупреждений (keys, lifecycle, defaultProps) нет.

## 4. Таблица находок

| Где | Что нашли | Как сейчас правильно (по документации) | Серьёзно? |
|---|---|---|---|
| `src/App.tsx`, `src/routes/index.tsx` + консоль | Warning `v7_startTransition` — роутер не opted-in в поведение v7 | `<RouterProvider future={{ v7_startTransition: true }} />` — reactrouter.com/v6/upgrading/future; проп `future` подтверждён типами 6.30.6 | Средне |
| корень проекта | `npm run lint` не работает — нет `eslint.config.js` | ESLint 9+: flat config `eslint.config.js` — eslint.org/docs/latest/use/configure/migration-guide | Высокая (линтер отсутствует) |
| `src/lib/uuid.ts` | UUID v4 на `Math.random()` — не криптостойкий | `crypto.randomUUID()` — MDN, Baseline, без зависимостей | Низкая-средняя |
| `src/hooks/useLocalStorage.ts` | Функциональное обновление читает захваченный `storedValue` → два вызова подряд в одном тике теряют первую запись; сеттер пересоздаётся на каждое изменение | React docs по `useState`: вычислять обновление внутри updater'а `setStoredValue(prev => …)` | Средняя |
| `src/pages/MyBookingsPage.tsx` + `src/context/BookingContext.tsx` | Два независимых хранилища ключа `barbershop_bookings`: отмена обновляет Context+localStorage, но список берётся из `useBookings` → отменённая запись видна до перемонтирования | Одна точка истины: страница читает `bookings` из контекста, либо синхронизация через storage-event | Средняя |
| `src/pages/BookingPage.tsx` + `src/components/ConfirmationScreen.tsx` | Баннер `?confirmed=` мёртвый: `navigate('/my-bookings?confirmed=…')`, а `window.location.search` читается на `BookingPage` — параметр нигде не отображается | React Router v6: `useSearchParams()`; баннер перенести на `MyBookingsPage` | Средняя |
| `src/hooks/useTimeSlots.ts` | `new Date('YYYY-MM-DD')` парсится как UTC (проверено: `=== new Date(…T00:00:00Z)`); `getDay()`/`isSameDay` ломаются в поясах UTC−N. Плюс дубль `isMasterDayOff` внутри `useMemo` и снаружи; `availableMasters` без dep на функцию | date-fns `parseISO()` — уже используется в `DatePicker`/`BookingCard`; парсит date-only как локальную полночь | Низкая для ЦА (UTC+5/6), средняя как латентный баг |
| все `*.tsx` | Возврат `JSX.Element` — глобальный namespace | React 19 types удалили глобальный `JSX` → `React.JSX.Element` — React 19 Upgrade Guide, раздел TypeScript changes | Низкая (при апгрейде на React 19) |
| `src/pages/MyBookingsPage.tsx` | Локальная `startOfDay()` вместо date-fns; `today` вне `useMemo` и не в deps | `startOfDay` из date-fns (уже в зависимостях, используется в `useTimeSlots`) | Низкая |
| `index.html` | favicon → `/vite.svg`, папки `public/` нет | Положить файл в `public/` или убрать link | Низкая (404 на иконку) |

## 5. Приоритеты исправлений

1. `eslint.config.js` — восстановить работу `npm run lint`.
2. `future={{ v7_startTransition: true }}` на `RouterProvider` — убрать warning.
3. `crypto.randomUUID()` вместо самописного UUID.
4. Починить `useLocalStorage` (updater-паттерн) и рассинхрон записей между Context и `useBookings`.
5. Баннер `?confirmed` → `useSearchParams` на `MyBookingsPage`.
6. `parseISO` вместо `new Date('YYYY-MM-DD')` в `useTimeSlots`.
