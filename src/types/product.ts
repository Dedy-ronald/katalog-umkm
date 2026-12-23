// src/types/product.ts
export type ProductStatus = "active" | "draft";

export interface Product {
  sku: string;
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  status: ProductStatus;
  merchant_name: string;
  category_id: number;
  created_at: string;
}

export type CreateProductInput = Omit<Product, "id" | "created_at">;

export type UpdateProductInput = Partial<Product>;

// export interface UpdateProductInput {
//   sku?: string;
//   name?: string;
//   description?: string;
//   price?: number;
//   stock?: number;
//   status?: ProductStatus;
//   merchant_name?: string;
//   category_id?: number;
// }

// export interface CreateProductInput {
//   sku: string;
//   name: string;
//   description: string;
//   price: number;
//   stock: number;
//   status: ProductStatus;
//   category_id: number;
//   merchant_name: string;
// } 

