export type MerchantTier = 'reguler' | 'unggulan' | 'verified';

export interface Merchant {
  id: number;
  name: string;
  city: string;
  tier: MerchantTier;
  rating: number;
  is_open: boolean;
  min_order: number;
  promo_text?: string;
}

export interface MerchantFormValues {
  name: string;
  city: string;
  tier: MerchantTier;
  min_order: string;
  promo_text: string;
  agree: boolean;
}

export interface CreateMerchantInput {
  name: string;
  city: string;
  tier: MerchantTier;
  min_order: number;
  promo_text?: string;
  is_open: boolean;
  rating: number;
}
