// src/components/ProductCard.tsx

import { Link } from "react-router-dom";
import type { Product } from "../types/product";
import { useAppDispatch } from "../store";
import { addToCart } from "../store/cartSlice";

const PLACEHOLDER_IMAGE = "https://via.placeholder.com/300?text=No+Image";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const dispatch = useAppDispatch();

  const handleImageError = (
    event: React.SyntheticEvent<HTMLImageElement, Event>
  ) => {
    event.currentTarget.src = PLACEHOLDER_IMAGE;
    event.currentTarget.onerror = null;
  };

  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: 8,
        padding: 16,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#fff",
      }}
    >
      <Link
        to={`/product/${product.id}`}
        style={{ textDecoration: "none", color: "inherit" }}
      >
        <div style={{ textAlign: "center", marginBottom: 12 }}>
          <img
            src={product.image}
            alt={product.title}
            onError={handleImageError}
            style={{ maxHeight: 160, objectFit: "contain" }}
          />
        </div>
        <h3 style={{ fontSize: 16, marginBottom: 8 }}>{product.title}</h3>
        <p style={{ fontWeight: "bold", marginBottom: 4 }}>
          ${product.price.toFixed(2)}
        </p>
        <p style={{ fontSize: 12, color: "#666", marginBottom: 4 }}>
          {product.category}
        </p>
        <p style={{ fontSize: 12, color: "#666" }}>
          ⭐ {product.rating?.rate ?? 0} ({product.rating?.count ?? 0})
        </p>
      </Link>

      <button
        type="button"
        onClick={() => dispatch(addToCart(product))}
        style={{
          marginTop: 12,
          padding: "8px 12px",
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
  );
}
