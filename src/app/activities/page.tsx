import type { Metadata } from "next";
import ActivityCard from "@/components/home/ActivityCard";
import { ACTIVITIES, CATEGORY_META } from "@/lib/mock-data";
import { supabaseAdmin } from "@/lib/supabase-admin";
import type { Activity, ActivityCategory } from "@/types";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";

export const revalidate = 60;

export const metadata: Metadata = {
  title:       "Hoạt Động Du Lịch Sơn Kiều | Hang Động, Hồ Suối, Tham Quan",
  description: "Khám phá các hoạt động tại Khu Du Lịch Sinh Thái Sơn Kiều, Quảng Trị: tham quan hang động, tắm hồ suối tự nhiên, xe điện, check-in và ẩm thực bản địa.",
  keywords:    ["hoạt động Sơn Kiều", "hang động Quảng Trị", "hồ suối tự nhiên Quảng Trị", "khu du lịch sinh thái Sơn Kiều"],
  alternates:  { canonical: "/activities" },
};

interface PageProps {
  searchParams: Promise<{ cat?: string }>;
}

export default async function ActivitiesPage({ searchParams }: PageProps) {
  const { cat } = await searchParams;
  const activeCategory = (cat?.toUpperCase() ?? "ALL") as ActivityCategory | "ALL";

  const { data: rows } = await supabaseAdmin
    .from("activities")
    .select("id,slug,name,category,description,safety_guideline,difficulty_level,price,max_capacity,max_per_slot,cover_gradient,image_url,rating,review_count,highlights,duration_minutes")
    .eq("is_active", true)
    .order("category")
    .order("name");

  const activities: Activity[] = rows && rows.length > 0
    ? rows.map(r => ({
        id:              r.id,
        slug:            r.slug ?? undefined,
        name:            r.name,
        category:        r.category,
        description:     r.description ?? "",
        safetyGuideline: r.safety_guideline ?? "",
        difficultyLevel: r.difficulty_level ?? undefined,
        price:           Number(r.price),
        maxCapacity:     r.max_capacity,
        maxPerSlot:      r.max_per_slot,
        coverGradient:   r.cover_gradient ?? "from-emerald-800 via-emerald-700 to-teal-800",
        image_url:       r.image_url ?? undefined,
        rating:          Number(r.rating ?? 4.5),
        reviewCount:     r.review_count ?? 0,
        highlights:      r.highlights ?? [],
        durationMinutes: r.duration_minutes ?? 60,
      }))
    : ACTIVITIES;

  const categories = [...new Set(activities.map(a => a.category))].sort();
  const filterTabs = [
    { key: "ALL", label: "Tất cả", icon: "" },
    ...categories.map(c => ({
      key:   c,
      label: CATEGORY_META[c]?.label ?? c,
      icon:  CATEGORY_META[c]?.icon  ?? "📌",
    })),
  ];

  const filtered = activeCategory === "ALL"
    ? activities
    : activities.filter(a => a.category === activeCategory);

  return (
    <main className="min-h-screen bg-white">

      <PageHero
        title="Trải nghiệm tại Sơn Kiều"
        eyebrow="Trường Sơn · Quảng Trị"
        subtitle={`${activities.length} trải nghiệm giữa thiên nhiên: hang động, hồ suối và tham quan sinh thái.`}
        crumbs={[{ label: "Trải nghiệm" }]}
        size="compact"
      />

      {/* ── Filter + Grid ── */}
      <div className="bg-white">
        <div className="ds-container-wide pb-24 pt-10 md:pt-12">

          {/* Filter tabs */}
          <div className="mb-10 flex flex-wrap gap-2">
            {filterTabs.map(({ key, label }) => {
              const isActive = activeCategory === key;
              const count = key === "ALL"
                ? activities.length
                : activities.filter(a => a.category === key).length;
              return (
                <Link
                  key={key}
                  href={key === "ALL" ? "/activities" : `/activities?cat=${key.toLowerCase()}`}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[14px]
                              font-semibold transition-colors ${
                    isActive
                      ? "bg-ink text-white"
                      : "bg-white text-[#3B4A44] ring-1 ring-ink/10 hover:bg-sand hover:text-ink"
                  }`}
                >
                  {label}
                  <span className={`rounded-full px-1.5 text-[12px] font-semibold ${
                    isActive ? "text-white/60" : "text-[#6B7671]"
                  }`}>
                    {count}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Results label */}
          <div className="mb-8 flex items-baseline justify-between gap-3 border-b border-ink/[0.07] pb-4">
            <h2 className="font-display text-[clamp(1.5rem,2.6vw,2rem)] font-medium tracking-[-0.02em] text-ink">
              {activeCategory !== "ALL" && CATEGORY_META[activeCategory] ? CATEGORY_META[activeCategory].label : "Tất cả trải nghiệm"}
            </h2>
            <span className="text-[14px] text-[#6B7671]">{filtered.length} hoạt động</span>
          </div>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((activity, i) => (
                <ActivityCard key={activity.id} activity={activity} featured={i === 0 && activeCategory === "ALL"} showPrice={false} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center rounded-[28px] bg-sand-100 px-6 py-20 text-center">
              <p className="font-display text-[24px] font-medium text-ink">Không tìm thấy hoạt động</p>
              <p className="mt-2 text-[15px] text-[#6B7671]">Thử chọn danh mục khác</p>
              <Link href="/activities" className="ds-btn-outline mt-6">Xem tất cả</Link>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
