import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Đường Đến Khu Du Lịch Sơn Kiều | Trường Sơn, Quảng Trị",
  description:
    "Hướng dẫn đường đến Khu Du Lịch Sinh Thái Sơn Kiều ở Trường Sơn, Quảng Trị từ Đông Hà, Đồng Hới, Huế và Đà Nẵng. Xem lộ trình, mốc đường và phương tiện phù hợp.",
  keywords: ["đường đến Sơn Kiều", "Khu Du Lịch Sơn Kiều ở đâu", "du lịch Trường Sơn Quảng Trị", "đường đi Sơn Kiều"],
  alternates: { canonical: "/directions" },
};

const ROUTES = [
  {
    from:     "Đà Nẵng",
    distance: "~180 km",
    time:     "~3.5 giờ",
    steps: [
      { road: "QL1A",        desc: "Từ Đà Nẵng đi theo Quốc lộ 1A về hướng Bắc qua Huế (~110km)." },
      { road: "QL1A → QL9",  desc: "Tại Đông Hà rẽ trái vào QL9, đi về hướng Tây (~40km)." },
      { road: "QL9 → ĐT565", desc: "Tại thị trấn La Lay, rẽ phải vào đường tỉnh ĐT565 (~20km)." },
      { road: "ĐT565",       desc: "Đi thẳng theo ĐT565, theo biển chỉ dẫn 'Khu Du Lịch Sơn Kiều' vào đến khu vực Trường Sơn." },
    ],
  },
  {
    from:     "Huế",
    distance: "~120 km",
    time:     "~2.5 giờ",
    steps: [
      { road: "QL1A",  desc: "Từ Huế đi theo Quốc lộ 1A về hướng Bắc vượt đèo Hải Vân, qua Đông Hà (~75km)." },
      { road: "QL9",   desc: "Tại Đông Hà rẽ trái vào QL9 đi về hướng Tây (~40km)." },
      { road: "ĐT565", desc: "Tại La Lay, rẽ phải vào ĐT565, đi khoảng 20km đến điểm Trường Sơn, theo biển báo." },
    ],
  },
  {
    from:     "Đồng Hới",
    distance: "~60 km",
    time:     "~1.5 giờ",
    steps: [
      { road: "QL1A",  desc: "Từ Đồng Hới đi QL1A về hướng Nam qua địa phận Quảng Trị (~25km)." },
      { road: "QL9",   desc: "Rẽ vào QL9 hướng Tây, đi qua thị trấn Cam Lộ (~15km)." },
      { road: "ĐT565", desc: "Vào ĐT565, đi thẳng khoảng 20km đến Trường Sơn — theo biển 'Khu Du Lịch Sơn Kiều'." },
    ],
  },
];

const TRANSPORT = [
  {
    mode: "Xe tự lái",
    num:  "01",
    desc: "Phương tiện thuận tiện nhất. Đường đến Sơn Kiều phần lớn là đường nhựa, xe ô tô đi thoải mái. Một số đoạn cuối có thể gồ ghề — nên đi xe gầm cao.",
    tips: [
      "Đổ đầy xăng trước khi vào khu vực Trường Sơn",
      "Tải bản đồ offline phòng mất sóng",
      "Bãi đậu xe rộng rãi, miễn phí trong khu",
      "Nên khởi hành sáng sớm để tránh nắng",
    ],
  },
  {
    mode: "Xe khách",
    num:  "02",
    desc: "Tuyến xe khách Đông Hà – Trường Sơn có mỗi ngày. Xuống bến Trường Sơn, gọi điện để được đón vào khu. Hoặc đi xe khách đến Đông Hà rồi bắt xe ôm.",
    tips: [
      "Xe chạy lúc 6:00 và 11:00 từ bến xe Đông Hà",
      "Giá vé ~40.000đ/lượt",
      "Gọi 037 424 5367 để được đón từ bến xe",
      "Hỏi tài xế bến 'Khu Du Lịch Sơn Kiều'",
    ],
  },
  {
    mode: "Xe máy",
    num:  "03",
    desc: "Thích hợp cho những bạn thích phượt. Đường đèo đẹp nhưng có một số đoạn dốc — nên kiểm tra xe kỹ trước khi đi, đặc biệt phanh và lốp.",
    tips: [
      "Mang theo áo mưa và đồ bảo hộ đầy đủ",
      "Tránh đi trong điều kiện mưa lớn",
      "Có thể dừng nghỉ tại thị trấn Cam Lộ",
      "Bãi đậu xe máy miễn phí trong khu",
    ],
  },
];

