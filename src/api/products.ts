// src/api/products.ts

import { apiGet } from "./client";
import type { Product } from "../types/product";

export async function fetchAllProducts(): Promise<Product[]> {
  return apiGet<Product[]>("/products");
}

export async function fetchCategories(): Promise<string[]> {
  return apiGet<string[]>("/products/categories");
}

export async function fetchProductsByCategory(category: string): Promise<Product[]> {
  return apiGet<Product[]>(`/products/category/${encodeURIComponent(category)}`);
}

export async function fetchProductById(id: string): Promise<Product> {
  return apiGet<Product>(`/products/${id}`);
}
