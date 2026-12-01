import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import type { Activity, ActivityCategory } from "@/types";
import { ACTIVITIES, CATEGORY_META } from "@/lib/mock-data";
import PageHero from "@/components/ui/PageHero";
import { supabaseAdmin } from "@/lib/supabase-admin";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Bảng Giá Vé Sơn Kiều | Giá Tham Quan Khu Du Lịch",
  description:
    "Cập nhật bảng giá vé Khu Du Lịch Sinh Thái Sơn Kiều tại Trường Sơn, Quảng Trị: vé tham quan hang động, hồ suối, combo hoạt động và dịch vụ đi kèm.",
  keywords: ["giá vé Sơn Kiều", "bảng giá khu du lịch Sơn Kiều", "vé tham quan Sơn Kiều", "giá vé du lịch Quảng Trị"],
  alternates: { canonical: "/pricing" },
};

const vnd = (n: number) => `${new Intl.NumberFormat("vi-VN").format(n)}đ`;

function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} phút`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h} giờ ${m} phút` : `${h} giờ`;
}

const COMBOS = [
  {
    title:     "Combo Khám Phá Thiên Nhiên",
    includes:  ["Combo Tham Quan + Tắm Suối", "Xe Điện Tham Quan"],
    saving:    "Tiết kiệm 15.000đ",
    price:     80000,
    highlight: "Phổ biến nhất",
  },
  {
    title:     "Combo Hang Động & Hồ Suối",
    includes:  ["Tham Quan 3 Hang Động", "Combo Tham Quan + Tắm Suối"],
    saving:    "Tiết kiệm 25.000đ",
    price:     150000,
    highlight: "Trải nghiệm đầy đủ",
  },
  {
    title:     "Combo Gia Đình Trọn Gói",
    includes:  ["Combo Tham Quan + Tắm Suối", "Xe Điện Tham Quan", "Bữa ăn Ẩm Thực Địa Phương"],
    saving:    "Tiết kiệm 40.000đ",
    price:     220000,
    highlight: "Giá trị nhất",
  },
];

const NOTES: { text: string; icon: React.ReactNode }[] = [
  { text: "Giá áp dụng cho người lớn (trên 1m4).",
    icon: <><circle cx="12" cy="7" r="4"/><path d="M5.5 21a6.5 6.5 0 0 1 13 0"/></> },
  { text: "Trẻ em từ 1m – 1m4: 50.000đ/vé (Combo Tham Quan & Tắm Suối).",
    icon: <><circle cx="12" cy="6" r="3"/><path d="M8 21v-5l-2-4h12l-2 4v5"/></> },
  { text: "Trẻ em dưới 1m: miễn phí hoàn toàn.",
    icon: <><path d="M20 12v10H4V12M2 7h20v5H2zM12 22V7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></> },
  { text: "Giá có thể thay đổi vào dịp lễ, Tết — vui lòng xác nhận trước.",
    icon: <><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></> },
  { text: "Thanh toán online, tại quầy hoặc chuyển khoản.",
    icon: <><rect x="1" y="4" width="22" height="16" rx="2"/><path d="M1 10h22"/></> },
  { text: "Hoàn vé 100% nếu huỷ trước 24 giờ.",
    icon: <><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></> },
  { text: "Tạm hoãn hoạt động ngoài trời khi có mưa lớn — đổi ngày miễn phí.",
    icon: <><path d="M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25"/><path d="M8 19v2M8 13v2M16 19v2M16 13v2M12 21v2M12 15v2"/></> },
];

const CATEGORY_ORDER: ActivityCategory[] = ["CAVE", "LAKE", "SIGHTSEEING", "DINING"];

function ArrowRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
         strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M12 5l7 7-7 7"/>
    </svg>
  );
}

function Check() {
  return (
    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-jade-50 text-jade">
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"
           strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
    </span>
  );
}

