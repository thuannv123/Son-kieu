import { notFound }    from "next/navigation";
import type { Metadata } from "next";
import Link             from "next/link";
import Image            from "next/image";
import { supabaseAdmin } from "@/lib/supabase-admin";
import MarkdownContent  from "@/components/ui/MarkdownContent";
import ReviewsSection   from "@/components/ui/ReviewsSection";
import ActivityGallery, { type GalleryPhoto } from "@/components/activities/ActivityGallery";

/* Same image uploaded twice under different paths (activity cover ⇄ gallery copy) */
const SAME_IMAGE: Record<string, string> = {
  "activities/1777215757835-1vq6yk8ei25.jpg": "gallery/1777237778718-edezb304my4.jpg",
};
const isSameImage = (a?: string | null, b?: string | null) =>
  !!a && !!b && (a === b || Object.entries(SAME_IMAGE).some(([x, y]) =>
    (a.endsWith(x) && b.endsWith(y)) || (a.endsWith(y) && b.endsWith(x))));

/* Which gallery photos belong to each activity category */
function photoMatches(category: string, p: { category: string; label: string }) {
  const aboutCave = p.category === "cave" || /hang/i.test(p.label);
  switch (category) {
    case "CAVE":        return aboutCave;
    case "LAKE":        return ["lake", "resort"].includes(p.category);
    case "SIGHTSEEING": return ["tour", "resort"].includes(p.category) && !aboutCave;
    case "DINING":      return p.category === "food";
    default:            return false;
  }
}

interface PageProps {
  params: Promise<{ id: string }>;
}

const CATEGORY_LABEL: Record<string, string> = {
  CAVE:        "Hang động",
  LAKE:        "Hồ & Suối",
  SIGHTSEEING: "Tham quan",
  DINING:      "Ẩm thực",
};

async function getActivity(idOrSlug: string) {
  const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(idOrSlug);
  if (isUUID) {
    const { data } = await supabaseAdmin.from("activities").select("*").eq("id", idOrSlug).maybeSingle();
    return data;
  }
  const { data } = await supabaseAdmin.from("activities").select("*").eq("slug", idOrSlug).maybeSingle();
  return data;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id }   = await params;
  const activity = await getActivity(id);
  if (!activity) return {};

  const description = activity.description?.slice(0, 155) ?? "";
  const siteUrl     = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.khudulichsonkieu.vn";
  const url         = `${siteUrl}/activities/${activity.slug ?? activity.id}`;
  const image       = activity.image_url ? [{ url: activity.image_url }] : [{ url: `${siteUrl}/opengraph-image` }];

  return {
    title:       activity.name,
    description,
    openGraph: {
      title:       `${activity.name} | Sơn Kiều`,
      description,
      url,
      images:      image,
      type:        "article",
    },
    twitter: {
      card:        "summary_large_image",
      title:       `${activity.name} | Sơn Kiều`,
      description,
      images:      image.map(i => i.url),
    },
    alternates: { canonical: url },
  };
}

