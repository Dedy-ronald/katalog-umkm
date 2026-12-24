import type { CreateMerchantInput, Merchant } from '../types/merchant';
import { fetchJson } from './http';

export interface UpdateMerchantInput {
  name?: string;
  city?: string;
  address?: string;
  phone?: string;
  min_order?: number;
  is_open?: boolean;
  promo_text?: string | null;
}

export function getMerchants(): Promise<Merchant[]> {
  return fetchJson<Merchant[]>('/merchants');
}

export function createMerchant(input: CreateMerchantInput): Promise<Merchant> {
  return fetchJson<Merchant>('/merchants', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(input),
  });
}

export function updateMerchant(
  id: number,
  input: UpdateMerchantInput,
): Promise<Merchant> {
  return fetchJson<Merchant>(`/merchants/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(input),
  });
}

export function deleteMerchant(id: number): Promise<void> {
  return fetchJson<void>(`/merchants/${id}`, {
    method: 'DELETE',
  });
}