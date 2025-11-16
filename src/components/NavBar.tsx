// src/components/NavBar.tsx

import { Link, NavLink } from "react-router-dom";
import { useAppSelector } from "../store";

export default function NavBar() {
  const items = useAppSelector((state) => state.cart.items);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const baseLink: React.CSSProperties = {
    marginRight: 16,
    textDecoration: "none",
    color: "#333",
  };

  const active: React.CSSProperties = {
    fontWeight: "bold",
    textDecoration: "underline",
  };

  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "12px 24px",
        borderBottom: "1px solid #ddd",
        background: "#fff",
        marginBottom: 24,
      }}
    >
      <Link
        to="/"
        style={{
          fontWeight: 700,
          fontSize: 20,
          textDecoration: "none",
          color: "#111",
        }}
      >
        Advanced E-Commerce
      </Link>

      <div>
        <NavLink
          to="/"
          style={({ isActive }) =>
            isActive ? { ...baseLink, ...active } : baseLink
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/cart"
          style={({ isActive }) =>
            isActive ? { ...baseLink, ...active } : baseLink
          }
        >
          Cart ({totalCount})
        </NavLink>
      </div>
    </nav>
  );
}
