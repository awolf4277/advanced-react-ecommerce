// src/pages/ProductDetails.tsx

import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchProductById } from "../api/products";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { useAppDispatch } from "../store";
import { addToCart } from "../store/cartSlice";
import type { Product } from "../types/product";

const PLACEHOLDER_IMAGE = "https://via.placeholder.com/300?text=No+Image";

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();

  const { data, isLoading, isError, error } = useQuery<Product>({
    queryKey: ["product", id],
    queryFn: () => fetchProductById(id ?? ""),
    enabled: Boolean(id),
  });

  if (!id) {
    return <ErrorMessage message="No product ID provided." />;
  }

  if (isLoading) return <Loader />;

  if (isError)
    return (
      <ErrorMessage
        message={
          error instanceof Error ? error.message : "Failed to load product."
        }
      />
    );

  if (!data) {
    return <ErrorMessage message="Product not found." />;
  }

  const handleImageError = (
    event: React.SyntheticEvent<HTMLImageElement, Event>
  ) => {
    event.currentTarget.src = PLACEHOLDER_IMAGE;
    event.currentTarget.onerror = null;
  };

  const product = data;

  return (
    <div style={{ display: "grid", gap: 24, gridTemplateColumns: "1fr 1fr" }}>
      <div style={{ textAlign: "center" }}>
        <img
          src={product.image}
          alt={product.title}
          onError={handleImageError}
          style={{ maxHeight: 320, objectFit: "contain" }}
        />
      </div>
      <div>
        <h1 style={{ marginBottom: 12 }}>{product.title}</h1>
        <p style={{ fontWeight: "bold", fontSize: 24, marginBottom: 8 }}>
          ${product.price.toFixed(2)}
        </p>
        <p style={{ fontSize: 14, color: "#555", marginBottom: 8 }}>
          Category: {product.category}
        </p>
        <p style={{ fontSize: 14, color: "#555", marginBottom: 8 }}>
          ⭐ {product.rating?.rate ?? 0} ({product.rating?.count ?? 0} reviews)
        </p>
        <p style={{ marginBottom: 16 }}>{product.description}</p>

        <button
          type="button"
          onClick={() => dispatch(addToCart(product))}
          style={{
            padding: "10px 16px",
            borderRadius: 6,
            border: "none",
            cursor: "pointer",
            background: "#2563eb",
            color: "white",
            fontWeight: 500,
          }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
