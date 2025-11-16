// src/pages/Home.tsx

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  fetchAllProducts,
  fetchCategories,
  fetchProductsByCategory,
} from "../api/products";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import ProductGrid from "../components/ProductGrid";
import type { Product } from "../types/product";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categoriesQuery = useQuery({
    queryKey: ["categories"],
    queryFn: fetchCategories,
  });

  const productsQuery = useQuery<Product[]>({
    queryKey: ["products", selectedCategory],
    queryFn: () =>
      selectedCategory === "all"
        ? fetchAllProducts()
        : fetchProductsByCategory(selectedCategory),
  });

  if (categoriesQuery.isLoading || productsQuery.isLoading) return <Loader />;

  if (categoriesQuery.isError)
    return (
      <ErrorMessage
        message={
          categoriesQuery.error instanceof Error
            ? categoriesQuery.error.message
            : "Failed to load categories."
        }
      />
    );

  if (productsQuery.isError)
    return (
      <ErrorMessage
        message={
          productsQuery.error instanceof Error
            ? productsQuery.error.message
            : "Failed to load products."
        }
      />
    );

  const categories = ["all", ...(categoriesQuery.data ?? [])];

  return (
    <div>
      <h1 style={{ marginBottom: 8 }}>Product Catalog</h1>
      <p style={{ marginBottom: 16 }}>
        Browse products from FakeStoreAPI. Filter by category and add items to
        your cart.
      </p>

      <div style={{ marginBottom: 16 }}>
        <label>
          Category:{" "}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === "all" ? "All" : cat}
              </option>
            ))}
          </select>
        </label>
      </div>

      <ProductGrid products={productsQuery.data ?? []} />
    </div>
  );
}
