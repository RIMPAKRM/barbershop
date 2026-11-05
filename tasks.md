# tasks.md — список задач

Версия: 2.0  
Дата: 2026-11-05

**Стек**: React + TypeScript, Vite, localStorage (без бэкенда)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Инициализация React + TypeScript проекта с Vite

- [x] T001 Создать проект через Vite: `npm create vite@latest barbershop-booking -- --template react-ts`
- [x] T002 Установить зависимости: React Router, date-fns, Zod
- [x] T003 [P] Настроить Tailwind CSS для стилизации
- [x] T004 Настроить TypeScript конфигурацию (strict mode)
- [x] T005 Создать структуру папок: src/components, src/hooks, src/lib, src/types, src/context
- [x] T006 [P] Настроить ESLint и Prettier

**Checkpoint**: Проект инициализирован, структура готова

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Базовая инфраструктура до реализации пользовательских историй

- [x] T007 Создать TypeScript типы по спецификации (Service, Master, Booking)
- [x] T008 Создать файлы `masters.json` и `services.json` в public/ или src/data/
- [x] T009 [P] Создать React Context для хранения состояния (booking context)
- [x] T010 [P] Создать кастомные хуки: useLocalStorage, useTimeSlots, useBookings
- [x] T011 Настроить React Router для навигации (/, booking, my-bookings)
- [x] T012 Создать базовый layout компонент

**Checkpoint**: Фундамент готов — можно начинать реализацию пользовательских историй

---

## Phase 3: User Story 1 - Выбор услуги и мастера (Priority: P1) 🎯 MVP

**Goal**: Клиент выбирает услугу и мастера

**Independent Test**: Можно выбрать услугу и мастера, выбор сохраняется в state

### Implementation for User Story 1

- [x] T013 [P] [US1] Создать компонент ServiceList (отображает услуги из services.json)
- [x] T014 [P] [US1] Создать компонент MasterList (отображает мастеров из masters.json)
- [x] T015 [US1] Создать компонент SelectionStep (объединяет выбор услуги и мастера)
- [x] T016 [US1] Добавить опцию «Любой мастер» в MasterList
- [x] T017 [US1] Реализовать сохранение выбора в booking context
- [x] T018 [US1] Добавить валидацию: хотя бы одна услуга и мастер выбраны

**Checkpoint**: US1 готово — можно выбирать услугу и мастера

---

## Phase 4: User Story 2 - Выбор даты и времени (Priority: P1) 🎯 MVP

**Goal**: Клиент выбирает дату и время с учётом ограничений

**Independent Test**: При выборе даты/времени видны только доступные слоты

### Implementation for User Story 2

- [x] T019 [P] [US2] Создать хук useTimeSlots (генерирует слоты с учётом ограничений)
- [x] T020 [P] [US2] Создать компонент DatePicker (сегодня + 7 дней)
- [x] T021 [US2] Создать компонент TimeSlotGrid (слоты с шагом 15 минут)
- [x] T022 [US2] Реализовать логику блокировки обеда (14:00–15:00)
- [x] T023 [US2] Реализовать логику блокировки выходного мастера (Monday)
- [x] T024 [US2] Реализовать логику блокировки слотов после 21:00
- [x] T025 [US2] Реализовать логику проверки пересечения с существующими записями
- [x] T026 [US2] Сохранить выбранную дату и время в booking context

**Checkpoint**: US2 готово — выбор даты/времени с ограничениями

---

## Phase 5: User Story 3 - Оформление записи и подтверждение (Priority: P1) 🎯 MVP

**Goal**: Клиент вводит данные и видит подтверждение

**Independent Test**: После ввода данных виден экран подтверждения

### Implementation for User Story 3

