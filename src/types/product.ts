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