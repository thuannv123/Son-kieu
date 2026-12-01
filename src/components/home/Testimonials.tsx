type DbReview = {
  id: string;
  guest_name: string;
  rating: number;
  comment: string;
  created_at: string;
};

type CardReview = {
  key: string;
  name: string;
  meta: string;
  rating: number;
  text: string;
  tag?: string;
};

function formatViDate(iso: string): string {
  const d = new Date(iso);
  return `Tháng ${d.getMonth() + 1}, ${d.getFullYear()}`;
}

const FALLBACK: CardReview[] = [
  {
    key: "1", name: "Nguyễn Thu Hương", meta: "Hà Nội · Tháng 3, 2025", rating: 5, tag: "Hang động",
    text: "Trải nghiệm hang động tuyệt vời nhất mình từng đi. Hướng dẫn viên nhiệt tình, am hiểu địa chất, cảnh trong hang đẹp đến ngỡ ngàng. Nhất định sẽ quay lại!",
  },
  {
    key: "2", name: "Trần Minh Quân", meta: "TP. Hồ Chí Minh · Tháng 2, 2025", rating: 5, tag: "Hồ bơi thiên nhiên",
    text: "Hồ nước trong vắt, mát lạnh và rất sạch. Cả gia đình đều hài lòng. Đặt vé online nhận QR ngay, đến nơi quét mã là vào — quá tiện.",
  },
  {
    key: "3", name: "Lê Thị Mai Anh", meta: "Đà Nẵng · Tháng 4, 2025", rating: 5, tag: "Tham quan sinh thái",
    text: "Không khí trong lành, cảnh sắc hùng vĩ, nhân viên hỗ trợ từ A đến Z. Kỳ nghỉ hoàn hảo cho ai yêu thiên nhiên.",
  },
];

const AVATAR_TONES = ["bg-jade-100 text-jade-700", "bg-sun-100 text-sun-700", "bg-sand-200 text-ink"];

function initialsOf(name: string) {
  return name.split(" ").filter(Boolean).slice(-2).map(w => w[0].toUpperCase()).join("");
}

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5 text-[#F5B544]" aria-label={`${n} trên 5 sao`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill={i < n ? "currentColor" : "#E7E1D6"}>
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials({ reviews }: { reviews?: DbReview[] }) {
  const items: CardReview[] = reviews && reviews.length > 0
    ? reviews.slice(0, 3).map(r => ({
        key: r.id, name: r.guest_name, meta: formatViDate(r.created_at), rating: r.rating, text: r.comment,
      }))
    : FALLBACK;

  return (
    <section className="bg-sand-100">
      <div className="ds-container-wide">
        <div className="mb-12 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div className="max-w-2xl">
            <p className="ds-eyebrow">Khách nói gì</p>
            <h2 className="ds-title mt-4">Những ngày đẹp nhất của họ, ở Sơn Kiều</h2>
          </div>
          <div className="flex items-center gap-4 rounded-3xl bg-white px-6 py-4 ring-1 ring-ink/[0.06]">
            <p className="font-display text-[44px] font-medium leading-none tracking-[-0.02em] text-ink">4.8</p>
            <div>
              <Stars n={5} />
              <p className="mt-1 text-[13px] text-[#6B7671]">Từ 1.200+ lượt đánh giá</p>
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {items.map((r, i) => (
            <figure
              key={r.key}
              className={`flex flex-col rounded-[28px] bg-white p-7 ring-1 ring-ink/[0.06] ${i === 1 ? "md:-translate-y-4" : ""}`}
            >
              <div className="flex items-center justify-between">
                <Stars n={r.rating} />
                {r.tag && (
                  <span className="rounded-full bg-sand px-3 py-1 text-[12px] font-medium text-[#3B4A44]">{r.tag}</span>
                )}
              </div>
              <blockquote className="mt-5 flex-1 font-display text-[19px] leading-[1.5] text-ink">
                “{r.text}”
              </blockquote>
              <figcaption className="mt-7 flex items-center gap-3 border-t border-ink/[0.06] pt-5">
                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[14px] font-bold ${AVATAR_TONES[i % 3]}`}>
                  {initialsOf(r.name)}
                </span>
                <span>
                  <span className="block text-[15px] font-semibold text-ink">{r.name}</span>
                  <span className="block text-[13px] text-[#6B7671]">{r.meta}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
