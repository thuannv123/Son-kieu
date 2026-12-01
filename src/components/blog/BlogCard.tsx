import Link from "next/link";
import Image from "next/image";

export interface BlogCardPost {
  id:               string;
  title:            string;
  slug:             string;
  excerpt?:         string | null;
  category:         string;
  published_at?:    string | null;
  cover_image?:     string | null;
  cover_image_alt?: string | null;
}

export const BLOG_CATEGORIES: Record<string, string> = {
  guide: "Cẩm nang",
  food:  "Ẩm thực",
  news:  "Tin tức",
  event: "Sự kiện",
};

export function formatPostDate(iso?: string | null) {
  if (!iso) return null;
  return new Date(iso).toLocaleDateString("vi-VN", { day: "numeric", month: "long", year: "numeric" });
}

export function BlogCover({
  post, sizes, className = "", priority = false,
}: { post: BlogCardPost; sizes: string; className?: string; priority?: boolean }) {
  return (
    <div className={`relative overflow-hidden rounded-[22px] bg-sand ${className}`}>
      {post.cover_image ? (
        <Image
          src={post.cover_image}
          alt={post.cover_image_alt || post.title}
          fill
          priority={priority}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          sizes={sizes}
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-jade-100 via-sand to-sun-50 text-jade/40">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"
               strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 20l6-9 4 6 3-4 5 7H3z" /><circle cx="17" cy="6" r="2" />
          </svg>
        </div>
      )}
    </div>
  );
}

export default function BlogCard({ post }: { post: BlogCardPost }) {
  const date = formatPostDate(post.published_at);
  return (
    <Link href={`/blog/${post.slug}`} className="group flex flex-col">
      <BlogCover post={post} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="aspect-[4/3]" />
      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[#6B7671]">
        <span className="rounded-full bg-jade-50 px-3 py-1 font-semibold text-jade-700">
          {BLOG_CATEGORIES[post.category] ?? post.category}
        </span>
        {date && <span>{date}</span>}
      </div>
      <h3 className="mt-3 line-clamp-2 font-display text-[21px] font-medium leading-snug tracking-[-0.01em]
                     text-ink transition-colors group-hover:text-jade">
        {post.title}
      </h3>
      {post.excerpt && (
        <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-[#6B7671]">{post.excerpt}</p>
      )}
      <span className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-ink transition-all group-hover:gap-2.5 group-hover:text-sun-600">
        Đọc bài
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
             strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </span>
    </Link>
  );
}
