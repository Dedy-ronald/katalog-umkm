// src/api/products.ts
import type { CreateProductInput, Product } from '../types/product'
import fetchJson from './http'

// Fungsi bersih dan terisolasi untuk mengambil daftar produk
export function getProducts(): Promise<Product[]> {
  return fetchJson<Product[]>("/products")
}

export function createProduct(input: CreateProductInput): Promise<Product> {
  return fetchJson<Product>('/products', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    // created_at diisi sementara di sisi klien (di Bulan 4 backend yang akan mengisinya)
    body: JSON.stringify({ ...input, created_at: new Date().toISOString() }),
  })
}