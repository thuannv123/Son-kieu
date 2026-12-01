import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { supabaseAdmin } from "@/lib/supabase-admin";
import DishTabs from "@/components/dining/DishTabs";
import PageHero from "@/components/ui/PageHero";
import ActivityCard from "@/components/home/ActivityCard";
import BlogCard from "@/components/blog/BlogCard";
import type { Activity } from "@/types";

export const revalidate = 60;

export const metadata: Metadata = {
  title:       "Ẩm Thực Sơn Kiều | Đặc Sản Rừng Núi Quảng Trị",
  description: "Thưởng thức ẩm thực bản địa tại Khu Du Lịch Sinh Thái Sơn Kiều: combo nướng than hoa, đặc sản rừng, món gia đình và thực đơn dành cho khách tham quan.",
  keywords:    ["ẩm thực Sơn Kiều", "đặc sản Quảng Trị", "đặc sản rừng", "nhà hàng khu du lịch Sơn Kiều"],
  alternates:  { canonical: "/dining" },
};

const HERO_IMAGE =
  "https://ortoyhoexbattwdogatq.supabase.co/storage/v1/object/public/media/dishes/1777216144032-ty75ody2oa.jpg";

const FOOD_TIPS = [
  {
    title: "Nướng than hoa",
    tip:   "Các món nướng dùng than hoa tự nhiên, giữ trọn hương vị đặc trưng của đặc sản núi rừng.",
    icon:  <path d="M12 22c4-2 6-5 6-9 0-3-2-5-3-7-1 2-2 3-3 3 0-3-1-5-3-7-1 4-5 7-5 11 0 4 4 7 8 9z" />,
  },
  {
    title: "Nguyên liệu tươi",
    tip:   "Gà, cá, tôm được chuẩn bị tươi trong ngày. Hỏi nhân viên về món đặc biệt theo mùa.",
    icon:  <><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></>,
  },
  {
    title: "Combo cho nhóm",
    tip:   "Combo Đặc Biệt hợp cho nhóm 4–6 người. Đoàn đông nên gọi trước để bếp chuẩn bị kịp.",
    icon:  <><circle cx="9" cy="7" r="4"/><path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2M16 3.13a4 4 0 0 1 0 7.75M21 21v-2a4 4 0 0 0-3-3.85"/></>,
  },
  {
    title: "Chỉnh độ cay",
    tip:   "Món miền Trung thường khá cay — cứ dặn “ít ớt” nếu bạn hoặc trẻ nhỏ chưa quen.",
    icon:  <><path d="M12 2v4M4.93 4.93l2.83 2.83M2 12h4"/><path d="M8 16c0-4 3-7 8-8-1 5-4 8-8 8z"/><path d="M8 16l-4 4"/></>,
  },
];

function ArrowRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
         strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M12 5l7 7-7 7"/>
    </svg>
  );
}

