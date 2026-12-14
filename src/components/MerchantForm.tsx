import { useState, type ChangeEvent, type SyntheticEvent } from 'react';
import type { Merchant, MerchantFormValues } from '../types/merchant';
import { MerchantCard } from './MerchantCard';

interface MerchantFormProps {
  onSubmitMerchant: (merchant: Omit<Merchant, 'id'>) => void;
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

export function MerchantForm({ onSubmitMerchant }: MerchantFormProps) {
  const [formValues, setFormValues] =
    useState<MerchantFormValues>(INITIAL_FORM_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});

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

  const handleSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
  event.preventDefault();

    const nextErrors = validateForm(formValues);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const validMinOrder = parseValidMinOrder(formValues.min_order) ?? 0;
    const trimmedPromo = formValues.promo_text.trim();

    const newMerchantPayload: Omit<Merchant, 'id'> = {
      name: formValues.name.trim(),
      city: formValues.city.trim(),
      tier: formValues.tier,
      min_order: validMinOrder,
      rating: 0,
      is_open: true,
      ...(trimmedPromo !== '' ? { promo_text: trimmedPromo } : {}),
    };

    onSubmitMerchant(newMerchantPayload);
    setFormValues(INITIAL_FORM_VALUES);
    setErrors({});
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

        <button type="submit">Daftar Mitra</button>
      </form>

      <div className="merchant-preview">
        <h3>Pratinjau Kartu Mitra</h3>
        <MerchantCard merchant={previewMerchant} />
      </div>
    </section>
  );
}