import Link from "next/link";
import Image from "next/image";

interface Post {
  id:           string;
  cover_image?: string | null;
  cover_image_alt?: string | null;
  title:        string;
  slug:         string;
  excerpt:      string | null;
  category:     string;
  author:       string;
  published_at: string | null;
}

const CAT_LABEL: Record<string, string> = {
  news:  "Tin tức",
  guide: "Cẩm nang",
  food:  "Ẩm thực",
  event: "Sự kiện",
};

function formatViDate(iso: string) {
  return new Date(iso).toLocaleDateString("vi-VN", { day: "numeric", month: "long", year: "numeric" });
}

function ArrowRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M12 5l7 7-7 7"/>
    </svg>
  );
}

function Cover({ post, sizes, className = "" }: { post: Post; sizes: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[22px] bg-sand ${className}`}>
      {!post.cover_image && (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-jade-100 via-sand to-sun-50 text-jade/40">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 20l6-9 4 6 3-4 5 7H3z" /><circle cx="17" cy="6" r="2" />
          </svg>
        </div>
      )}
      {post.cover_image && (
        <Image
          src={post.cover_image}
          alt={post.cover_image_alt || post.title}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          sizes={sizes}
        />
      )}
    </div>
  );
}

export default function BlogSection({ posts }: { posts: Post[] }) {
  if (!posts.length) return null;

  const [featured, ...rest] = posts;

  return (
    <section className="bg-white">
      <div className="ds-container-wide">
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="ds-eyebrow">Cẩm nang du lịch</p>
            <h2 className="ds-title mt-4">Chuẩn bị cho chuyến đi</h2>
          </div>
          <Link href="/blog" className="ds-btn-outline shrink-0">
            Tất cả bài viết <ArrowRight />
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
          {/* Featured */}
          <Link href={`/blog/${featured.slug}`} className="group block">
            <Cover post={featured} sizes="(max-width: 1024px) 100vw, 55vw" className="aspect-[16/10]" />
            <div className="mt-5 flex items-center gap-3 text-[13px] text-[#6B7671]">
              <span className="rounded-full bg-jade-50 px-3 py-1 font-semibold text-jade-700">
                {CAT_LABEL[featured.category] ?? featured.category}
              </span>
              {featured.published_at && <span>{formatViDate(featured.published_at)}</span>}
            </div>
            <h3 className="mt-3 font-display text-[clamp(1.5rem,2.4vw,2rem)] font-medium leading-[1.2] tracking-[-0.015em]
                           text-ink transition-colors group-hover:text-jade">
              {featured.title}
            </h3>
            {featured.excerpt && (
              <p className="mt-3 line-clamp-2 text-[15.5px] leading-relaxed text-[#6B7671]">{featured.excerpt}</p>
            )}
          </Link>

          {/* List */}
          <div className="flex flex-col divide-y divide-ink/[0.07]">
            {rest.slice(0, 3).map(post => (
              <Link key={post.id} href={`/blog/${post.slug}`} className="group flex gap-5 py-5 first:pt-0 last:pb-0">
                <Cover post={post} sizes="160px" className="aspect-square w-28 shrink-0 sm:w-36" />
                <div className="flex flex-col justify-center">
                  <span className="text-[12.5px] font-semibold text-sun-600">
                    {CAT_LABEL[post.category] ?? post.category}
                  </span>
                  <h3 className="mt-1.5 line-clamp-2 font-display text-[19px] font-medium leading-snug tracking-[-0.01em]
                                 text-ink transition-colors group-hover:text-jade">
                    {post.title}
                  </h3>
                  {post.published_at && (
                    <p className="mt-2 text-[13px] text-[#6B7671]">{formatViDate(post.published_at)}</p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
