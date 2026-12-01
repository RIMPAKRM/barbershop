import { useCallback, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { parseISO, format } from 'date-fns';
import { ru } from 'date-fns/locale';
import { useBooking } from '@/context/BookingContext';
import { useTimeSlots } from '@/hooks/useTimeSlots';
import { useMasterDayOffs } from '@/hooks/useMasterDayOffs';
import { Service, Master } from '@/types';
import { SelectionStep } from '@/components/SelectionStep';
import { DatePicker } from '@/components/DatePicker';
import { TimeSlotGrid } from '@/components/TimeSlotGrid';
import { BookingForm } from '@/components/BookingForm';
import { ConfirmationScreen } from '@/components/ConfirmationScreen';
import { masters, services } from '@/data';

export function BookingPage(): JSX.Element {
  const {
    step,
    selectedService,
    selectedMaster,
    assignedMasterId,
    selectedDate,
    selectedTime,
    setStep,
    setSelectedService,
    setSelectedMaster,
    setSelectedDateTime,
    setClientInfo,
    bookings,
  } = useBooking();
  const { dayOffs } = useMasterDayOffs(bookings);
  const [searchParams] = useSearchParams();
  const appliedServiceRef = useRef<number | null>(null);
  const duration = selectedService?.duration ?? 0;
  const assignedMaster = selectedMaster ?? masters.find((master) => master.id === assignedMasterId) ?? null;

  useEffect(() => {
    const serviceParam = searchParams.get('service');
    const serviceId = serviceParam ? Number(serviceParam) : null;

    if (!serviceId) {
      appliedServiceRef.current = null;
      return;
    }
    if (appliedServiceRef.current === serviceId) return;

    const service = services.find((item) => item.id === serviceId);
    if (!service) return;

    if (selectedService?.id !== service.id) {
      setSelectedService(service);
      setSelectedMaster(null);
    }
    appliedServiceRef.current = serviceId;
  }, [searchParams, selectedService, setSelectedService, setSelectedMaster]);

  const { slots } = useTimeSlots({
    masterId: selectedMaster?.id ?? null,
    date: selectedDate ?? '',
    duration,
    masters,
    bookings: bookings.map((b) => ({
      masterId: b.masterId,
      assignedMasterId: b.assignedMasterId,
      date: b.date,
      time: b.time,
      duration: b.duration,
    })),
    dayOffs,
  });

  const handleServiceSelect = useCallback((service: Service) => {
    setSelectedService(service);
    setSelectedMaster(null);
  }, [setSelectedService, setSelectedMaster]);

  const handleMasterSelect = useCallback((master: Master | null) => {
    setSelectedMaster(master);
  }, [setSelectedMaster]);

  const handleDateSelect = useCallback((date: string) => {
    setSelectedDateTime(date, '', null);
  }, [setSelectedDateTime]);

  const handleSlotSelect = useCallback(
    (time: string, slotAssignedMasterId: number | null) => {
      setSelectedDateTime(selectedDate ?? '', time, slotAssignedMasterId);
      setStep('form');
    },
    [selectedDate, setSelectedDateTime, setStep],
  );

  const handleFormSubmit = useCallback(
    (values: { clientName: string; clientPhone: string; comment: string }) => {
      setClientInfo(values);
      setStep('confirmation');
    },
    [setClientInfo, setStep],
  );

  const canSelectNext = !!selectedService;
  const hasDateTime = !!selectedDate && !!selectedTime;

  const confirmedId = new URLSearchParams(
    typeof window !== 'undefined' ? window.location.search : '',
  ).get('confirmed');

  return (
    <div className="space-y-6">
      {confirmedId && (
        <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg text-sm">
          Запись оформлена! Номер записи: {confirmedId.slice(0, 6)}. Вы перешли в «Мои записи».
        </div>
      )}

      {step === 'select' && (
        <SelectionStep
          service={selectedService}
          master={selectedMaster}
          onServiceSelect={handleServiceSelect}
          onMasterSelect={handleMasterSelect}
          onNext={() => setStep('datetime')}
          canNext={canSelectNext}
        />
      )}

      {step === 'datetime' && (
        <>
          <DatePicker selectedDate={selectedDate} onDateSelect={handleDateSelect} />
          <TimeSlotGrid
            slots={slots}
            date={selectedDate ?? null}
            onSlotSelect={handleSlotSelect}
          />
          <div className="flex justify-between pt-3">
            <button
              type="button"
              onClick={() => setStep('select')}
              className="text-sm text-gray-600 hover:text-gray-900 underline"
            >
              К выбору услуги и мастера
            </button>
            <button
              type="button"
              disabled={!hasDateTime}
              onClick={() => setStep('form')}
              className={`px-4 py-2 rounded-lg font-semibold text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                hasDateTime
                  ? 'bg-amber-600 hover:bg-amber-700'
                  : 'bg-gray-300 text-gray-500'
              }`}
            >
              К вводу данных
            </button>
          </div>
        </>
      )}

      {step === 'form' && (
        <>
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
            <span className="font-medium">{selectedService?.name}</span>
            <span>·</span>
            <span>{assignedMaster?.name ?? 'Любой мастер'}</span>
            <span>·</span>
            <span>
              {selectedDate
                ? format(parseISO(selectedDate), 'dd MMMM yyyy', { locale: ru })
                : ''}
            </span>
            <span>·</span>
            <span className="font-medium">{selectedTime}</span>
          </div>
          <BookingForm
            onSubmit={handleFormSubmit}
            canSubmit={Boolean(selectedService && selectedDate && selectedTime)}
            submitting={false}
          />
          <div className="flex justify-end pt-3">
            <button
              type="button"
              onClick={() => setStep('datetime')}
              className="text-sm text-gray-600 hover:text-gray-900 underline"
            >
              Изменить дату/время
            </button>
          </div>
        </>
      )}

      {step === 'confirmation' && selectedService && selectedDate && selectedTime && (
        <ConfirmationScreen
          service={selectedService}
          master={assignedMaster}
          date={selectedDate}
          time={selectedTime}
          onBack={() => setStep('form')}
        />
      )}
    </div>
  );
}
