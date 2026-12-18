export type ProductStatus = `active` | `draft`

export interface Product {
    id: number
    sku: string
    name: string
    description: string
    price: number
    stock: number
    status: ProductStatus
    merchant_name: string
    category_id: number
    created_at: string
}

// Versi Eksplisit (Mudah dibaca dan dipahami pemula):
export interface CreateProductInput {
  name: string
  description: string
  sku: string
  price: number
  stock: number
  status: ProductStatus
  category_id: number
  merchant_name: string
}