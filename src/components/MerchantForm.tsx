import { useState, type ChangeEvent, type SyntheticEvent } from 'react';
import type {
  CreateMerchantInput,
  Merchant,
  MerchantFormValues,
} from '../types/merchant';
import { MerchantCard } from './MerchantCard';

interface MerchantFormProps {
  onSubmit: (input: CreateMerchantInput) => Promise<void>;
}

type FormErrors = Partial<Record<keyof MerchantFormValues, string>>;

const INITIAL_FORM_VALUES: MerchantFormValues = {
  name: '',
  city: '',
  tier: 'reguler',
  min_order: '',
  promo_text: '',
  agree: false,
};

function parseValidMinOrder(rawMinOrder: string): number | null {
  const trimmed = rawMinOrder.trim();
  if (trimmed === '') return null;

  const parsed = Number(trimmed);
  if (Number.isNaN(parsed) || !Number.isFinite(parsed) || parsed < 0) {
    return null;
  }

  return parsed;
}

function toInput(values: MerchantFormValues): CreateMerchantInput {
  const validMinOrder = parseValidMinOrder(values.min_order) ?? 0;
  const trimmedPromo = values.promo_text.trim();

  return {
    name: values.name.trim(),
    city: values.city.trim(),
    tier: values.tier,
    min_order: validMinOrder,
    is_open: true,
    rating: 0,
    ...(trimmedPromo !== '' ? { promo_text: trimmedPromo } : {}),
  };
}

export function MerchantForm({ onSubmit }: MerchantFormProps) {
  const [formValues, setFormValues] =
    useState<MerchantFormValues>(INITIAL_FORM_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const target = event.target;
    const fieldName = target.name as keyof MerchantFormValues;

    if (target instanceof HTMLInputElement && target.type === 'checkbox') {
      setFormValues((prev) => ({
        ...prev,
        [fieldName]: target.checked,
      }));
      return;
    }

    setFormValues((prev) => ({
      ...prev,
      [fieldName]: target.value,
    }));
  };

  const validateForm = (values: MerchantFormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (values.name.trim() === '') {
      nextErrors.name = 'Nama toko wajib diisi.';
    }

    if (values.city.trim() === '') {
      nextErrors.city = 'Kota wajib diisi.';
    }

    const parsedMinOrder = parseValidMinOrder(values.min_order);
    if (parsedMinOrder === null) {
      nextErrors.min_order = 'Minimal order harus berupa angka 0 atau lebih.';
    }

    if (!values.agree) {
      nextErrors.agree = 'Kamu harus menyetujui syarat kemitraan.';
    }

    return nextErrors;
  };

  const handleSubmit = async (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    const nextErrors = validateForm(formValues);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = toInput(formValues);
      await onSubmit(payload);
      setFormValues(INITIAL_FORM_VALUES);
      setErrors({});
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Gagal mendaftarkan mitra baru.';
      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const previewMinOrder = parseValidMinOrder(formValues.min_order) ?? 0;
  const trimmedPreviewPromo = formValues.promo_text.trim();

  const previewMerchant: Merchant = {
    id: 0,
    name: formValues.name.trim() !== '' ? formValues.name : '(belum diisi)',
    city: formValues.city.trim() !== '' ? formValues.city : 'Kota belum diisi',
    tier: formValues.tier,
    min_order: previewMinOrder,
    rating: 0,
    is_open: true,
    ...(trimmedPreviewPromo !== '' ? { promo_text: trimmedPreviewPromo } : {}),
  };

  return (
    <section className="merchant-form-section">
      <form className="merchant-form" onSubmit={handleSubmit} noValidate>
        <h2>Form Pendaftaran Mitra UMKM</h2>

        {submitError && (
          <p className="form-error" role="alert">
            {submitError}
          </p>
        )}

        <div className="form-field">
          <label htmlFor="merchant-name">Nama Toko</label>
          <input
            id="merchant-name"
            name="name"
            type="text"
            value={formValues.name}
            onChange={handleChange}
            className={errors.name ? 'input-invalid' : undefined}
            placeholder="Contoh: Kedai Kopi Nusantara"
          />
          {errors.name && <p className="form-error">{errors.name}</p>}
        </div>

        <div className="form-field">
          <label htmlFor="merchant-city">Kota</label>
          <input
            id="merchant-city"
            name="city"
            type="text"
            value={formValues.city}
            onChange={handleChange}
            className={errors.city ? 'input-invalid' : undefined}
            placeholder="Contoh: Yogyakarta"
          />
          {errors.city && <p className="form-error">{errors.city}</p>}
        </div>

        <div className="form-field">
          <label htmlFor="merchant-tier">Tier Kemitraan</label>
          <select
            id="merchant-tier"
            name="tier"
            value={formValues.tier}
            onChange={handleChange}
            className={errors.tier ? 'input-invalid' : undefined}
          >
            <option value="reguler">Reguler</option>
            <option value="unggulan">Unggulan</option>
            <option value="verified">Verified</option>
          </select>
          {errors.tier && <p className="form-error">{errors.tier}</p>}
        </div>

        <div className="form-field">
          <label htmlFor="merchant-min-order">Minimal Order (Rp)</label>
          <input
            id="merchant-min-order"
            name="min_order"
            type="number"
            value={formValues.min_order}
            onChange={handleChange}
            className={errors.min_order ? 'input-invalid' : undefined}
            placeholder="Contoh: 25000"
          />
          {errors.min_order && (
            <p className="form-error">{errors.min_order}</p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="merchant-promo-text">Promo (Opsional)</label>
          <textarea
            id="merchant-promo-text"
            name="promo_text"
            value={formValues.promo_text}
            onChange={handleChange}
            className={errors.promo_text ? 'input-invalid' : undefined}
            placeholder="Contoh: Gratis ongkir pembelian pertama"
          />
          {errors.promo_text && (
            <p className="form-error">{errors.promo_text}</p>
          )}
        </div>

        <div className="form-field form-checkbox-field">
          <div className="checkbox-row">
            <input
              id="merchant-agree"
              name="agree"
              type="checkbox"
              checked={formValues.agree}
              onChange={handleChange}
              className={errors.agree ? 'input-invalid' : undefined}
            />
            <label htmlFor="merchant-agree">
              Saya menyetujui syarat kemitraan
            </label>
          </div>
          {errors.agree && <p className="form-error">{errors.agree}</p>}
        </div>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Menyimpan...' : 'Daftar Mitra'}
        </button>
      </form>

      <div className="merchant-preview">
        <h3>Pratinjau Kartu Mitra</h3>
        <MerchantCard
          merchant={previewMerchant}
          isFavorite={false}
          onToggleFavorite={() => {}}
        />
      </div>
    </section>
  );
}
