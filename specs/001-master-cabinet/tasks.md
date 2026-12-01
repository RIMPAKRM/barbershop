---
description: "Task list for Кабинет мастера"
---

# Tasks: Кабинет мастера

**Input**: Design documents from `/specs/001-master-cabinet/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: Test tasks are not generated because the feature specification does not explicitly request automated tests or TDD. Validation is covered by TypeScript, production build, and `quickstart.md` manual scenarios.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Every task includes an exact file path

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Create the feature-specific page/component shells without changing behavior

- [X] T001 Create the master cabinet page shell in `src/pages/MasterCabinetPage.tsx`
- [X] T002 [P] Create the unassigned bookings page shell in `src/pages/UnassignedBookingsPage.tsx`
- [X] T003 [P] Create the master cabinet component folder and an initial `ScheduleDayCard` shell in `src/components/master-cabinet/ScheduleDayCard.tsx`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared types, storage behavior, assignment semantics, and date helpers required by all user stories

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T004 Extend booking and schedule types in `src/types/index.ts`: add `AttendanceStatus = 'unmarked' | 'arrived' | 'no_show'`, `MasterDayOff` with required `id`, `masterId`, `date`, `createdAt` and optional `reason`, optional `Booking.assignedMasterId`, `Booking.attendanceStatus`, `Booking.attendanceUpdatedAt`, plus derived `ScheduleDay` and `MasterWeekSchedule` types
- [X] T005 Update booking state in `src/context/BookingContext.tsx` so the requested master remains `masterId` (`null` = «Любой мастер») while `assignedMasterId` stores the actual master selected for a free slot; persist `assignedMasterId` on new bookings
- [X] T006 Update the slot-selection flow in `src/pages/BookingPage.tsx` and `src/components/TimeSlotGrid.tsx` so `assignedMasterId` is passed to context without replacing the client's requested `selectedMaster`
- [X] T007 Create shared week/date and booking helpers in `src/lib/masterSchedule.ts`: normalize any date to Monday, build seven `YYYY-MM-DD` days, compute `effectiveMasterId = booking.assignedMasterId ?? booking.masterId`, format time ranges, and detect booking overlap
- [X] T008 Extend `src/hooks/useBookings.ts` with a safe `updateBooking(id, updater)` operation that preserves existing records and supports updating `attendanceStatus` values `'unmarked' | 'arrived' | 'no_show'` and `attendanceUpdatedAt`
- [X] T009 Create `src/hooks/useMasterDayOffs.ts` to read/write `barbershop_master_day_offs`; missing or malformed data must fall back to `[]`, records must use `date: YYYY-MM-DD`, and duplicate `(masterId, date)` pairs must be rejected

**Checkpoint**: Foundation ready — user story implementation can now begin

---

## Phase 3: User Story 1 - Просмотр расписания мастера на неделю (Priority: P1) 🎯 MVP

**Goal**: Мастер может выбрать свой кабинет и просматривать семь дней недели с записями, обедом, выходными и навигацией по неделям

**Independent Test**: Открыть `/master`, выбрать мастера, проверить текущую неделю, перейти к следующей неделе и вернуться к текущей; записи выбранного мастера отображаются по дате и времени, а чужие не дублируются

### Implementation for User Story 1

- [X] T010 [US1] Implement `useMasterSchedule(masterId, weekStart, bookings, masters, dayOffs)` in `src/hooks/useMasterSchedule.ts` to return `MasterWeekSchedule` with Monday–Sunday days, `isToday`, `isPast`, recurring/custom day-off flags, lunch display, sorted bookings, `bookingCount`, `unmarkedCount`, and `conflictCount`
- [X] T011 [P] [US1] Implement week navigation controls in `src/components/master-cabinet/WeekNavigation.tsx` with previous week, current week, next week, and a `week=YYYY-MM-DD` query-param friendly API
- [X] T012 [P] [US1] Implement one day of the schedule in `src/components/master-cabinet/ScheduleDayCard.tsx`, including date/weekday, today/past state, lunch interval, recurring/custom day-off state, empty state, and conflict warning placeholder
- [X] T013 [P] [US1] Implement read-only booking display in `src/components/master-cabinet/BookingScheduleItem.tsx`, including time range, service name, duration, client name, client phone, and attendance badge fallback `unmarked`
- [X] T014 [P] [US1] Implement master selection cards in `src/components/master-cabinet/MasterSelector.tsx`, including links to `/master/:masterId` and a separate `/master/unassigned` entry for records where `effectiveMasterId === null`
- [X] T015 [US1] Implement master selection and weekly cabinet routes in `src/pages/MasterCabinetPage.tsx`, including `/master` selector mode, `/master/:masterId` schedule mode, invalid `masterId` handling, and invalid `week` fallback to current week
- [X] T016 [US1] Implement the read-only unassigned bookings view in `src/pages/UnassignedBookingsPage.tsx`, grouping only records where `effectiveMasterId === null` and linking back to `/master`
- [X] T017 [US1] Register `/master`, `/master/:masterId`, and `/master/unassigned` routes in `src/routes/index.tsx` and add a sidebar link to `/master` in `src/components/Sidebar.tsx`

**Checkpoint**: User Story 1 is independently usable — a master can inspect any week's schedule

---

## Phase 4: User Story 2 - Отметка посещения клиентом (Priority: P1)

**Goal**: Мастер может отметить запись как «клиент пришёл» или «клиент не пришёл», изменить отметку и сохранить её между открытиями страницы

**Independent Test**: Для записи на сегодня или прошедшую дату выбрать `Пришёл`, затем `Не пришёл`, обновить страницу и увидеть последний сохранённый статус; для будущей записи действия недоступны

### Implementation for User Story 2

- [X] T018 [P] [US2] Implement the attendance status badge in `src/components/master-cabinet/AttendanceStatusBadge.tsx` with states `unmarked`, `arrived`, `no_show` and Russian labels `не отмечено`, `пришёл`, `не пришёл`
- [X] T019 [P] [US2] Implement attendance action buttons in `src/components/master-cabinet/AttendanceControls.tsx` with `Пришёл` and `Не пришёл`, disabled for future-date bookings and exposed with accessible Russian labels
- [X] T020 [US2] Add `setAttendanceStatus(bookingId, status)` to `src/hooks/useBookings.ts`, persisting `attendanceStatus` and ISO `attendanceUpdatedAt` in the existing `barbershop_bookings` record
- [X] T021 [US2] Integrate `AttendanceStatusBadge` and `AttendanceControls` into `src/components/master-cabinet/BookingScheduleItem.tsx` and `src/components/master-cabinet/ScheduleDayCard.tsx`, applying transition rules `unmarked → arrived`, `unmarked → no_show`, `arrived → no_show`, and `no_show → arrived`
- [X] T022 [US2] Wire attendance updates into `src/pages/MasterCabinetPage.tsx` and `src/hooks/useMasterSchedule.ts` so `unmarkedCount` reflects only current/past bookings that still have status `unmarked`

**Checkpoint**: User Story 2 is independently usable — attendance can be marked, changed, and persists after refresh

---

## Phase 5: User Story 3 - Управление выходными мастера (Priority: P2)

**Goal**: Мастер видит постоянные и разовые выходные, может отметить или снять выходной для будущей даты и получает предупреждение при конфликте с активными записями

**Independent Test**: На свободную будущую дату установить выходной, обновить страницу и снять его; на дату с активной записью установка выходного блокируется с предупреждением; прошедшие даты остаются read-only

### Implementation for User Story 3

- [X] T023 [US3] Extend `src/hooks/useMasterDayOffs.ts` with `isDayOff(masterId, date)`, `addDayOff(masterId, date, reason?)`, and `removeDayOff(masterId, date)`; allow changes only for current/future `YYYY-MM-DD` dates, reject duplicate `(masterId, date)`, and block dates with bookings whose `effectiveMasterId` equals `masterId`
- [X] T024 [P] [US3] Implement day-off actions and conflict messaging in `src/components/master-cabinet/DayOffControls.tsx`, including add/remove controls for future dates and read-only state for past dates
- [X] T025 [US3] Integrate recurring `Master.dayOff`, `MasterDayOff` records, conflict detection, and `DayOffControls` into `src/components/master-cabinet/ScheduleDayCard.tsx`
- [X] T026 [US3] Surface week-level `conflictCount` and conflicting booking states in `src/pages/MasterCabinetPage.tsx` and `src/hooks/useMasterSchedule.ts` so bookings on day-off dates remain visible as conflicts
- [X] T027 [US3] Update `src/hooks/useTimeSlots.ts` and its callers so custom `MasterDayOff` dates block new booking slots exactly like recurring `Master.dayOff` days

**Checkpoint**: User Story 3 is independently usable — future day offs can be managed safely without hiding existing bookings

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Visual quality, documentation, and end-to-end verification across all stories

- [X] T028 [P] Apply the dark design rules and short hover transitions across `src/components/master-cabinet/*`, `src/pages/MasterCabinetPage.tsx`, and `src/pages/UnassignedBookingsPage.tsx`
- [X] T029 [P] Update the route table and feature description in `README.md`
- [X] T030 [P] Update `JOURNAL.md` with the implemented master cabinet changes
- [X] T031 Run typecheck, production build, and all manual scenarios from `specs/001-master-cabinet/quickstart.md`, then record the result in `specs/001-master-cabinet/checklists/requirements.md` or a new implementation note in `JOURNAL.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 Setup**: No dependencies — can start immediately
- **Phase 2 Foundational**: Depends on Phase 1 and blocks all user stories
- **Phase 3 US1**: Depends on Phase 2; delivers the MVP
- **Phase 4 US2**: Depends on Phase 2 and uses schedule/booking UI created in US1 for integration, while its storage behavior can be validated independently
- **Phase 5 US3**: Depends on Phase 2 and uses the day cards created in US1 for integration, while `useMasterDayOffs` behavior can be validated independently
- **Phase 6 Polish**: Depends on all selected user stories being complete

### User Story Dependencies

- **US1**: No dependency on US2 or US3 for the base schedule; it may initially render custom day-off flags read-only from foundational storage
- **US2**: Can be implemented after foundational booking update support, but visual integration is easiest after US1 booking cards exist
- **US3**: Can be implemented after foundational day-off storage support, but visual integration is easiest after US1 day cards exist

### Within Each User Story

- Shared types and hooks from Phase 2 must exist before story UI work
- Read-only schedule components come before attendance controls
- Schedule day cards come before day-off controls
- Storage updates must be wired before final visual/status integration

### Parallel Opportunities

- T002 and T003 can run in parallel after T001 defines the page shell direction
- T005, T006, T007, T008, and T009 touch different foundational areas and can run mostly in parallel after T004 defines shared types
- In US1, T011, T012, T013, and T014 can run in parallel after T010 defines the derived schedule model
- In US2, T018 and T019 can run in parallel before T020–T022 integration
- In Polish, T028, T029, and T030 can run in parallel

---

## Parallel Example: User Story 1

```bash
Task: "Implement week navigation controls in src/components/master-cabinet/WeekNavigation.tsx"
Task: "Implement one day of the schedule in src/components/master-cabinet/ScheduleDayCard.tsx"
Task: "Implement read-only booking display in src/components/master-cabinet/BookingScheduleItem.tsx"
Task: "Implement master selection cards in src/components/master-cabinet/MasterSelector.tsx"
```

## Parallel Example: User Story 2

```bash
Task: "Implement the attendance status badge in src/components/master-cabinet/AttendanceStatusBadge.tsx"
Task: "Implement attendance action buttons in src/components/master-cabinet/AttendanceControls.tsx"
```

## Parallel Example: User Story 3

```bash
Task: "Implement day-off actions and conflict messaging in src/components/master-cabinet/DayOffControls.tsx"
Task: "Update src/hooks/useTimeSlots.ts and its callers so custom MasterDayOff dates block new booking slots"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1
4. Stop and validate `/master`, `/master/:masterId`, week navigation, and unassigned bookings view
5. Demo the weekly master schedule as the MVP

### Incremental Delivery

1. Setup + Foundational → shared booking/day-off model ready
2. Add User Story 1 → validate weekly schedule → demo MVP
3. Add User Story 2 → validate persistent attendance statuses → demo attendance tracking
4. Add User Story 3 → validate day-off management and conflict warnings → demo full cabinet
5. Run polish and quickstart validation before final delivery

### Suggested MVP Scope

Implement only **User Story 1** first. It delivers the primary value — a readable weekly master schedule — without requiring attendance mutation or day-off editing.
