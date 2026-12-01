import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Chính Sách Bảo Mật",
  description:
    "Chính sách bảo mật của Khu Du Lịch Sinh Thái Sơn Kiều — cam kết bảo vệ thông tin cá nhân của quý khách khi sử dụng dịch vụ đặt vé và website.",
  alternates: { canonical: "/privacy" },
};

const TOC = [
  { id: "thu-thap",   label: "Thu thập thông tin" },
  { id: "su-dung",    label: "Sử dụng thông tin" },
  { id: "bao-mat",    label: "Bảo mật thông tin" },
  { id: "cookies",    label: "Cookies" },
  { id: "quyen",      label: "Quyền của quý khách" },
  { id: "lien-he",    label: "Liên hệ" },
];

function Chip({ n }: { n: string }) {
  return (
    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-jade-50 text-[12.5px] font-bold text-jade">
      {n}
    </span>
  );
}

function Note({ color, icon, children }: { color: "amber" | "emerald" | "blue"; icon: string; children: React.ReactNode }) {
  const cls = {
    amber:   "bg-sun-50 ring-sun-100 text-[#3B4A44]",
    emerald: "bg-jade-50 ring-jade/20 text-jade-700",
    blue:    "bg-jade-50 ring-jade/20 text-jade-700",
  }[color];
  return (
    <div className={`flex gap-3 rounded-2xl px-5 py-4 text-[15px] leading-relaxed ring-1 ${cls}`}>
      <div>{children}</div>
    </div>
  );
}

