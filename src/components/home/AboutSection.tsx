import Image from "next/image";
import Link from "next/link";

const PILLARS = [
  {
    label: "Hang động triệu năm",
    desc:  "Thạch nhũ kỳ ảo, suối ngầm trong lòng đại ngàn Trường Sơn.",
    icon:  <path d="M3 20h18M5 20c0-7 3-12 7-12s7 5 7 12M10 20c0-3 1-5 2-5s2 2 2 5" />,
  },
  {
    label: "Suối Kiều ngọc bích",
    desc:  "Nước trong mát quanh năm giữa rừng già nguyên sinh.",
    icon:  <path d="M2 12c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 17c2-2 4-2 6 0s4 2 6 0 4-2 6 0M12 3v5" />,
  },
  {
    label: "Văn hoá Bru-Vân Kiều",
    desc:  "Đời sống và ẩm thực đồng bào bản địa còn vẹn nét xưa.",
    icon:  <path d="M3 21h18M5 21V10l7-6 7 6v11M9 21v-6h6v6" />,
  },
  {
    label: "Digital detox",
    desc:  "Ít sóng, nhiều tiếng suối — một ngày thật sự nghỉ ngơi.",
    icon:  <path d="M12 21c-4-3-7-6.5-7-11a7 7 0 0 1 14 0c0 4.5-3 8-7 11zM12 7v6M9 10h6" />,
  },
];

const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&auto=format&fit=crop&q=80";

export default function AboutSection({ imageUrl }: { imageUrl?: string }) {
  const src = imageUrl || FALLBACK_IMAGE;

  return (
    <section className="relative bg-white">
      <div className="ds-container-wide">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[32px] bg-sand sm:aspect-[5/5] lg:aspect-[4/5]">
              <Image
                src={src}
                alt="Cảnh quan rừng núi tại Sơn Kiều"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                unoptimized={src.startsWith("http")}
              />
              <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5
                              text-[13px] font-semibold text-ink backdrop-blur">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-jade-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-jade-500" />
                </span>
                Đang mở cửa · 08:00–17:00
              </div>
            </div>

            {/* Floating quote card */}
            <figure className="absolute -bottom-8 right-4 max-w-[280px] rounded-3xl bg-white p-5 shadow-lift ring-1 ring-ink/5 sm:right-[-1.5rem]">
              <div className="flex gap-0.5 text-[#F5B544]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                  </svg>
                ))}
              </div>
              <blockquote className="mt-2.5 font-display text-[17px] leading-snug text-ink">
                “Nước xanh như ngọc, cả nhà mình chơi cả ngày không chán.”
              </blockquote>
              <figcaption className="mt-2 text-[13px] text-[#6B7671]">Khách gia đình từ Đà Nẵng</figcaption>
            </figure>
          </div>

          {/* Text */}
          <div className="order-1 lg:order-2">
            <p className="ds-eyebrow">Về Sơn Kiều</p>
            <h2 className="ds-title mt-4">
              Nơi hang <em className="font-normal italic text-jade">Sơn</em> gặp suối <em className="font-normal italic text-jade">Kiều</em>
            </h2>
            <p className="ds-lead mt-6">
              Cái tên Sơn Kiều ghép từ hang Sơn Bồi và suối Kiều — hai linh hồn của vùng đất này.
              Giữa đại ngàn Trường Sơn, nơi đây hội tụ hang động triệu năm tuổi, dòng suối ngọc bích
              và đời sống văn hoá của đồng bào Bru-Vân Kiều.
            </p>

            <div className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
              {PILLARS.map(({ label, desc, icon }) => (
                <div key={label} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-jade-50 text-jade">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                         strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      {icon}
                    </svg>
                  </span>
                  <div>
                    <h3 className="font-sans text-[16px] font-semibold tracking-normal text-ink">{label}</h3>
                    <p className="mt-1 text-[14.5px] leading-relaxed text-[#6B7671]">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link href="/about" className="ds-btn-outline mt-10">
              Câu chuyện của chúng tôi
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                   strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
