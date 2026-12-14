import type { Merchant } from '../types/merchant' // Sesuaikan dengan lokasi file type Merchant milikmu
import { fetchJson } from './http'

export function getMerchants(): Promise<Merchant[]> {
  return fetchJson<Merchant[]>('/merchants')
}
