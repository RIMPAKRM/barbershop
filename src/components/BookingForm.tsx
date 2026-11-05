import { useState, useCallback } from 'react';
import { bookingFormSchema, type BookingFormValues } from '@/lib/validation';

interface BookingFormProps {
  onSubmit: (values: BookingFormValues) => void;
  canSubmit: boolean;
  submitting: boolean;
}

export function BookingForm({ onSubmit, canSubmit, submitting }: BookingFormProps): JSX.Element {
  const [formData, setFormData] = useState<BookingFormValues>({ clientName: '', clientPhone: '', comment: '' });
  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormValues, string>>>({});

  const handleChange = useCallback(
    (key: keyof BookingFormValues, value: string) => {
      setFormData((prev) => ({ ...prev, [key]: value }));
      if (errors[key]) {
        setErrors((prev: Partial<Record<keyof BookingFormValues, string>>) => ({
          ...prev,
          [key]: undefined,
        }));
      }
    },
    [errors],
  );

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const result = bookingFormSchema.safeParse(formData);
      if (!result.success) {
        const fieldErrors: Partial<Record<keyof BookingFormValues, string>> = {};
        for (const issue of result.error.issues) {
          const field = issue.path[0] as keyof BookingFormValues;
          fieldErrors[field] = issue.message;
        }
        setErrors(fieldErrors);
        return;
      }
      onSubmit(formData);
    },
    [formData, onSubmit],
  );

  return (
    <section className="space-y-4 animate-fade-in">
      <h2 className="text-lg font-semibold text-gray-900">4. Ваши данные</h2>
      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Имя <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            autoComplete="name"
            value={formData.clientName}
            onChange={(e) => handleChange('clientName', e.target.value)}
            className={`w-full px-3 py-2 rounded-lg border ${
              errors.clientName ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-amber-500 focus:ring-amber-500'
            } focus:outline-none focus:ring-1 transition-colors`}
            placeholder="Иван Иванов"
          />
          {errors.clientName && (
            <p className="mt-1 text-xs text-red-600">{errors.clientName}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Телефон <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            autoComplete="tel"
            value={formData.clientPhone}
            onChange={(e) => handleChange('clientPhone', e.target.value)}
            className={`w-full px-3 py-2 rounded-lg border ${
              errors.clientPhone ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-amber-500 focus:ring-amber-500'
            } focus:outline-none focus:ring-1 transition-colors`}
            placeholder="+7 700 123 4567"
            maxLength={12}
          />
          <p className="mt-1 text-xs text-gray-500">Формат: +7XXXXXXXXXX (10 цифр после +7)</p>
          {errors.clientPhone && (
            <p className="mt-1 text-xs text-red-600">{errors.clientPhone}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Комментарий
          </label>
          <textarea
            value={formData.comment}
            onChange={(e) => handleChange('comment', e.target.value)}
            rows={3}
            className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:border-amber-500 focus:ring-amber-500 focus:outline-none focus:ring-1 transition-colors"
            placeholder="Пожелания по стрижке..."
          />
        </div>

        <button
          type="submit"
          disabled={!canSubmit || submitting}
          className={`w-full py-3 rounded-lg font-semibold text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
            canSubmit
              ? 'bg-amber-600 hover:bg-amber-700 shadow-md'
              : 'bg-gray-300 text-gray-500'
          }`}
        >
          {submitting ? 'Оформляем запись...' : 'Записаться'}
        </button>
      </form>
    </section>
  );
}
