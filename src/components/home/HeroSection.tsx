import Image from "next/image";
import Link from "next/link";
import type { Activity } from "@/types";

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
         strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

function Star() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="#F5B544">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  );
}

const vnd = (n: number) => new Intl.NumberFormat("vi-VN").format(n);

export default function HeroSection({
  heroImageUrl = "/hero.jpg",
  activities = [],
}: {
  heroImageUrl?: string;
  activities?: Activity[];
}) {
  const bookable = activities.filter(a => a.category !== "DINING");
  const minPrice = bookable.length ? Math.min(...bookable.map(a => a.price).filter(p => p > 0)) : 0;

  return (
    <section className="relative bg-white">
      <div className="relative min-h-[100svh] overflow-hidden bg-ink">
        {/* Background */}
        <Image
          src={heroImageUrl}
          alt="Toàn cảnh Khu Du Lịch Sinh Thái Sơn Kiều giữa núi rừng Trường Sơn"
          fill priority
          className="animate-kenburns object-cover object-center"
          sizes="100vw"
          unoptimized={heroImageUrl.startsWith("http")}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-ink/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/60 via-transparent to-transparent" />
        <div className="grain absolute inset-0" />

        {/* Content */}
        <div className="ds-container-wide relative z-10 flex min-h-[100svh] flex-col justify-end pb-40 pt-32 md:pb-48">
          <div className="max-w-5xl animate-fade-up">
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full bg-white/10 py-1.5 pl-1.5 pr-4
                            text-[13px] font-medium text-white ring-1 ring-white/20 backdrop-blur-md">
              <span className="flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[12px] font-bold text-ink">
                <Star /> 4.8
              </span>
              1.200+ đánh giá<span className="hidden sm:inline"> · Trường Sơn, Quảng Trị</span>
            </div>

            <h1 className="font-display text-[clamp(2.6rem,6.4vw,5.75rem)] font-medium leading-[1.02]
                           tracking-[-0.02em] text-white">
              Lạc vào hang động
              <br />
              & <em className="font-normal italic text-sun-100">suối ngọc</em>{" "}Sơn&nbsp;Kiều
            </h1>

            <p className="mt-6 max-w-xl text-[17px] leading-[1.7] text-white/80 md:text-[18px]">
              Một ngày giữa đại ngàn: bơi hồ nước xanh ngọc, khám phá hang triệu năm tuổi,
              thưởng thức đặc sản núi rừng — chỉ 50km từ Đông Hà.
            </p>
          </div>
        </div>
      </div>

      {/* ── Booking card ─────────────────────────────────── */}
      <div className="ds-container-wide relative z-20 -mt-32 md:-mt-28">
        <form
          action="/booking"
          method="get"
          className="grid gap-2 rounded-[30px] bg-white p-2.5 shadow-float ring-1 ring-ink/5
                     md:grid-cols-[1.15fr_1fr_1fr_auto] md:items-stretch md:gap-0"
        >
          <label className="group flex cursor-pointer flex-col justify-center rounded-[22px] px-6 py-4 transition hover:bg-sand-50 md:mr-2">
            <span className="text-[12px] font-semibold text-[#6B7671]">Trải nghiệm</span>
            <select
              name="activityId"
              defaultValue=""
              className="-ml-1 mt-0.5 w-full cursor-pointer appearance-none border-0 bg-transparent p-0 pl-1 pr-6
                         text-[16px] font-semibold text-ink focus:outline-none focus:ring-0"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%230F241D' stroke-width='2'><path d='M6 9l6 6 6-6'/></svg>\")",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "right center",
              }}
            >
              <option value="">Tất cả hoạt động</option>
              {bookable.map(a => (
                <option key={a.id} value={a.id}>{a.name}</option>
              ))}
            </select>
          </label>

          <div className="relative hidden flex-col justify-center px-7 py-4 md:flex
                          before:absolute before:inset-y-4 before:left-0 before:w-px before:bg-ink/10">
            <span className="text-[12px] font-semibold text-[#6B7671]">Mở cửa</span>
            <span className="mt-0.5 text-[16px] font-semibold text-ink">08:00 – 17:00 · Mỗi ngày</span>
          </div>

          <div className="relative hidden flex-col justify-center px-7 py-4 md:mr-2 md:flex
                          before:absolute before:inset-y-4 before:left-0 before:w-px before:bg-ink/10">
            <span className="text-[12px] font-semibold text-[#6B7671]">Giá vé</span>
            <span className="mt-0.5 text-[16px] font-semibold text-ink">
              {minPrice > 0 ? <>Từ {vnd(minPrice)}đ <span className="font-normal text-[#6B7671]">/khách</span></> : "Xem bảng giá"}
            </span>
          </div>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-[22px] bg-sun px-9 py-4 text-[15px]
                       font-semibold text-white transition hover:bg-sun-600 active:scale-[0.99]"
          >
            Đặt vé ngay <ArrowIcon />
          </button>
        </form>
        <ul className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-[14px] font-medium text-[#3B4A44]">
          {["Vé QR nhận ngay", "Không cần in vé", "Hỗ trợ đổi ngày"].map(t => (
            <li key={t} className="flex items-center gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-jade-50 text-jade">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
              </span>
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
