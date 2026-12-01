# Storage Contract: Кабинет мастера

The feature is client-only and uses browser `localStorage`.

## Existing Key: `barbershop_bookings`

Stores an array of `Booking` records.

### Compatibility

Older records may not contain the new fields below:

- `assignedMasterId`
- `attendanceStatus`
- `attendanceUpdatedAt`

Readers must treat missing values as:

```text
assignedMasterId = null
attendanceStatus = 'unmarked'
attendanceUpdatedAt = undefined
```

### Record Shape

```ts
type AttendanceStatus = 'unmarked' | 'arrived' | 'no_show';

interface StoredBooking {
  id: string;
  serviceId: number;
  masterId: number | null;
  assignedMasterId?: number | null;
  clientName: string;
  clientPhone: string;
  comment: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  duration: number;
  price: number;
  createdAt: string; // ISO
  attendanceStatus?: AttendanceStatus;
  attendanceUpdatedAt?: string; // ISO
}
```

### Effective Master

```ts
const effectiveMasterId = booking.assignedMasterId ?? booking.masterId;
```

- Records with a matching `effectiveMasterId` belong to that master's schedule.
- Records with `effectiveMasterId === null` are unassigned and are shown only in the unassigned view.

## New Key: `barbershop_master_day_offs`

Stores an array of one-off day-off records.

```ts
interface StoredMasterDayOff {
  id: string;
  masterId: number;
  date: string; // YYYY-MM-DD
  reason?: string;
  createdAt: string; // ISO
}
```

### Rules

- Missing or malformed key → empty array.
- Duplicate `(masterId, date)` pairs are not allowed.
- Past dates are read-only.
- Dates with bookings for the same `effectiveMasterId` cannot be toggled until the conflict is resolved.

## Recurring Day Off Source

Recurring weekday days off remain in `src/data/masters.json`:

```ts
interface Master {
  id: number;
  name: string;
  dayOff: 'Monday' | null;
}
```

A day is considered a day off when either the recurring `dayOff` matches the weekday or a `StoredMasterDayOff` exists for the date.

## Error Handling

- Invalid JSON in a storage key must not crash the cabinet; fall back to the documented default.
- Storage write failures are reported as a non-blocking warning in the UI/console and should not corrupt existing records.
- Only bookings belonging to the selected `effectiveMasterId` are mutated for attendance or day-off checks.
