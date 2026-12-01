# Implementation Plan: Кабинет мастера

**Branch**: `001-master-cabinet` | **Date**: 2026-12-01 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-master-cabinet/spec.md`

**Note**: This plan follows the `/speckit-plan` workflow and covers Phase 0 research plus Phase 1 design artifacts.

## Summary

Создать кабинет мастера для существующего SPA: выбор мастера, недельное расписание с записями/обедом/выходными, сохранение отметки посещения (`пришёл`, `не пришёл`, `не отмечено`) и управление дополнительными выходными датами. Реализация остаётся клиентской: данные записей расширяются статусом посещения в текущем `localStorage`-хранилище, а разовые выходные сохраняются отдельным локальным списком. Новые записи с опцией «Любой мастер» должны получать фактически назначенного мастера, чтобы кабинет показывал только реальную загрузку каждого мастера.

## Technical Context

**Language/Version**: TypeScript 5.5 strict mode

**Primary Dependencies**: React 18.3, React Router 6, Tailwind CSS 3.4, date-fns 3.6, Zod 3.x, Vite 5.4

**Storage**: Browser `localStorage`; existing `barbershop_bookings` records are extended with attendance data, new `barbershop_master_day_offs` stores per-date day-off overrides

**Testing**: `npx tsc --noEmit`, `npm run build`, manual quickstart validation in browser; no dedicated unit-test framework configured

**Target Platform**: Modern desktop and mobile browsers, Vite SPA

**Project Type**: Client-only web application

**Performance Goals**: Weekly schedule renders in under 5 seconds for the current local dataset; attendance changes are visible immediately after interaction

**Constraints**: No backend or authentication; all state must persist locally; UI must follow the dark design rules in `AGENTS.md` §3; schedule must remain readable with limited text density

**Scale/Scope**: 3 masters, 4 services, one weekly schedule view, up to typical localStorage volumes for a single-device demo app

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- `.specify/memory/constitution.md` is still a placeholder and defines no enforceable project-specific gates.
- No constitutional violations identified.
- Project constraints from `AGENTS.md` remain applicable: React + TypeScript, Tailwind, localStorage, no backend, dark design rules, Russian UI text.

**Gate status**: PASS

**Post-design re-check**: PASS — the selected structure keeps the existing client-only architecture and introduces no new project-level constraints.

## Project Structure

### Documentation (this feature)

```text
specs/001-master-cabinet/
├── plan.md              # This file (/speckit-plan command output)
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
└── tasks.md             # Phase 2 output (/speckit-tasks command - NOT created by /speckit-plan)
```

### Source Code (repository root)

```text
src/
├── components/
│   ├── Layout.tsx                    # Общая навигация и сайдбар
│   ├── Sidebar.tsx                   # Ссылка на кабинет мастера
│   ├── BookingCard.tsx               # Существующая карточка записи
│   └── master-cabinet/               # Новые компоненты фичи
│       ├── MasterSelector.tsx        # Выбор мастера / не назначено
│       ├── WeekNavigation.tsx        # Предыдущая/текущая/следующая неделя
│       ├── MasterWeekSchedule.tsx    # Недельная сетка расписания
│       ├── ScheduleDayCard.tsx       # День с обедом, выходным и записями
│       ├── BookingScheduleItem.tsx   # Запись + отметка посещения
│       └── DayOffControls.tsx        # Добавить/снять выходной и конфликт
├── context/BookingContext.tsx        # Существующее создание записей
├── data/
│   ├── masters.json                  # Существующие мастера и постоянный dayOff
│   └── services.json                 # Существующие услуги
├── hooks/
│   ├── useBookings.ts                # Обновление записей и статуса посещения
│   ├── useMasterDayOffs.ts           # Новый hook для разовых выходных
│   ├── useMasterSchedule.ts          # Новый hook сборки недельного расписания
│   └── useTimeSlots.ts               # Существующие правила доступности
├── pages/
│   ├── MasterCabinetPage.tsx         # Новая страница кабинета
│   └── …                             # Существующие страницы
├── routes/index.tsx                  # Новые маршруты /master и /master/:masterId
└── types/index.ts                    # Расширенные Booking/DayOff/Attendance типы
```

**Structure Decision**: Используется существующий single-project layout. Кабинет добавляется как отдельная страница с локальными компонентами и хуками, без backend-слоя и без нового приложения.

## Phase 0 Output

- [research.md](./research.md)

## Phase 1 Output

- [data-model.md](./data-model.md)
- [contracts/master-cabinet-ui.md](./contracts/master-cabinet-ui.md)
- [contracts/local-storage.md](./contracts/local-storage.md)
- [quickstart.md](./quickstart.md)

## Complexity Tracking

No constitution violations or unnecessary complexity identified. Additional complexity is limited to deriving a weekly schedule from existing local booking records and preserving compatibility with older bookings.
