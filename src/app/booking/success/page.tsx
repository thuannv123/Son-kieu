import type { Metadata } from "next";
import Link from "next/link";
import QRCodeDisplay from "@/components/booking/QRCodeDisplay";
import PaymentStatusPoller from "@/components/booking/PaymentStatusPoller";
import SocialShare from "@/components/booking/SocialShare";

export const metadata: Metadata = {
  title: "Đặt Vé Thành Công | Sơn Kiều",
};

interface BookingItem { token: string; activity: string; date: string; time: string; price: number; }
interface DishItem    { dishName: string; qty: number; price: string; }

interface PageProps {
  searchParams: Promise<{
    name?:       string;
    email?:      string;
    phone?:      string;
    guests?:     string;
    total?:      string;
    bookings?:   string;
    dishes?:     string;
    bookingRef?: string;
    /* legacy */
    token?:    string;
    activity?: string;
    date?:     string;
    time?:     string;
  }>;
}

function fmt(n: number) {
  return new Intl.NumberFormat("vi-VN").format(n);
}
function fmtDate(d: string) {
  if (!d || d === "—") return "—";
  return new Date(d + "T00:00:00").toLocaleDateString("vi-VN", { dateStyle: "long" });
}

export default async function BookingSuccessPage({ searchParams }: PageProps) {
  const p      = await searchParams;
  const name   = p.name   ?? "Khách";
  const email  = p.email  ?? "";
  const phone  = p.phone  ?? "";
  const guests = Number(p.guests ?? 1);
  const total  = Number(p.total  ?? 0);
  const bookingRef = p.bookingRef ?? "";

  let bookings: BookingItem[] = [];
  if (p.bookings) {
    try { bookings = JSON.parse(decodeURIComponent(p.bookings)); } catch { /* ignore */ }
  }
  if (bookings.length === 0 && p.token) {
    bookings = [{ token: p.token, activity: p.activity ?? "—", date: p.date ?? "—", time: p.time ?? "—", price: total }];
  }

  let dishes: DishItem[] = [];
  if (p.dishes) {
    try { dishes = JSON.parse(decodeURIComponent(p.dishes)); } catch { /* ignore */ }
  }

  const grandTotal = total || bookings.reduce((s, b) => s + (b.price ?? 0), 0);
  const sharedDate = bookings[0]?.date ?? "—";
  const sharedTime = bookings[0]?.time ?? "—";

  return (
    <main className="min-h-screen bg-sand-50 pb-20 pt-[68px]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink px-5 pb-28 pt-14 text-center">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-jade/40 blur-[110px]" />
        <div className="pointer-events-none absolute -bottom-40 -left-32 h-[380px] w-[380px] rounded-full bg-sun/20 blur-[110px]" />
        <div className="relative">
          <span className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-jade-300 text-ink">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
          </span>
          <h1 className="font-display text-[clamp(2.2rem,5vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.025em] text-white">
            Đặt vé thành công!
          </h1>
          <p className="mx-auto mt-4 max-w-md text-[16.5px] leading-relaxed text-white/75">
            Cảm ơn <span className="font-semibold text-white">{name}</span> —{" "}
            {bookings.length > 1 ? `${bookings.length} hoạt động đã được ghi nhận.` : "vé của bạn đã được ghi nhận."}
          </p>
          {sharedDate !== "—" && (
            <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-[14px] text-white/85 ring-1 ring-white/15">
              {fmtDate(sharedDate)}{sharedTime !== "—" && <> · {sharedTime}</>}
            </p>
          )}
        </div>
      </section>

      <div className="relative mx-auto -mt-16 max-w-2xl space-y-5 px-4">

        {/* Payment status (auto-polls until PAID) */}
        <PaymentStatusPoller bookingRef={bookingRef} />

        {/* Ticket */}
        <article className="overflow-hidden rounded-[28px] bg-white shadow-lift ring-1 ring-ink/[0.06]">
          <div className="flex items-center justify-between gap-4 px-6 pb-4 pt-6">
            <div>
              <p className="text-[13px] font-semibold text-sun-600">Vé điện tử</p>
              <p className="font-display text-[22px] font-medium text-ink">Khu Du Lịch Sơn Kiều</p>
            </div>
            {bookingRef && (
              <div className="text-right">
                <p className="text-[12px] text-[#6B7671]">Mã đặt vé</p>
                <p className="font-mono text-[15px] font-bold tracking-wider text-ink">{bookingRef}</p>
              </div>
            )}
          </div>

          <dl className="mx-6 grid grid-cols-3 gap-3 rounded-2xl bg-sand-50 p-4">
            {[
              { label: "Khách hàng",    value: name   },
              { label: "Số điện thoại", value: phone || "—" },
              { label: "Số khách",      value: `${guests} người` },
            ].map(({ label, value }) => (
              <div key={label} className="min-w-0">
                <dt className="text-[12px] text-[#6B7671]">{label}</dt>
                <dd className="mt-0.5 truncate text-[14.5px] font-semibold text-ink">{value}</dd>
              </div>
            ))}
          </dl>

          {(bookings.length > 0 || dishes.length > 0) && (
            <ul className="mt-2 divide-y divide-ink/[0.06] px-6">
              {bookings.map((b, idx) => (
                <li key={b.token ?? idx} className="flex items-center justify-between gap-4 py-3.5">
                  <div className="min-w-0">
                    <p className="truncate text-[15px] font-semibold text-ink">{b.activity}</p>
                    <p className="text-[13px] text-[#6B7671]">{fmtDate(b.date)} · {b.time}</p>
                  </div>
                  <p className="shrink-0 text-[15px] font-semibold text-ink">{fmt(b.price)}đ</p>
                </li>
              ))}
              {dishes.map((d, i) => (
                <li key={`d${i}`} className="flex items-center justify-between gap-4 py-3">
                  <p className="text-[14.5px] text-ink">{d.dishName} <span className="text-[#6B7671]">×{d.qty}</span></p>
                  <p className="shrink-0 text-[14.5px] font-semibold text-ink">{d.price}</p>
                </li>
              ))}
            </ul>
          )}
          {dishes.length > 0 && (
            <p className="px-6 pb-1 text-[12.5px] text-[#6B7671]">* Đơn ăn uống được xác nhận khi check-in.</p>
          )}

          <div className="flex items-end justify-between px-6 pb-5 pt-3">
            <div>
              <p className="text-[13.5px] text-[#6B7671]">Tổng thanh toán</p>
              <p className="text-[12.5px] text-[#6B7671]">
                {bookings.length > 0 && `${bookings.length} hoạt động · `}{guests} khách
              </p>
            </div>
            <p className="font-display text-[30px] font-semibold leading-none tracking-[-0.02em] text-ink">{fmt(grandTotal)}đ</p>
          </div>

          {/* Perforation */}
          <div className="relative h-6" aria-hidden="true">
            <span className="absolute -left-3 top-0 h-6 w-6 rounded-full bg-sand-50" />
            <span className="absolute -right-3 top-0 h-6 w-6 rounded-full bg-sand-50" />
            <span className="absolute inset-x-6 top-1/2 border-t-2 border-dashed border-ink/10" />
          </div>

          {/* QR — one code for the whole order */}
          <div className="flex flex-col items-center gap-3 px-6 pb-8 pt-4">
            <div className="rounded-3xl bg-white p-4 ring-1 ring-ink/[0.08]">
              <QRCodeDisplay value={bookingRef || bookings[0]?.token || ""} size={200} />
            </div>
            <p className="text-[15px] font-semibold text-ink">Đưa mã này tại cổng để check-in</p>
            {bookings.length > 1 && (
              <p className="text-[13px] text-[#6B7671]">1 mã QR dùng cho cả {bookings.length} hoạt động</p>
            )}
          </div>
        </article>

        {/* Email confirmation */}
        {email && (
          <div className="flex items-center gap-4 rounded-3xl bg-white p-5 ring-1 ring-ink/[0.06]">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-jade-50 text-jade">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
              </svg>
            </span>
            <div className="min-w-0">
              <p className="text-[15px] font-semibold text-ink">Vé đã được gửi tới email</p>
              <p className="truncate text-[14px] text-[#6B7671]">{email} — kiểm tra cả hộp thư Spam nếu chưa thấy.</p>
            </div>
          </div>
        )}

        {/* Reminders */}
        <div className="rounded-3xl bg-white p-6 ring-1 ring-ink/[0.06]">
          <p className="font-display text-[19px] font-medium text-ink">Lưu ý khi tham quan</p>
          <ul className="mt-4 space-y-3">
            {[
              "Có mặt trước giờ đã chọn 15 phút để check-in tại cổng.",
              "Mang giày đế bám khi khám phá hang động.",
              "Cần hỗ trợ? Gọi 037 424 5367 (7:00–17:00 hằng ngày).",
            ].map(t => (
              <li key={t} className="flex items-start gap-3 text-[15px] leading-relaxed text-[#3B4A44]">
                <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-sun" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Social share */}
        <SocialShare />

        {/* CTA */}
        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <Link href="/activities" className="ds-btn-primary flex-1 py-3.5 text-[15px]">
            Khám phá thêm hoạt động
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </Link>
          <Link href="/" className="ds-btn-outline flex-1 py-3.5 text-[15px]">Về trang chủ</Link>
        </div>
      </div>
    </main>
  );
}
