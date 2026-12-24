import { useState } from 'react';
import type { FormEvent } from 'react';
import type { CreateMerchantInput, MerchantTier } from '../types/merchant';

interface MerchantCreateFormProps {
  onCreate: (input: CreateMerchantInput) => Promise<void>;
  onCancel?: () => void;
}

export function MerchantCreateForm({
  onCreate,
  onCancel,
}: MerchantCreateFormProps) {
  const [name, setName] = useState<string>('');
  const [city, setCity] = useState<string>('');
  const [minOrder, setMinOrder] = useState<string>('0');
  const [tier, setTier] = useState<MerchantTier>('reguler');
  const [isOpen, setIsOpen] = useState<boolean>(true);
  const [promoText, setPromoText] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    const trimmedPromo = promoText.trim();

    try {
      await onCreate({
        name: name.trim(),
        city: city.trim(),
        min_order: Number(minOrder),
        tier,
        is_open: isOpen,
        rating: 0,
        promo_text: trimmedPromo ? trimmedPromo : undefined,
      });

      // Reset form setelah berhasil disimpan
      setName('');
      setCity('');
      setMinOrder('0');
      setTier('reguler');
      setIsOpen(true);
      setPromoText('');
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'Gagal menambah mitra.'
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="merchant-create-form" onSubmit={handleSubmit}>
      <h2>Tambah Mitra UMKM</h2>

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
          Tier:
          <select
            value={tier}
            onChange={(e) => setTier(e.target.value as MerchantTier)}
          >
            <option value="reguler">Reguler</option>
            <option value="unggulan">Unggulan</option>
            <option value="verified">Verified</option>
          </select>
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
          />
        </label>
      </div>

      {errorMessage && <p role="alert">{errorMessage}</p>}

      <div className="merchant-create-actions">
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Menyimpan...' : 'Tambah Mitra'}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} disabled={isSubmitting}>
            Batal
          </button>
        )}
      </div>
    </form>
  );
}