export default async function ActivityDetailPage({ params }: PageProps) {
  const { id }   = await params;
  const activity = await getActivity(id);

  if (!activity) notFound();

  const catLabel = CATEGORY_LABEL[activity.category] ?? activity.category;
  const siteUrl  = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.khudulichsonkieu.vn";
  const pageUrl  = `${siteUrl}/activities/${activity.slug ?? activity.id}`;

  /* JSON-LD structured data */
  const jsonLd = {
    "@context": "https://schema.org",
    "@type":    "TouristAttraction",
    "name":     activity.name,
    "description": activity.description ?? "",
    "url":      pageUrl,
    ...(activity.image_url ? { "image": activity.image_url } : {}),
    "offers": {
      "@type":         "Offer",
      "price":         String(activity.price),
      "priceCurrency": "VND",
      "availability":  activity.is_active
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
    },
    "touristType": catLabel,
    "provider": {
      "@type": "Organization",
      "name":  "Khu Du Lịch Sinh Thái Sơn Kiều",
      "url":   siteUrl,
      "logo":  `${siteUrl}/icon.png`,
    },
  };

  const vnd = (n: number) => `${new Intl.NumberFormat("vi-VN").format(n)}đ`;
  const duration = (m?: number | null) => {
    if (!m) return null;
    if (m < 60) return `${m} phút`;
    const h = Math.floor(m / 60), r = m % 60;
    return r ? `${h} giờ ${r} phút` : `${h} giờ`;
  };

  const { data: others } = await supabaseAdmin
    .from("activities")
    .select("id,slug,name,category,price,image_url,duration_minutes")
    .eq("is_active", true)
    .neq("id", activity.id)
    .neq("category", "DINING")
    .limit(3);

  const { data: galleryRows } = await supabaseAdmin
    .from("gallery_photos")
    .select("id,src,label,category")
    .order("sort_order", { ascending: true });

  const galleryPhotos: GalleryPhoto[] = [
    ...(activity.image_url ? [{ id: "cover", src: activity.image_url as string, label: activity.name as string }] : []),
    ...(galleryRows ?? [])
      .filter(p => !isSameImage(p.src, activity.image_url) && photoMatches(activity.category, p))
      .map(p => ({ id: p.id, src: p.src, label: p.label })),
  ];

  const safetyItems: string[] = (activity.safety_guideline ?? "")
    .split(/\n+/)
    .map((l: string) => l.replace(/^[•\-\s]+/, "").trim())
    .filter(Boolean);

  const facts = [
    { label: "Thời lượng",       value: duration(activity.duration_minutes) },
    { label: "Mức độ vận động",  value: activity.difficulty_level || "Nhẹ nhàng" },
    { label: "Tối đa mỗi suất",  value: activity.max_per_slot ? `${activity.max_per_slot} khách` : null },
    { label: "Giờ mở cửa",       value: "08:00 – 17:00" },
  ].filter(f => f.value);

  const ArrowRight = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M12 5l7 7-7 7"/>
    </svg>
  );

  return (
    <main className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ── Hero ── */}
      <section className="relative flex min-h-[62vh] overflow-hidden bg-ink md:min-h-[560px]">
        {activity.image_url && (
          <Image src={activity.image_url} alt={activity.name} fill priority sizes="100vw"
            className="animate-kenburns object-cover" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/20" />

        <div className="ds-container-wide relative z-10 flex flex-1 flex-col justify-end pb-12 pt-32 md:pb-16">
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-[13px] font-medium text-white/70">
            <Link href="/" className="transition hover:text-white">Trang chủ</Link>
            <Chevron />
            <Link href="/activities" className="transition hover:text-white">Trải nghiệm</Link>
            <Chevron />
            <Link href={`/activities?cat=${activity.category.toLowerCase()}`} className="transition hover:text-white">{catLabel}</Link>
          </nav>
          <h1 className="max-w-4xl font-display text-[clamp(2.3rem,5.6vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.025em] text-white">
            {activity.name}
          </h1>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {(activity.highlights ?? []).slice(0, 4).map((h: string) => (
              <span key={h} className="rounded-full bg-white/12 px-3.5 py-1.5 text-[13.5px] font-medium text-white ring-1 ring-white/20 backdrop-blur">
                {h}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Quick facts ── */}
      <div className="border-b border-ink/[0.07] bg-sand-50">
        <dl className="ds-container-wide grid grid-cols-2 gap-y-6 py-7 md:grid-cols-4">
          {facts.map((f, i) => (
            <div key={f.label} className={`px-1 md:px-6 ${i > 0 ? "md:border-l md:border-ink/[0.08]" : ""}`}>
              <dt className="text-[13px] text-[#6B7671]">{f.label}</dt>
              <dd className="mt-1 font-display text-[22px] font-medium text-ink">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* ── Body ── */}
      <div className="ds-container-wide grid gap-12 py-14 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-16 md:py-20">
        <div className="min-w-0">
          {/* Intro */}
          {activity.description && (
            <div className="mb-10 space-y-4 border-l-2 border-sun pl-5">
              {String(activity.description).split(/\n{2,}/).map((para: string, i: number) => (
                <p key={i} className={i === 0
                  ? "font-display text-[clamp(1.15rem,2vw,1.4rem)] leading-[1.6] text-ink"
                  : "text-[16px] leading-relaxed text-[#5A6762]"}>
                  {para}
                </p>
              ))}
            </div>
          )}

          {/* Photos */}
          {galleryPhotos.length > 1 && <ActivityGallery photos={galleryPhotos} />}

          {/* Detailed content */}
          {activity.content ? (
            <MarkdownContent content={activity.content} />
          ) : (activity.highlights?.length ?? 0) > 0 && (
            <section>
              <h2 className="font-display text-[clamp(1.45rem,2.6vw,1.85rem)] font-medium tracking-[-0.02em] text-ink">Điểm nổi bật</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {activity.highlights.map((h: string) => (
                  <li key={h} className="flex items-center gap-3 rounded-2xl bg-sand-50 px-4 py-3.5 text-[15px] text-ink ring-1 ring-ink/[0.05]">
                    <Check /> {h}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Safety */}
          {safetyItems.length > 0 && (
            <section className="mt-14 rounded-[28px] bg-sun-50 p-6 ring-1 ring-sun-100 md:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-sun-600 ring-1 ring-sun-100">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v4M12 16h.01"/>
                  </svg>
                </span>
                <h2 className="font-display text-[clamp(1.35rem,2.4vw,1.7rem)] font-medium tracking-[-0.02em] text-ink">Hướng dẫn an toàn</h2>
              </div>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {safetyItems.map(item => (
                  <li key={item} className="flex items-start gap-3 text-[15px] leading-relaxed text-[#3B4A44]">
                    <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-sun" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <ReviewsSection activityId={activity.id} />
        </div>

        {/* ── Booking card ── */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-[28px] bg-white p-6 shadow-lift ring-1 ring-ink/[0.06]">
            <p className="text-[14px] text-[#6B7671]">Giá vé</p>
            <p className="mt-1">
              <span className="font-display text-[40px] font-semibold leading-none tracking-[-0.02em] text-ink">{vnd(Number(activity.price))}</span>
              <span className="text-[15px] text-[#6B7671]"> /khách</span>
            </p>

            <ul className="mt-6 space-y-3 border-t border-ink/[0.07] pt-6 text-[14.5px]">
              {facts.map(f => (
                <li key={f.label} className="flex items-center justify-between gap-4">
                  <span className="text-[#6B7671]">{f.label}</span>
                  <span className="font-semibold text-ink">{f.value}</span>
                </li>
              ))}
            </ul>

            <Link href={`/booking?activityId=${activity.id}`} className="ds-btn-primary mt-7 w-full py-4 text-[15.5px]">
              Đặt vé ngay <ArrowRight />
            </Link>
            <a href="tel:+84374245367" className="ds-btn-outline mt-3 w-full py-3.5">
              Hỏi thêm: 037 424 5367
            </a>

            <ul className="mt-6 space-y-2.5 text-[13.5px] text-[#5A6762]">
              {["Nhận mã QR ngay sau khi đặt", "Không cần in vé, check-in bằng điện thoại", "Hỗ trợ đổi ngày theo chính sách"].map(t => (
                <li key={t} className="flex items-center gap-2.5"><Check /> {t}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      {/* ── Other experiences ── */}
      {(others?.length ?? 0) > 0 && (
        <section className="border-t border-ink/[0.07] bg-sand-100 py-16 md:py-20">
          <div className="ds-container-wide">
            <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="ds-eyebrow">Kết hợp thêm</p>
                <h2 className="ds-title mt-3">Trải nghiệm khác</h2>
              </div>
              <Link href="/activities" className="ds-btn-outline shrink-0">Xem tất cả <ArrowRight /></Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {others!.map(o => (
                <Link key={o.id} href={`/activities/${o.slug ?? o.id}`}
                  className="group flex items-center gap-4 rounded-[24px] bg-white p-2.5 pr-5 ring-1 ring-ink/[0.07] transition hover:shadow-lift">
                  <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-[18px] bg-sand">
                    {o.image_url && (
                      <Image src={o.image_url} alt={o.name} fill sizes="112px"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.06]" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-semibold text-[#6B7671]">{CATEGORY_LABEL[o.category] ?? o.category}{o.duration_minutes ? ` · ${duration(o.duration_minutes)}` : ""}</p>
                    <p className="mt-0.5 line-clamp-2 font-display text-[18px] font-medium leading-snug text-ink group-hover:text-jade">{o.name}</p>
                    <p className="mt-1 text-[14px] font-semibold text-ink">{vnd(Number(o.price))} <span className="font-normal text-[#6B7671]">/khách</span></p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

function Chevron() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
         strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="opacity-60">
      <path d="M9 18l6-6-6-6" />
    </svg>
  );
}

function Check() {
  return (
    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-jade-50 text-jade">
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"
           strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
    </span>
  );
}
