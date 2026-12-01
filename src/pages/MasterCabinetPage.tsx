import { useCallback, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { AttendanceStatus } from '@/types';
import { masters, services } from '@/data';
import { useBookings } from '@/hooks/useBookings';
import { useMasterDayOffs } from '@/hooks/useMasterDayOffs';
import { useMasterSchedule } from '@/hooks/useMasterSchedule';
import { getEffectiveMasterId, normalizeToWeekStart } from '@/lib/masterSchedule';
import { MasterSelector } from '@/components/master-cabinet/MasterSelector';
import { ScheduleDayCard } from '@/components/master-cabinet/ScheduleDayCard';
import { WeekNavigation } from '@/components/master-cabinet/WeekNavigation';

export function MasterCabinetPage(): JSX.Element {
  const { masterId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const { allBookings, setAttendanceStatus } = useBookings(null);
  const { dayOffs, addDayOff, removeDayOff } = useMasterDayOffs(allBookings);
  const [dayOffMessages, setDayOffMessages] = useState<Record<string, string>>({});

  const numericMasterId = masterId ? Number(masterId) : null;
  const master = numericMasterId
    ? masters.find((item) => item.id === numericMasterId)
    : undefined;
  const week = normalizeToWeekStart(searchParams.get('week') ?? new Date());
  const schedule = useMasterSchedule(numericMasterId ?? -1, week, allBookings, masters, dayOffs);

  const unassignedCount = useMemo(
    () => allBookings.filter((booking) => getEffectiveMasterId(booking) === null).length,
    [allBookings],
  );

  const handleWeekChange = useCallback(
    (nextWeek: string) => {
      setSearchParams({ week: nextWeek });
    },
    [setSearchParams],
  );

  const handleAttendanceChange = useCallback(
    (bookingId: string, status: AttendanceStatus) => {
      setAttendanceStatus(bookingId, status);
    },
    [setAttendanceStatus],
  );

  const handleToggleDayOff = useCallback(
    (date: string, isCustomDayOff: boolean) => {
      if (!numericMasterId) return;
      const result = isCustomDayOff
        ? removeDayOff(numericMasterId, date)
        : addDayOff(numericMasterId, date);
      setDayOffMessages((prev) => {
        const next = { ...prev };
        if (result.ok) {
          delete next[date];
        } else {
          next[date] = result.message ?? 'Не удалось изменить выходной.';
        }
        return next;
      });
    },
    [addDayOff, numericMasterId, removeDayOff],
  );

  if (!masterId) {
    return (
      <div className="min-h-[calc(100vh-3rem)] bg-gray-950 px-4 py-8 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl space-y-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-300">
              Кабинет мастера
            </p>
            <h1 className="mt-3 text-3xl font-black sm:text-4xl">Выберите мастера</h1>
            <p className="mt-3 max-w-2xl text-sm text-gray-400">
              Откройте личное расписание, чтобы проверить записи, посещаемость и выходные.
            </p>
          </div>
          <MasterSelector masters={masters} unassignedCount={unassignedCount} />
        </div>
      </div>
    );
  }

  if (!master || !schedule) {
    return (
      <div className="min-h-[calc(100vh-3rem)] bg-gray-950 px-4 py-8 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-2xl border border-red-400/30 bg-red-500/10 p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-red-300">Не найдено</p>
          <h1 className="mt-3 text-3xl font-black">Такого мастера нет</h1>
          <Link
            to="/master"
            className="mt-6 inline-flex rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-400"
          >
            К выбору мастера
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-3rem)] bg-gray-950 px-4 py-8 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Link
              to="/master"
              className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-300 transition-colors hover:text-amber-200"
            >
              ← Кабинет мастера
            </Link>
            <h1 className="mt-3 text-3xl font-black sm:text-4xl">{master.name}</h1>
            <p className="mt-2 text-sm text-gray-400">
              Записей на неделе: {schedule.bookingCount}
              {schedule.unmarkedCount > 0 && ` · без отметки: ${schedule.unmarkedCount}`}
              {schedule.conflictCount > 0 && ` · конфликтов: ${schedule.conflictCount}`}
            </p>
          </div>
          <Link
            to="/booking"
            className="inline-flex w-fit rounded-lg bg-red-500 px-4 py-2 text-sm font-bold text-white transition-all duration-200 hover:bg-red-400 hover:shadow-lg hover:shadow-red-500/20"
          >
            Записать клиента
          </Link>
        </div>

        <WeekNavigation
          weekStart={schedule.weekStart}
          weekEnd={schedule.weekEnd}
          onWeekChange={handleWeekChange}
        />

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-7">
          {schedule.days.map((day) => (
            <ScheduleDayCard
              key={day.date}
              day={day}
              services={services}
              dayOffMessage={dayOffMessages[day.date]}
              onAttendanceChange={handleAttendanceChange}
              onToggleDayOff={() => handleToggleDayOff(day.date, day.isCustomDayOff)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
