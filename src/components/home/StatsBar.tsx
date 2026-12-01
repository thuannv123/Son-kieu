const STATS = [
  { value: "5.000+", label: "Lượt khách mỗi năm"       },
  { value: "4.8/5",  label: "Điểm đánh giá trung bình" },
  { value: "50km",   label: "Từ trung tâm Đông Hà"     },
  { value: "100%",   label: "Vé điện tử, hoàn tiền dễ" },
];

export default function StatsBar() {
  return (
    <section className="no-rhythm bg-white pb-6 pt-14 md:pt-16">
      <div className="ds-container-wide">
        <dl className="grid grid-cols-2 gap-y-8 md:grid-cols-4">
          {STATS.map(({ value, label }, i) => (
            <div
              key={label}
              className={`px-2 text-center md:px-6 ${i > 0 ? "md:border-l md:border-ink/[0.08]" : ""}`}
            >
              <dt className="sr-only">{label}</dt>
              <dd className="font-display text-[clamp(2rem,3.6vw,2.75rem)] font-medium leading-none tracking-[-0.02em] text-ink">
                {value}
              </dd>
              <dd className="mt-2 text-[14px] text-[#6B7671]">{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
