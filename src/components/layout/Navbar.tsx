"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/* ── Navigation links ─────────────────────────────────── */
const NAV_LINKS = [
  { href: "/about",      label: "Giới thiệu" },
  { href: "/activities", label: "Trải nghiệm" },
  { href: "/dining",     label: "Ẩm thực"    },
  { href: "/gallery",    label: "Thư viện"   },
  { href: "/pricing",    label: "Bảng giá"   },
  { href: "/blog",       label: "Cẩm nang"   },
];

const MORE_LINKS = [
  { href: "/events",     label: "Sự kiện"   },
  { href: "/directions", label: "Đường đến" },
  { href: "/faq",        label: "Hỏi đáp"   },
  { href: "/contact",    label: "Liên hệ"   },
];

/* Routes that open with a full-bleed photo hero → header starts transparent */
const PHOTO_HERO_ROUTES = new Set([
  "/", "/about", "/activities", "/blog", "/contact", "/dining", "/directions",
  "/events", "/faq", "/gallery", "/pricing", "/privacy", "/terms", "/booking",
]);

function PhoneIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.24h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.79a16 16 0 0 0 6.29 6.29l.62-.61a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7a2 2 0 0 1 1.72 2.02z"/>
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const overPhoto = (PHOTO_HERO_ROUTES.has(pathname) || pathname.startsWith("/blog/") || pathname.startsWith("/activities/")) && !scrolled;
  const solid     = !overPhoto;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          solid
            ? "border-b border-ink/[0.06] bg-white/85 backdrop-blur-xl backdrop-saturate-150"
            : "border-b border-transparent bg-gradient-to-b from-black/35 to-transparent"
        }`}
      >
        <nav className={`ds-container-wide flex items-center justify-between transition-all duration-300 ${
          solid ? "h-[68px]" : "h-[84px]"
        }`}>

          {/* Logo */}
          <Link href="/" className="flex flex-shrink-0 items-center gap-3" aria-label="Sơn Kiều — Trang chủ">
            <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-white ring-1 ring-ink/10">
              <Image src="/icon.png" alt="" width={36} height={36} className="h-9 w-9 object-contain" priority />
            </span>
            <span className="leading-none">
              <span className={`block font-display text-[21px] font-semibold tracking-[-0.01em] transition-colors ${
                solid ? "text-ink" : "text-white"
              }`}>
                Sơn Kiều
              </span>
              <span className={`mt-1 block text-[10.5px] font-medium tracking-[0.04em] transition-colors ${
                solid ? "text-[#6B7671]" : "text-white/70"
              }`}>
                Khu du lịch sinh thái
              </span>
            </span>
          </Link>

          {/* Desktop links */}
          <div className={`hidden items-center gap-1 rounded-full p-1 lg:flex ${
            solid ? "" : "bg-white/10 ring-1 ring-white/15 backdrop-blur-md"
          }`}>
            {NAV_LINKS.map(link => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-full px-4 py-2 text-[14px] font-medium transition-colors ${
                    solid
                      ? active ? "bg-jade-50 text-jade-700" : "text-[#3B4A44] hover:bg-sand hover:text-ink"
                      : active ? "bg-white text-ink"        : "text-white/90 hover:bg-white/15 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <a
              href="tel:+84374245367"
              className={`hidden items-center gap-2 rounded-full px-3 py-2 text-[14px] font-semibold transition-colors xl:inline-flex ${
                solid ? "text-ink hover:bg-sand" : "text-white hover:bg-white/10"
              }`}
            >
              <PhoneIcon /> 037 424 5367
            </a>
            <Link
              href="/booking"
              className="hidden items-center gap-2 rounded-full bg-sun px-5 py-2.5 text-[14px] font-semibold
                         text-white shadow-[0_8px_20px_-8px_rgba(224,122,53,0.8)] transition
                         hover:bg-sun-600 active:scale-[0.98] md:inline-flex"
            >
              Đặt vé <ArrowIcon />
            </Link>

            <button
              onClick={() => setMenuOpen(v => !v)}
              className={`flex h-11 w-11 items-center justify-center rounded-full transition lg:hidden ${
                solid ? "text-ink hover:bg-sand" : "text-white hover:bg-white/15"
              }`}
              aria-label={menuOpen ? "Đóng menu" : "Mở menu"}
              aria-expanded={menuOpen}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <line x1="4" y1="8"  x2="20" y2="8"  />
                <line x1="4" y1="16" x2="14" y2="16" />
              </svg>
            </button>
          </div>
        </nav>
      </header>

      {/* ── Mobile sheet ──────────────────────────────────── */}
      <div
        className={`fixed inset-0 z-[60] overflow-hidden lg:hidden ${menuOpen ? "pointer-events-auto" : "pointer-events-none"}`}
        aria-hidden={!menuOpen}
      >
        <div
          onClick={() => setMenuOpen(false)}
          className={`absolute inset-0 bg-ink/50 backdrop-blur-sm transition-opacity duration-300 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          className={`absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-sand-50 shadow-float
                      transition-transform duration-300 ease-out ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex h-[72px] items-center justify-between border-b border-ink/[0.06] px-6">
            <span className="font-display text-[20px] font-semibold text-ink">Sơn Kiều</span>
            <button
              onClick={() => setMenuOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink ring-1 ring-ink/10"
              aria-label="Đóng menu"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          <div className="flex flex-1 flex-col overflow-y-auto px-6 py-6">
            <div className="grid gap-1">
              {NAV_LINKS.map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-[22px] font-medium transition ${
                    isActive(link.href) ? "bg-jade-50 text-jade-700" : "text-ink hover:bg-white"
                  }`}
                >
                  {link.label}
                  <span className="text-[#6B7671]"><ArrowIcon /></span>
                </Link>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-ink/[0.06] pt-6">
              {MORE_LINKS.map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-full bg-white px-4 py-2 text-[14px] font-medium text-[#3B4A44] ring-1 ring-ink/10 transition hover:text-ink"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="mt-auto grid gap-3 pt-8">
              <a href="tel:+84374245367" className="ds-btn-outline w-full">
                <PhoneIcon /> Gọi 037 424 5367
              </a>
              <Link href="/booking" className="ds-btn-primary w-full py-3.5">
                Đặt vé ngay <ArrowIcon />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
