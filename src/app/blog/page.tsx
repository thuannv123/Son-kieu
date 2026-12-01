import type { Metadata } from "next";
import { supabaseAdmin } from "@/lib/supabase-admin";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import BlogCard, { BlogCover, BLOG_CATEGORIES, formatPostDate } from "@/components/blog/BlogCard";

export const revalidate = 60;

export const metadata: Metadata = {
  title:       "Cẩm Nang Du Lịch Quảng Trị | Kinh Nghiệm Đi Sơn Kiều",
  description: "Cẩm nang du lịch Quảng Trị và kinh nghiệm đi Khu Du Lịch Sinh Thái Sơn Kiều: đường đi, lịch trình, hoạt động, ăn uống và mẹo tham quan.",
  keywords:    ["cẩm nang du lịch Quảng Trị", "kinh nghiệm đi Sơn Kiều", "du lịch Sơn Kiều", "địa điểm du lịch Quảng Trị"],
  alternates:  { canonical: "/blog" },
};

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;

  const { data: allPosts } = await supabaseAdmin
    .from("posts")
    .select("id,title,slug,excerpt,category,author,published_at,cover_image,cover_image_alt")
    .eq("is_published", true)
    .order("published_at", { ascending: false });

  const all      = allPosts ?? [];
  const posts    = category ? all.filter(p => p.category === category) : all;
  const featured = posts[0];
  const rest     = posts.slice(1);

  const filters = [
    { key: undefined as string | undefined, label: "Tất cả", count: all.length },
    ...Object.entries(BLOG_CATEGORIES).map(([key, label]) => ({
      key, label, count: all.filter(p => p.category === key).length,
    })),
  ].filter(f => f.count > 0);

  return (
    <main className="min-h-screen bg-white">
      <PageHero
        title="Cẩm nang du lịch"
        eyebrow="Blog Sơn Kiều"
        subtitle="Kinh nghiệm khám phá hang động, ẩm thực núi rừng và tin tức mới nhất từ Sơn Kiều."
        crumbs={[{ label: "Cẩm nang" }]}
        size="compact"
      />

      <div className="ds-container-wide pb-24 pt-10 md:pt-12">

        {/* Category filter */}
        <nav aria-label="Lọc theo chủ đề" className="-mx-5 mb-12 flex gap-2 overflow-x-auto px-5 pb-1 scrollbar-none md:mx-0 md:flex-wrap md:px-0">
          {filters.map(f => {
            const active = category === f.key || (!category && !f.key);
            return (
              <Link
                key={f.label}
                href={f.key ? `/blog?category=${f.key}` : "/blog"}
                aria-current={active ? "page" : undefined}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-semibold transition-colors ${
                  active
                    ? "bg-ink text-white"
                    : "bg-white text-[#3B4A44] ring-1 ring-ink/10 hover:bg-sand hover:text-ink"
                }`}
              >
                {f.label}
                <span className={`text-[12.5px] font-medium ${active ? "text-white/60" : "text-[#6B7671]"}`}>{f.count}</span>
              </Link>
            );
          })}
        </nav>

        {/* Featured */}
        {featured && (
          <Link href={`/blog/${featured.slug}`} className="group mb-16 grid items-center gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
            <BlogCover post={featured} sizes="(max-width: 1024px) 100vw, 55vw" className="aspect-[16/10]" priority />
            <div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[#6B7671]">
                <span className="rounded-full bg-sun px-3 py-1 font-semibold text-white">Bài mới nhất</span>
                <span className="rounded-full bg-jade-50 px-3 py-1 font-semibold text-jade-700">
                  {BLOG_CATEGORIES[featured.category] ?? featured.category}
                </span>
                {featured.published_at && <span>{formatPostDate(featured.published_at)}</span>}
              </div>
              <h2 className="mt-4 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.02em]
                             text-ink transition-colors group-hover:text-jade">
                {featured.title}
              </h2>
              {featured.excerpt && (
                <p className="mt-4 line-clamp-3 text-[16px] leading-[1.75] text-[#5A6762]">{featured.excerpt}</p>
              )}
              <span className="ds-btn-outline mt-7 group-hover:border-ink group-hover:bg-ink group-hover:text-white">
                Đọc bài viết
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                     strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </span>
            </div>
          </Link>
        )}

        {/* Grid */}
        {rest.length > 0 && (
          <>
            <div className="mb-8 flex items-end justify-between border-t border-ink/[0.07] pt-12">
              <h2 className="font-display text-[clamp(1.6rem,2.6vw,2.2rem)] font-medium tracking-[-0.02em] text-ink">
                Tất cả bài viết
              </h2>
              <span className="text-[14px] text-[#6B7671]">{posts.length} bài</span>
            </div>
            <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map(post => <BlogCard key={post.id} post={post} />)}
            </div>
          </>
        )}

        {/* Empty */}
        {!posts.length && (
          <div className="flex flex-col items-center rounded-[28px] bg-sand-100 px-6 py-20 text-center">
            <p className="font-display text-[24px] font-medium text-ink">Chưa có bài viết nào</p>
            <p className="mt-2 text-[15px] text-[#6B7671]">Hãy quay lại sau nhé!</p>
            <Link href="/blog" className="ds-btn-outline mt-6">Xem tất cả bài viết</Link>
          </div>
        )}
      </div>
    </main>
  );
}
