import type { Metadata } from "next";
import { supabaseAdmin } from "@/lib/supabase-admin";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import MarkdownContent from "@/components/ui/MarkdownContent";

export const revalidate = 60;

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.khudulichsonkieu.vn";

const CAT_META: Record<string, { label: string; icon: string }> = {
  news:  { label: "Tin tức",  icon: "📰" },
  guide: { label: "Cẩm nang", icon: "🗺️" },
  food:  { label: "Ẩm thực",  icon: "🍖" },
  event: { label: "Sự kiện",  icon: "🎉" },
};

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

  return (
    <main className="min-h-screen bg-gray-50">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ── Cover ── */}
      <div className={`relative w-full overflow-hidden pt-16 ${
        post.cover_image ? "h-[60vh] min-h-[340px]" : "h-48"
      } bg-[#0F241D]`}>
        {post.cover_image && (
          <Image src={post.cover_image} alt={post.cover_image_alt || post.title} fill
            className="object-cover" sizes="100vw" priority
            unoptimized={post.cover_image.startsWith("http")} />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10" />

        {/* Back + breadcrumb */}
        <div className="absolute left-0 right-0 top-20 px-4">
          <div className="mx-auto max-w-3xl">
            <Link href="/blog"
              className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5
                         text-[12px] font-semibold text-white backdrop-blur-sm
                         transition hover:bg-white/25">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
              Blog
            </Link>
          </div>
        </div>

        {/* Title overlay at bottom */}
        <div className="absolute inset-x-0 bottom-0 px-4 pb-8">
          <div className="mx-auto max-w-3xl">
            <div className="mb-3 flex items-center gap-2">
              <span className="border border-white/30 bg-white/15 px-2.5 py-0.5
                              text-[11px] font-bold uppercase tracking-[0.1em] text-white backdrop-blur-sm"
                style={{ borderRadius: 0 }}>
                {CAT_META[post.category]?.label ?? post.category}
              </span>
              {post.published_at && (
                <span className="text-[11px] text-white/60">
                  {new Date(post.published_at).toLocaleDateString("vi-VN", {
                    day: "numeric", month: "long", year: "numeric",
                  })}
                </span>
              )}
            </div>
            <h1 className="text-2xl font-black leading-tight text-white drop-shadow sm:text-3xl">
              {post.title}
            </h1>
          </div>
        </div>
      </div>

      {/* ── Author strip ── */}
      <div className="border-b border-gray-100 bg-white">
        <div className="mx-auto max-w-3xl px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center
                              bg-[#0F241D] text-[14px] font-black text-white">
                {post.author?.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="text-[13px] font-bold text-gray-900">{post.author}</p>
                <p className="text-[11px] text-gray-400">Tác giả · Sơn Kiều</p>
              </div>
            </div>
            {post.excerpt && (
              <p className="hidden max-w-sm text-[13px] leading-relaxed text-gray-500 line-clamp-2 sm:block">
                {post.excerpt}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* ── Content ── */}
      <div className="mx-auto max-w-3xl px-4 py-10">
        <article className="border border-gray-100 bg-white px-7 py-8 sm:px-10 sm:py-10">
          {post.content
            ? <MarkdownContent content={post.content} className="leading-[1.85]" />
            : <p className="text-[15px] text-gray-400">Bài viết chưa có nội dung.</p>
          }
        </article>

        {/* ── Related posts ── */}
        {(related?.length ?? 0) > 0 && (
          <section className="mt-12">
            <h2 className="mb-6 text-[18px] font-black text-gray-900">Bài Viết Liên Quan</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {related!.map(r => (
                <Link key={r.id} href={`/blog/${r.slug}`}
                  className="group flex flex-col overflow-hidden border border-gray-200 bg-white
                             transition-all hover:border-[#0F241D]/20
                             hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)]">
                  <div className="relative h-32 overflow-hidden bg-[#0F241D]">
                    {r.cover_image && (
                      <Image src={r.cover_image} alt={r.cover_image_alt || r.title} fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="33vw" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <span className="w-fit border border-gray-200 px-2.5 py-0.5 text-[11.5px] font-bold
                                     uppercase tracking-[0.1em] text-[#0F241D]"
                      style={{ borderRadius: 0 }}>
                      {CAT_META[r.category]?.label ?? r.category}
                    </span>
                    <h3 className="mt-2 text-[13px] font-bold leading-snug text-gray-900 line-clamp-2
                                   transition-colors group-hover:text-emerald-700">
                      {r.title}
                    </h3>
                    <p className="mt-2 text-[11px] text-gray-400">{r.author}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Back link */}
        <div className="mt-10 flex justify-center">
          <Link href="/blog"
            className="inline-flex items-center gap-2 border border-gray-200 bg-white
                       px-6 py-3 text-[13px] font-semibold text-gray-700
                       transition hover:border-[#0F241D]/30 hover:text-[#0F241D]"
            style={{ borderRadius: 0 }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
            Xem tất cả bài viết
          </Link>
        </div>
      </div>
    </main>
  );
}
