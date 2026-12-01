# UI Contract: Кабинет мастера

## Routes

### `/master`

Master selection entry point.

**Required content**:

- Short title explaining that this is the master cabinet.
- List of existing masters.
- Optional `unassigned` entry for legacy bookings without `assignedMasterId`/`masterId`.
- Each master entry must lead to `/master/:masterId`.

### `/master/:masterId`

Weekly schedule for one master.

**Route params**:

| Param | Type | Rules |
|---|---|---|
| `masterId` | `number` | Must match an existing master id; invalid ids show a not-found state |

**Query params**:

| Param | Type | Default | Rules |
|---|---|---|---|
| `week` | `YYYY-MM-DD` | Current week | The date is normalized to the Monday of its week |

### `/master/unassigned`

Read-only list of records whose `effectiveMasterId` is `null`.

**Purpose**: Prevent older «Любой мастер» bookings from disappearing. This view does not count as a master's personal schedule.

## Page States

### Loaded

- Week navigation is visible: previous week, current week, next week.
- Seven day sections are visible from Monday to Sunday.
- Each day shows:
  - date and weekday;
  - day-off state if applicable;
  - lunch interval if applicable;
  - booking cards sorted by start time;
  - attendance controls for eligible bookings;
  - day-off controls for future dates.

### Empty

- A day with no bookings shows a short empty state.
- A week with no bookings still shows all seven days and their working constraints.
- The master selector shows a short empty state only if no masters exist.

### Invalid

- Unknown `masterId` shows a friendly not-found state and a link back to `/master`.
- Invalid `week` falls back to the current week.

### Conflicting day off

If a future date has active bookings for the selected `effectiveMasterId`:

- the day-off toggle/action is disabled or blocked;
- a short warning explains that existing bookings must be moved or cancelled first;
- the bookings remain visible.

## Attendance Controls

For each booking card:

- `unmarked` is displayed when no attendance status exists.
- `Пришёл` and `Не пришёл` actions are available for current-day and past-day bookings.
- Both actions are disabled for future-day bookings.
- Selecting a status updates the card immediately and persists the result.

## Visual Requirements

- Dark near-black background with white primary text.
- Red accents for CTA/destructive/no-show states.
- Amber/yellow accents for selected, important, or arrived indicators.
- Hover states on all interactive cards, buttons, links, and controls.
- Short transitions around 150–300 ms.
- Limited text per card; no long instructional blocks.

## Accessibility Requirements

- Attendance controls expose clear Russian labels.
- Day-off controls expose whether the day is currently working or non-working.
- Week navigation buttons have accessible labels.
- Color is not the only indicator: each state also has a text or icon label.
