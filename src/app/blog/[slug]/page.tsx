import type { Metadata } from "next";
import { supabaseAdmin } from "@/lib/supabase-admin";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import MarkdownContent from "@/components/ui/MarkdownContent";
import BlogCard, { BLOG_CATEGORIES, formatPostDate } from "@/components/blog/BlogCard";

export const revalidate = 60;

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.khudulichsonkieu.vn";


export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { data: post } = await supabaseAdmin
    .from("posts")
    .select("title,excerpt,author,published_at,cover_image,cover_image_alt,seo_keywords")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  if (!post) return {};

  const description = post.excerpt?.slice(0, 155) ?? post.title;
  const url         = `${SITE}/blog/${slug}`;
  const imageAlt    = post.cover_image_alt || post.title;
  const image       = post.cover_image ? [{ url: post.cover_image, alt: imageAlt }] : [{ url: "/opengraph-image", alt: post.title }];

  return {
    title:       post.title,
    description,
    keywords:    post.seo_keywords || undefined,
    alternates:  { canonical: url },
    openGraph: {
      type: "article", title: post.title, description, url, images: image,
      publishedTime: post.published_at,
      authors:       post.author ? [post.author] : undefined,
      siteName:      "Khu Du Lịch Sinh Thái Sơn Kiều",
    },
    twitter: { card: "summary_large_image", title: post.title, description, images: image.map(i => i.url) },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const { data: post } = await supabaseAdmin
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .single();

  if (!post) notFound();

  const { data: related } = await supabaseAdmin
    .from("posts")
    .select("id,title,slug,excerpt,category,author,published_at,cover_image,cover_image_alt")
    .eq("is_published", true)
    .eq("category", post.category)
    .neq("id", post.id)
    .limit(3);

  const pageUrl = `${SITE}/blog/${slug}`;

  const jsonLd = {
    "@context": "https://schema.org", "@type": "BlogPosting",
    "headline": post.title, "description": post.excerpt ?? "", "url": pageUrl,
    "datePublished": post.published_at, "dateModified": post.updated_at ?? post.published_at,
    "author": { "@type": "Person", "name": post.author },
    "publisher": {
      "@type": "Organization",
      "name": "Khu Du Lịch Sinh Thái Sơn Kiều",
      "url": SITE,
      "logo": { "@type": "ImageObject", "url": `${SITE}/icon.png` },
    },
    "mainEntityOfPage": { "@type": "WebPage", "@id": pageUrl },
    "image": post.cover_image ?? `${SITE}/opengraph-image`,
    ...(post.seo_keywords ? { "keywords": post.seo_keywords } : {}),
  };

  const date        = formatPostDate(post.published_at);
  const words       = (post.content ?? "").split(/\s+/).filter(Boolean).length;
  const readMinutes = Math.max(1, Math.round(words / 220));

  return (
    <main className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ── Cover hero ── */}
      <section className={`relative flex overflow-hidden bg-ink ${
        post.cover_image ? "min-h-[64vh] md:min-h-[560px]" : "min-h-[46vh] md:min-h-[420px]"
      }`}>
        {post.cover_image && (
          <Image src={post.cover_image} alt={post.cover_image_alt || post.title} fill
            className="animate-kenburns object-cover" sizes="100vw" priority
            unoptimized={post.cover_image.startsWith("http")} />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/25" />

        <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col justify-end px-5 pb-12 pt-32 md:px-8 md:pb-16">
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-[13px] font-medium text-white/70">
            <Link href="/" className="transition hover:text-white">Trang chủ</Link>
            <Chevron />
            <Link href="/blog" className="transition hover:text-white">Cẩm nang</Link>
            {post.category !== "guide" && (
              <>
                <Chevron />
                <Link href={`/blog?category=${post.category}`} className="transition hover:text-white">
                  {BLOG_CATEGORIES[post.category] ?? post.category}
                </Link>
              </>
            )}
          </nav>

          <h1 className="font-display text-[clamp(2rem,4.6vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.025em] text-white">
            {post.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[14px] text-white/75">
            <span className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-white">
                <Image src="/icon.png" alt="" width={30} height={30} className="h-7 w-7 object-contain" />
              </span>
              <span className="font-semibold text-white">{post.author || "Sơn Kiều"}</span>
            </span>
            {date && <><span className="opacity-40">•</span><span>{date}</span></>}
            <span className="opacity-40">•</span>
            <span>{readMinutes} phút đọc</span>
          </div>
        </div>
      </section>

      {/* ── Article ── */}
      <div className="mx-auto max-w-3xl px-5 py-12 md:px-8 md:py-16">
        {post.excerpt && (
          <p className="mb-10 border-l-2 border-sun pl-5 font-display text-[clamp(1.15rem,2vw,1.4rem)] leading-[1.6] text-ink">
            {post.excerpt}
          </p>
        )}

        <article>
          {post.content
            ? <MarkdownContent content={post.content} />
            : <p className="text-[16px] text-[#6B7671]">Bài viết chưa có nội dung.</p>
          }
        </article>

        {/* Booking CTA */}
        <aside className="relative mt-14 overflow-hidden rounded-[28px] bg-ink p-8 text-white md:p-10">
          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-jade/40 blur-[80px]" />
          <div className="relative">
            <p className="ds-eyebrow text-sun-100">Sẵn sàng lên đường?</p>
            <p className="mt-3 font-display text-[clamp(1.5rem,3vw,2.1rem)] font-medium leading-tight tracking-[-0.02em]">
              Đặt vé online, nhận mã QR ngay
            </p>
            <p className="mt-3 max-w-lg text-[15.5px] leading-relaxed text-white/70">
              Mở cửa 08:00 – 17:00 mỗi ngày. Đến cổng chỉ cần quét mã, không cần in vé.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/booking" className="ds-btn-primary px-7 py-3.5">
                Đặt vé ngay
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </Link>
              <a href="tel:+84374245367" className="ds-btn-outline-white px-7 py-3.5">Gọi 037 424 5367</a>
            </div>
          </div>
        </aside>
      </div>

      {/* ── Related posts ── */}
      {(related?.length ?? 0) > 0 && (
        <section className="border-t border-ink/[0.07] bg-sand-50 py-16 md:py-20">
          <div className="ds-container-wide">
            <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="ds-eyebrow">Đọc tiếp</p>
                <h2 className="ds-title mt-3">Bài viết liên quan</h2>
              </div>
              <Link href="/blog" className="ds-btn-outline shrink-0">
                Tất cả bài viết
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </Link>
            </div>
            <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {related!.map(r => <BlogCard key={r.id} post={r} />)}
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