const LANDMARKS = [
  { name: "Thị trấn Cam Lộ",                 dist: "~30 km từ khu", note: "Điểm mua sắm, đổ xăng cuối trước khi vào" },
  { name: "Ngã ba La Lay (QL9 & ĐT565)",      dist: "~15 km từ khu", note: "Điểm rẽ quan trọng — theo biển Trường Sơn" },
  { name: "Cầu Trường Sơn",                   dist: "~3 km từ khu",  note: "Vượt qua cầu, rẽ phải vào đường vào khu" },
  { name: "Trụ sở UBND xã Trường Sơn",        dist: "~1 km từ khu",  note: "Hỏi thăm người dân nếu cần" },
  { name: "Cổng vào Khu Du Lịch Sơn Kiều",    dist: "Điểm đến",      note: "Biển hiệu lớn, có bảo vệ hướng dẫn đậu xe" },
];

function Check() {
  return (
    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-jade-50 text-jade">
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>
    </span>
  );
}

export default function DirectionsPage() {
  return (
    <main className="min-h-screen bg-white">

      <PageHero
        title="Hướng dẫn đường đến"
        eyebrow="Xã Trường Sơn · Quảng Trị"
        subtitle="Lộ trình chi tiết từ các thành phố lớn đến Khu Du Lịch Sinh Thái Sơn Kiều."
        crumbs={[{ label: "Đường đến" }]}
        cta={{ label: "Gọi hỗ trợ: 037 424 5367", href: "tel:+84374245367" }}
        size="compact"
      />

      {/* ── Map ── */}
      <section className="bg-white">
        <div className="ds-container-wide">
          <div className="relative overflow-hidden rounded-[32px] ring-1 ring-ink/[0.08]">
            <iframe
              src="https://maps.google.com/maps?q=Khu+Du+Lich+Sinh+Thai+Son+Kieu,+Truong+Son,+Quang+Tri&output=embed"
              width="100%" height="440"
              style={{ border: 0, display: "block" }}
              allowFullScreen loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Bản đồ Khu Du Lịch Sơn Kiều"
            />
            <a href="https://maps.app.goo.gl/EwefauNChTBqBGZL9" target="_blank" rel="noopener noreferrer"
              className="ds-btn-white absolute bottom-4 right-4 px-5 py-2.5 text-[14px] shadow-lift">
              Mở Google Maps ↗
            </a>
          </div>
          <p className="mt-4 rounded-2xl bg-sun-50 px-5 py-3.5 text-[14.5px] text-[#3B4A44] ring-1 ring-sun-100">
            <strong className="text-ink">Lưu ý:</strong> Một số ứng dụng bản đồ chưa cập nhật chính xác địa điểm Sơn Kiều.
            Nếu gặp khó khăn, hãy gọi <a href="tel:+84374245367" className="font-semibold text-jade underline underline-offset-4">037 424 5367</a> để được hướng dẫn.
          </p>
        </div>
      </section>

      {/* ── Routes ── */}
      <section className="bg-sand-100">
        <div className="ds-container-wide">
          <div className="mb-12 max-w-2xl">
            <p className="ds-eyebrow">Lộ trình</p>
            <h2 className="ds-title mt-4">Các tuyến đường phổ biến</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {ROUTES.map(route => (
              <div key={route.from} className="flex flex-col rounded-[28px] bg-white p-6 ring-1 ring-ink/[0.05]">
                <div className="flex items-end justify-between gap-3 border-b border-ink/[0.07] pb-5">
                  <div>
                    <p className="text-[13px] text-[#6B7671]">Từ</p>
                    <h3 className="font-display text-[26px] font-medium leading-none text-ink">{route.from}</h3>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-[22px] font-semibold leading-none text-ink">{route.distance}</p>
                    <p className="mt-1 text-[13px] text-[#6B7671]">{route.time}</p>
                  </div>
                </div>
                <ol className="relative mt-5 space-y-5">
                  <span aria-hidden="true" className="absolute bottom-3 left-[13px] top-3 w-px bg-ink/10" />
                  {route.steps.map((step, i) => (
                    <li key={i} className="relative flex gap-4">
                      <span className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sand-100 text-[13px] font-bold text-ink ring-4 ring-white">
                        {i + 1}
                      </span>
                      <div className="min-w-0">
                        <span className="inline-block rounded-full bg-jade-50 px-2.5 py-0.5 text-[12.5px] font-semibold text-jade-700">{step.road}</span>
                        <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#5A6762]">{step.desc}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Transport ── */}
      <section className="bg-white">
        <div className="ds-container-wide">
          <div className="mb-12 max-w-2xl">
            <p className="ds-eyebrow">Phương tiện</p>
            <h2 className="ds-title mt-4">Cách di chuyển</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {TRANSPORT.map((t, i) => (
              <div key={t.mode} className={`flex flex-col rounded-[28px] p-7 ${i === 0 ? "bg-ink text-white" : "bg-sand-50 ring-1 ring-ink/[0.05]"}`}>
                <span className={`flex h-11 w-11 items-center justify-center rounded-2xl text-[14px] font-bold ${i === 0 ? "bg-white/10 text-sun-100" : "bg-white text-jade ring-1 ring-ink/[0.06]"}`}>
                  {t.num}
                </span>
                <h3 className={`mt-6 font-display text-[23px] font-medium ${i === 0 ? "text-white" : "text-ink"}`}>{t.mode}</h3>
                <p className={`mt-2.5 text-[15px] leading-relaxed ${i === 0 ? "text-white/75" : "text-[#5A6762]"}`}>{t.desc}</p>
                <ul className={`mt-6 space-y-2.5 border-t pt-5 ${i === 0 ? "border-white/10" : "border-ink/[0.07]"}`}>
                  {t.tips.map(tip => (
                    <li key={tip} className={`flex items-start gap-2.5 text-[14.5px] ${i === 0 ? "text-white/85" : "text-[#3B4A44]"}`}>
                      <Check /> {tip}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Landmarks + info ── */}
      <section className="bg-white !pt-0">
        <div className="ds-container-wide grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
          <div>
            <p className="ds-eyebrow">Định hướng</p>
            <h2 className="ds-title mt-4">Điểm mốc quan trọng</h2>
            <ol className="relative mt-8 space-y-3">
              {LANDMARKS.map((lm, i) => {
                const last = i === LANDMARKS.length - 1;
                return (
                  <li key={lm.name} className={`flex items-start gap-4 rounded-3xl p-4 ${last ? "bg-ink text-white" : "bg-sand-50 ring-1 ring-ink/[0.05]"}`}>
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[14px] font-bold ${last ? "bg-sun text-white" : "bg-white text-ink ring-1 ring-ink/10"}`}>
                      {last ? "★" : i + 1}
                    </span>
                    <div className="min-w-0">
                      <p className={`text-[15.5px] font-semibold ${last ? "text-white" : "text-ink"}`}>{lm.name}</p>
                      <p className={`text-[13.5px] font-semibold ${last ? "text-sun-100" : "text-jade"}`}>{lm.dist}</p>
                      <p className={`mt-0.5 text-[14px] ${last ? "text-white/70" : "text-[#6B7671]"}`}>{lm.note}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="space-y-5 lg:pt-[7.5rem]">
            <div className="rounded-[28px] bg-sand-50 p-6 ring-1 ring-ink/[0.05]">
              <h3 className="font-display text-[21px] font-medium text-ink">Thông tin đậu xe</h3>
              <ul className="mt-4 space-y-2.5">
                {["Bãi đậu xe rộng, miễn phí hoàn toàn", "Có mái che cho xe máy", "Bảo vệ 24/7", "Có chỗ dành riêng cho xe khuyết tật"].map(item => (
                  <li key={item} className="flex items-start gap-2.5 text-[15px] text-[#3B4A44]"><Check /> {item}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-[28px] bg-jade-50 p-6 ring-1 ring-jade/15">
              <h3 className="font-display text-[21px] font-medium text-ink">Cần hỗ trợ đường đi?</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#5A6762]">
                Đội ngũ chúng tôi sẵn sàng hướng dẫn đường và đón khách tại các điểm lớn gần khu.
              </p>
              <a href="tel:+84374245367" className="ds-btn-outline mt-5 w-full bg-white">Gọi 037 424 5367</a>
            </div>

            <Link href="/booking" className="ds-btn-primary w-full py-4 text-[15px]">
              Đặt vé trước khi đến
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