export default async function DiningPage() {
  const [
    { data: dishes },
    { data: categories },
    { data: foodPosts },
    { data: diningRows },
  ] = await Promise.all([
    supabaseAdmin.from("dishes").select("*").eq("is_active", true).order("sort_order").order("created_at"),
    supabaseAdmin.from("dish_categories").select("*").order("sort_order"),
    supabaseAdmin
      .from("posts")
      .select("id,title,slug,excerpt,category,published_at,cover_image,cover_image_alt")
      .eq("is_published", true)
      .eq("category", "food")
      .order("published_at", { ascending: false })
      .limit(3),
    supabaseAdmin
      .from("activities")
      .select("id,name,category,description,safety_guideline,difficulty_level,price,max_capacity,max_per_slot,cover_gradient,image_url,rating,review_count,highlights,duration_minutes")
      .eq("is_active", true)
      .eq("category", "DINING")
      .order("name"),
  ]);

  const diningActivities: Activity[] = (diningRows ?? []).map(r => ({
    id:              r.id,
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
  }));

  return (
    <main className="min-h-screen bg-white">
      <PageHero
        title="Hương vị núi rừng Sơn Kiều"
        eyebrow="Ẩm thực bản địa"
        subtitle="Combo nướng than hoa, đặc sản rừng và món lẻ đa dạng — phục vụ ngay tại khu du lịch."
        crumbs={[{ label: "Ẩm thực" }]}
        imageUrl={HERO_IMAGE}
        size="compact"
        cta={{ label: "Xem thực đơn", href: "#dishes" }}
      />

      {/* ── Dining experiences (bookable) ── */}
      {diningActivities.length > 0 && (
        <section id="experiences" className="bg-sand-100">
          <div className="ds-container-wide">
            <div className="mb-12 max-w-2xl">
              <p className="ds-eyebrow">Đặt chỗ trước</p>
              <h2 className="ds-title mt-4">Trải nghiệm ẩm thực</h2>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {diningActivities.map(a => <ActivityCard key={a.id} activity={a} />)}
            </div>
          </div>
        </section>
      )}

      {/* ── Menu ── */}
      {(dishes?.length ?? 0) > 0 && (
        <section id="dishes" className="scroll-mt-20 bg-white">
          <div className="ds-container-wide">
            <div className="mb-10 grid gap-6 md:grid-cols-2 md:items-end">
              <div>
                <p className="ds-eyebrow">Thực đơn</p>
                <h2 className="ds-title mt-4">Món ăn tại Sơn Kiều</h2>
              </div>
              <p className="ds-lead md:justify-self-end md:text-right">
                Combo, đặc sản rừng, món lẻ và đồ uống. Giá có thể thay đổi theo mùa.
              </p>
            </div>
            <DishTabs dishes={dishes!} categories={categories ?? []} />
          </div>
        </section>
      )}

      {/* ── Tips ── */}
      <section className="bg-sand-100">
        <div className="ds-container-wide">
          <div className="mb-12 grid gap-6 md:grid-cols-2 md:items-end">
            <div>
              <p className="ds-eyebrow">Mẹo nhỏ</p>
              <h2 className="ds-title mt-4">Ăn ngon như người địa phương</h2>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FOOD_TIPS.map(({ title, tip, icon }) => (
              <div key={title} className="flex flex-col rounded-[28px] bg-white p-7 ring-1 ring-ink/[0.05]">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sun-50 text-sun-600">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                       strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {icon}
                  </svg>
                </span>
                <h3 className="mt-8 font-display text-[21px] font-medium leading-tight text-ink">{title}</h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#5A6762]">{tip}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Food blog posts ── */}
      {(foodPosts?.length ?? 0) > 0 && (
        <section className="bg-white">
          <div className="ds-container-wide">
            <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="ds-eyebrow">Cẩm nang</p>
                <h2 className="ds-title mt-4">Bài viết về ẩm thực</h2>
              </div>
              <Link href="/blog?category=food" className="ds-btn-outline shrink-0">
                Xem tất cả <ArrowRight />
              </Link>
            </div>
            <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {foodPosts!.map(post => <BlogCard key={post.id} post={post} />)}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA ── */}
      <section className="bg-white !pt-0">
        <div className="ds-container-wide">
          <div className="relative overflow-hidden rounded-[36px] bg-ink">
            <Image src={HERO_IMAGE} alt="" fill className="object-cover" sizes="100vw" />
            <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
            <div className="relative max-w-2xl px-7 py-16 md:px-14 md:py-20">
              <p className="ds-eyebrow text-sun-100">Đi theo nhóm đông?</p>
              <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.025em] text-white">
                Gọi trước để bếp chuẩn bị chu đáo
              </h2>
              <p className="mt-5 max-w-lg text-[16.5px] leading-[1.7] text-white/75">
                Báo số người và món muốn ăn qua hotline, đến nơi chỉ việc ngồi vào bàn sau khi vui chơi.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="tel:+84374245367" className="ds-btn-primary px-7 py-3.5">
                  Gọi 037 424 5367
                </a>
                <Link href="/booking" className="ds-btn-outline-white px-7 py-3.5">
                  Đặt vé tham quan <ArrowRight />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
