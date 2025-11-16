// src/utils/session.ts

import type { CartState } from "../types/cart";

const CART_KEY = "cart";

export function loadCartFromSession(): CartState {
  if (typeof window === "undefined") return { items: [] };
  try {
    const raw = window.sessionStorage.getItem(CART_KEY);
    if (!raw) return { items: [] };
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.items)) return { items: [] };
    return { items: parsed.items };
  } catch {
    return { items: [] };
  }
}

export function saveCartToSession(cart: CartState): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch {
    // ignore
  }
}

export function clearCartFromSession(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(CART_KEY);
  } catch {
    // ignore
  }
}
