"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import PageHero from "@/components/ui/PageHero";

type EventStatus = "upcoming" | "past";

export interface CmsEvent {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage: string | null;
  coverImageAlt: string | null;
  eventDate: string | null;
  status: EventStatus;
}

const TAB_LABELS: { key: EventStatus; label: string }[] = [
  { key: "upcoming", label: "Sắp diễn ra" },
  { key: "past",     label: "Đã qua" },
];

function formatDate(iso: string | null): string {
  if (!iso) return "Sắp cập nhật";
  const d = new Date(iso);
  return d.toLocaleDateString("vi-VN", { day: "numeric", month: "long", year: "numeric" });
}

export default function EventsClient({ events }: { events: CmsEvent[] }) {
  /* Open on "past" when nothing is scheduled yet, so the page is never empty on arrival */
  const [activeTab, setActiveTab]   = useState<EventStatus>(
    events.some(e => e.status === "upcoming") ? "upcoming" : "past",
  );
  const [emailInput, setEmailInput] = useState("");
  const [submitted, setSubmitted]   = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const upcomingCount = events.filter(e => e.status === "upcoming").length;
  const pastCount     = events.filter(e => e.status === "past").length;
  const filtered      = events.filter(e => e.status === activeTab);

  async function handleEmailSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!emailInput.trim()) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: emailInput.trim() }),
      });
      if (res.ok || res.status === 409) setSubmitted(true);
    } catch {
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-white">

      <PageHero
        title="Sự kiện & lễ hội"
        eyebrow="Sự kiện"
        subtitle="Các sự kiện đặc sắc, hoạt động định kỳ và lễ hội tại Khu Du Lịch Sinh Thái Sơn Kiều."
        crumbs={[{ label: "Sự kiện" }]}
        size="compact"
      />

      <div className="ds-container-wide pb-24 pt-10 md:pt-12">

        {/* Tabs + stats */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {TAB_LABELS.map(({ key, label }) => {
              const count = events.filter(e => e.status === key).length;
              const isActive = activeTab === key;
              return (
                <button key={key} onClick={() => setActiveTab(key)} aria-pressed={isActive}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-semibold transition-colors ${
                    isActive ? "bg-ink text-white" : "bg-white text-[#3B4A44] ring-1 ring-ink/10 hover:bg-sand hover:text-ink"
                  }`}>
                  {label}
                  <span className={`text-[12.5px] font-medium ${isActive ? "text-white/60" : "text-[#6B7671]"}`}>{count}</span>
                </button>
              );
            })}
          </div>
          <p className="text-[14px] text-[#6B7671]">
            {upcomingCount} sắp diễn ra · {pastCount} đã kết thúc
          </p>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center rounded-[28px] bg-sand-100 px-6 py-20 text-center">
            <p className="font-display text-[24px] font-medium text-ink">
              {activeTab === "upcoming" ? "Chưa có sự kiện sắp diễn ra" : "Chưa có sự kiện đã qua"}
            </p>
            <p className="mt-2 text-[15px] text-[#6B7671]">
              {activeTab === "upcoming" ? "Các sự kiện mới sẽ được cập nhật sớm — đăng ký nhận tin bên dưới." : "Các sự kiện sau khi kết thúc sẽ được lưu trữ tại đây."}
            </p>
            {activeTab === "past" && (
              <button onClick={() => setActiveTab("upcoming")} className="ds-btn-outline mt-6">Xem sự kiện sắp diễn ra</button>
            )}
          </div>
        ) : (
          <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map(event => <EventCard key={event.id} event={event} />)}
          </div>
        )}

        {/* Newsletter */}
        <div className="relative mt-20 overflow-hidden rounded-[36px] bg-ink px-8 py-12 text-center md:px-14">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-jade/40 blur-[90px]" />
          <div className="relative">
            {submitted ? (
              <div className="flex flex-col items-center gap-3 py-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-jade-300 text-ink">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                </span>
                <h3 className="font-display text-[26px] font-medium text-white">Đăng ký thành công!</h3>
                <p className="max-w-sm text-[15px] text-white/70">Chúng tôi sẽ gửi thông báo sự kiện mới nhất qua email.</p>
              </div>
            ) : (
              <>
                <p className="ds-eyebrow text-sun-100">Thông báo sự kiện</p>
                <h3 className="mt-4 font-display text-[clamp(1.8rem,3.4vw,2.6rem)] font-medium tracking-[-0.02em] text-white">
                  Không bỏ lỡ sự kiện nào ở Sơn Kiều
                </h3>
                <p className="mx-auto mt-3 max-w-md text-[15.5px] leading-relaxed text-white/70">
                  Đăng ký email để nhận lịch lễ hội, đêm nhạc và ưu đãi đặc biệt.
                </p>
                <form onSubmit={handleEmailSubmit} className="mx-auto mt-7 flex max-w-md gap-2 rounded-full bg-white p-1.5">
                  <label htmlFor="event-email" className="sr-only">Email</label>
                  <input id="event-email" type="email" required value={emailInput}
                    onChange={e => setEmailInput(e.target.value)}
                    placeholder="email@example.com"
                    className="min-w-0 flex-1 !rounded-full border-0 bg-transparent px-4 text-[15px] text-ink placeholder:text-[#8A938F] focus:outline-none focus:ring-0" />
                  <button type="submit" disabled={submitting}
                    className="shrink-0 rounded-full bg-sun px-5 py-2.5 text-[14px] font-semibold text-white transition hover:bg-sun-600 disabled:opacity-60">
                    {submitting ? "Đang gửi…" : "Đăng ký"}
                  </button>
                </form>
                <p className="mt-3 text-[13px] text-white/45">Không spam. Hủy đăng ký bất cứ lúc nào.</p>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

function EventCard({ event }: { event: CmsEvent }) {
  const isUpcoming = event.status === "upcoming";
  const d = event.eventDate ? new Date(event.eventDate) : null;

  return (
    <Link href={`/blog/${event.slug}`} className="group flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] bg-sand">
        {event.coverImage ? (
          <Image src={event.coverImage} alt={event.coverImageAlt || event.title} fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]" />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-jade-100 via-sand to-sun-50" />
        )}

        {d && (
          <div className="absolute left-3 top-3 flex w-16 flex-col items-center rounded-2xl bg-white/95 py-2 text-ink shadow-soft backdrop-blur">
            <span className="text-[11.5px] font-semibold uppercase text-sun-600">Th {d.getMonth() + 1}</span>
            <span className="font-display text-[26px] font-semibold leading-none">{d.getDate()}</span>
          </div>
        )}
        <span className={`absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12.5px] font-semibold ${
          isUpcoming ? "bg-jade text-white" : "bg-ink/60 text-white/85 backdrop-blur"
        }`}>
          <span className={`h-1.5 w-1.5 rounded-full ${isUpcoming ? "animate-pulse bg-jade-300" : "bg-white/50"}`} />
          {isUpcoming ? "Sắp diễn ra" : "Đã qua"}
        </span>
      </div>

      <p className="mt-4 text-[13.5px] text-[#6B7671]">{formatDate(event.eventDate)}</p>
      <h2 className="mt-1.5 line-clamp-2 font-display text-[21px] font-medium leading-snug tracking-[-0.01em] text-ink transition-colors group-hover:text-jade">
        {event.title}
      </h2>
      {event.excerpt && (
        <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-[#6B7671]">{event.excerpt}</p>
      )}
      <span className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-ink transition-all group-hover:gap-2.5 group-hover:text-sun-600">
        Xem chi tiết
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </span>
    </Link>
  );
}
