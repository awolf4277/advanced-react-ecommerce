// src/pages/CheckoutSuccess.tsx

import { Link } from "react-router-dom";

export default function CheckoutSuccess() {
  return (
    <div style={{ padding: 24, textAlign: "center" }}>
      <h1 style={{ marginBottom: 8 }}>Checkout Complete ✅</h1>
      <p style={{ marginBottom: 16 }}>
        Your order has been processed (simulated). Your cart has been cleared.
      </p>
      <Link
        to="/"
        style={{
          textDecoration: "none",
          padding: "8px 12px",
          borderRadius: 6,
          border: "1px solid #ddd",
          background: "#f3f4f6",
        }}
      >
        Back to shopping
      </Link>
    </div>
  );
}
