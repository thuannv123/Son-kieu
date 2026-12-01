"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const EXPLORE = [
  { href: "/activities",                 label: "Tất cả trải nghiệm" },
  { href: "/activities?cat=CAVE",        label: "Hang động"          },
  { href: "/activities?cat=LAKE",        label: "Hồ bơi thiên nhiên" },
  { href: "/activities?cat=SIGHTSEEING", label: "Tham quan sinh thái" },
  { href: "/dining",                     label: "Ẩm thực"            },
  { href: "/gallery",                    label: "Thư viện ảnh"       },
];

const INFO = [
  { href: "/about",      label: "Về chúng tôi"        },
  { href: "/pricing",    label: "Bảng giá"            },
  { href: "/events",     label: "Sự kiện"             },
  { href: "/faq",        label: "Câu hỏi thường gặp"  },
  { href: "/directions", label: "Hướng dẫn đường đến" },
  { href: "/contact",    label: "Liên hệ"             },
];

function Fb() { return <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>; }
function Ig() { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>; }
function Yt() { return <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.4a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#0F241D"/></svg>; }

export default function Footer() {
  const [email,    setEmail]    = useState("");
  const [subState, setSubState] = useState<"idle" | "loading" | "done">("idle");

  async function handleSubscribe(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubState("loading");
    try {
      await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
    } catch {/* silent */}
    setSubState("done");
  }

  return (
    <footer className="mt-6 bg-ink text-white">
      <div className="ds-container-wide">

        {/* Top: brand statement + newsletter */}
        <div className="grid gap-10 border-b border-white/10 py-16 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-white">
                <Image src="/icon.png" alt="" width={36} height={36} className="h-9 w-9 object-contain" />
              </span>
              <span className="font-display text-[24px] font-semibold">Sơn Kiều</span>
            </Link>
            <p className="mt-6 max-w-xl font-display text-[clamp(1.6rem,3vw,2.4rem)] font-normal leading-[1.2] tracking-[-0.015em] text-white/90">
              Hang động, suối ngọc và đại ngàn Trường Sơn — <em className="italic text-sun-100">chờ bạn ghé chơi.</em>
            </p>
          </div>

          <div className="rounded-[28px] bg-white/[0.06] p-6 ring-1 ring-white/10">
            <p className="text-[16px] font-semibold">Nhận ưu đãi & lịch sự kiện</p>
            <p className="mt-1 text-[14px] text-white/60">Mỗi tháng một email, không spam.</p>
            {subState === "done" ? (
              <p className="mt-4 rounded-full bg-jade/30 px-5 py-3 text-[14px] font-semibold text-jade-100">
                ✓ Cảm ơn bạn đã đăng ký!
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4 flex gap-2 rounded-full bg-white p-1.5">
                <label htmlFor="footer-email" className="sr-only">Email</label>
                <input
                  id="footer-email"
                  type="email" required placeholder="Email của bạn"
                  value={email} onChange={e => setEmail(e.target.value)}
                  className="min-w-0 flex-1 !rounded-full border-0 bg-transparent px-4 text-[15px] text-ink
                             placeholder:text-[#6B7671] focus:outline-none focus:ring-0"
                />
                <button
                  type="submit" disabled={subState === "loading"}
                  className="shrink-0 rounded-full bg-sun px-5 py-2.5 text-[14px] font-semibold text-white
                             transition hover:bg-sun-600 disabled:opacity-50"
                >
                  {subState === "loading" ? "…" : "Đăng ký"}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Columns */}
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="font-sans text-[13px] font-semibold uppercase tracking-[0.1em] text-white/45">Liên hệ</h3>
            <ul className="mt-5 space-y-3.5 text-[15px] text-white/75">
              <li>Xã Trường Sơn, Tỉnh Quảng Trị</li>
              <li><a href="tel:+84374245367" className="font-semibold text-white transition hover:text-sun-100">037 424 5367</a></li>
              <li>08:00 – 17:00 · Mỗi ngày</li>
            </ul>
            <div className="mt-6 flex gap-2">
              {[
                { icon: <Fb />, label: "Facebook",  href: "#" },
                { icon: <Ig />, label: "Instagram", href: "#" },
                { icon: <Yt />, label: "YouTube",   href: "#" },
              ].map(({ icon, label, href }) => (
                <a key={label} href={href} aria-label={label}
                   className="flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.07]
                              text-white/75 transition hover:bg-white hover:text-ink">
                  {icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-sans text-[13px] font-semibold uppercase tracking-[0.1em] text-white/45">Khám phá</h3>
            <ul className="mt-5 space-y-3">
              {EXPLORE.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-[15px] text-white/75 transition hover:text-white">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-[13px] font-semibold uppercase tracking-[0.1em] text-white/45">Thông tin</h3>
            <ul className="mt-5 space-y-3">
              {INFO.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-[15px] text-white/75 transition hover:text-white">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-[13px] font-semibold uppercase tracking-[0.1em] text-white/45">Đặt vé</h3>
            <p className="mt-5 text-[15px] leading-relaxed text-white/75">
              Nhận vé QR ngay sau khi thanh toán. Đến cổng chỉ cần quét mã.
            </p>
            <Link href="/booking" className="ds-btn-primary mt-5">
              Đặt vé ngay
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-7 text-[13px] text-white/45 sm:flex-row">
          <p>© {new Date().getFullYear()} Khu Du Lịch Sinh Thái Sơn Kiều</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="transition hover:text-white">Chính sách bảo mật</Link>
            <Link href="/terms"   className="transition hover:text-white">Điều khoản sử dụng</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
