// src/components/MerchantForm.tsx
import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import type {
  CreateMerchantInput,
  Merchant,
  MerchantFormValues,
} from '../types/merchant';
import { MerchantCard } from './MerchantCard';

const emptyValues: MerchantFormValues = {
  name: '',
  city: '',
  tier: 'reguler',
  min_order: '',
  promo_text: '',
  agree: false,
};

type FormErrors = Partial<Record<keyof MerchantFormValues, string>>;

function parseValidMinOrder(rawMinOrder: string): number | null {
  const trimmed = rawMinOrder.trim();
  if (trimmed === '') return null;

  const parsed = Number(trimmed);
  if (Number.isNaN(parsed) || !Number.isFinite(parsed) || parsed < 0) {
    return null;
  }

  return parsed;
}

// Konversi nilai string form menjadi CreateMerchantInput yang siap dikirim ke server
function toInput(values: MerchantFormValues): CreateMerchantInput {
  const trimmedPromo = values.promo_text.trim();

  return {
    name: values.name.trim(),
    city: values.city.trim(),
    tier: values.tier,
    min_order: Number(values.min_order),
    is_open: true,
    rating: 0,
    ...(trimmedPromo !== '' ? { promo_text: trimmedPromo } : {}),
  };
}

interface MerchantFormProps {
  onSubmit: (input: CreateMerchantInput) => Promise<void>;
}

export function MerchantForm({ onSubmit }: MerchantFormProps) {
  const [values, setValues] = useState<MerchantFormValues>(emptyValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  function handleChange(
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    const target = event.target;
    const fieldName = target.name as keyof MerchantFormValues;

    if (target instanceof HTMLInputElement && target.type === 'checkbox') {
      setValues((current) => ({ ...current, [fieldName]: target.checked }));
      return;
    }

    setValues((current) => ({ ...current, [fieldName]: target.value }));
  }

  function validateForm(formValues: MerchantFormValues): FormErrors {
    const nextErrors: FormErrors = {};

    if (formValues.name.trim() === '') {
      nextErrors.name = 'Nama mitra wajib diisi.';
    }

    if (formValues.city.trim() === '') {
      nextErrors.city = 'Kota wajib diisi.';
    }

    if (parseValidMinOrder(formValues.min_order) === null) {
      nextErrors.min_order = 'Minimal order harus berupa angka 0 atau lebih.';
    }

    if (!formValues.agree) {
      nextErrors.agree = 'Kamu harus menyetujui syarat kemitraan.';
    }

    return nextErrors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    const nextErrors = validateForm(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(toInput(values));
      // Reset form hanya jika berhasil
      setValues(emptyValues);
      setErrors({});
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'Terjadi kendala saat menyimpan'
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  const previewMinOrder = parseValidMinOrder(values.min_order) ?? 0;
  const trimmedPreviewPromo = values.promo_text.trim();

  const previewMerchant: Merchant = {
    id: 0,
    name: values.name.trim() !== '' ? values.name : '(belum diisi)',
    city: values.city.trim() !== '' ? values.city : 'Kota belum diisi',
    tier: values.tier,
    min_order: previewMinOrder,
    rating: 0,
    is_open: true,
    ...(trimmedPreviewPromo !== '' ? { promo_text: trimmedPreviewPromo } : {}),
  };

  return (
    <div style={{ marginBottom: '32px' }}>
      <form className="merchant-form" onSubmit={handleSubmit} noValidate>
        <h2>Daftarkan Mitra UMKM Baru</h2>

        <div>
          <label htmlFor="merchant-name">Nama Mitra:</label>
          <input
            id="merchant-name"
            name="name"
            value={values.name}
            onChange={handleChange}
            className={errors.name ? 'input-invalid' : undefined}
            placeholder="Contoh: Dapur Bu Sari"
          />
          {errors.name && <p className="form-error">{errors.name}</p>}
        </div>

        <div style={{ display: 'flex', gap: '16px' }}>
          <div style={{ flex: 1 }}>
            <label htmlFor="merchant-city">Kota / Kabupaten:</label>
            <input
              id="merchant-city"
              name="city"
              value={values.city}
              onChange={handleChange}
              className={errors.city ? 'input-invalid' : undefined}
              placeholder="Contoh: Yogyakarta"
            />
            {errors.city && <p className="form-error">{errors.city}</p>}
          </div>

          <div style={{ flex: 1 }}>
            <label htmlFor="merchant-tier">Tier Kemitraan:</label>
            <select
              id="merchant-tier"
              name="tier"
              value={values.tier}
              onChange={handleChange}
              className={errors.tier ? 'input-invalid' : undefined}
            >
              <option value="reguler">Reguler</option>
              <option value="unggulan">Unggulan</option>
              <option value="verified">Verified</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="merchant-min-order">Minimal Order (Rp):</label>
          <input
            id="merchant-min-order"
            name="min_order"
            type="number"
            min="0"
            value={values.min_order}
            onChange={handleChange}
            className={errors.min_order ? 'input-invalid' : undefined}
            placeholder="0 jika tanpa minimal order"
          />
          {errors.min_order && <p className="form-error">{errors.min_order}</p>}
        </div>

        <div>
          <label htmlFor="merchant-promo">Teks Promo (Opsional):</label>
          <textarea
            id="merchant-promo"
            name="promo_text"
            value={values.promo_text}
            onChange={handleChange}
            placeholder="Contoh: Gratis ongkir area kota"
          />
        </div>

        <div>
          <label htmlFor="merchant-agree" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <input
              id="merchant-agree"
              name="agree"
              type="checkbox"
              checked={values.agree}
              onChange={handleChange}
              className={errors.agree ? 'input-invalid' : undefined}
            />
            Saya menyetujui syarat kemitraan
          </label>
          {errors.agree && <p className="form-error">{errors.agree}</p>}
        </div>

        {errorMessage !== null && (
          <p role="alert" style={{ color: 'red' }}>
            {errorMessage}
          </p>
        )}

        <button type="submit" disabled={isSubmitting} style={{ marginTop: '12px' }}>
          {isSubmitting ? 'Menyimpan...' : 'Simpan Mitra'}
        </button>
      </form>

      <div style={{ marginTop: '20px' }}>
        <h3>Pratinjau Kartu Mitra</h3>
        <MerchantCard
          merchant={previewMerchant}
          isFavorite={false}
          onToggleFavorite={() => {}}
        />
      </div>
    </div>
  );
}
