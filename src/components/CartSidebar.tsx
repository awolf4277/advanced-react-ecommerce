import { useState } from "react";
import { useCart } from "../hooks/useCart";

function CartSidebar() {
  const { items, totalItems, totalPrice, remove, clear } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <aside
      style={{
        position: "fixed",
        right: "1rem",
        bottom: "1rem",
        zIndex: 30
      }}
    >
      <button
        type="button"
        className="btn-primary"
        onClick={() => setOpen((v) => !v)}
      >
        Cart ({totalItems}) • ${totalPrice}
      </button>
      {open && (
        <div
          style={{
            marginTop: "0.75rem",
            width: "320px",
            maxHeight: "420px",
            overflowY: "auto"
          }}
          className="product-card"
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "0.5rem"
            }}
          >
            <strong>Your Cart</strong>
            {items.length > 0 && (
              <button
                type="button"
                className="btn-primary"
                style={{
                  padding: "0.25rem 0.6rem",
                  fontSize: "0.75rem",
                  background: "transparent",
                  border: "1px solid #4b5563"
                }}
                onClick={clear}
              >
                Clear
              </button>
            )}
          </div>
          {items.length === 0 ? (
            <p className="product-description">Cart is empty.</p>
          ) : (
            <>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.5rem"
                }}
              >
                {items.map((item) => (
                  <li
                    key={item.product.id}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: "0.85rem"
                    }}
                  >
                    <div>
                      <div>{item.product.title.slice(0, 25)}…</div>
                      <div
                        style={{
                          color: "#9ca3af",
                          fontSize: "0.75rem"
                        }}
                      >
                        x{item.quantity} • $
                        {(item.product.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn-primary"
                      style={{
                        padding: "0.25rem 0.6rem",
                        fontSize: "0.75rem",
                        background: "transparent",
                        border: "1px solid #4b5563"
                      }}
                      onClick={() => remove(item.product.id)}
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
              <div
                style={{
                  marginTop: "0.75rem",
                  display: "flex",
                  justifyContent: "space-between"
                }}
              >
                <span>Total:</span>
                <strong>${totalPrice}</strong>
              </div>
            </>
          )}
        </div>
      )}
    </aside>
  );
}

export default CartSidebar;
