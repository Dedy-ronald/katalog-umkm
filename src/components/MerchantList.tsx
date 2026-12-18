import type { Merchant } from '../types/merchant';
import { MerchantCard } from './MerchantCard';

interface MerchantListProps {
  merchants: Merchant[];
  favoriteIds: number[];
  onToggleFavorite: (id: number) => void;
}

export function MerchantList({
  merchants,
  favoriteIds,
  onToggleFavorite,
}: MerchantListProps) {
  if (merchants.length === 0) {
    return (
      <p className="merchant-empty">
        Tidak ada mitra UMKM yang sesuai dengan filter.
      </p>
    );
  }

  const totalMerchants = merchants.length;
  const openMerchantsCount = merchants.filter(
    (merchant) => merchant.is_open
  ).length;

  return (
    <section className="merchant-section">
      <p className="merchant-summary">
        Menampilkan {totalMerchants} mitra ({openMerchantsCount} sedang buka)
      </p>

      <div className="merchant-list">
        {merchants.map((merchant) => (
          <MerchantCard
            key={merchant.id}
            merchant={merchant}
            isFavorite={favoriteIds.includes(merchant.id)}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>
    </section>
  );
}
