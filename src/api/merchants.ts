import type { CreateMerchantInput, Merchant } from '../types/merchant';
import { fetchJson } from './http';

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
