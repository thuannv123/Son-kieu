"use client";

import { useState, useRef, useEffect } from "react";
import QRCodeDisplay from "@/components/booking/QRCodeDisplay";

const STATUS_LABEL: Record<string, string> = {
  PENDING:    "Chờ thanh toán",
  PAID:       "Đã thanh toán",
  CHECKED_IN: "Đã check-in",
  CANCELLED:  "Đã hủy",
};
const STATUS_STYLE: Record<string, { pill: string; dot: string }> = {
  PENDING:    { pill: "bg-sun-50 text-sun-700",    dot: "bg-sun"     },
  PAID:       { pill: "bg-jade-50 text-jade-700",  dot: "bg-jade"    },
  CHECKED_IN: { pill: "bg-sand text-ink",          dot: "bg-ink"     },
  CANCELLED:  { pill: "bg-red-50 text-red-700",    dot: "bg-red-500" },
};
function fmt(n: number) { return new Intl.NumberFormat("vi-VN").format(n); }

interface Dish { dish_name: string; qty: number; unit_price: string; }
interface Activity { name: string; category: string; price: number; }
interface Ticket {
  bookingRef:  string | null;
  status:      string;
  guestName:   string;
  guestCount:  number;
  date:        string;
  time:        string;
  totalPrice:  number;
  qrToken:     string | null;
  activities:  Activity[];
  dishes:      Dish[];
}

