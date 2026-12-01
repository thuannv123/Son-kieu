const FEATURES = [
  {
    title: "An toàn là ưu tiên số 1",
    desc:  "Áo phao, mũ bảo hộ đạt chuẩn, kiểm tra mỗi ngày. Hệ thống tự động cảnh báo khi thời tiết xấu.",
    icon:  <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></>,
  },
  {
    title: "Hướng dẫn viên bản địa",
    desc:  "Đội ngũ được cấp phép, am hiểu từng lối hang, từng khúc suối và câu chuyện của núi rừng.",
    icon:  <><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></>,
  },
  {
    title: "Du lịch có trách nhiệm",
    desc:  "Giới hạn số khách mỗi khung giờ, không rác nhựa dùng một lần — giữ rừng xanh cho mùa sau.",
    icon:  <><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></>,
  },
  {
    title: "Vé QR trong 60 giây",
    desc:  "Chọn — thanh toán — nhận mã QR. Không cần in vé, không phải xếp hàng ở cổng.",
    icon:  <><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M14 14h3v3M21 14v.01M14 21h7v-4"/></>,
  },
];

export default function WhyUs() {
  return (
    <section className="bg-white">
      <div className="ds-container-wide">
        <div className="mb-12 grid gap-6 md:grid-cols-2 md:items-end">
          <div>
            <p className="ds-eyebrow">Vì sao chọn Sơn Kiều</p>
            <h2 className="ds-title mt-4">Đi nhẹ nhàng, chơi trọn vẹn</h2>
          </div>
          <p className="ds-lead md:justify-self-end md:text-right">
            Mọi chi tiết đã được chuẩn bị — bạn chỉ cần đến và tận hưởng thiên nhiên.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ title, desc, icon }, i) => {
            const dark = i === 0;
            return (
              <div
                key={title}
                className={`group flex flex-col rounded-[28px] p-7 transition-all duration-300 hover:-translate-y-1 ${
                  dark ? "bg-jade text-white" : "bg-sand-100 text-ink hover:bg-sand-200"
                }`}
              >
                <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                  dark ? "bg-white/15 text-white" : "bg-white text-jade"
                }`}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                       strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    {icon}
                  </svg>
                </span>
                <h3 className={`mt-10 font-display text-[22px] font-medium leading-tight ${dark ? "text-white" : "text-ink"}`}>
                  {title}
                </h3>
                <p className={`mt-3 text-[14.5px] leading-relaxed ${dark ? "text-white/80" : "text-[#5A6762]"}`}>
                  {desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