function PriceRow({ activity }: { activity: Activity }) {
  const cat = CATEGORY_META[activity.category];
  return (
    <li className="group grid grid-cols-[auto_1fr] items-center gap-4 py-5 sm:grid-cols-[auto_1fr_auto] sm:gap-6">
      <div className="relative h-20 w-20 overflow-hidden rounded-2xl bg-sand sm:h-24 sm:w-32">
        {activity.image_url && (
          <Image src={activity.image_url} alt={activity.name} fill sizes="128px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]" />
        )}
      </div>

      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2 text-[12.5px]">
          {cat && <span className="rounded-full bg-sand px-2.5 py-0.5 font-semibold text-[#3B4A44]">{cat.label}</span>}
          <span className="text-[#6B7671]">{formatDuration(activity.durationMinutes)}</span>
          {activity.difficultyLevel && <span className="text-[#6B7671]">· {activity.difficultyLevel}</span>}
        </div>
        <h3 className="mt-1.5 font-display text-[20px] font-medium leading-snug tracking-[-0.01em] text-ink sm:text-[22px]">
          <Link href={`/activities/${activity.slug ?? activity.id}`} className="transition-colors hover:text-jade">
            {activity.name}
          </Link>
        </h3>
        {activity.highlights.length > 0 && (
          <p className="mt-1 line-clamp-1 text-[14px] text-[#6B7671]">{activity.highlights.slice(0, 3).join(" · ")}</p>
        )}
      </div>

      <div className="col-span-2 flex items-center justify-between gap-4 sm:col-span-1 sm:flex-col sm:items-end sm:justify-center sm:gap-2">
        <p className="text-right">
          <span className="font-display text-[24px] font-semibold tracking-[-0.01em] text-ink">{vnd(activity.price)}</span>
          <span className="text-[13px] text-[#6B7671]"> /khách</span>
        </p>
        <Link href={`/booking?activityId=${activity.id}`} className="ds-btn-primary px-5 py-2.5 text-[14px]">
          Đặt vé <ArrowRight />
        </Link>
      </div>
    </li>
  );
}

