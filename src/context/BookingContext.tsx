import { createContext, useContext, useState, useCallback } from 'react';
import { generateUuid } from '@/lib/uuid';
import { Service, Master, Booking, BookingFormValues } from '@/types';

export interface BookingContextType {
  step: 'select' | 'datetime' | 'form' | 'confirmation';
  selectedService: Service | null;
  selectedMaster: Master | null;
  assignedMasterId: number | null;
  selectedDate: string | null;
  selectedTime: string | null;
  clientName: string;
  clientPhone: string;
  clientComment: string;
  bookings: Booking[];
  setStep: (step: BookingContextType['step']) => void;
  setSelectedService: (service: Service | null) => void;
  setSelectedMaster: (master: Master | null) => void;
  setSelectedDateTime: (date: string, time: string, assignedMasterId?: number | null) => void;
  setClientInfo: (values: BookingFormValues) => void;
  createBooking: () => Booking | null;
  cancelBooking: (id: string) => void;
  resetBooking: () => void;
  getBookingById: (id: string) => Booking | undefined;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export function BookingProvider({ children }: { children: React.ReactNode }): JSX.Element {
  const [step, setStep] = useState<'select' | 'datetime' | 'form' | 'confirmation'>('select');
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedMaster, setSelectedMasterState] = useState<Master | null>(null);
  const [assignedMasterId, setAssignedMasterId] = useState<number | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientComment, setClientComment] = useState('');

  const [bookings, setBookings] = useState<Booking[]>(() => {
    try {
      const item = window.localStorage.getItem('barbershop_bookings');
      return item ? JSON.parse(item) : [];
    } catch {
      return [];
    }
  });

  // Синхронизация с localStorage при изменении
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const saveBookings = useCallback((next: Booking[]) => {
    setBookings(next);
    try {
      window.localStorage.setItem('barbershop_bookings', JSON.stringify(next));
    } catch (error) {
      console.warn('Ошибка записи записей в localStorage:', error);
    }
  }, []);

  const setSelectedMaster = useCallback((master: Master | null) => {
    setSelectedMasterState(master);
    setAssignedMasterId(master?.id ?? null);
    setSelectedDate(null);
    setSelectedTime(null);
  }, []);

  const setSelectedDateTime = useCallback((date: string, time: string, nextAssignedMasterId: number | null = null) => {
    setSelectedDate(date);
    setSelectedTime(time);
    setAssignedMasterId(nextAssignedMasterId);
  }, []);

  const setClientInfo = useCallback((values: BookingFormValues) => {
    setClientName(values.clientName);
    setClientPhone(values.clientPhone);
    setClientComment(values.comment ?? '');
  }, []);

  const createBooking = useCallback((): Booking | null => {
    if (!selectedService || !selectedDate || !selectedTime) {
      return null;
    }

    const booking: Booking = {
      id: generateUuid(),
      serviceId: selectedService.id,
      masterId: selectedMaster?.id ?? null,
      assignedMasterId: selectedMaster?.id ?? assignedMasterId,
      clientName,
      clientPhone,
      comment: clientComment,
      date: selectedDate,
      time: selectedTime,
      duration: selectedService.duration,
      price: selectedService.price,
      createdAt: new Date().toISOString(),
    };

    saveBookings([...bookings, booking]);
    return booking;
  }, [selectedService, selectedMaster, assignedMasterId, selectedDate, selectedTime, clientName, clientPhone, clientComment, bookings, saveBookings]);

  const cancelBooking = useCallback((id: string) => {
    saveBookings(bookings.filter((b) => b.id !== id));
  }, [bookings, saveBookings]);

  const resetBooking = useCallback(() => {
    setStep('select');
    setSelectedService(null);
    setSelectedMaster(null);
    setAssignedMasterId(null);
    setSelectedDate(null);
    setSelectedTime(null);
    setClientName('');
    setClientPhone('');
    setClientComment('');
  }, []);

  const getBookingById = useCallback(
    (id: string) => bookings.find((b) => b.id === id),
    [bookings],
  );

  const value: BookingContextType = {
    step,
    selectedService,
    selectedMaster,
    assignedMasterId,
    selectedDate,
    selectedTime,
    clientName,
    clientPhone,
    clientComment,
    bookings,
    setStep,
    setSelectedService,
    setSelectedMaster,
    setSelectedDateTime,
    setClientInfo,
    createBooking,
    cancelBooking,
    resetBooking,
    getBookingById,
  };

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking(): BookingContextType {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking должен использоваться внутри BookingProvider');
  }
  return context;
}
