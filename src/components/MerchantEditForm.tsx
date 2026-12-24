import { useState } from 'react';
import type { FormEvent } from 'react';
import type { UpdateMerchantInput } from '../api/merchants';
import type { Merchant } from '../types/merchant';

interface MerchantEditFormProps {
  merchant: Merchant;
  onSave: (input: UpdateMerchantInput) => Promise<void>;
  onCancel: () => void;
}

export function MerchantEditForm({
  merchant,
  onSave,
  onCancel,
}: MerchantEditFormProps) {
  const [name, setName] = useState<string>(merchant.name);
  const [city, setCity] = useState<string>(merchant.city);
  const [minOrder, setMinOrder] = useState<string>(String(merchant.min_order));
  const [isOpen, setIsOpen] = useState<boolean>(merchant.is_open);
  const [promoText, setPromoText] = useState<string>(merchant.promo_text ?? '');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    const trimmedPromo = promoText.trim();

    try {
      await onSave({
        name: name.trim(),
        city: city.trim(),
        min_order: Number(minOrder),
        is_open: isOpen,
        promo_text: trimmedPromo ? trimmedPromo : null,
      });
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'Gagal menyimpan perubahan.'
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="merchant-edit-form" onSubmit={handleSubmit}>
      <h4>Edit Data Mitra</h4>

      <div>
        <label>
          Nama Mitra:
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </label>
      </div>

      <div>
        <label>
          Kota:
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            required
          />
        </label>
      </div>

      <div>
        <label>
          Minimal Order (Rp):
          <input
            type="number"
            min="0"
            value={minOrder}
            onChange={(e) => setMinOrder(e.target.value)}
            required
          />
        </label>
      </div>

      <div>
        <label>
          <input
            type="checkbox"
            checked={isOpen}
            onChange={(e) => setIsOpen(e.target.checked)}
          />
          Sedang Buka
        </label>
      </div>

      <div>
        <label>
          Teks Promo (opsional):
          <input
            type="text"
            value={promoText}
            onChange={(e) => setPromoText(e.target.value)}
            placeholder="Contoh: Gratis ongkir min. 50rb"
          />
        </label>
      </div>

      {errorMessage && (
        <p role="alert" className="error-text">
          {errorMessage}
        </p>
      )}

      <div className="merchant-edit-actions">
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Menyimpan...' : 'Simpan'}
        </button>
        <button type="button" onClick={onCancel} disabled={isSubmitting}>
          Batal
        </button>
      </div>
    </form>
  );
}