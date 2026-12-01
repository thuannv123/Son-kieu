"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  type CartDish, readDishCart, writeDishCart, onDishCartChange, parseDishPrice,
} from "@/lib/dish-cart";

interface Category { id: number; name: string; slug: string; emoji: string; sort_order: number; }
interface Dish {
  id: string; name: string; description: string; price: string;
  tag: string; category: string | null; emoji: string; color: string; image_url?: string | null;
}

/* Categories shown as large photo cards; everything else is a compact menu list */
const CARD_CATEGORIES = new Set(["combo", "dac-san-rung"]);

const vnd = (n: number) => new Intl.NumberFormat("vi-VN").format(n);

function DishThumb({ dish, className, sizes }: { dish: Dish; className: string; sizes: string }) {
  return (
    <div className={`relative overflow-hidden bg-sand ${className}`}>
      {dish.image_url ? (
        <Image src={dish.image_url} alt={dish.name} fill sizes={sizes}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]" />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center text-3xl opacity-40">{dish.emoji}</div>
      )}
    </div>
  );
}

/* ── Add / quantity control ────────────────────────────────────── */
function QtyControl({
  qty, onAdd, onChange, name, compact = false,
}: { qty: number; onAdd: () => void; onChange: (q: number) => void; name: string; compact?: boolean }) {
  if (qty <= 0) {
    return (
      <button
        type="button"
        onClick={onAdd}
        aria-label={`Thêm ${name}`}
        className={`inline-flex shrink-0 items-center gap-1.5 rounded-full bg-ink font-semibold text-white transition
                    hover:bg-sun active:scale-95 ${compact ? "h-9 px-3.5 text-[13px]" : "h-10 px-4 text-[14px]"}`}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
          <path d="M12 5v14M5 12h14" />
        </svg>
        Thêm
      </button>
    );
  }
  return (
    <div className="inline-flex shrink-0 items-center gap-1 rounded-full bg-jade-50 p-1 ring-1 ring-jade/30">
      <button type="button" onClick={() => onChange(qty - 1)} aria-label={`Bớt ${name}`}
        className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[17px] text-ink transition hover:bg-sand">−</button>
      <span className="w-7 text-center text-[15px] font-bold text-jade-700" aria-live="polite">{qty}</span>
      <button type="button" onClick={() => onChange(qty + 1)} aria-label={`Thêm ${name}`}
        className="flex h-8 w-8 items-center justify-center rounded-full bg-jade text-[17px] text-white transition hover:bg-jade-700">+</button>
    </div>
  );
}

function DishCard({ dish, highlight, qty, onAdd, onChange }: {
  dish: Dish; highlight?: boolean; qty: number; onAdd: () => void; onChange: (q: number) => void;
}) {
  return (
    <article className={`group flex flex-col rounded-[28px] bg-white p-2 ring-1 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift ${
      qty > 0 ? "ring-2 ring-jade" : "ring-ink/[0.07]"
    }`}>
      <div className="relative">
        <DishThumb dish={dish} className="aspect-[4/3] rounded-[22px]" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {dish.tag && (
            <span className="rounded-full bg-white/90 px-3 py-1 text-[12px] font-semibold text-ink backdrop-blur">{dish.tag}</span>
          )}
          {highlight && (
            <span className="rounded-full bg-sun px-3 py-1 text-[12px] font-semibold text-white">Bán chạy</span>
          )}
        </div>
      </div>
      <div className="flex flex-1 flex-col px-3 pb-3 pt-4">
        <h3 className="font-display text-[21px] font-medium leading-tight tracking-[-0.01em] text-ink">{dish.name}</h3>
        {dish.description && (
          <p className="mt-2 text-[14.5px] leading-relaxed text-[#6B7671]">{dish.description}</p>
        )}
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <span className="font-display text-[20px] font-semibold text-ink">{dish.price}</span>
          <QtyControl qty={qty} onAdd={onAdd} onChange={onChange} name={dish.name} />
        </div>
      </div>
    </article>
  );
}

function DishRow({ dish, qty, onAdd, onChange }: {
  dish: Dish; qty: number; onAdd: () => void; onChange: (q: number) => void;
}) {
  return (
    <li className="group flex items-center gap-4 py-4">
      <DishThumb dish={dish} className="h-16 w-16 shrink-0 rounded-2xl sm:h-20 sm:w-20" sizes="80px" />
      <div className="min-w-0 flex-1">
        <h3 className="font-sans text-[16px] font-semibold tracking-normal text-ink">{dish.name}</h3>
        {dish.description && (
          <p className="mt-0.5 line-clamp-1 text-[14px] leading-relaxed text-[#6B7671]">{dish.description}</p>
        )}
        <p className="mt-1 text-[15px] font-semibold text-ink">{dish.price}</p>
      </div>
      <QtyControl qty={qty} onAdd={onAdd} onChange={onChange} name={dish.name} compact />
    </li>
  );
}

