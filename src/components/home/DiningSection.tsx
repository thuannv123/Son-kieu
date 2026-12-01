import Link from "next/link";
import Image from "next/image";

interface Dish {
  id: string; name: string; description: string; price: string;
  tag: string; emoji: string; color: string; image_url?: string | null;
}

function ArrowRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M12 5l7 7-7 7"/>
    </svg>
  );
}

export default function DiningSection({ dishes }: { dishes: Dish[] }) {
  if (!dishes.length) return null;

  return (
    <section className="relative overflow-hidden bg-ink text-white">
      {/* soft light */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-jade/30 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[420px] w-[420px] rounded-full bg-sun/15 blur-[120px]" />

      <div className="ds-container-wide relative">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="ds-eyebrow text-sun-400">Ẩm thực bản địa</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4.2vw,3.25rem)] font-medium leading-[1.08] tracking-[-0.02em] text-white">
              Đặc sản rừng, nướng trên <em className="font-normal italic text-sun-100">than hoa</em>
            </h2>
            <p className="mt-5 max-w-lg text-[16px] leading-[1.75] text-white/70">
              Gà đồi, cá suối, cơm lam và đồ uống mát lạnh — phục vụ ngay tại khu du lịch sau một ngày khám phá.
            </p>
          </div>
          <Link href="/dining" className="ds-btn-white shrink-0">
            Xem thực đơn <ArrowRight />
          </Link>
        </div>

        <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 scrollbar-none
                        md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4">
          {dishes.slice(0, 4).map((dish, i) => (
            <Link
              href="/dining"
              key={dish.id}
              className="group relative w-[78%] shrink-0 snap-start overflow-hidden rounded-[28px] bg-ink-800
                         ring-1 ring-white/10 sm:w-[46%] md:w-auto"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                {dish.image_url ? (
                  <Image
                    src={dish.image_url}
                    alt={dish.name}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    sizes="(max-width: 768px) 80vw, 25vw"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-ink-700 to-ink-800 text-6xl opacity-60">
                    {dish.emoji}
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />

                <div className="absolute left-4 top-4 flex gap-1.5">
                  <span className="rounded-full bg-white/15 px-3 py-1 text-[12px] font-medium text-white backdrop-blur-md">
                    {dish.tag}
                  </span>
                  {i === 0 && (
                    <span className="rounded-full bg-sun px-3 py-1 text-[12px] font-semibold text-white">
                      Bán chạy
                    </span>
                  )}
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="font-display text-[22px] font-medium leading-tight text-white">{dish.name}</h3>
                  <p className="mt-1.5 line-clamp-2 text-[14px] leading-relaxed text-white/65">{dish.description}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-[16px] font-semibold text-sun-100">{dish.price}</span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white
                                     transition group-hover:bg-white group-hover:text-ink">
                      <ArrowRight />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
