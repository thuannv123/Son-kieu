"use client";

import React, { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { getMockSlots } from "@/lib/mock-data";
import type { Activity, ActivitySelection } from "@/types";
import Dialog from "@/components/ui/Dialog";
import { readDishCart, writeDishCart, clearDishCart } from "@/lib/dish-cart";

type Step = 1 | 2 | 3;

function getTodayString() {
  return new Date().toISOString().split("T")[0];
}

/* ── Icons ─────────────────────────────────────────────────────── */
function UserIcon() {
  return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
}
function MailIcon() {
  return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>;
}
function PhoneIcon() {
  return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.56 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.29 6.29l1.27-.88a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>;
}
function CalendarIcon() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>;
}
function ClockIcon() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;
}
function CheckIcon() {
  return <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>;
}
function UsersIcon() {
  return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
}

const STEPS = [
  { n: 1, label: "Chọn tour" },
  { n: 2, label: "Thông tin" },
  { n: 3, label: "Xác nhận"  },
];

const INPUT_BASE = "w-full rounded-2xl border border-ink/10 bg-white py-3.5 pl-11 pr-4 text-[15px] text-ink placeholder:text-[#8A938F] transition focus:border-jade focus:outline-none focus:ring-4 focus:ring-jade/10";

interface Dish {
  id: string; name: string; description: string;
  price: string; emoji: string; color: string; image_url?: string;
}
interface DishOrder {
  dishId: string; dishName: string; price: string; qty: number;
}
interface BookingFormProps {
  activities:            Activity[];
  categoryMeta:          Record<string, { label: string; icon: string; color: string }>;
  preselectedActivityId?: string;
  dishes:                Dish[];
}
interface GuestInfo {
  guestCount: number;
  guestName:  string;
  guestEmail: string;
  guestPhone: string;
}

