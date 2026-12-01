# Quickstart: Кабинет мастера

## Prerequisites

- Node.js and npm installed.
- Project dependencies installed:

```bash
npm install
```

## Run validation

### Type check and production build

```bash
npx tsc --noEmit
npm run build
```

Expected result: both commands finish without errors.

### Start the app

```bash
npm run dev
```

Expected result: Vite dev server is available at `http://127.0.0.1:5173/` or the port printed in the terminal.

## Manual end-to-end scenarios

### 1. Open master cabinet

1. Open `http://127.0.0.1:5173/master`.
2. Verify that all existing masters are listed.
3. Open a master cabinet.

Expected result: `/master/:masterId` shows a seven-day schedule for the selected master.

### 2. Navigate weeks

1. In the master cabinet, open the next week.
2. Return to the current week.
3. Refresh the page while a non-current `week` query param is selected.

Expected result: the schedule switches by whole weeks, starts on Monday, and keeps the selected week after refresh.

### 3. Create and view a booking

1. Create a booking through the existing `/booking` flow for a specific master on a future date.
2. Open `/master/:masterId?week=<booking week>`.
3. Find the created booking in the matching day.

Expected result: the booking shows time range, service, client name, phone and `не отмечено` attendance state.

### 4. Mark attendance

1. Create or use a booking dated today for the selected master.
2. Open the master cabinet for the current week.
3. Mark the booking as `Пришёл`.
4. Change the status to `Не пришёл`.
5. Refresh the page.

Expected result: each change appears immediately and remains after refresh.

### 5. Prevent future attendance marks

1. Find a booking dated in the future.
2. Open its attendance controls.

Expected result: attendance actions are disabled and the booking remains `не отмечено`.

### 6. Add and remove a day off

1. Select a future date with no bookings for the master.
2. Mark it as a day off.
3. Refresh the page.
4. Remove the day off.

Expected result: the date is visually marked as non-working after save and returns to working state after removal.

### 7. Day-off conflict

1. Create a booking for the selected master on a future date.
2. Try to mark that date as a day off.

Expected result: the action is blocked with a short conflict warning, and the booking remains visible.

### 8. Unassigned bookings

1. Create a booking with `Любой мастер`.
2. Open the master selector.

Expected result:

- new booking has an actual assigned master and appears in that master's schedule;
- older records without `assignedMasterId`/`masterId` are visible only in the `unassigned` view, not duplicated under each master.

### 9. Design validation

1. Open the cabinet on desktop and mobile widths.
2. Check hover states on master cards, week controls, booking actions, and day-off controls.

Expected result: dark theme is preserved, interactive elements have short hover animations, and no horizontal scrolling appears on mobile.

## Related artifacts

- Data model: [data-model.md](./data-model.md)
- UI contract: [contracts/master-cabinet-ui.md](./contracts/master-cabinet-ui.md)
- Storage contract: [contracts/local-storage.md](./contracts/local-storage.md)
