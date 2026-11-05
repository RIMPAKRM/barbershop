import { z } from 'zod';

export const bookingFormSchema = z.object({
  clientName: z
    .string()
    .min(2, 'Имя должно содержать минимум 2 символа')
    .max(100, 'Имя слишком длинное'),
  clientPhone: z
    .string()
    .regex(/^\+7\d{10}$/, 'Неверный формат телефона (+7XXXXXXXXXX)'),
  comment: z.string().max(500, 'Комментарий слишком длинный').default(''),
});

export type BookingFormValues = z.infer<typeof bookingFormSchema>;

export const PHONE_REGEX = /^\+7\d{10}$/;
