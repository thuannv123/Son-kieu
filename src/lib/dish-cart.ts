"use client";

/*
 * Dish cart shared between the Dining page and the Booking form.
 * Stored in localStorage so a guest can pick dishes on /dining and find them
 * already in their order on /booking. A window event keeps open components in sync.
 */

export interface CartDish {
  dishId:   string;
  dishName: string;
  price:    string;   // display price, e.g. "350.000đ" or "21.000đ/lon"
  qty:      number;
  imageUrl?: string | null;
}

const KEY   = "sk_dish_cart_v1";
const EVENT = "sk-dish-cart";

export function readDishCart(): CartDish[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed)
      ? parsed.filter(d => d && typeof d.dishId === "string" && Number(d.qty) > 0)
      : [];
  } catch {
    return [];
  }
}

export function writeDishCart(items: CartDish[]) {
  if (typeof window === "undefined") return;
  const clean = items.filter(d => d.qty > 0);
  try {
    if (clean.length) window.localStorage.setItem(KEY, JSON.stringify(clean));
    else window.localStorage.removeItem(KEY);
  } catch { /* storage full / disabled — ignore */ }
  window.dispatchEvent(new CustomEvent(EVENT));
}

export function clearDishCart() {
  writeDishCart([]);
}

export function onDishCartChange(cb: () => void): () => void {
  const handler = () => cb();
  window.addEventListener(EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

export function parseDishPrice(price: string): number {
  return Number(String(price).replace(/[^\d]/g, "")) || 0;
}