function DataItem({ icon, title, body }: { icon: string; title: string; body: string }) {
  return (
    <div className="flex gap-3 rounded-2xl bg-sand-50 ring-1 ring-ink/[0.04] px-4 py-3.5">
      <div>
        <p className="text-[14px] font-bold text-ink mb-0.5">{title}</p>
        <p className="text-[14.5px] text-[#5A6762] leading-relaxed">{body}</p>
      </div>
    </div>
  );
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-white">

      <PageHero
        title="Chính sách bảo mật"
        eyebrow="Pháp lý"
        subtitle="Cam kết bảo vệ quyền riêng tư và thông tin cá nhân của quý khách khi sử dụng dịch vụ của Sơn Kiều."
        crumbs={[{ label: "Chính sách bảo mật" }]}
        size="compact"
      />

      {/* Body */}
      <div className="ds-container-wide py-12 md:py-16">
        <div className="flex items-start gap-10">

          {/* Sidebar TOC */}
          <aside className="sticky top-24 hidden w-60 shrink-0 lg:block">
            <div className="rounded-[24px] bg-sand-50 p-4 ring-1 ring-ink/[0.05]">
              <p className="mb-3 px-3 text-[14.5px] font-semibold text-[#6B7671]">Nội dung</p>
              <nav className="space-y-1">
                {TOC.map(item => (
                  <a key={item.id} href={`#${item.id}`}
                    className="block rounded-xl px-3 py-2 text-[14px] font-medium text-[#3B4A44] transition hover:bg-white hover:text-ink">
                    {item.label}
                  </a>
                ))}
              </nav>
              <div className="mt-4 border-t border-ink/[0.06] pt-4">
                <Link href="/terms"
                  className="flex items-center gap-2 rounded-xl px-3 py-2 text-[14px] font-medium text-[#6B7671] transition hover:bg-white hover:text-ink">
                  Điều khoản sử dụng
                </Link>
              </div>
            </div>
          </aside>

          {/* Main content */}
          <div className="min-w-0 flex-1 space-y-5">

            {/* Intro */}
            <div className="rounded-[24px] bg-sand-50 p-6 ring-1 ring-ink/[0.05]">
              <p className="text-[16px] leading-relaxed text-[#3B4A44]">
                Khu Du Lịch Sinh Thái Sơn Kiều xây dựng chính sách này nhằm giải thích rõ cách chúng tôi thu thập, sử dụng, lưu trữ và bảo vệ thông tin cá nhân của quý khách khi sử dụng{" "}
                <span className="font-semibold text-jade-700">khudulichsonkieu.vn</span> và dịch vụ đặt vé trực tuyến.
                Việc tiếp tục sử dụng dịch vụ đồng nghĩa quý khách đồng ý với chính sách này.
              </p>
            </div>

            {/* 1. Thu thập */}
            <section id="thu-thap" className="overflow-hidden rounded-[24px] bg-white ring-1 ring-ink/[0.08]">
              <div className="flex items-center gap-3 border-b border-ink/[0.06] px-6 py-4">
                <Chip n="01" />
                <h2 className="font-display text-[21px] font-medium text-ink">Thu Thập Thông Tin</h2>
              </div>
              <div className="p-6 space-y-3">
                <DataItem icon="🎫" title="Đặt vé trực tuyến"
                  body="Họ tên, số điện thoại, địa chỉ email, ngày tham quan, số lượng khách và thông tin thanh toán (mã hóa qua cổng thanh toán bảo mật)." />
                <DataItem icon="📧" title="Đăng ký nhận tin"
                  body="Địa chỉ email để gửi thông tin ưu đãi, sự kiện và cập nhật từ khu du lịch." />
                <DataItem icon="💬" title="Liên hệ trực tiếp"
                  body="Nội dung tin nhắn, câu hỏi hoặc phản hồi quý khách gửi qua form liên hệ hoặc hotline." />
                <DataItem icon="🌐" title="Tự động qua website"
                  body="Địa chỉ IP, loại trình duyệt, thiết bị truy cập, trang đã xem và thời gian — thông qua cookies và công nghệ tương tự." />
                <Note color="blue" icon="🛡️">
                  Chúng tôi <strong>không thu thập</strong> thông tin nhạy cảm như số CCCD, thông tin sức khỏe hoặc dữ liệu sinh trắc học trừ khi pháp luật yêu cầu.
                </Note>
              </div>
            </section>

            {/* 2. Sử dụng */}
            <section id="su-dung" className="overflow-hidden rounded-[24px] bg-white ring-1 ring-ink/[0.08]">
              <div className="flex items-center gap-3 border-b border-ink/[0.06] px-6 py-4">
                <Chip n="02" />
                <h2 className="font-display text-[21px] font-medium text-ink">Sử Dụng Thông Tin</h2>
              </div>
              <div className="p-6">
                <ul className="space-y-2.5">
                  {[
                    "Xác nhận và xử lý đơn đặt vé, gửi vé QR và thông báo nhắc lịch tham quan.",
                    "Xử lý thanh toán và hoàn tiền khi có yêu cầu hủy vé theo chính sách.",
                    "Cải thiện chất lượng dịch vụ dựa trên phản hồi, đánh giá và hành vi sử dụng website.",
                    "Gửi thông tin marketing và ưu đãi — chỉ khi quý khách đã đồng ý và có thể hủy bất kỳ lúc nào.",
                    "Tuân thủ yêu cầu pháp lý, giải quyết tranh chấp và thực thi điều khoản dịch vụ.",
                    "Phân tích thống kê tổng hợp (không định danh cá nhân) nhằm nâng cao trải nghiệm người dùng.",
                  ].map((item, i) => (
                    <li key={i} className="flex gap-3 text-[15px] text-[#3B4A44] leading-relaxed">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-sun" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* 3. Bảo mật */}
            <section id="bao-mat" className="overflow-hidden rounded-[24px] bg-white ring-1 ring-ink/[0.08]">
              <div className="flex items-center gap-3 border-b border-ink/[0.06] px-6 py-4">
                <Chip n="03" />
                <h2 className="font-display text-[21px] font-medium text-ink">Bảo Mật Thông Tin</h2>
              </div>
              <div className="p-6 space-y-3">
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    { icon: "🔐", title: "HTTPS/TLS", body: "Mã hóa toàn bộ kết nối giữa trình duyệt và máy chủ." },
                    { icon: "💳", title: "PCI-DSS", body: "Thanh toán qua MoMo, ZaloPay đạt chuẩn — không lưu số thẻ trực tiếp." },
                    { icon: "🗄️", title: "Quyền truy cập hạn chế", body: "Chỉ nhân viên có thẩm quyền mới được phép xem dữ liệu khách hàng." },
                    { icon: "💾", title: "Sao lưu định kỳ", body: "Dữ liệu sao lưu thường xuyên với quy trình ứng phó sự cố sẵn sàng." },
                  ].map(({ icon, title, body }) => (
                    <div key={title} className="rounded-2xl bg-sand-50 ring-1 ring-ink/[0.04] px-4 py-3.5">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-[14px] font-bold text-ink">{title}</p>
                      </div>
                      <p className="text-[14px] text-[#5A6762] leading-relaxed">{body}</p>
                    </div>
                  ))}
                </div>
                <Note color="blue" icon="🚨">
                  Chúng tôi sẽ thông báo trong vòng <strong>72 giờ</strong> nếu phát hiện sự cố bảo mật ảnh hưởng đến thông tin cá nhân của quý khách.
                </Note>
              </div>
            </section>

            {/* 4. Cookies */}
            <section id="cookies" className="overflow-hidden rounded-[24px] bg-white ring-1 ring-ink/[0.08]">
              <div className="flex items-center gap-3 border-b border-ink/[0.06] px-6 py-4">
                <Chip n="04" />
                <h2 className="font-display text-[21px] font-medium text-ink">Cookies & Công Nghệ Theo Dõi</h2>
              </div>
              <div className="p-6 space-y-3">
                {[
                  { type: "Cần thiết", icon: "⚙️", color: "bg-sand text-ink", body: "Duy trì phiên đặt vé và giỏ vé. Không thể vô hiệu hóa vì cần cho website hoạt động." },
                  { type: "Phân tích", icon: "📊", color: "bg-jade-50 text-jade-700", body: "Google Analytics giúp hiểu cách khách sử dụng website. Dữ liệu được ẩn danh hóa." },
                  { type: "Tiếp thị", icon: "📣", color: "bg-sun-50 text-sun-700", body: "Facebook Pixel để hiển thị quảng cáo phù hợp. Quý khách có thể từ chối loại cookies này." },
                ].map(({ type, icon, color, body }) => (
                  <div key={type} className="flex gap-3 rounded-2xl bg-sand-50 ring-1 ring-ink/[0.04] px-4 py-3.5">
                    <div className="min-w-0">
                      <span className={`inline-block rounded-full px-2.5 py-0.5 text-[11.5px] font-bold mb-1 ${color}`}>{type}</span>
                      <p className="text-[14.5px] text-[#5A6762] leading-relaxed">{body}</p>
                    </div>
                  </div>
                ))}
                <Note color="amber" icon="ℹ️">
                  Quý khách có thể quản lý hoặc xóa cookies qua cài đặt trình duyệt. Vô hiệu hóa cookies có thể ảnh hưởng một số tính năng website.
                </Note>
              </div>
            </section>

            {/* 5. Quyền */}
            <section id="quyen" className="overflow-hidden rounded-[24px] bg-white ring-1 ring-ink/[0.08]">
              <div className="flex items-center gap-3 border-b border-ink/[0.06] px-6 py-4">
                <Chip n="05" />
                <h2 className="font-display text-[21px] font-medium text-ink">Quyền Của Quý Khách</h2>
              </div>
              <div className="p-6">
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {[
                    { icon: "👁️", title: "Quyền truy cập", body: "Yêu cầu bản sao thông tin cá nhân chúng tôi đang lưu trữ." },
                    { icon: "✏️", title: "Quyền chỉnh sửa", body: "Yêu cầu sửa thông tin không chính xác hoặc không đầy đủ." },
                    { icon: "🗑️", title: "Quyền xóa", body: "Yêu cầu xóa thông tin cá nhân trong giới hạn pháp luật cho phép." },
                    { icon: "🚫", title: "Quyền phản đối", body: "Hạn chế hoặc phản đối việc xử lý dữ liệu cá nhân của mình." },
                    { icon: "📧", title: "Hủy nhận email", body: "Hủy đăng ký nhận email marketing bất kỳ lúc nào qua link trong email." },
                  ].map(({ icon, title, body }) => (
                    <div key={title} className="flex gap-3 rounded-2xl bg-sand-50 ring-1 ring-ink/[0.04] px-4 py-3.5">
                      <div>
                        <p className="text-[14px] font-bold text-ink mb-0.5">{title}</p>
                        <p className="text-[14px] text-[#5A6762] leading-relaxed">{body}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-[14.5px] text-[#5A6762] leading-relaxed">
                  Để thực hiện các quyền trên, vui lòng liên hệ chúng tôi. Chúng tôi sẽ phản hồi trong vòng <strong className="text-ink">7 ngày làm việc</strong>.
                </p>
              </div>
            </section>

            {/* 6. Liên hệ */}
            <section id="lien-he" className="rounded-[28px] bg-ink p-7 text-white">
              <div className="flex items-center gap-3 mb-4">
                <Chip n="06" />
                <h2 className="font-display text-[21px] font-medium">Liên Hệ</h2>
              </div>
              <p className="text-[14.5px] text-white/70 mb-4">
                Mọi câu hỏi, góp ý hoặc yêu cầu liên quan đến chính sách bảo mật, vui lòng liên hệ:
              </p>
              <div className="space-y-2 mb-4">
                {[
                  { icon: "🏢", label: "Khu Du Lịch Sinh Thái Sơn Kiều" },
                  { icon: "📍", label: "Trường Sơn, Quảng Ninh, tỉnh Quảng Trị" },
                  { icon: "🌐", label: "khudulichsonkieu.vn" },
                ].map(({ icon, label }) => (
                  <p key={label} className="flex items-center gap-2 text-[14.5px] text-white/85">
                    <span className="h-1.5 w-1.5 rounded-full bg-sun-400" />{label}
                  </p>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <a href="tel:0374245367"
                  className="ds-btn-white px-5 py-2.5 text-[14px]">
                  Gọi 037 424 5367
                </a>
              </div>
            </section>

            {/* Footer nav */}
            <div className="flex flex-wrap justify-center gap-6 pb-4 text-[14px] text-[#6B7671]">
              <Link href="/terms" className="transition hover:text-jade">Điều Khoản Sử Dụng</Link>
              <Link href="/faq" className="transition hover:text-jade">Câu Hỏi Thường Gặp</Link>
              <Link href="/contact" className="transition hover:text-jade">Liên Hệ</Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
