export type MerchantTier = 'reguler' | 'unggulan' | 'verified' ;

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