export default function TicketCheckerWidget() {
  const [open,      setOpen]      = useState(false);
  const [mode,      setMode]      = useState<"ref" | "phone">("ref");
  const [input,     setInput]     = useState("");
  const [loading,   setLoading]   = useState(false);
  const [verifying, setVerifying] = useState<string | null>(null);
  const [tickets,   setTickets]   = useState<Ticket[] | null>(null);
  const [error,     setError]     = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 100);
  }, [open]);

  function reset() {
    setInput(""); setTickets(null); setError(""); setVerifying(null);
  }

  async function search(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    setLoading(true); setError(""); setTickets(null);
    try {
      const param = mode === "ref"
        ? `ref=${encodeURIComponent(input.trim().toUpperCase())}`
        : `phone=${encodeURIComponent(input.trim())}`;
      const res  = await fetch(`/api/check-ticket?${param}`, { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) setError(data.error ?? "Không tìm thấy vé");
      else setTickets(data.tickets ?? []);
    } catch {
      setError("Lỗi kết nối. Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  }

  async function verifyPayment(ref: string) {
    setVerifying(ref);
    try {
      const res  = await fetch("/api/verify-payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ref }),
      });
      const data = await res.json();
      if (data.found && (data.confirmed || data.alreadyPaid)) {
        setTickets(prev => prev?.map(t =>
          t.bookingRef === ref ? { ...t, status: "PAID" } : t
        ) ?? null);
      } else {
        setError("Chưa tìm thấy giao dịch trong hệ thống SePay.");
      }
    } catch {
      setError("Lỗi kết nối SePay.");
    } finally {
      setVerifying(null);
    }
  }

  function fmtDate(d: string) {
    if (!d) return "—";
    return new Date(d + "T00:00:00").toLocaleDateString("vi-VN", { dateStyle: "medium" });
  }

  const close = () => { setOpen(false); reset(); };

  return (
    <>
      {/* ── Backdrop ────────────────────────────────────────────── */}
      {open && (
        <div className="fixed inset-0 z-40 bg-ink/40 backdrop-blur-[2px]" onClick={close} />
      )}

      {/* ── Panel ───────────────────────────────────────────────── */}
      <div
        role="dialog"
        aria-label="Kiểm tra vé"
        aria-hidden={!open}
        className={`fixed bottom-20 right-4 z-50 flex max-h-[min(80vh,720px)] w-[400px] max-w-[calc(100vw-2rem)] flex-col
          overflow-hidden rounded-[28px] bg-sand-50 shadow-float ring-1 ring-ink/10
          transition-all duration-300 ease-out
          ${open ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between bg-ink px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-sun-100">
              <TicketIcon size={18} />
            </span>
            <div>
              <p className="font-display text-[18px] font-medium leading-tight text-white">Kiểm tra vé</p>
              <p className="text-[12.5px] text-white/60">Tra cứu vé và mã QR check-in</p>
            </div>
          </div>
          <button onClick={close} aria-label="Đóng"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto">

          {/* Search form */}
          {!tickets && (
            <div className="space-y-4 p-5">
              <div className="grid grid-cols-2 gap-1 rounded-full bg-white p-1 ring-1 ring-ink/[0.08]">
                {(["ref", "phone"] as const).map(m => (
                  <button key={m} type="button" onClick={() => { setMode(m); setInput(""); setError(""); }}
                    aria-pressed={mode === m}
                    className={`rounded-full py-2 text-[13.5px] font-semibold transition ${
                      mode === m ? "bg-ink text-white" : "text-[#5A6762] hover:text-ink"
                    }`}>
                    {m === "ref" ? "Mã đặt vé" : "Số điện thoại"}
                  </button>
                ))}
              </div>

              <form onSubmit={search} className="space-y-3">
                <label className="block">
                  <span className="mb-1.5 block text-[13px] font-semibold text-[#3B4A44]">
                    {mode === "ref" ? "Mã đặt vé (in trên email / vé)" : "Số điện thoại khi đặt vé"}
                  </span>
                  <input
                    ref={inputRef}
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    inputMode={mode === "phone" ? "tel" : "text"}
                    placeholder={mode === "ref" ? "VD: AMF-AE11ED93" : "VD: 0901 234 567"}
                    className={`ds-input ${mode === "ref" ? "font-mono uppercase tracking-wider placeholder:font-sans placeholder:normal-case placeholder:tracking-normal" : ""}`}
                  />
                </label>
                {error && (
                  <p role="alert" className="rounded-2xl bg-red-50 px-4 py-2.5 text-[13.5px] text-red-700">{error}</p>
                )}
                <button type="submit" disabled={loading || !input.trim()} className="ds-btn-primary w-full py-3.5 disabled:opacity-50">
                  {loading ? "Đang tìm…" : "Tra cứu vé"}
                </button>
              </form>
            </div>
          )}

          {/* Results */}
          {tickets && (
            <div className="space-y-4 p-4">
              <div className="flex items-center justify-between px-1">
                <p className="text-[13.5px] font-semibold text-[#3B4A44]">
                  {tickets.length > 0 ? `Tìm thấy ${tickets.length} vé` : "Không tìm thấy vé nào"}
                </p>
                <button onClick={reset} className="text-[13.5px] font-semibold text-jade transition hover:text-sun-600">
                  ← Tìm lại
                </button>
              </div>

              {error && (
                <p role="alert" className="rounded-2xl bg-red-50 px-4 py-2.5 text-[13.5px] text-red-700">{error}</p>
              )}

              {tickets.map(t => {
                const st = STATUS_STYLE[t.status] ?? STATUS_STYLE.PENDING;
                const showQr = (t.status === "PAID" || t.status === "CHECKED_IN") && t.qrToken;
                return (
                  <article key={t.bookingRef ?? t.guestName} className="overflow-hidden rounded-[24px] bg-white ring-1 ring-ink/[0.07]">
                    {/* Top: status + ref */}
                    <div className="flex items-center justify-between gap-3 px-5 pt-5">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12.5px] font-semibold ${st.pill}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${st.dot}`} />
                        {STATUS_LABEL[t.status] ?? t.status}
                      </span>
                      {t.bookingRef && (
                        <span className="font-mono text-[12.5px] font-semibold text-[#6B7671]">{t.bookingRef}</span>
                      )}
                    </div>

                    {/* Guest */}
                    <div className="px-5 pt-4">
                      <p className="font-display text-[22px] font-medium leading-tight text-ink">{t.guestName}</p>
                      <dl className="mt-4 grid grid-cols-3 gap-3 rounded-2xl bg-sand-50 p-3.5">
                        <div>
                          <dt className="text-[11.5px] text-[#6B7671]">Ngày</dt>
                          <dd className="mt-0.5 text-[14px] font-semibold text-ink">{fmtDate(t.date)}</dd>
                        </div>
                        <div>
                          <dt className="text-[11.5px] text-[#6B7671]">Giờ</dt>
                          <dd className="mt-0.5 text-[14px] font-semibold text-ink">{t.time || "—"}</dd>
                        </div>
                        <div>
                          <dt className="text-[11.5px] text-[#6B7671]">Số khách</dt>
                          <dd className="mt-0.5 text-[14px] font-semibold text-ink">{t.guestCount}</dd>
                        </div>
                      </dl>
                    </div>

                    {/* Items */}
                    {(t.activities.length > 0 || t.dishes.length > 0) && (
                      <ul className="mt-4 divide-y divide-ink/[0.06] px-5">
                        {t.activities.map((a, i) => (
                          <li key={`a${i}`} className="flex items-center justify-between gap-3 py-2.5 text-[14px]">
                            <span className="text-ink">{a.name}</span>
                            {a.price > 0 && <span className="shrink-0 font-semibold text-ink">{fmt(a.price)}đ</span>}
                          </li>
                        ))}
                        {t.dishes.map((d, i) => (
                          <li key={`d${i}`} className="flex items-center justify-between gap-3 py-2.5 text-[14px]">
                            <span className="text-ink">{d.dish_name} <span className="text-[#6B7671]">×{d.qty}</span></span>
                            <span className="shrink-0 font-semibold text-ink">{d.unit_price}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-2 flex items-center justify-between px-5 pb-5 pt-3">
                      <span className="text-[13.5px] text-[#6B7671]">Tổng thanh toán</span>
                      <span className="font-display text-[22px] font-semibold text-ink">{fmt(t.totalPrice)}đ</span>
                    </div>

                    {/* Perforation */}
                    {(showQr || (t.status === "PENDING" && t.bookingRef)) && (
                      <div className="relative h-5" aria-hidden="true">
                        <span className="absolute -left-2.5 top-0 h-5 w-5 rounded-full bg-sand-50 ring-1 ring-ink/[0.07]" />
                        <span className="absolute -right-2.5 top-0 h-5 w-5 rounded-full bg-sand-50 ring-1 ring-ink/[0.07]" />
                        <span className="absolute inset-x-5 top-1/2 border-t-2 border-dashed border-ink/10" />
                      </div>
                    )}

                    {/* QR */}
                    {showQr && (
                      <div className="flex flex-col items-center gap-2.5 px-5 pb-6 pt-3">
                        <div className="rounded-2xl bg-white p-3 ring-1 ring-ink/[0.08]">
                          <QRCodeDisplay value={t.qrToken!} size={150} />
                        </div>
                        <p className="text-[13.5px] font-semibold text-ink">Đưa mã này tại cổng để check-in</p>
                      </div>
                    )}

                    {/* Verify if pending */}
                    {t.status === "PENDING" && t.bookingRef && (
                      <div className="px-5 pb-5 pt-2">
                        <p className="mb-3 text-[13.5px] leading-relaxed text-[#5A6762]">
                          Vé chưa được xác nhận thanh toán. Nếu bạn đã chuyển khoản, bấm để hệ thống kiểm tra lại.
                        </p>
                        <button
                          onClick={() => verifyPayment(t.bookingRef!)}
                          disabled={verifying === t.bookingRef}
                          className="ds-btn-outline w-full disabled:opacity-50">
                          {verifying === t.bookingRef ? "Đang kiểm tra giao dịch…" : "Đã chuyển khoản? Xác nhận ngay"}
                        </button>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-ink/[0.06] px-5 py-3 text-center text-[13px] text-[#6B7671]">
          Cần hỗ trợ? Gọi <a href="tel:+84374245367" className="font-semibold text-jade">037 424 5367</a>
        </div>
      </div>

      {/* ── Floating trigger ────────────────────────────────────── */}
      <button
        onClick={() => (open ? close() : setOpen(true))}
        aria-expanded={open}
        className={`fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full px-5 py-3 text-[14px] font-semibold
          shadow-[0_12px_30px_-10px_rgba(15,36,29,0.6)] transition-all duration-300 active:scale-[0.98]
          ${open ? "bg-white text-ink ring-1 ring-ink/10 hover:bg-sand" : "bg-ink text-white hover:bg-ink-800"}`}
      >
        {open ? (
          <>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
            Đóng
          </>
        ) : (
          <>
            <span className="text-sun-100"><TicketIcon size={17} /></span>
            Kiểm tra vé
          </>
        )}
      </button>
    </>
  );
}

function TicketIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v2z"/>
      <path d="M13 5v2M13 17v2M13 11v2"/>
    </svg>
  );
}