export default function BookingForm({ activities, categoryMeta, preselectedActivityId, dishes }: BookingFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [step, setStep] = useState<Step>(1);
  const [alertMsg, setAlertMsg] = useState("");

  const [selections, setSelections] = useState<ActivitySelection[]>(
    preselectedActivityId ? [{ activityId: preselectedActivityId, date: getTodayString(), slotTime: "" }] : []
  );
  const [sharedDate, setSharedDate] = useState(getTodayString());
  const [sharedSlot, setSharedSlot] = useState("");
  const [showCal, setShowCal]       = useState(false);
  const [calMonth, setCalMonth]     = useState(() => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), 1); });

  const [bookingTab, setBookingTab]         = useState<"activities" | "dining">("activities");
  const [dishSelections, setDishSelections] = useState<DishOrder[]>([]);

  /* ── Dish cart sync with the Dining page ─────────────────────── */
  const cartLoaded = useRef(false);
  const [fromMenu, setFromMenu] = useState(0);
  useEffect(() => {
    const saved = readDishCart().filter(c => dishes.some(d => d.id === c.dishId));
    if (saved.length) {
      setDishSelections(saved.map(c => ({ dishId: c.dishId, dishName: c.dishName, price: c.price, qty: c.qty })));
      setFromMenu(saved.reduce((s, c) => s + c.qty, 0));
    }
    cartLoaded.current = true;
  }, [dishes]);
  useEffect(() => {
    if (!cartLoaded.current) return;
    writeDishCart(dishSelections.map(d => ({
      dishId: d.dishId, dishName: d.dishName, price: d.price, qty: d.qty,
      imageUrl: dishes.find(x => x.id === d.dishId)?.image_url ?? null,
    })));
  }, [dishSelections, dishes]);

  const [bookingRef] = useState(() =>
    "AMF-" + crypto.randomUUID().slice(0, 8).toUpperCase()
  );

  const [guest, setGuest] = useState<GuestInfo>({
    guestCount: 1, guestName: "", guestEmail: "", guestPhone: "",
  });

  /* ── Helpers ────────────────────────────────────────────────── */
  function toggleActivity(id: string) {
    setSelections(prev => {
      const exists = prev.find(s => s.activityId === id);
      if (exists) return prev.filter(s => s.activityId !== id);
      return [...prev, { activityId: id, date: sharedDate, slotTime: sharedSlot }];
    });
  }
  function handleDateChange(date: string) {
    setSharedDate(date);
    setSharedSlot("");
    setSelections(prev => prev.map(s => ({ ...s, date, slotTime: "" })));
  }
  function handleSlotChange(slot: string) {
    setSharedSlot(slot);
    setSelections(prev => prev.map(s => ({ ...s, slotTime: slot })));
  }
  function updateGuest<K extends keyof GuestInfo>(key: K, value: GuestInfo[K]) {
    setGuest(prev => ({ ...prev, [key]: value }));
  }
  function toggleDish(dish: Dish) {
    setDishSelections(prev => {
      const exists = prev.find(d => d.dishId === dish.id);
      if (exists) return prev.filter(d => d.dishId !== dish.id);
      return [...prev, { dishId: dish.id, dishName: dish.name, price: dish.price, qty: 1 }];
    });
  }
  function updateDishQty(dishId: string, qty: number) {
    if (qty <= 0) { setDishSelections(prev => prev.filter(d => d.dishId !== dishId)); return; }
    setDishSelections(prev => prev.map(d => d.dishId === dishId ? { ...d, qty } : d));
  }

  /* ── Derived ───────────────────────────────────────────────── */
  const selectedActivities = selections
    .map(s => activities.find(a => a.id === s.activityId))
    .filter(Boolean) as Activity[];

  function parseDishPrice(price: string): number {
    return Number(price.replace(/[^\d]/g, "")) || 0;
  }
  const activityTotal = selections.reduce((sum, sel) => {
    const act = activities.find(a => a.id === sel.activityId);
    return sum + (act ? act.price * guest.guestCount : 0);
  }, 0);
  const dishTotal    = dishSelections.reduce((sum, d) => sum + parseDishPrice(d.price) * d.qty, 0);
  const totalPrice   = activityTotal + dishTotal;

  /* Dishes are attached to a ticket booking, so at least one activity is required */
  function canProceedStep1() {
    return selections.length > 0 && !!sharedDate && !!sharedSlot;
  }
  function canProceedStep2() {
    return (
      guest.guestName.trim().length >= 2 &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guest.guestEmail) &&
      guest.guestPhone.trim().length >= 9
    );
  }

  async function handleSubmit() {
    startTransition(async () => {
      try {
        const results = await Promise.all(
          selections.map((sel, idx) =>
            fetch("/api/bookings", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                activityId: sel.activityId, date: sharedDate, slotTime: sharedSlot,
                guestCount: guest.guestCount, guestName: guest.guestName,
                guestEmail: guest.guestEmail, guestPhone: guest.guestPhone,
                bookingRef,
                dishTotal: idx === 0 ? dishTotal : 0,
                dishes: idx === 0 ? dishSelections.map(d => ({ dishName: d.dishName, qty: d.qty, price: d.price })) : [],
              }),
            }).then(async r => {
              const data = await r.json();
              if (!r.ok) throw new Error(data.error ?? "Đặt vé thất bại");
              return data;
            })
          )
        );
        const bookingsForUrl = results.map((r, idx) => ({
          token: r.qrCodeToken, activity: r.activityName,
          date: sharedDate, time: sharedSlot,
          price: idx === 0 ? Number(r.totalPrice) - dishTotal : Number(r.totalPrice),
        }));
        const dishesForUrl = dishSelections.map(d => ({ dishName: d.dishName, qty: d.qty, price: d.price }));
        const grandTotal   = results.reduce((s, r) => s + Number(r.totalPrice ?? 0), 0);
        clearDishCart();

        router.push(
          `/booking/success` +
          `?name=${encodeURIComponent(guest.guestName)}` +
          `&email=${encodeURIComponent(guest.guestEmail)}` +
          `&phone=${encodeURIComponent(guest.guestPhone)}` +
          `&guests=${guest.guestCount}` +
          `&total=${grandTotal}` +
          `&bookings=${encodeURIComponent(JSON.stringify(bookingsForUrl))}` +
          `&dishes=${encodeURIComponent(JSON.stringify(dishesForUrl))}` +
          `&bookingRef=${encodeURIComponent(bookingRef)}`
        );
      } catch (e: unknown) {
        setAlertMsg(e instanceof Error ? e.message : "Lỗi kết nối. Vui lòng thử lại.");
      }
    });
  }

  /* ── fmt ────────────────────────────────────────────────────── */
  const fmtVnd = (n: number) => new Intl.NumberFormat("vi-VN").format(n);

  /* ═══════════════════════════════════════════════════════════════
     RENDER
  ═══════════════════════════════════════════════════════════════ */
  const NextArrow = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M12 5l7 7-7 7"/>
    </svg>
  );
  const BTN_PRIMARY  = "ds-btn-primary py-3.5 text-[15px] disabled:cursor-not-allowed disabled:border-ink/10 disabled:bg-ink/10 disabled:text-ink/35";
  const BTN_SECOND   = "ds-btn-outline py-3.5 text-[15px]";
  const fmtLongDate  = (d: string) => new Date(d + "T00:00:00").toLocaleDateString("vi-VN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const fmtShortDate = (d: string) => new Date(d + "T00:00:00").toLocaleDateString("vi-VN", { day: "numeric", month: "short", year: "numeric" });

  return (
    <>
    <Dialog open={!!alertMsg} type="alert" title="Thông báo"
      message={alertMsg} onConfirm={() => setAlertMsg("")} onClose={() => setAlertMsg("")} />

    <div className="mx-auto max-w-6xl">

      {/* ── Stepper ─────────────────────────────────────────────── */}
      <ol className="mx-auto mb-10 flex max-w-xl items-center gap-2">
        {STEPS.map(({ n, label }, i) => {
          const done   = step > n;
          const active = step === n;
          return (
            <li key={n} className="flex flex-1 items-center gap-2 last:flex-none">
              <span className={`flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-4 text-[13.5px] font-semibold transition-colors ${
                active ? "bg-ink text-white" : done ? "bg-jade-50 text-jade-700" : "bg-sand text-[#6B7671]"
              }`}>
                <span className={`flex h-7 w-7 items-center justify-center rounded-full text-[13px] font-bold ${
                  active ? "bg-sun text-white" : done ? "bg-jade text-white" : "bg-white text-[#6B7671]"
                }`}>
                  {done ? <CheckIcon /> : n}
                </span>
                <span className={active ? "" : "hidden sm:inline"}>{label}</span>
              </span>
              {i < STEPS.length - 1 && (
                <span className={`h-px flex-1 ${step > n ? "bg-jade" : "bg-ink/10"}`} />
              )}
            </li>
          );
        })}
      </ol>

      {/* ── Two-column layout ───────────────────────────────────── */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-8">

        {/* ══════ LEFT: Form ══════ */}
        <div className="min-w-0 rounded-[28px] bg-white pb-20 ring-1 ring-ink/[0.07] md:pb-0">

          {/* Step header */}
          <div className="border-b border-ink/[0.06] px-6 py-6 sm:px-8">
            <p className="text-[13px] font-semibold text-sun-600">Bước {step} / 3</p>
            <h2 className="mt-1 font-display text-[clamp(1.5rem,2.6vw,1.9rem)] font-medium tracking-[-0.02em] text-ink">
              {step === 1 ? "Chọn trải nghiệm & thời gian" :
               step === 2 ? "Thông tin người đặt" : "Xác nhận & thanh toán"}
            </h2>
          </div>

          <div className="p-5 sm:p-8">

            {/* ════ STEP 1 ════ */}
            {step === 1 && (
              <div className="space-y-8">

                {fromMenu > 0 && dishSelections.length > 0 && (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-jade-50 px-4 py-3.5 ring-1 ring-jade/20">
                    <p className="text-[14.5px] text-jade-700">
                      <strong className="font-semibold">Đã thêm {dishSelections.reduce((n, d) => n + d.qty, 0)} món</strong> từ thực đơn vào đơn của bạn.
                      {selections.length === 0 && " Chọn thêm ít nhất 1 vé tham quan bên dưới để hoàn tất đặt chỗ."}
                    </p>
                    <button type="button" onClick={() => setBookingTab("dining")}
                      className="text-[14px] font-semibold text-jade underline underline-offset-4 hover:text-sun-600">
                      Xem / sửa món
                    </button>
                  </div>
                )}

                {/* Tab switcher */}
                <div className="grid w-full grid-cols-2 gap-1 rounded-full bg-sand-100 p-1 sm:w-fit">
                  {(["activities", "dining"] as const).map(t => (
                    <button key={t} type="button"
                      onClick={() => setBookingTab(t)}
                      aria-pressed={bookingTab === t}
                      className={`rounded-full px-6 py-2.5 text-[14px] font-semibold transition-colors ${
                        bookingTab === t ? "bg-ink text-white" : "text-[#5A6762] hover:text-ink"
                      }`}>
                      {t === "activities" ? "Hoạt động" : "Ẩm thực"}
                      {t === "activities" && selections.length > 0 && <span className="ml-1.5 opacity-70">({selections.length})</span>}
                      {t === "dining" && dishSelections.length > 0 && <span className="ml-1.5 opacity-70">({dishSelections.length})</span>}
                    </button>
                  ))}
                </div>

                {/* ── Dining cards ── */}
                {bookingTab === "dining" ? (
                  dishes.length === 0 ? (
                    <div className="rounded-3xl bg-sand-50 py-12 text-center">
                      <p className="text-[15px] text-[#6B7671]">Chưa có món ăn nào.</p>
                    </div>
                  ) : (
                    <div className="grid gap-3 sm:grid-cols-2">
                      {dishes.map(dish => {
                        const sel = dishSelections.find(d => d.dishId === dish.id);
                        return (
                          <div key={dish.id}
                            className={`flex items-center gap-3.5 rounded-2xl p-2.5 pr-3.5 ring-1 transition-all ${
                              sel ? "bg-jade-50 ring-2 ring-jade" : "bg-white ring-ink/[0.08] hover:ring-ink/20"
                            }`}>
                            <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-sand text-2xl">
                              {dish.image_url
                                ? <Image src={dish.image_url} alt={dish.name} fill className="object-cover" sizes="64px" />
                                : <span>{dish.emoji}</span>}
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="line-clamp-2 text-[14.5px] font-semibold leading-snug text-ink">{dish.name}</p>
                              <p className="mt-0.5 text-[13.5px] font-semibold text-[#3B4A44]">
                                {dish.price}{!dish.price.includes("/") && <span className="font-normal text-[#6B7671]"> /phần</span>}
                              </p>
                            </div>
                            {sel ? (
                              <div className="flex shrink-0 items-center gap-1.5">
                                <button type="button" onClick={() => updateDishQty(dish.id, sel.qty - 1)} aria-label="Bớt"
                                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[17px] font-semibold text-ink ring-1 ring-ink/10 transition hover:bg-sand">−</button>
                                <span className="w-6 text-center text-[15px] font-bold text-ink">{sel.qty}</span>
                                <button type="button" onClick={() => updateDishQty(dish.id, sel.qty + 1)} aria-label="Thêm"
                                  className="flex h-8 w-8 items-center justify-center rounded-full bg-jade text-[17px] font-semibold text-white transition hover:bg-jade-700">+</button>
                              </div>
                            ) : (
                              <button type="button" onClick={() => toggleDish(dish)}
                                className="shrink-0 rounded-full bg-white px-4 py-2 text-[13.5px] font-semibold text-ink ring-1 ring-ink/15 transition hover:bg-ink hover:text-white">
                                Thêm
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )
                ) : (
                  /* ── Activity cards ── */
                  <div className="grid gap-3 sm:grid-cols-2">
                    {activities.filter(a => a.category !== "DINING").map(a => {
                      const cat      = categoryMeta[a.category] ?? { label: a.category, icon: "", color: "" };
                      const selected = !!selections.find(s => s.activityId === a.id);
                      return (
                        <button key={a.id} type="button"
                          onClick={() => toggleActivity(a.id)}
                          aria-pressed={selected}
                          className={`group flex w-full items-center gap-3.5 rounded-2xl p-2.5 pr-4 text-left ring-1 transition-all ${
                            selected ? "bg-jade-50 ring-2 ring-jade" : "bg-white ring-ink/[0.08] hover:ring-ink/20"
                          }`}>
                          <div className={`relative h-[76px] w-[76px] shrink-0 overflow-hidden rounded-xl bg-gradient-to-br ${a.coverGradient}`}>
                            {a.image_url && <Image src={a.image_url} alt={a.name} fill className="object-cover" sizes="76px" />}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-[12.5px] font-semibold text-[#6B7671]">{cat.label}</p>
                            <p className="mt-0.5 line-clamp-2 text-[15px] font-semibold leading-snug text-ink">{a.name}</p>
                            <p className="mt-1 text-[14px] font-semibold text-ink">
                              {fmtVnd(a.price)}đ<span className="font-normal text-[#6B7671]"> /khách</span>
                            </p>
                          </div>
                          <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-all ${
                            selected ? "bg-jade text-white" : "ring-2 ring-ink/15 group-hover:ring-ink/30"
                          }`}>
                            {selected && <CheckIcon />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Date & time */}
                {selections.length > 0 && (
                  <div className="space-y-4 rounded-3xl bg-sand-50 p-4 ring-1 ring-ink/[0.06] sm:p-5">
                    <p className="text-[14px] font-semibold text-ink">Ngày & giờ tham quan</p>

                    <div>
                      <button type="button" onClick={() => setShowCal(v => !v)} aria-expanded={showCal}
                        className={`flex w-full items-center gap-3 rounded-2xl bg-white px-4 py-3.5 text-left ring-1 transition-all ${
                          showCal ? "ring-2 ring-jade" : "ring-ink/10 hover:ring-ink/25"
                        }`}>
                        <span className="text-jade"><CalendarIcon /></span>
                        <span className={`flex-1 text-[15px] font-semibold capitalize ${sharedDate ? "text-ink" : "text-[#6B7671]"}`}>
                          {sharedDate ? fmtLongDate(sharedDate) : "Chọn ngày tham quan"}
                        </span>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                          className={`shrink-0 text-[#6B7671] transition-transform duration-200 ${showCal ? "rotate-180" : ""}`}>
                          <polyline points="6 9 12 15 18 9"/>
                        </svg>
                      </button>

                      {showCal && (
                        <div className="mt-2 overflow-hidden rounded-2xl bg-white shadow-lift ring-1 ring-ink/[0.07]">
                          <div className="flex items-center justify-between px-4 py-3">
                            <button type="button" aria-label="Tháng trước"
                              onClick={() => setCalMonth(m => new Date(m.getFullYear(), m.getMonth() - 1, 1))}
                              className="flex h-9 w-9 items-center justify-center rounded-full text-ink transition hover:bg-sand">
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="15 18 9 12 15 6"/></svg>
                            </button>
                            <p className="font-display text-[17px] font-medium text-ink">
                              Tháng {calMonth.getMonth() + 1}, {calMonth.getFullYear()}
                            </p>
                            <button type="button" aria-label="Tháng sau"
                              onClick={() => setCalMonth(m => new Date(m.getFullYear(), m.getMonth() + 1, 1))}
                              className="flex h-9 w-9 items-center justify-center rounded-full text-ink transition hover:bg-sand">
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="9 18 15 12 9 6"/></svg>
                            </button>
                          </div>
                          <div className="grid grid-cols-7 px-3">
                            {["CN","T2","T3","T4","T5","T6","T7"].map(d => (
                              <div key={d} className="py-1.5 text-center text-[12px] font-semibold text-[#6B7671]">{d}</div>
                            ))}
                          </div>
                          <div className="grid grid-cols-7 gap-1 px-3 pb-3">
                            {(() => {
                              const yr = calMonth.getFullYear();
                              const mo = calMonth.getMonth();
                              const firstDay    = new Date(yr, mo, 1).getDay();
                              const daysInMonth = new Date(yr, mo + 1, 0).getDate();
                              const today = getTodayString();
                              const cells: React.ReactNode[] = [];
                              for (let i = 0; i < firstDay; i++) cells.push(<div key={`e${i}`} />);
                              for (let d = 1; d <= daysInMonth; d++) {
                                const ds   = `${yr}-${String(mo+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
                                const past = ds < today;
                                const sel  = ds === sharedDate;
                                const tod  = ds === today;
                                cells.push(
                                  <button key={d} type="button" disabled={past}
                                    onClick={() => { handleDateChange(ds); setShowCal(false); }}
                                    className={`relative flex h-10 w-full items-center justify-center rounded-full text-[14px] transition-all ${
                                      sel  ? "bg-ink font-bold text-white" :
                                      past ? "cursor-not-allowed text-ink/20" :
                                      tod  ? "font-bold text-jade ring-1 ring-jade hover:bg-jade-50" :
                                             "font-medium text-ink hover:bg-sand"
                                    }`}>
                                    {d}
                                  </button>
                                );
                              }
                              return cells;
                            })()}
                          </div>
                          <div className="flex items-center justify-between border-t border-ink/[0.06] px-4 py-2.5">
                            <button type="button"
                              onClick={() => { const t = getTodayString(); handleDateChange(t); setCalMonth(new Date(new Date().getFullYear(), new Date().getMonth(), 1)); setShowCal(false); }}
                              className="text-[13.5px] font-semibold text-jade transition hover:text-sun-600">
                              Hôm nay
                            </button>
                            <button type="button" onClick={() => setShowCal(false)}
                              className="text-[13.5px] font-semibold text-[#6B7671] transition hover:text-ink">
                              Đóng
                            </button>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                      {getMockSlots(selections[0].activityId, sharedDate).map(slot => {
                        const full     = slot.available === 0;
                        const selected = sharedSlot === slot.time;
                        return (
                          <button key={slot.id} type="button" disabled={full}
                            onClick={() => handleSlotChange(slot.time)}
                            aria-pressed={selected}
                            className={`rounded-2xl py-3 text-center ring-1 transition-all ${
                              full     ? "cursor-not-allowed bg-white/60 text-ink/25 ring-ink/[0.05]" :
                              selected ? "bg-ink text-white ring-ink" :
                                         "bg-white text-ink ring-ink/10 hover:ring-ink/30"
                            }`}>
                            <p className="text-[15px] font-semibold">{slot.time}</p>
                            {full && <p className="mt-0.5 text-[11px]">Hết chỗ</p>}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Guest count */}
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-white p-4 ring-1 ring-ink/[0.08] sm:p-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-jade-50 text-jade"><UsersIcon /></span>
                    <div>
                      <p className="text-[15px] font-semibold text-ink">Số lượng khách</p>
                      <p className="text-[13px] text-[#6B7671]">Tạm tính vé: <span className="font-semibold text-ink">{fmtVnd(activityTotal)}đ</span></p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button type="button" aria-label="Giảm số khách"
                      onClick={() => updateGuest("guestCount", Math.max(1, guest.guestCount - 1))}
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[20px] text-ink ring-1 ring-ink/15 transition hover:bg-sand active:scale-95">
                      −
                    </button>
                    <input
                      type="text" inputMode="numeric" pattern="[0-9]*" aria-label="Số khách"
                      value={guest.guestCount}
                      onChange={e => updateGuest("guestCount", Math.max(1, Number(e.target.value.replace(/\D/g, "")) || 1))}
                      className="w-16 border-0 bg-transparent text-center font-display text-[26px] font-semibold text-ink focus:outline-none focus:ring-0"
                    />
                    <button type="button" aria-label="Tăng số khách"
                      onClick={() => updateGuest("guestCount", guest.guestCount + 1)}
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-[20px] text-white transition hover:bg-ink-800 active:scale-95">
                      +
                    </button>
                  </div>
                </div>

                {selections.length === 0 && dishSelections.length > 0 && (
                  <p className="text-center text-[14px] text-sun-700">Món ăn được đặt kèm vé — vui lòng chọn ít nhất 1 hoạt động.</p>
                )}
                {selections.length > 0 && !sharedSlot && (
                  <p className="text-center text-[14px] text-[#6B7671]">Chọn khung giờ tham quan để tiếp tục.</p>
                )}
                <button onClick={() => setStep(2)} disabled={!canProceedStep1()} className={`${BTN_PRIMARY} hidden w-full md:flex`}>
                  Tiếp tục <NextArrow />
                </button>
              </div>
            )}

            {/* ════ STEP 2 ════ */}
            {step === 2 && (
              <div className="space-y-5">
                {[
                  { key: "guestName",  label: "Họ và tên",     type: "text",  placeholder: "Nguyễn Văn A",      icon: <UserIcon />,  auto: "name"  },
                  { key: "guestEmail", label: "Email nhận vé", type: "email", placeholder: "email@example.com", icon: <MailIcon />,  auto: "email" },
                  { key: "guestPhone", label: "Số điện thoại", type: "tel",   placeholder: "0901 234 567",      icon: <PhoneIcon />, auto: "tel"   },
                ].map(({ key, label, type, placeholder, icon, auto }) => (
                  <label key={key} className="block">
                    <span className="mb-2 block text-[14px] font-semibold text-ink">{label}</span>
                    <span className="relative block">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B7671]">{icon}</span>
                      <input type={type} placeholder={placeholder} autoComplete={auto}
                        value={guest[key as keyof GuestInfo] as string}
                        onChange={e => updateGuest(key as keyof GuestInfo, e.target.value)}
                        className={INPUT_BASE} />
                    </span>
                  </label>
                ))}
                <p className="text-[13.5px] text-[#6B7671]">Vé điện tử và mã QR sẽ được gửi tới email này.</p>

                <div className="hidden gap-3 pt-2 md:flex">
                  <button onClick={() => setStep(1)} className={`${BTN_SECOND} flex-1`}>← Quay lại</button>
                  <button onClick={() => setStep(3)} disabled={!canProceedStep2()} className={`${BTN_PRIMARY} flex-[2]`}>
                    Xem lại đơn <NextArrow />
                  </button>
                </div>
                <button onClick={() => setStep(1)} className="text-[14px] font-semibold text-jade md:hidden">← Quay lại bước 1</button>
              </div>
            )}

            {/* ════ STEP 3 ════ */}
            {step === 3 && (
              <div className="space-y-6">
                {/* Ticket */}
                <div className="overflow-hidden rounded-[24px] bg-sand-50 ring-1 ring-ink/[0.07]">
                  <div className="flex flex-wrap items-center gap-3 px-5 py-4">
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-[20px] font-medium leading-tight text-ink">{guest.guestName}</p>
                      <p className="truncate text-[13.5px] text-[#6B7671]">{guest.guestEmail} · {guest.guestPhone}</p>
                    </div>
                    <span className="rounded-full bg-white px-3 py-1 text-[13px] font-semibold text-ink ring-1 ring-ink/10">
                      {guest.guestCount} khách
                    </span>
                  </div>

                  <ul className="divide-y divide-ink/[0.06] border-t border-ink/[0.06]">
                    {selections.map(sel => {
                      const act = selectedActivities.find(a => a.id === sel.activityId);
                      if (!act) return null;
                      return (
                        <li key={sel.activityId} className="flex gap-3.5 px-5 py-4">
                          <div className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br ${act.coverGradient}`}>
                            {act.image_url && <Image src={act.image_url} alt={act.name} fill className="object-cover" sizes="56px" />}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-[15px] font-semibold leading-snug text-ink">{act.name}</p>
                            <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[13px] text-[#6B7671]">
                              <span className="flex items-center gap-1"><CalendarIcon /> {fmtShortDate(sel.date)}</span>
                              <span className="flex items-center gap-1"><ClockIcon /> {sel.slotTime}</span>
                            </p>
                          </div>
                          <p className="shrink-0 text-[15px] font-semibold text-ink">{fmtVnd(act.price * guest.guestCount)}đ</p>
                        </li>
                      );
                    })}
                    {dishSelections.map(d => (
                      <li key={d.dishId} className="flex items-center justify-between gap-3 px-5 py-3 text-[14.5px]">
                        <span className="text-ink">{d.dishName} <span className="text-[#6B7671]">×{d.qty}</span></span>
                        <span className="font-semibold text-ink">{fmtVnd(parseDishPrice(d.price) * d.qty)}đ</span>
                      </li>
                    ))}
                  </ul>
                  {dishSelections.length > 0 && (
                    <p className="px-5 pb-3 text-[12.5px] text-[#6B7671]">* Đơn ăn uống được xác nhận khi check-in.</p>
                  )}

                  <div className="relative h-5" aria-hidden="true">
                    <span className="absolute -left-2.5 top-0 h-5 w-5 rounded-full bg-white ring-1 ring-ink/[0.07]" />
                    <span className="absolute -right-2.5 top-0 h-5 w-5 rounded-full bg-white ring-1 ring-ink/[0.07]" />
                    <span className="absolute inset-x-5 top-1/2 border-t-2 border-dashed border-ink/10" />
                  </div>

                  <div className="flex items-end justify-between px-5 pb-5 pt-2">
                    <div>
                      <p className="text-[13.5px] text-[#6B7671]">Tổng thanh toán</p>
                      <p className="text-[12.5px] text-[#6B7671]">
                        {selections.length > 0 && `${selections.length} hoạt động · `}{guest.guestCount} khách
                      </p>
                    </div>
                    <p className="font-display text-[30px] font-semibold leading-none tracking-[-0.02em] text-ink">{fmtVnd(totalPrice)}đ</p>
                  </div>
                </div>

                {/* VietQR */}
                {(() => {
                  const bankId      = process.env.NEXT_PUBLIC_BANK_ID      ?? "MB";
                  const bankAccount = process.env.NEXT_PUBLIC_BANK_ACCOUNT ?? "0000000000";
                  const bankName    = process.env.NEXT_PUBLIC_BANK_NAME    ?? "SON KIEU";
                  const addInfo     = encodeURIComponent(bookingRef);
                  const qrUrl       = `https://img.vietqr.io/image/${bankId}-${bankAccount}-compact2.png?amount=${totalPrice}&addInfo=${addInfo}&accountName=${encodeURIComponent(bankName)}`;
                  return (
                    <div className="overflow-hidden rounded-[24px] bg-ink text-white">
                      <div className="px-5 pb-1 pt-5 sm:px-6">
                        <p className="font-display text-[20px] font-medium">Quét mã để thanh toán</p>
                        <p className="mt-0.5 text-[13.5px] text-white/60">Dùng app ngân hàng bất kỳ hỗ trợ VietQR</p>
                      </div>
                      <div className="flex flex-col items-center gap-6 p-5 sm:flex-row sm:items-start sm:p-6">
                        <div className="shrink-0 rounded-2xl bg-white p-3">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={qrUrl} alt="Mã VietQR thanh toán" width={168} height={168} className="h-[168px] w-[168px] object-contain" />
                        </div>
                        <dl className="grid w-full flex-1 grid-cols-2 gap-x-4 gap-y-3.5 text-left">
                          {[
                            { label: "Ngân hàng",     value: bankId,      mono: false },
                            { label: "Chủ tài khoản", value: bankName,    mono: false },
                            { label: "Số tài khoản",  value: bankAccount, mono: true  },
                            { label: "Số tiền",       value: `${fmtVnd(totalPrice)}đ`, mono: false },
                          ].map(({ label, value, mono }) => (
                            <div key={label}>
                              <dt className="text-[12px] text-white/55">{label}</dt>
                              <dd className={`mt-0.5 text-[15px] font-semibold ${mono ? "font-mono tracking-wider" : ""}`}>{value}</dd>
                            </div>
                          ))}
                          <div className="col-span-2 rounded-2xl bg-white/[0.08] px-4 py-3 ring-1 ring-white/10">
                            <dt className="text-[12px] text-white/55">Nội dung chuyển khoản (bắt buộc)</dt>
                            <dd className="mt-0.5 font-mono text-[17px] font-bold tracking-wider text-sun-100">{bookingRef}</dd>
                          </div>
                        </dl>
                      </div>
                      <p className="border-t border-white/10 px-5 py-3.5 text-center text-[13.5px] text-white/70 sm:px-6">
                        Sau khi chuyển khoản thành công, bấm <strong className="text-white">Xác nhận</strong> bên dưới.
                      </p>
                    </div>
                  );
                })()}

                {/* Refund policy */}
                <div className="rounded-[24px] bg-sun-50 p-5 ring-1 ring-sun-100">
                  <p className="text-[15px] font-semibold text-ink">Chính sách hoàn tiền</p>
                  <ul className="mt-3 space-y-2 text-[14px] leading-relaxed text-[#3B4A44]">
                    <li className="flex gap-2.5"><span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-sun" />
                      <span><strong>Trong 24 giờ</strong> sau khi chuyển khoản: có thể hoàn tiền hoặc đổi sang ngày khác.</span></li>
                    <li className="flex gap-2.5"><span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-sun" />
                      <span><strong>Sau 24 giờ:</strong> không hoàn tiền — chỉ hỗ trợ đổi lịch trong 30 ngày (1 lần, tùy chỗ còn).</span></li>
                    <li className="flex gap-2.5"><span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-sun" />
                      <span>Yêu cầu hoàn tiền cần kèm <strong>ảnh biên lai chuyển khoản</strong> thể hiện rõ số tiền, ngân hàng và mã giao dịch.</span></li>
                  </ul>
                  <p className="mt-3 text-[13.5px] text-[#5A6762]">
                    Hỗ trợ: <a href="tel:+84374245367" className="font-semibold text-jade">037 424 5367</a>
                  </p>
                </div>

                <div className="hidden gap-3 md:flex">
                  <button onClick={() => setStep(2)} className={`${BTN_SECOND} flex-1`}>← Sửa lại</button>
                  <button onClick={handleSubmit} disabled={isPending} className={`${BTN_PRIMARY} flex-[2]`}>
                    {isPending ? "Đang xử lý…" : "Tôi đã chuyển khoản — Xác nhận"}
                  </button>
                </div>
                <button onClick={() => setStep(2)} className="text-[14px] font-semibold text-jade md:hidden">← Sửa thông tin</button>

                <p className="text-center text-[13px] text-[#6B7671]">
                  Bằng cách xác nhận, bạn đồng ý với{" "}
                  <a href="/terms" className="font-semibold text-jade underline underline-offset-4">điều khoản sử dụng</a>.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* ══════ RIGHT: Summary ══════ */}
        <aside className="space-y-4 self-start lg:sticky lg:top-24">
          <div className="overflow-hidden rounded-[28px] bg-white ring-1 ring-ink/[0.07]">
            <div className="px-5 pb-3 pt-5">
              <p className="font-display text-[19px] font-medium text-ink">Đơn của bạn</p>
            </div>

            {selections.length > 0 || dishSelections.length > 0 ? (
              <>
                <ul className="divide-y divide-ink/[0.06] border-t border-ink/[0.06]">
                  {selections.map(sel => {
                    const act = activities.find(a => a.id === sel.activityId);
                    if (!act) return null;
                    return (
                      <li key={sel.activityId} className="flex items-center gap-3 px-5 py-3.5">
                        <div className={`relative h-11 w-11 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br ${act.coverGradient}`}>
                          {act.image_url && <Image src={act.image_url} alt={act.name} fill className="object-cover" sizes="44px" />}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[14px] font-semibold text-ink">{act.name}</p>
                          <p className="text-[12.5px] text-[#6B7671]">
                            {sel.date ? fmtShortDate(sel.date) : "Chưa chọn ngày"}
                            {sel.slotTime ? ` · ${sel.slotTime}` : " · chưa chọn giờ"}
                          </p>
                        </div>
                        <p className="shrink-0 text-[14px] font-semibold text-ink">{fmtVnd(act.price * guest.guestCount)}đ</p>
                      </li>
                    );
                  })}
                  {dishSelections.map(d => (
                    <li key={d.dishId} className="flex items-center justify-between gap-3 px-5 py-3">
                      <div className="min-w-0">
                        <p className="truncate text-[14px] font-semibold text-ink">{d.dishName}</p>
                        <p className="text-[12.5px] text-[#6B7671]">{d.price} × {d.qty}</p>
                      </div>
                      <p className="shrink-0 text-[14px] font-semibold text-ink">{fmtVnd(parseDishPrice(d.price) * d.qty)}đ</p>
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-between border-t border-ink/[0.06] px-5 py-3 text-[14px]">
                  <span className="text-[#6B7671]">Số khách</span>
                  <span className="font-semibold text-ink">{guest.guestCount} người</span>
                </div>
                <div className="flex items-center justify-between bg-ink px-5 py-4">
                  <span className="text-[14px] text-white/70">Tổng cộng</span>
                  <span className="font-display text-[24px] font-semibold text-white">{fmtVnd(totalPrice)}đ</span>
                </div>
              </>
            ) : (
              <div className="border-t border-ink/[0.06] px-5 py-10 text-center">
                <p className="text-[15px] font-semibold text-ink">Chưa chọn trải nghiệm nào</p>
                <p className="mt-1 text-[13.5px] text-[#6B7671]">Chọn một hoặc nhiều hoạt động ở bên trái.</p>
              </div>
            )}
          </div>

          <ul className="space-y-3 rounded-[28px] bg-sand-50 p-5 ring-1 ring-ink/[0.05]">
            {[
              { label: "Xác nhận tức thì",   desc: "Mã QR hiện ngay sau khi đặt" },
              { label: "Không cần in vé",    desc: "Check-in bằng điện thoại tại cổng" },
              { label: "Đổi lịch linh hoạt", desc: "Hỗ trợ đổi ngày theo chính sách" },
            ].map(({ label, desc }) => (
              <li key={label} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-jade-50 text-jade"><CheckIcon /></span>
                <div>
                  <p className="text-[14px] font-semibold text-ink">{label}</p>
                  <p className="text-[13px] text-[#6B7671]">{desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>

    {/* ── Sticky mobile CTA ─────────────────────────────────────── */}
    {(() => {
      const bar = "fixed bottom-0 left-0 right-0 z-30 border-t border-ink/[0.06] bg-white/95 px-4 py-3 backdrop-blur-md md:hidden";
      if (step === 1 && (selections.length > 0 || dishSelections.length > 0)) {
        return (
          <div className={bar}>
            <div className="flex items-center gap-3">
              <div className="min-w-0 flex-1">
                <p className="text-[12.5px] text-[#6B7671]">Tạm tính</p>
                <p className="truncate font-display text-[19px] font-semibold text-ink">{fmtVnd(totalPrice)}đ</p>
              </div>
              <button onClick={() => setStep(2)} disabled={!canProceedStep1()} className={`${BTN_PRIMARY} shrink-0 px-6`}>
                Tiếp tục <NextArrow />
              </button>
            </div>
          </div>
        );
      }
      if (step === 2) {
        return (
          <div className={bar}>
            <button onClick={() => setStep(3)} disabled={!canProceedStep2()} className={`${BTN_PRIMARY} w-full`}>
              Xem lại đơn <NextArrow />
            </button>
          </div>
        );
      }
      if (step === 3) {
        return (
          <div className={bar}>
            <button onClick={handleSubmit} disabled={isPending} className={`${BTN_PRIMARY} w-full`}>
              {isPending ? "Đang xử lý…" : "Tôi đã chuyển khoản — Xác nhận"}
            </button>
          </div>
        );
      }
      return null;
    })()}
    </>
  );
}
