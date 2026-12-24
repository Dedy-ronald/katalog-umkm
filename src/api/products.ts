// src/api/product.ts
import type {
  CreateProductInput,
  Product,
  UpdateProductInput,
} from "../types/product";
import request from "./http";

export async function getProducts(): Promise<Product[]> {
  return await request<Product[]>({
    method: "GET",
    url: "/products",
  });
}

export async function createProduct(
  input: CreateProductInput,
): Promise<Product> {
  return await request<Product>({
    method: "POST",
    url: "/products",
    data: {
      ...input,
      created_at: new Date().toISOString(),
      id: Math.floor(Math.random() * 99999),
    },
  });
}

export async function updateProduct(
  id: number,
  data: UpdateProductInput,
): Promise<Product> {
  return await request<Product>({
    method: "PATCH",
    url: `/products/${id}`,
    data,
  });
}

export async function deleteProduct(id: number): Promise<void> {
  return await request<void>({
    method: "DELETE",
    url: `/products/${id}`,
  });
}

// Mengambil detail satu produk berdasarkan ID
export async function getProduct(id: number): Promise<Product> {
  return await request<Product>({
    method: "GET",
    url: `/products/${id}`,
  });
}