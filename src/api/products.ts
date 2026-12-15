// src/api/products.ts
import type { CreateProductInput, Product } from '../types/product'
import { fetchJson } from './http'
import request from './http'

// Tipe data input pembaruan produk (semua kolom opsional)
export type UpdateProductInput = Partial<CreateProductInput>

export function getProducts(): Promise<Product[]> {
  return fetchJson<Product[]>('/products')
}

export function createProduct(input: CreateProductInput): Promise<Product> {
  return fetchJson<Product>('/products', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...input, created_at: new Date().toISOString() }),
  })
}

// TODO 1: Implementasikan updateProduct dengan metode 'PATCH'
export function updateProduct(id: number, input: UpdateProductInput): Promise<Product> {
  return fetchJson<Product>(`/products/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })
}

// TODO 2: Implementasikan deleteProduct dengan metode 'DELETE'
export function deleteProduct(id: number): Promise<void> {
  return fetchJson<void>(`/products/${id}`, {
    method: 'DELETE',
  })
}

export default async function getProduct(): Promise<Product[]>{
  return await request<Product[]>({
    method: "GET",
    url: "/products",
  });
}

export async function createProduct2(
  input: CreateProductInput,
): Promise<Product> {
  return await request<Product>({
    method: "POST",
    url: "/products",
    data: {
      ...input,
      created_at: new Date().toISOString(),
      id: Math.floor(Math.random() * 99999),
    }
  });
}