import Link from "next/link";

const STEPS = [
  { title: "Chọn trải nghiệm",  desc: "Hang động, hồ suối hay tour sinh thái — xem ảnh, giá và lưu ý an toàn." },
  { title: "Chọn ngày & số khách", desc: "Xem khung giờ còn trống theo thời gian thực, chọn số người tham gia." },
  { title: "Thanh toán an toàn", desc: "Chuyển khoản, ví điện tử hoặc thẻ. Xác nhận tức thì, không phải chờ." },
  { title: "Nhận vé QR",        desc: "Vé điện tử gửi ngay. Đến cổng chỉ cần đưa mã QR trên điện thoại." },
];

export default function HowItWorks() {
  return (
    <section className="bg-white">
      <div className="ds-container-wide">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="ds-eyebrow">Đặt vé online</p>
            <h2 className="ds-title mt-4">4 bước, chưa tới 60 giây</h2>
            <p className="ds-lead mt-5 max-w-md">
              Hoàn tất ngay trên điện thoại. Không cần tài khoản, không cần in vé.
            </p>
            <Link href="/booking" className="ds-btn-primary mt-8 px-7 py-3.5">
              Bắt đầu đặt vé
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                   strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
          </div>

          <ol className="relative">
            <span aria-hidden="true" className="absolute bottom-8 left-[23px] top-8 w-px bg-ink/10" />
            {STEPS.map(({ title, desc }, i) => (
              <li key={title} className="relative flex gap-6 pb-10 last:pb-0">
                <span className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full
                                  font-display text-[18px] font-semibold ${
                  i === STEPS.length - 1 ? "bg-sun text-white" : "bg-sand-100 text-ink ring-4 ring-white"
                }`}>
                  {i + 1}
                </span>
                <div className="pt-2.5">
                  <h3 className="font-sans text-[18px] font-semibold tracking-normal text-ink">{title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-[#6B7671]">{desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
