// src/pages/Cart.tsx

import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store";
import {
  removeFromCart,
  updateQuantity,
  clearCart,
} from "../store/cartSlice";
import { clearCartFromSession } from "../utils/session";

export default function Cart() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const items = useAppSelector((state) => state.cart.items);

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + item.quantity * item.product.price,
    0
  );

  if (!items.length) {
    return <p>Your cart is empty.</p>;
  }

  const handleCheckout = () => {
    dispatch(clearCart());
    clearCartFromSession();
    navigate("/checkout-success");
  };

  return (
    <div>
      <h1 style={{ marginBottom: 16 }}>Shopping Cart</h1>

      <div
        style={{
          display: "grid",
          gap: 12,
          marginBottom: 16,
        }}
      >
        {items.map((item) => (
          <div
            key={item.product.id}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              border: "1px solid #ddd",
              borderRadius: 8,
              padding: 12,
              background: "#fff",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <img
                src={item.product.image}
                alt={item.product.title}
                style={{ width: 60, height: 60, objectFit: "contain" }}
              />
              <div>
                <p style={{ fontWeight: 500, marginBottom: 4 }}>
                  {item.product.title}
                </p>
                <p style={{ fontSize: 14, color: "#555" }}>
                  ${item.product.price.toFixed(2)}
                </p>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input
                type="number"
                min={1}
                value={item.quantity}
                onChange={(e) =>
                  dispatch(
                    updateQuantity({
                      productId: item.product.id,
                      quantity: Number(e.target.value),
                    })
                  )
                }
                style={{ width: 60 }}
              />
              <button
                type="button"
                onClick={() => dispatch(removeFromCart(item.product.id))}
                style={{
                  padding: "6px 10px",
                  borderRadius: 4,
                  border: "none",
                  cursor: "pointer",
                  background: "#ef4444",
                  color: "white",
                  fontSize: 12,
                }}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          borderTop: "1px solid #ddd",
          paddingTop: 12,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <p style={{ fontSize: 16 }}>
            Total items: <strong>{totalCount}</strong>
          </p>
          <p style={{ fontSize: 18, fontWeight: 600 }}>
            Total price: ${totalPrice.toFixed(2)}
          </p>
        </div>
        <button
          type="button"
          onClick={handleCheckout}
          style={{
            padding: "10px 16px",
            borderRadius: 6,
            border: "none",
            cursor: "pointer",
            background: "#16a34a",
            color: "white",
            fontWeight: 500,
          }}
        >
          Checkout
        </button>
      </div>
    </div>
  );
}
