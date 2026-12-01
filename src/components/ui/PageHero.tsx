import Image from "next/image";
import Link from "next/link";

interface Crumb { label: string; href?: string }

/* Fallback photo for pages that do not pass their own hero image */
const DEFAULT_HERO =
  "https://ortoyhoexbattwdogatq.supabase.co/storage/v1/object/public/media/hero/1784017531610-wvnstaloy5n.jpg";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  imageUrl?: string;
  /** Breadcrumb trail */
  crumbs?: Crumb[];
  /** Optional label above the title */
  eyebrow?: string;
  /** Dark overlay strength 0-1 */
  overlay?: number;
  /** CTA button */
  cta?: { label: string; href: string };
  /** Tall hero (default) or compact */
  size?: "default" | "compact";
}

function Chevron() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 18l6-6-6-6" />
    </svg>
  );
}

export default function PageHero({
  title,
  subtitle,
  imageUrl = DEFAULT_HERO,
  crumbs,
  eyebrow,
  overlay = 0.55,
  cta,
  size = "default",
}: PageHeroProps) {
  const minH = size === "compact" ? "min-h-[46vh] md:min-h-[420px]" : "min-h-[62vh] md:min-h-[560px]";

  return (
    <section className={`relative flex overflow-hidden bg-ink ${minH}`}>
      <Image
        src={imageUrl}
        alt=""
        fill
        priority
        className="animate-kenburns object-cover object-center"
        sizes="100vw"
        unoptimized={imageUrl.startsWith("http")}
      />
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(0deg, rgba(15,36,29,${Math.min(0.95, overlay + 0.35)}) 0%, rgba(15,36,29,${overlay * 0.55}) 55%, rgba(15,36,29,${overlay * 0.45}) 100%)`,
        }}
      />

      <div className="ds-container-wide relative z-10 flex flex-1 flex-col justify-end pb-12 pt-32 md:pb-16">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-[13px] font-medium text-white/70">
            <Link href="/" className="transition hover:text-white">Trang chủ</Link>
            {crumbs.map((c, i) => (
              <span key={i} className="flex items-center gap-1.5">
                <span className="opacity-60"><Chevron /></span>
                {c.href ? (
                  <Link href={c.href} className="transition hover:text-white">{c.label}</Link>
                ) : (
                  <span className="text-white" aria-current="page">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        {eyebrow && (
          <p className="ds-eyebrow mb-4 text-sun-100">{eyebrow}</p>
        )}

        <h1 className="max-w-4xl font-display text-[clamp(2.4rem,6vw,4.75rem)] font-medium leading-[1.02]
                       tracking-[-0.025em] text-white">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-5 max-w-2xl text-[17px] leading-[1.7] text-white/80">
            {subtitle}
          </p>
        )}

        {cta && (
          <div className="mt-8">
            <Link href={cta.href} className="ds-btn-primary px-7 py-3.5">
              {cta.label}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
