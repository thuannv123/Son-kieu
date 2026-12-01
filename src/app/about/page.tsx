import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Về Khu Du Lịch Sinh Thái Sơn Kiều",
  description: "Tìm hiểu Khu Du Lịch Sinh Thái Sơn Kiều tại Trường Sơn, Quảng Trị: câu chuyện hình thành, thiên nhiên hoang sơ, văn hóa bản địa và định hướng du lịch bền vững.",
  keywords: ["về Sơn Kiều", "Khu Du Lịch Sinh Thái Sơn Kiều", "du lịch sinh thái Quảng Trị", "Trường Sơn Quảng Trị"],
  alternates: { canonical: "/about" },
};

const STATS = [
  { value: "3+",     label: "Năm hoạt động", gradient: "from-emerald-400 to-teal-300" },
  { value: "5.000+", label: "Lượt khách",    gradient: "from-sky-400 to-cyan-300"     },
  { value: "4.9★",   label: "Đánh giá",      gradient: "from-amber-400 to-yellow-300" },
  { value: "15+",    label: "Hoạt động",     gradient: "from-violet-400 to-purple-300"},
];

const WHY_CARDS = [
  { icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 3C17 3 10 5 7 12C5 17 8 21 12 21C16 21 19 17 19 13C19 9 16 7 13 8C11 8.5 10 10 11 12C12 14 15 13 15 11"/>
        <path d="M7 12C5 8 6 4 8 3"/>
      </svg>
    ), gradient: "from-green-500 to-emerald-600", glow: "rgba(34,197,94,0.35)",
    title: "Thiên Nhiên Nguyên Sơ",
    desc:  "Hang động triệu năm, hồ suối tự nhiên và rừng nguyên sinh Trường Sơn hoang sơ, chưa bị tác động bởi đô thị hoá.",
  },
  { icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        <polyline points="9 12 11 14 15 10"/>
      </svg>
    ), gradient: "from-emerald-500 to-teal-600", glow: "rgba(16,185,129,0.35)",
    title: "An Toàn Tuyệt Đối",
    desc:  "Toàn bộ hoạt động đều có quy trình an toàn nghiêm ngặt, thiết bị bảo hộ đầy đủ và được kiểm tra định kỳ.",
  },
  { icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
        <path d="M6 12v5c3 3 9 3 12 0v-5"/>
      </svg>
    ), gradient: "from-blue-500 to-indigo-600", glow: "rgba(99,102,241,0.35)",
    title: "Hướng Dẫn Viên Chuyên Nghiệp",
    desc:  "Đội ngũ HDV bản địa am hiểu địa hình, văn hoá và thiên nhiên địa phương — luôn đồng hành cùng bạn.",
  },
  { icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z"/>
        <path d="M12 8v4l3 3"/>
      </svg>
    ), gradient: "from-orange-500 to-amber-500", glow: "rgba(249,115,22,0.35)",
    title: "Ẩm Thực Đặc Sắc",
    desc:  "Trải nghiệm ẩm thực đặc sản Quảng Trị — từ cơm lam, gà nướng lá chanh đến các món đặc trưng vùng Trường Sơn.",
  },
  { icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
      </svg>
    ), gradient: "from-teal-500 to-cyan-600", glow: "rgba(20,184,166,0.35)",
    title: "Giá Cả Hợp Lý",
    desc:  "Chính sách giá minh bạch, không phát sinh chi phí ẩn. Trẻ em dưới 1m miễn phí — phù hợp cho cả gia đình.",
  },
  { icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
        <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
      </svg>
    ), gradient: "from-violet-500 to-purple-600", glow: "rgba(139,92,246,0.35)",
    title: "Đặt Vé Dễ Dàng",
    desc:  "Đặt vé trực tuyến 24/7, nhận mã QR ngay và vé điện tử qua email — không cần xếp hàng, không chờ xác nhận.",
  },
];