export default function DishTabs({ dishes, categories }: { dishes: Dish[]; categories: Category[] }) {
  const [active, setActive] = useState("all");
  const [cart, setCart]     = useState<CartDish[]>([]);

  /* Load + stay in sync with the shared cart (also used by /booking) */
  useEffect(() => {
    const sync = () => setCart(readDishCart().filter(c => dishes.some(d => d.id === c.dishId)));
    sync();
    return onDishCartChange(sync);
  }, [dishes]);

  const qtyOf = (id: string) => cart.find(c => c.dishId === id)?.qty ?? 0;

  function setQty(dish: Dish, qty: number) {
    const others = readDishCart().filter(c => c.dishId !== dish.id);
    const next = qty > 0
      ? [...others, { dishId: dish.id, dishName: dish.name, price: dish.price, qty, imageUrl: dish.image_url ?? null }]
      : others;
    writeDishCart(next);
  }

  const usedCats = categories.filter(c => dishes.some(d => d.category === c.slug));
  const groups = (active === "all" ? usedCats : usedCats.filter(c => c.slug === active))
    .map(c => ({ cat: c, items: dishes.filter(d => d.category === c.slug) }));
  const uncategorised = active === "all" ? dishes.filter(d => !d.category || !usedCats.some(c => c.slug === d.category)) : [];

  const tabs = [
    { slug: "all", name: "Tất cả", count: dishes.length },
    ...usedCats.map(c => ({ slug: c.slug, name: c.name, count: dishes.filter(d => d.category === c.slug).length })),
  ];

  const cartCount = cart.reduce((s, c) => s + c.qty, 0);
  const cartTotal = cart.reduce((s, c) => s + parseDishPrice(c.price) * c.qty, 0);
  const hasUnpriced = cart.some(c => parseDishPrice(c.price) === 0);

  const row = (d: Dish) => (
    <DishRow key={d.id} dish={d} qty={qtyOf(d.id)} onAdd={() => setQty(d, 1)} onChange={q => setQty(d, q)} />
  );

  return (
    <div>
      {/* Tabs */}
      <div className="-mx-5 mb-12 flex gap-2 overflow-x-auto px-5 pb-1 scrollbar-none md:mx-0 md:flex-wrap md:px-0">
        {tabs.map(t => {
          const isActive = active === t.slug;
          return (
            <button
              key={t.slug}
              onClick={() => setActive(t.slug)}
              aria-pressed={isActive}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-semibold transition-colors ${
                isActive ? "bg-ink text-white" : "bg-white text-[#3B4A44] ring-1 ring-ink/10 hover:bg-sand hover:text-ink"
              }`}
            >
              {t.name}
              <span className={`text-[12.5px] font-medium ${isActive ? "text-white/60" : "text-[#6B7671]"}`}>{t.count}</span>
            </button>
          );
        })}
      </div>

      <div className="space-y-16">
        {groups.map(({ cat, items }, gi) => (
          <div key={cat.slug}>
            <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-ink/[0.07] pb-4">
              <h3 className="font-display text-[clamp(1.5rem,2.4vw,1.9rem)] font-medium tracking-[-0.02em] text-ink">{cat.name}</h3>
              <span className="text-[14px] text-[#6B7671]">{items.length} món</span>
            </div>
            {CARD_CATEGORIES.has(cat.slug) ? (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((d, i) => (
                  <DishCard key={d.id} dish={d} highlight={gi === 0 && i === 0 && active === "all"}
                    qty={qtyOf(d.id)} onAdd={() => setQty(d, 1)} onChange={q => setQty(d, q)} />
                ))}
              </div>
            ) : (
              <ul className="grid gap-x-12 divide-y divide-ink/[0.06] md:grid-cols-2 md:divide-y-0">
                {items.map(row)}
              </ul>
            )}
          </div>
        ))}

        {uncategorised.length > 0 && (
          <ul className="grid gap-x-12 md:grid-cols-2">{uncategorised.map(row)}</ul>
        )}
      </div>

      {groups.length === 0 && uncategorised.length === 0 && (
        <div className="flex flex-col items-center rounded-[28px] bg-sand-100 px-6 py-16 text-center">
          <p className="font-display text-[22px] font-medium text-ink">Chưa có món trong mục này</p>
          <button onClick={() => setActive("all")} className="ds-btn-outline mt-5">Xem tất cả món</button>
        </div>
      )}

      {/* ── Floating cart bar ── */}
      <div
        aria-hidden={cartCount === 0}
        className={`fixed inset-x-0 bottom-[76px] z-40 px-4 md:bottom-4 transition-all duration-300 ${
          cartCount > 0 ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-8 opacity-0"
        }`}
      >
        <div className="mx-auto flex max-w-2xl items-center gap-3 rounded-full bg-ink py-2 pl-5 pr-2 text-white shadow-float ring-1 ring-white/10 sm:gap-4">
          <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 11h18M5 11l1.5 8h11L19 11M9 11V7a3 3 0 0 1 6 0v4" />
            </svg>
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-sun px-1 text-[11px] font-bold">
              {cartCount}
            </span>
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] text-white/65">{cartCount} món đã chọn{hasUnpriced ? " · có món tính theo thời giá" : ""}</p>
            <p className="font-display text-[19px] font-semibold leading-tight">{vnd(cartTotal)}đ</p>
          </div>
          <button
            type="button"
            onClick={() => writeDishCart([])}
            className="hidden shrink-0 rounded-full px-3 py-2 text-[13px] font-semibold text-white/70 transition hover:text-white sm:block"
          >
            Xoá
          </button>
          <Link href="/booking" className="ds-btn-primary shrink-0 px-5 py-3 text-[14px]">
            Đặt kèm vé
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
