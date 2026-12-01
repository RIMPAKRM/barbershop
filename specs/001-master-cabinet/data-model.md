# Data Model: Кабинет мастера

## Existing Entities

### Service

Represents a barbershop service shown inside a booking schedule item.

| Field | Type | Notes |
|---|---|---|
| `id` | `number` | Existing service id `1–4` |
| `name` | `string` | Russian display name |
| `duration` | `number` | Minutes |
| `price` | `number` | KZT |

### Master

Represents a master selectable in the cabinet.

| Field | Type | Notes |
|---|---|---|
| `id` | `number` | Existing master id `1–3` |
| `name` | `string` | Russian display name |
| `dayOff` | `'Monday' \| null` | Existing recurring weekday day off |

## Extended Entity: Booking

Existing booking records remain in `barbershop_bookings`. For the cabinet, the booking model is extended with attendance and explicit assignment fields while preserving backward compatibility.

| Field | Type | Required | Notes |
|---|---|---:|---|
| `id` | `string` | yes | Existing UUID |
| `serviceId` | `number` | yes | Existing service reference |
| `masterId` | `number \| null` | yes | Requested master; `null` means client selected «Любой мастер» |
| `assignedMasterId` | `number \| null` | no | Actual master responsible for the booking; required for new «Любой мастер» bookings after implementation |
| `clientName` | `string` | yes | Existing client name |
| `clientPhone` | `string` | yes | Existing client phone |
| `comment` | `string` | yes | Existing optional comment, empty string by default |
| `date` | `string` | yes | `YYYY-MM-DD` |
| `time` | `string` | yes | `HH:mm` |
| `duration` | `number` | yes | Minutes |
| `price` | `number` | yes | KZT |
| `createdAt` | `string` | yes | ISO timestamp |
| `attendanceStatus` | `'unmarked' \| 'arrived' \| 'no_show'` | no | Missing value means `unmarked` |
| `attendanceUpdatedAt` | `string` | no | ISO timestamp of the latest attendance update |

### Effective Master Rule

For schedule grouping and day-off conflict checks:

```text
effectiveMasterId = booking.assignedMasterId ?? booking.masterId
```

- `effectiveMasterId === master.id` → booking belongs to that master's schedule.
- `effectiveMasterId === null` → booking is unassigned and must not be silently duplicated across masters.
- `masterId === null` preserves the fact that the client selected «Любой мастер».

## New Entity: AttendanceStatus

```text
AttendanceStatus = 'unmarked' | 'arrived' | 'no_show'
```

### State Transitions

```text
unmarked → arrived
unmarked → no_show
arrived → no_show
no_show → arrived
```

### Transition Rules

- Future-date bookings remain `unmarked`; controls are disabled.
- Current-day and past-day bookings can move between all three statuses.
- Every transition updates `attendanceUpdatedAt`.
- `unmarked` is a real display state, not an error.

## New Entity: MasterDayOff

Represents a one-off non-working date for a master. Recurring weekday days off continue to come from `Master.dayOff`.

| Field | Type | Required | Notes |
|---|---|---:|---|
| `id` | `string` | yes | UUID or equivalent local unique id |
| `masterId` | `number` | yes | Master owner |
| `date` | `string` | yes | `YYYY-MM-DD` |
| `reason` | `string` | no | Optional short label |
| `createdAt` | `string` | yes | ISO timestamp |

### Validation Rules

- `date` must be a valid `YYYY-MM-DD` date.
- `date` must be today or in the future for create/update operations; past dates are read-only.
- One active `MasterDayOff` per `(masterId, date)` pair.
- A date cannot be marked or unmarked as a day off while it has bookings whose `effectiveMasterId` equals `masterId`.
- Existing bookings on a day-off date are treated as conflicts and remain visible.

## Derived Entity: ScheduleDay

Computed view model for a day inside the weekly schedule; it is not persisted separately.

| Field | Type | Notes |
|---|---|---|
| `date` | `string` | `YYYY-MM-DD` |
| `weekdayLabel` | `string` | Short Russian weekday label |
| `isToday` | `boolean` | Whether this is the device current date |
| `isPast` | `boolean` | Whether this day is before today |
| `isRecurringDayOff` | `boolean` | From `Master.dayOff` |
| `isCustomDayOff` | `boolean` | From `MasterDayOff` |
| `isDayOff` | `boolean` | `isRecurringDayOff OR isCustomDayOff` |
| `hasLunch` | `boolean` | Standard lunch interval display |
| `bookings` | `Booking[]` | Sorted by `time` |
| `hasConflictingBookings` | `boolean` | `isDayOff && bookings.length > 0` |

## Derived Entity: MasterWeekSchedule

Computed view model for the selected master and week.

| Field | Type | Notes |
|---|---|---|
| `masterId` | `number` | Selected master |
| `weekStart` | `string` | Monday `YYYY-MM-DD` |
| `weekEnd` | `string` | Sunday `YYYY-MM-DD` |
| `days` | `ScheduleDay[7]` | Monday through Sunday |
| `bookingCount` | `number` | Total bookings in the week |
| `unmarkedCount` | `number` | Past/current records without attendance status |
| `conflictCount` | `number` | Records on days off |

## Persistence Notes

- `Booking.attendanceStatus` and `Booking.attendanceUpdatedAt` are optional to preserve compatibility with existing localStorage records.
- `Booking.assignedMasterId` is optional for legacy records; new booking creation should fill it when the client selects «Любой мастер».
- `barbershop_master_day_offs` starts as an empty array if the key is missing or malformed.
