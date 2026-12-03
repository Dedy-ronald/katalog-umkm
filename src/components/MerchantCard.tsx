import type { Merchant, MerchantTier } from '../types/merchant';
import { formatMinOrder } from '../utils/merchantFormat';
import { StatusBadge } from './StatusBadge';

interface MerchantCardProps {
  merchant: Merchant;
}

const tierConfig: Record<
  MerchantTier,
  { label: string; variant: 'success' | 'warning' | 'neutral' }
> = {
  verified: { label: 'Verified', variant: 'success' },
  unggulan: { label: 'Unggulan', variant: 'warning' },
  reguler: { label: 'Reguler', variant: 'neutral' },
};

export function MerchantCard({ merchant }: MerchantCardProps) {
  const currentTier = tierConfig[merchant.tier];

  return (
    <article
      className={`merchant-card ${!merchant.is_open ? 'merchant-closed' : ''}`}
    >
      <div className="merchant-card-header">
        <StatusBadge
          label={merchant.is_open ? 'Buka' : 'Tutup'}
          variant={merchant.is_open ? 'success' : 'danger'}
        />
        <StatusBadge label={currentTier.label} variant={currentTier.variant} />
      </div>

      <h3 className="merchant-name">{merchant.name}</h3>
      <p className="merchant-city">{merchant.city}</p>

      <div className="merchant-meta">
        <span className="merchant-rating">⭐ {merchant.rating.toFixed(1)}</span>
        <span className="merchant-min-order">
          {formatMinOrder(merchant.min_order)}
        </span>
      </div>

      {merchant.promo_text && (
        <div className="promo-box">
          🎉 {merchant.promo_text}
        </div>
      )}
    </article>
  );
}
