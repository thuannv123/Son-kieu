import Link from "next/link";
import Image from "next/image";
import type { Activity } from "@/types";
import { CATEGORY_META } from "@/lib/mock-data";

function Star() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="#F5B544">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  );
}

function Clock() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/>
    </svg>
  );
}

function formatDuration(min: number) {
  if (min < 60) return `${min} phút`;
  const h = Math.floor(min / 60), m = min % 60;
  return m ? `${h}g${m}p` : `${h} giờ`;
}

export default function ActivityCard({
  activity,
  featured = false,
  showPrice = true,
}: {
  activity: Activity;
  featured?: boolean;
  /** Hide the price (e.g. on the experiences listing; price stays on the detail page) */
  showPrice?: boolean;
}) {
  const cat    = CATEGORY_META[activity.category];
  const detail = `/activities/${activity.slug ?? activity.id}`;

  return (
    <article className="group relative flex flex-col rounded-[28px] bg-white p-2 ring-1 ring-ink/[0.07]
                        transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">

      {/* Cover */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-[22px]">
        <div className={`absolute inset-0 bg-gradient-to-br ${activity.coverGradient}`} />
        {activity.image_url && (
          <Image
            src={activity.image_url}
            alt={activity.name}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {cat && (
            <span className="rounded-full bg-white/90 px-3 py-1 text-[12px] font-semibold text-ink backdrop-blur">
              {cat.label}
            </span>
          )}
          {featured && (
            <span className="rounded-full bg-sun px-3 py-1 text-[12px] font-semibold text-white">
              Được yêu thích
            </span>
          )}
        </div>

        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-ink/60 px-3 py-1
                         text-[12px] font-medium text-white backdrop-blur">
          <Clock /> {formatDuration(activity.durationMinutes)}
          {activity.difficultyLevel && <span className="opacity-70">· {activity.difficultyLevel}</span>}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col px-3 pb-3 pt-4">
        <div className="flex items-center gap-1.5 text-[13px]">
          <Star />
          <span className="font-semibold text-ink">{activity.rating.toFixed(1)}</span>
          {activity.reviewCount > 0 && <span className="text-[#6B7671]">({activity.reviewCount} đánh giá)</span>}
        </div>

        <h3 className="mt-2 font-display text-[22px] font-medium leading-tight tracking-[-0.01em] text-ink">
          <Link href={detail} className="after:absolute after:inset-0 after:rounded-[28px]">
            {activity.name}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 text-[14.5px] leading-relaxed text-[#6B7671]">
          {activity.description}
        </p>

        {activity.highlights.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {activity.highlights.slice(0, 2).map(h => (
              <li key={h} className="rounded-full bg-sand px-2.5 py-1 text-[12px] font-medium text-[#3B4A44]">
                {h}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex items-end justify-between pt-5">
          {showPrice ? (
            <p className="text-[13px] text-[#6B7671]">
              Từ{" "}
              <span className="font-display text-[22px] font-semibold tracking-[-0.01em] text-ink">
                {new Intl.NumberFormat("vi-VN").format(activity.price)}đ
              </span>
              <span> /khách</span>
            </p>
          ) : (
            <p className="text-[15px] font-semibold text-ink transition-colors group-hover:text-sun-600">Xem chi tiết</p>
          )}
          <span
            aria-hidden="true"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white
                       transition-all duration-300 group-hover:bg-sun group-hover:-rotate-45"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                 strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </span>
        </div>
      </div>
    </article>
  );
}