- [x] T027 [P] [US3] Создать компонент BookingForm (имя, телефон, комментарий)
- [x] T028 [P] [US3] Создать Zod схему для валидации телефона (+7XXXXXXXXXX)
- [x] T029 [US3] Реализовать валидацию формы с Zod
- [x] T030 [US3] Создать компонент ConfirmationScreen (услуга, мастер, дата, время, цена)
- [x] T031 [US3] Реализовать сохранение записи в localStorage
- [x] T032 [US3] Реализовать генерацию UUID для записи
- [x] T033 [US3] Добавить кнопку «Подтвердить» и «Назад»

**Checkpoint**: US3 готово — запись оформляется и сохраняется

---

## Phase 6: User Story 4 - Мои записи (Priority: P2)

**Goal**: Клиент видит и отменяет свои записи

**Independent Test**: Записи отображаются, отмена работает с правилом 2 часов

### Implementation for User Story 4

- [x] T034 [P] [US4] Создать компонент MyBookingsPage
- [x] T035 [P] [US4] Создать хук useBookings (чтение из localStorage)
- [x] T036 [US4] Реализовать фильтрацию записей по телефону клиента
- [x] T037 [US4] Реализовать сортировку по дате/времени
- [x] T038 [US4] Создать компонент BookingCard (отображает одну запись)
- [x] T039 [US4] Реализовать логику отмены записи
- [x] T040 [US4] Реализовать проверку правила 2 часов до отмены
- [x] T041 [US4] Добавить кнопку «Отменить» с disabled < 2 часов

**Checkpoint**: US4 готово — записи видны и отменяются

---

## Phase 7: Cross-Cutting Concerns

**Purpose**: Улучшения, затрагивающие несколько историй

- [x] T042 [P] Добавить адаптивный дизайн (мобильный viewport, flexbox/grid)
- [x] T043 [P] Добавить error boundaries для обработки ошибок
- [x] T044 Добавить loading states при загрузке данных
- [x] T045 Добавить анимации переходов между шагами
- [x] T046 [P] Оптимизировать localStorage (debounce записи)
- [x] T047 Добавить логирование ошибок в console

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Нет зависимостей — можно начать сразу
- **Foundational (Phase 2)**: Зависит от Setup — блокирует все истории
- **User Stories (Phase 3–6)**: Зависят от Foundational — могут идти параллельно или последовательно
- **Cross-Cutting (Phase 7)**: Зависит от US1–US3 — улучшает реализацию

### User Story Dependencies

- **US1 (P1)**: Можно начать после Foundational — нет зависимостей от других историй
- **US2 (P1)**: Можно начать после Foundational — зависит от US1 (нужен выбранный мастер)
- **US3 (P1)**: Зависит от US1 и US2 (нужны услуга, мастер, дата, время)
- **US4 (P2)**: Можно начать после Foundational — независим от US1–US3

### Parallel Opportunities

- Все задачи Phase 1 и Phase 2 с [P] могут идти параллельно
- В рамках US1: T013 и T014 могут идти параллельно
- В рамках US2: T019 и T020 могут идти параллельно
- В рамках US3: T027 и T028 могут идти параллельно
- В рамках US4: T034 и T035 могут идти параллельно

---

## Implementation Strategy

### MVP First (US1–US3 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: US1
4. Complete Phase 4: US2
5. Complete Phase 5: US3
6. **STOP and VALIDATE**: Тестировать поток записи
7. Deploy если готово

### Incremental Delivery

1. Setup + Foundational → Foundation ready
2. Add US1 → Test → Deploy (частичный MVP)
3. Add US2 → Test → Deploy
4. Add US3 → Test → Deploy (полный MVP)
5. Add US4 → Test → Deploy
6. Add Phase 7 → финальная полировка

---

## Notes

- [P] задачи = разные файлы, нет зависимостей, могут идти параллельно
- [US1/US2/US3/US4] = метка пользовательской истории для трассировки
- Каждая история должна быть независимо завершаемой и тестируемой
- localStorage как единственное хранилище для MVP
- TypeScript strict mode обязателен
- Tailwind CSS для стилизации