export default async function PricingPage() {
  let activities: Activity[] = [];
  let fetchFailed = false;

  try {
    /* Read straight from the database — a self-fetch to /api/activities fails at build
       time and silently fell back to mock data (wrong stock photos). */
    const { data, error } = await supabaseAdmin
      .from("activities")
      .select("*")
      .eq("is_active", true)
      .order("category")
      .order("name");
    if (error || !data?.length) throw new Error(error?.message ?? "no activities");
    const raw: Record<string, unknown>[] = data;
    activities = raw.map(r => ({
      id:              String(r.id ?? ""),
      slug:            r.slug ? String(r.slug) : undefined,
      name:            String(r.name ?? ""),
      category:        String(r.category ?? "SIGHTSEEING") as ActivityCategory,
      description:     String(r.description ?? ""),
      safetyGuideline: String(r.safety_guideline ?? ""),
      difficultyLevel: r.difficulty_level as Activity["difficultyLevel"] ?? undefined,
      price:           Number(r.price ?? 0),
      maxCapacity:     Number(r.max_capacity ?? 0),
      maxPerSlot:      Number(r.max_per_slot ?? 0),
      coverGradient:   String(r.cover_gradient ?? "from-emerald-800 to-teal-800"),
      image_url:       r.image_url ? String(r.image_url) : undefined,
      rating:          Number(r.rating ?? 4.5),
      reviewCount:     Number(r.review_count ?? 0),
      highlights:      Array.isArray(r.highlights) ? r.highlights.map(String) : [],
      durationMinutes: Number(r.duration_minutes ?? 60),
    }));
  } catch {
    fetchFailed = true;
    activities = ACTIVITIES;
  }

  const sorted = CATEGORY_ORDER.flatMap(cat => activities.filter(a => a.category === cat));

  return (
    <main className="min-h-screen bg-white">
      <PageHero
        title="Bảng giá vé"
        eyebrow="Giá minh bạch"
        subtitle="Giá rõ ràng, không phát sinh — đặt trước để giữ suất tham quan. Trẻ em dưới 1m miễn phí."
        crumbs={[{ label: "Bảng giá" }]}
        size="compact"
        cta={{ label: "Đặt vé ngay", href: "/booking" }}
      />

      {fetchFailed && (
        <div className="border-b border-sun-100 bg-sun-50 py-3">
          <p className="ds-container-wide text-center text-[14px] text-sun-700">
            Không thể tải dữ liệu mới nhất — đang hiển thị bảng giá tham khảo. Gọi{" "}
            <a href="tel:+84374245367" className="font-semibold underline">037 424 5367</a> để xác nhận.
          </p>
        </div>
      )}

      {/* ── Price list ── */}
      <section className="bg-white">
        <div className="ds-container-wide">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="ds-eyebrow">Vé hoạt động</p>
              <h2 className="ds-title mt-4">Chọn trải nghiệm, xem giá ngay</h2>
              <p className="ds-lead mt-5 max-w-md">
                Giá tính theo mỗi khách. Đặt online để nhận mã QR ngay, đến cổng chỉ cần quét là vào.
              </p>
              <div className="mt-8 flex items-center gap-4 rounded-3xl bg-sand-100 p-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-jade">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/>
                  </svg>
                </span>
                <div>
                  <p className="text-[15px] font-semibold text-ink">Mở cửa 08:00 – 17:00</p>
                  <p className="text-[14px] text-[#6B7671]">Tất cả các ngày trong tuần</p>
                </div>
              </div>
            </div>

            {sorted.length > 0 ? (
              <ul className="divide-y divide-ink/[0.07] border-y border-ink/[0.07]">
                {sorted.map(a => <PriceRow key={a.id} activity={a} />)}
              </ul>
            ) : (
              <div className="flex flex-col items-center rounded-[28px] bg-sand-100 px-6 py-16 text-center">
                <p className="font-display text-[22px] font-medium text-ink">Chưa có hoạt động nào</p>
                <p className="mt-2 text-[15px] text-[#6B7671]">
                  Gọi <a href="tel:+84374245367" className="font-semibold text-jade">037 424 5367</a> để được tư vấn.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── Combos ── */}
      <section className="bg-sand-100">
        <div className="ds-container-wide">
          <div className="mb-12 grid gap-6 md:grid-cols-2 md:items-end">
            <div>
              <p className="ds-eyebrow">Tiết kiệm hơn</p>
              <h2 className="ds-title mt-4">Gói combo ưu đãi</h2>
            </div>
            <p className="ds-lead md:justify-self-end md:text-right">
              Kết hợp nhiều hoạt động — trải nghiệm trọn vẹn hơn với giá tốt hơn.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {COMBOS.map((combo, i) => {
              const featured = i === 0;
              return (
                <div
                  key={combo.title}
                  className={`flex flex-col rounded-[28px] p-7 ${featured ? "bg-ink text-white" : "bg-white text-ink ring-1 ring-ink/[0.06]"}`}
                >
                  <span className={`w-fit rounded-full px-3 py-1 text-[12.5px] font-semibold ${
                    featured ? "bg-sun text-white" : "bg-sand text-[#3B4A44]"
                  }`}>
                    {combo.highlight}
                  </span>
                  <h3 className={`mt-5 font-display text-[23px] font-medium leading-tight ${featured ? "text-white" : "text-ink"}`}>
                    {combo.title}
                  </h3>
                  <p className="mt-4">
                    <span className="font-display text-[40px] font-semibold leading-none tracking-[-0.02em]">{vnd(combo.price)}</span>
                    <span className={`text-[14px] ${featured ? "text-white/60" : "text-[#6B7671]"}`}> /khách</span>
                  </p>
                  <p className={`mt-1.5 text-[14px] font-semibold ${featured ? "text-sun-100" : "text-jade"}`}>{combo.saving}</p>

                  <ul className={`mt-6 flex-1 space-y-3 border-t pt-6 ${featured ? "border-white/10" : "border-ink/[0.07]"}`}>
                    {combo.includes.map(item => (
                      <li key={item} className={`flex items-start gap-2.5 text-[15px] ${featured ? "text-white/85" : "text-[#3B4A44]"}`}>
                        <Check /> {item}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="tel:+84374245367"
                    className={`mt-7 w-full ${featured ? "ds-btn-primary" : "ds-btn-outline"}`}
                  >
                    Gọi đặt combo
                  </a>
                </div>
              );
            })}
          </div>
          <p className="mt-6 text-center text-[14px] text-[#6B7671]">
            Combo chưa có trên hệ thống đặt vé online — gọi{" "}
            <a href="tel:+84374245367" className="font-semibold text-jade">037 424 5367</a> để đặt trực tiếp.
          </p>
        </div>
      </section>

      {/* ── Notes ── */}
      <section className="bg-white">
        <div className="ds-container-wide">
          <div className="mb-10">
            <p className="ds-eyebrow">Trước khi đi</p>
            <h2 className="ds-title mt-4">Lưu ý quan trọng</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {NOTES.map(note => (
              <div key={note.text} className="flex items-start gap-4 rounded-3xl bg-sand-50 p-5 ring-1 ring-ink/[0.05]">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-jade ring-1 ring-ink/[0.06]">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
                       strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{note.icon}</svg>
                </span>
                <p className="pt-2 text-[15px] leading-relaxed text-[#3B4A44]">{note.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-white !pt-0">
        <div className="ds-container-wide">
          <div className="flex flex-col items-center justify-between gap-6 rounded-[36px] bg-ink px-8 py-12 text-center md:flex-row md:px-14 md:text-left">
            <div>
              <h2 className="font-display text-[clamp(1.8rem,3.6vw,2.75rem)] font-medium leading-tight tracking-[-0.02em] text-white">
                Sẵn sàng khám phá?
              </h2>
              <p className="mt-2 text-[16px] text-white/70">Đặt vé ngay — xác nhận tức thì, nhận mã QR để check-in.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/booking" className="ds-btn-primary px-7 py-3.5">Đặt vé ngay <ArrowRight /></Link>
              <a href="tel:+84374245367" className="ds-btn-outline-white px-7 py-3.5">Gọi 037 424 5367</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