const TEAM = [
  { name: "Nguyễn Văn Thuận", role: "Nhà Sáng Lập",         avatar: "NT", color: "from-emerald-600 to-teal-600",
    bio: "Người con bản địa Trường Sơn với hơn 15 năm gắn bó với núi rừng. Ông Thuận xây dựng Sơn Kiều từ tình yêu thiên nhiên và mong muốn giới thiệu vẻ đẹp quê hương đến với mọi người." },
  { name: "Trần Văn Hùng",    role: "Trưởng Hướng Dẫn Viên", avatar: "TH", color: "from-blue-600 to-indigo-600",
    bio: "Hơn 8 năm kinh nghiệm dẫn đoàn khám phá hang động và rừng nguyên sinh. Được đào tạo bài bản về cứu hộ, sinh thái học và luôn đặt trải nghiệm khách hàng lên hàng đầu." },
  { name: "Lê Thị Mai",       role: "Quản Lý Dịch Vụ",      avatar: "LM", color: "from-rose-500 to-pink-600",
    bio: "Với nền tảng quản trị du lịch và đam mê dịch vụ, chị Mai đảm bảo mọi trải nghiệm của khách đều được chuẩn bị chu đáo từ đặt vé đến khi rời resort." },
];

const COMMITMENTS = [
  "Bảo tồn 100% hệ sinh thái tự nhiên",
  "Không sử dụng hoá chất trong khu vực suối",
  "Hỗ trợ sinh kế cho người dân địa phương",
  "Giảm thiểu rác thải nhựa toàn khu",
  "Trồng cây bù đắp lượng carbon mỗi năm",
];

