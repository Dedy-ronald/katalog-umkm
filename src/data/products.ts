// src/data/products.ts
import type { Product } from '../types/product'

export const products: Product[] = [
    {
        id: 1,
        sku: "GCR-001",
        name: 'Keripik Tempe Original',
        description: 'Keripik tempe renyah tanpa pengawet, kemasan 250 gram.',
        price: 18000,
        stock: 120,
        status: 'active',
        category_id: 1,
        merchant_name: 'Dapur Bu Sari',
        created_at: '2026-01-12T08:00:00Z',
    },
    {
        id: 5,
        sku: "GCR-002",
        name: 'Kerudung Segi Empat Motif',
        description: 'Kerudung voal segi empat, motif bunga.',
        price: 65000,
        stock: 0, // Stok habis untuk menguji tampilan conditional rendering
        status: 'active',
        category_id: 3,
        merchant_name: 'Butik Kirana',
        created_at: '2026-02-25T09:00:00Z',
    },
    {
        id: 3,
        sku: "GCR-003",
        name: 'Brownies Kukus Cokelat',
        description: 'Brownies kukus lembut, satu loyang isi 8 potong.',
        price: 35000,
        stock: 25,
        status: 'draft',
        category_id: 1,
        merchant_name: 'Kue Mbak Rina',
        created_at: '2026-01-20T10:00:00Z',
    },
]