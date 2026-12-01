"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";

export interface GalleryPhoto { id: string; src: string; label: string }

export default function ActivityGallery({ photos, title = "Hình ảnh thực tế" }: { photos: GalleryPhoto[]; title?: string }) {
  const [open, setOpen] = useState<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const prev  = useCallback(() => setOpen(i => (i === null ? i : (i - 1 + photos.length) % photos.length)), [photos.length]);
  const next  = useCallback(() => setOpen(i => (i === null ? i : (i + 1) % photos.length)), [photos.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, close, prev, next]);

  if (photos.length === 0) return null;
  const shown = photos.slice(0, 5);
  const extra = photos.length - shown.length;
  const current = open !== null ? photos[open] : null;

  return (
    <section className="mb-14">
      <div className="mb-5 flex items-end justify-between gap-4">
        <h2 className="font-display text-[clamp(1.45rem,2.6vw,1.85rem)] font-medium tracking-[-0.02em] text-ink">{title}</h2>
        <span className="text-[14px] text-[#6B7671]">{photos.length} ảnh</span>
      </div>

      <div className="grid auto-rows-[120px] grid-cols-2 gap-3 sm:auto-rows-[150px] sm:grid-cols-4">
        {shown.map((p, i) => {
          /* Fill the 4×2 grid: the first photo is 2×2, the rest share the other 4 cells */
          const small = shown.length - 1;
          const big = i === 0 || (small === 1 && i === 1);
          const wide = !big && (small === 2 || (small === 3 && i === shown.length - 1));
          const isLast = i === shown.length - 1 && extra > 0;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Xem ảnh: ${p.label}`}
              className={`group relative overflow-hidden rounded-[20px] bg-sand focus:outline-none focus-visible:ring-4 focus-visible:ring-sun/40 ${
                big ? "col-span-2 row-span-2" : wide ? "col-span-2" : ""
              }`}
            >
              <Image src={p.src} alt={p.label} fill
                sizes={big ? "(max-width: 640px) 100vw, 40vw" : "(max-width: 640px) 50vw, 20vw"}
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]" />
              {isLast && (
                <span className="absolute inset-0 flex items-center justify-center bg-ink/55 text-[17px] font-semibold text-white">
                  +{extra} ảnh
                </span>
              )}
            </button>
          );
        })}
      </div>

      {current && open !== null && (
        <div className="fixed inset-0 z-[70] flex flex-col bg-ink/95 backdrop-blur-md" onClick={close}
          role="dialog" aria-modal="true" aria-label={current.label}>
          <div className="flex items-center justify-between px-4 py-4 md:px-8" onClick={e => e.stopPropagation()}>
            <span className="rounded-full bg-white/10 px-3.5 py-1.5 text-[13px] font-medium text-white/80">{open + 1} / {photos.length}</span>
            <button onClick={close} aria-label="Đóng"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>
          <div className="relative flex-1" onClick={e => e.stopPropagation()}>
            <Image src={current.src} alt={current.label} fill sizes="100vw" className="object-contain" priority />
            {photos.length > 1 && (
              <>
                <button onClick={prev} aria-label="Ảnh trước"
                  className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-lift transition hover:bg-white md:left-8">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M15 18l-6-6 6-6"/></svg>
                </button>
                <button onClick={next} aria-label="Ảnh tiếp theo"
                  className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-lift transition hover:bg-white md:right-8">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M9 18l6-6-6-6"/></svg>
                </button>
              </>
            )}
          </div>
          <p className="px-5 py-6 text-center font-display text-[20px] font-medium text-white" onClick={e => e.stopPropagation()}>
            {current.label}
          </p>
        </div>
      )}
    </section>
  );
}