const ABOUT_IMAGE =
  "https://ortoyhoexbattwdogatq.supabase.co/storage/v1/object/public/media/settings/1784017543925-wjsdrcalaz.jpg";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">

      <PageHero
        title="Về Sơn Kiều"
        eyebrow="Câu chuyện của chúng tôi"
        subtitle="Từ những bước chân đầu tiên vào rừng Trường Sơn đến khu du lịch sinh thái được hàng vạn du khách yêu mến — đây là hành trình của chúng tôi."
        crumbs={[{ label: "Giới thiệu" }]}
        size="default"
      />

      {/* ── Story ── */}
      <section className="bg-white">
        <div className="ds-container-wide grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-20">
          <div>
            <p className="ds-eyebrow">Sứ mệnh</p>
            <h2 className="ds-title mt-4">Nơi thiên nhiên gặp gỡ <em className="font-normal italic text-jade">con người</em></h2>
            <div className="mt-7 space-y-5 text-[16.5px] leading-[1.8] text-[#5A6762]">
              <p>Sơn Kiều ra đời từ một tình yêu giản dị — tình yêu với núi rừng Trường Sơn hùng vĩ, với những dòng suối trong vắt ẩn mình giữa đại ngàn, và với những hang động triệu năm tuổi còn giữ nguyên vẻ hoang sơ nguyên thuỷ.</p>
              <p>Chúng tôi tin rằng mỗi chuyến đi không chỉ là giây phút nghỉ ngơi, mà còn là cơ hội để con người kết nối sâu sắc hơn với thiên nhiên — để lắng nghe tiếng nước chảy, hít thở không khí rừng nguyên sinh và cảm nhận sự bình yên thực sự.</p>
            </div>
            <blockquote className="mt-8 border-l-2 border-sun pl-5 font-display text-[clamp(1.2rem,2vw,1.45rem)] leading-[1.5] text-ink">
              “Du lịch có trách nhiệm — Phát triển bền vững.”
              <span className="mt-2 block font-sans text-[14px] text-[#6B7671]">Phương châm của Sơn Kiều</span>
            </blockquote>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-sand">
              <Image src={ABOUT_IMAGE} alt="Suối Kiều và cầu gỗ giữa rừng" fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
            </div>
            <dl className="absolute -bottom-8 left-4 right-4 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-ink/[0.06] shadow-lift ring-1 ring-ink/5 sm:left-auto sm:right-[-1.5rem] sm:w-[340px]">
              {STATS.map(({ value, label }) => (
                <div key={label} className="bg-white px-5 py-4">
                  <dd className="font-display text-[26px] font-medium leading-none tracking-[-0.02em] text-ink">{value}</dd>
                  <dt className="mt-1.5 text-[13px] text-[#6B7671]">{label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ── Why ── */}
      <section className="bg-sand-100">
        <div className="ds-container-wide">
          <div className="mb-12 grid gap-6 md:grid-cols-2 md:items-end">
            <div>
              <p className="ds-eyebrow">Lý do chọn chúng tôi</p>
              <h2 className="ds-title mt-4">Hơn cả một điểm đến</h2>
            </div>
            <p className="ds-lead md:justify-self-end md:text-right">Trải nghiệm trọn vẹn mà bạn sẽ muốn quay lại.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CARDS.map(({ icon, title, desc }) => (
              <div key={title} className="flex flex-col rounded-[28px] bg-white p-7 ring-1 ring-ink/[0.05] transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-jade-50 text-jade">{icon}</span>
                <h3 className="mt-8 font-display text-[21px] font-medium leading-tight text-ink">{title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#5A6762]">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Commitments ── */}
      <section className="bg-white">
        <div className="ds-container-wide">
          <div className="grid gap-10 overflow-hidden rounded-[36px] bg-ink p-8 text-white md:p-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="ds-eyebrow text-sun-100">Cam kết</p>
              <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.08] tracking-[-0.02em] text-white">
                Giữ rừng xanh cho những mùa sau
              </h2>
              <p className="mt-5 max-w-md text-[16px] leading-[1.75] text-white/70">
                Phát triển du lịch đi cùng bảo tồn thiên nhiên và hỗ trợ cộng đồng địa phương.
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {COMMITMENTS.map(item => (
                <li key={item} className="flex items-start gap-3 rounded-2xl bg-white/[0.06] px-4 py-4 text-[15px] leading-relaxed text-white/85 ring-1 ring-white/10">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-jade-300 text-ink">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section className="bg-white !pt-0">
        <div className="ds-container-wide">
          <div className="mb-12 max-w-2xl">
            <p className="ds-eyebrow">Đội ngũ</p>
            <h2 className="ds-title mt-4">Con người đằng sau Sơn Kiều</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {TEAM.map((member, i) => (
              <div key={member.name} className="flex flex-col rounded-[28px] bg-sand-50 p-7 ring-1 ring-ink/[0.05]">
                <span className={`flex h-14 w-14 items-center justify-center rounded-full font-display text-[20px] font-medium ${
                  ["bg-jade-100 text-jade-700", "bg-sun-100 text-sun-700", "bg-sand-200 text-ink"][i % 3]
                }`}>
                  {member.avatar}
                </span>
                <h3 className="mt-6 font-display text-[21px] font-medium text-ink">{member.name}</h3>
                <p className="mt-0.5 text-[14px] font-semibold text-sun-600">{member.role}</p>
                <p className="mt-4 text-[15px] leading-relaxed text-[#5A6762]">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-white !pt-0">
        <div className="ds-container-wide">
          <div className="flex flex-col items-center justify-between gap-6 rounded-[36px] bg-sand-100 px-8 py-12 text-center md:flex-row md:px-14 md:text-left">
            <div>
              <h2 className="font-display text-[clamp(1.8rem,3.6vw,2.75rem)] font-medium leading-tight tracking-[-0.02em] text-ink">Đến thăm chúng tôi</h2>
              <p className="mt-2 text-[16px] text-[#5A6762]">Trải nghiệm thiên nhiên Trường Sơn cùng đội ngũ Sơn Kiều.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/booking" className="ds-btn-primary px-7 py-3.5">
                Đặt vé ngay
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </Link>
              <Link href="/contact" className="ds-btn-outline px-7 py-3.5">Liên hệ</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
