"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";

type Category = "all" | "cave" | "lake" | "tour" | "food" | "resort";

interface Photo {
  id: string;
  src: string;
  label: string;
  sublabel: string;
  category: Category;
}

const TABS: { key: Category; label: string }[] = [
  { key: "all",    label: "Tất cả"    },
  { key: "lake",   label: "Hồ & Suối" },
  { key: "cave",   label: "Hang động" },
  { key: "tour",   label: "Tham quan" },
  { key: "food",   label: "Ẩm thực"   },
  { key: "resort", label: "Khu nghỉ"  },
];

/* ── Lightbox ─────────────────────────────────────────────────────── */
function Lightbox({
  photo,
  photos,
  onClose,
  onPrev,
  onNext,
}: {
  photo: Photo;
  photos: Photo[];
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const idx = photos.indexOf(photo);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape")     onClose();
      if (e.key === "ArrowLeft")  onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose, onPrev, onNext]);

  return (
    <div className="fixed inset-0 z-[70] flex flex-col bg-ink/95 backdrop-blur-md" onClick={onClose}
      role="dialog" aria-modal="true" aria-label={photo.label}>

      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-4 md:px-8" onClick={e => e.stopPropagation()}>
        <span className="rounded-full bg-white/10 px-3.5 py-1.5 text-[13px] font-medium text-white/80">
          {idx + 1} / {photos.length}
        </span>
        <button onClick={onClose}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          aria-label="Đóng">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>

      {/* Image */}
      <div className="relative flex-1" onClick={e => e.stopPropagation()}>
        <Image src={photo.src} alt={photo.label} fill className="object-contain" sizes="100vw" priority />

        {idx > 0 && (
          <button onClick={onPrev} aria-label="Ảnh trước"
            className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full
                       bg-white/90 text-ink shadow-lift transition hover:bg-white md:left-8">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
        )}
        {idx < photos.length - 1 && (
          <button onClick={onNext} aria-label="Ảnh tiếp theo"
            className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full
                       bg-white/90 text-ink shadow-lift transition hover:bg-white md:right-8">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        )}
      </div>

      {/* Caption */}
      <div className="mx-auto flex w-full max-w-4xl flex-col items-start justify-between gap-4 px-5 py-6 sm:flex-row sm:items-center md:px-8"
        onClick={e => e.stopPropagation()}>
        <div>
          <span className="text-[13px] font-semibold text-sun-100">{photo.sublabel}</span>
          <h3 className="mt-1 font-display text-[22px] font-medium leading-snug text-white">{photo.label}</h3>
          <p className="mt-1 text-[13.5px] text-white/50">Khu Du Lịch Sinh Thái Sơn Kiều · Trường Sơn, Quảng Trị</p>
        </div>
        <Link href="/booking" className="ds-btn-primary shrink-0">
          Đặt vé
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </Link>
      </div>
    </div>
  );
}

/* ── Page ─────────────────────────────────────────────────────────── */
export default function GalleryPage() {
  const [photos,   setPhotos]   = useState<Photo[]>([]);
  const [loading,  setLoading]  = useState(true);
  const [active,   setActive]   = useState<Category>("all");
  const [lightbox, setLightbox] = useState<Photo | null>(null);

  useEffect(() => {
    fetch("/api/gallery")
      .then(r => r.json())
      .then(d => setPhotos(d.photos ?? []))
      .finally(() => setLoading(false));
  }, []);

  const visible = active === "all" ? photos : photos.filter(p => p.category === active);

  const openAt = useCallback((photo: Photo) => setLightbox(photo), []);

  const movePrev = useCallback(() => {
    if (!lightbox) return;
    const idx = visible.indexOf(lightbox);
    if (idx > 0) setLightbox(visible[idx - 1]);
  }, [lightbox, visible]);

  const moveNext = useCallback(() => {
    if (!lightbox) return;
    const idx = visible.indexOf(lightbox);
    if (idx < visible.length - 1) setLightbox(visible[idx + 1]);
  }, [lightbox, visible]);

  return (
    <main className="min-h-screen bg-white">

      <PageHero
        title="Khoảnh khắc Sơn Kiều"
        eyebrow="Thư viện ảnh"
        subtitle="Hang động huyền bí, hồ suối xanh ngọc, ẩm thực núi rừng và những ngày vui của du khách."
        crumbs={[{ label: "Thư viện ảnh" }]}
        size="compact"
      />

      <div className="ds-container-wide pb-24 pt-10 md:pt-12">

        {/* Filter */}
        <div className="-mx-5 mb-10 flex gap-2 overflow-x-auto px-5 pb-1 scrollbar-none md:mx-0 md:flex-wrap md:px-0">
          {TABS.map(({ key, label }) => {
            const count = key === "all" ? photos.length : photos.filter(p => p.category === key).length;
            if (!loading && key !== "all" && count === 0) return null;
            const isActive = active === key;
            return (
              <button
                key={key}
                onClick={() => setActive(key)}
                aria-pressed={isActive}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-semibold transition-colors ${
                  isActive
                    ? "bg-ink text-white"
                    : "bg-white text-[#3B4A44] ring-1 ring-ink/10 hover:bg-sand hover:text-ink"
                }`}
              >
                {label}
                {!loading && (
                  <span className={`text-[12.5px] font-medium ${isActive ? "text-white/60" : "text-[#6B7671]"}`}>{count}</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid auto-rows-[160px] grid-cols-2 gap-3 md:auto-rows-[220px] md:grid-cols-4 md:gap-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className={`animate-pulse rounded-[22px] bg-sand-100 ${i % 6 === 0 ? "col-span-2 row-span-2" : ""}`} />
            ))}
          </div>
        ) : visible.length === 0 ? (
          <div className="flex flex-col items-center rounded-[28px] bg-sand-100 px-6 py-20 text-center">
            <p className="font-display text-[24px] font-medium text-ink">
              {photos.length === 0 ? "Thư viện đang được cập nhật" : "Chưa có ảnh trong mục này"}
            </p>
            <p className="mt-2 text-[15px] text-[#6B7671]">
              {photos.length === 0 ? "Quay lại sau nhé!" : "Thử chọn mục khác"}
            </p>
            {photos.length > 0 && (
              <button onClick={() => setActive("all")} className="ds-btn-outline mt-6">Xem tất cả ảnh</button>
            )}
          </div>
        ) : (
          <div className="grid auto-rows-[160px] grid-flow-dense grid-cols-2 gap-3 md:auto-rows-[220px] md:grid-cols-4 md:gap-4">
            {visible.map((photo, i) => {
              const big = i % 6 === 0;
              return (
                <button
                  key={photo.id}
                  onClick={() => openAt(photo)}
                  className={`group relative overflow-hidden rounded-[22px] bg-sand text-left
                              focus:outline-none focus-visible:ring-4 focus-visible:ring-sun/40 ${
                    big ? "col-span-2 row-span-2" : ""
                  }`}
                  aria-label={`Xem ảnh: ${photo.label}`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.label}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    sizes={big ? "(max-width:768px) 100vw, 50vw" : "(max-width:768px) 50vw, 25vw"}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/5 to-transparent
                                  opacity-80 transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100" />
                  <div className="absolute inset-x-0 bottom-0 p-3.5 transition-all duration-300 md:translate-y-2 md:p-5
                                  md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                    <span className="text-[12px] font-semibold text-sun-100">{photo.sublabel}</span>
                    <p className={`mt-0.5 font-display font-medium leading-snug text-white ${big ? "text-[16px] md:text-[22px]" : "line-clamp-2 text-[14px] md:text-[16px]"}`}>
                      {photo.label}
                    </p>
                  </div>
                  <span className="absolute right-3 top-3 hidden h-9 w-9 items-center justify-center rounded-full bg-white/85
                                   text-ink opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 md:flex">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                    </svg>
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* CTA */}
        {!loading && photos.length > 0 && (
          <div className="mt-16 flex flex-col items-center justify-between gap-6 rounded-[28px] bg-sand-100 p-8 text-center md:flex-row md:p-10 md:text-left">
            <div>
              <p className="font-display text-[clamp(1.5rem,2.6vw,2rem)] font-medium tracking-[-0.02em] text-ink">
                Tự tay chụp những khoảnh khắc này
              </p>
              <p className="mt-2 text-[15.5px] text-[#6B7671]">Đặt vé online, nhận QR ngay — mở cửa 08:00–17:00 mỗi ngày.</p>
            </div>
            <Link href="/booking" className="ds-btn-primary shrink-0 px-7 py-3.5">
              Đặt vé ngay
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </Link>
          </div>
        )}
      </div>

      {lightbox && (
        <Lightbox
          photo={lightbox}
          photos={visible}
          onClose={() => setLightbox(null)}
          onPrev={movePrev}
          onNext={moveNext}
        />
      )}
    </main>
  );
}
