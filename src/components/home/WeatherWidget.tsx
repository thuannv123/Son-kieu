import Link from "next/link";

type WeatherKey = "sunny" | "cloudy" | "rainy" | "storm" | "shower";

interface DayForecast {
  date: string; icon: WeatherKey; label: string; temp: number; isSafe: boolean;
}

export interface WeatherDay {
  date: string; dayNum: number; month: number;
  icon: WeatherKey; label: string; temp: number; isSafe: boolean;
}
export interface WeatherData {
  current: { temp: number; humidity: number; wind: number; icon: WeatherKey; desc: string; isSafe: boolean; };
  forecast: WeatherDay[];
}

/* ── SVG icons ─────────────────────────────────────────────────────── */
const ICONS: Record<WeatherKey, { node: React.ReactNode; glow: string }> = {
  sunny: {
    glow: "rgba(251,191,36,0.55)",
    node: (
      <svg viewBox="0 0 64 64" fill="none">
        <circle cx="32" cy="32" r="13" fill="#fbbf24"/>
        {[0,45,90,135,180,225,270,315].map((deg,i) => (
          <line key={i}
            x1={32+20*Math.cos(deg*Math.PI/180)} y1={32+20*Math.sin(deg*Math.PI/180)}
            x2={32+27*Math.cos(deg*Math.PI/180)} y2={32+27*Math.sin(deg*Math.PI/180)}
            stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round"/>
        ))}
      </svg>
    ),
  },
  cloudy: {
    glow: "rgba(148,163,184,0.40)",
    node: (
      <svg viewBox="0 0 64 64" fill="none">
        <circle cx="22" cy="28" r="10" fill="#fbbf24" opacity="0.9"/>
        {[0,45,90,135,180,225,270,315].map((deg,i) => (
          <line key={i}
            x1={22+14*Math.cos(deg*Math.PI/180)} y1={28+14*Math.sin(deg*Math.PI/180)}
            x2={22+18*Math.cos(deg*Math.PI/180)} y2={28+18*Math.sin(deg*Math.PI/180)}
            stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round"/>
        ))}
        <rect x="14" y="34" width="36" height="14" rx="7" fill="#cbd5e1"/>
        <rect x="20" y="28" width="28" height="14" rx="7" fill="#e2e8f0"/>
      </svg>
    ),
  },
  rainy: {
    glow: "rgba(96,165,250,0.45)",
    node: (
      <svg viewBox="0 0 64 64" fill="none">
        <rect x="10" y="18" width="36" height="16" rx="8" fill="#94a3b8"/>
        <rect x="16" y="12" width="24" height="14" rx="7" fill="#cbd5e1"/>
        <line x1="20" y1="40" x2="18" y2="50" stroke="#93c5fd" strokeWidth="2.5" strokeLinecap="round"/>
        <line x1="28" y1="40" x2="26" y2="50" stroke="#93c5fd" strokeWidth="2.5" strokeLinecap="round"/>
        <line x1="36" y1="40" x2="34" y2="50" stroke="#93c5fd" strokeWidth="2.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  storm: {
    glow: "rgba(167,139,250,0.45)",
    node: (
      <svg viewBox="0 0 64 64" fill="none">
        <rect x="8" y="14" width="40" height="18" rx="9" fill="#64748b"/>
        <rect x="14" y="8" width="28" height="14" rx="7" fill="#94a3b8"/>
        <line x1="18" y1="38" x2="16" y2="46" stroke="#93c5fd" strokeWidth="2.5" strokeLinecap="round"/>
        <line x1="36" y1="38" x2="34" y2="46" stroke="#93c5fd" strokeWidth="2.5" strokeLinecap="round"/>
        <polyline points="30,34 24,46 30,46 22,58" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      </svg>
    ),
  },
  shower: {
    glow: "rgba(125,211,252,0.45)",
    node: (
      <svg viewBox="0 0 64 64" fill="none">
        <circle cx="20" cy="22" r="8" fill="#fbbf24" opacity="0.85"/>
        <rect x="12" y="28" width="36" height="14" rx="7" fill="#94a3b8"/>
        <rect x="18" y="22" width="24" height="12" rx="6" fill="#cbd5e1"/>
        <line x1="20" y1="46" x2="18" y2="54" stroke="#7dd3fc" strokeWidth="2.5" strokeLinecap="round"/>
        <line x1="30" y1="46" x2="28" y2="54" stroke="#7dd3fc" strokeWidth="2.5" strokeLinecap="round"/>
        <line x1="40" y1="46" x2="38" y2="54" stroke="#7dd3fc" strokeWidth="2.5" strokeLinecap="round"/>
      </svg>
    ),
  },
};

function Icon({ type, size }: { type: WeatherKey; size: number }) {
  const { node, glow } = ICONS[type];
  return (
    <div className="relative flex-shrink-0" style={{ width: size, height: size }}>
      <div className="absolute inset-0 rounded-full blur-2xl"
        style={{ background: glow }} />
      <div className="relative" style={{ width: size, height: size }}>{node}</div>
    </div>
  );
}

/* ── Data ───────────────────────────────────────────────────────────── */
const W = { icon: "sunny" as WeatherKey, desc: "Quang đãng, nắng đẹp", temp: 27, humidity: 65, wind: 12, isSafe: true };

const FORECAST: DayForecast[] = [
  { date:"T2", icon:"sunny",  label:"Nắng",    temp:28, isSafe:true  },
  { date:"T3", icon:"cloudy", label:"Ít mây",  temp:26, isSafe:true  },
  { date:"T4", icon:"rainy",  label:"Có mưa",  temp:22, isSafe:false },
  { date:"T5", icon:"storm",  label:"Dông",    temp:20, isSafe:false },
  { date:"T6", icon:"shower", label:"Mưa rào", temp:23, isSafe:false },
  { date:"T7", icon:"cloudy", label:"Ít mây",  temp:25, isSafe:true  },
  { date:"CN", icon:"sunny",  label:"Nắng đẹp",temp:29, isSafe:true  },
];

const FALLBACK = "https://images.unsplash.com/photo-1470770903676-69b98201ea1c?w=1600&auto=format&fit=crop&q=80";

function getDated() {
  const today = new Date();
  return FORECAST.map((d, i) => {
    const dt = new Date(today); dt.setDate(today.getDate() + i);
    return { ...d, dayNum: dt.getDate(), month: dt.getMonth() + 1 };
  });
}

/* ── Component ──────────────────────────────────────────────────────── */
export default function WeatherWidget({ bgUrl = "", weather }: { bgUrl?: string; weather?: WeatherData | null }) {
  const cur      = weather?.current ?? W;
  const forecast = weather?.forecast ?? getDated();
  const safeDays = forecast.filter(d => d.isSafe).length;
  const bg       = bgUrl || FALLBACK;

  return (
    <section className="bg-white">
      <div className="ds-container-wide">
        <div className="relative overflow-hidden rounded-[36px] bg-ink">
          <img src={bg} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/60 to-ink/20" />

          <div className="relative grid gap-10 p-7 md:p-12 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:p-16">

            {/* Current */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[13px]
                               font-medium text-white/90 ring-1 ring-white/15 backdrop-blur">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-jade-300" />
                Thời tiết thực tế tại Sơn Kiều
              </span>

              <div className="mt-6 flex items-center gap-4">
                <Icon type={cur.icon} size={72} />
                <p className="font-display text-[clamp(4.5rem,9vw,6.5rem)] font-medium leading-none tracking-[-0.04em] text-white">
                  {cur.temp}°
                </p>
              </div>
              <p className="mt-3 text-[18px] font-medium text-white">{cur.desc}</p>
              <p className="mt-1 text-[14px] text-white/65">
                Độ ẩm {cur.humidity}% · Gió {cur.wind} km/h
              </p>

              <div className={`mt-8 flex items-start gap-3 rounded-2xl p-4 ring-1 backdrop-blur-md ${
                cur.isSafe ? "bg-jade/30 ring-jade-300/30" : "bg-red-500/20 ring-red-400/30"
              }`}>
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                  cur.isSafe ? "bg-jade-300 text-ink" : "bg-red-400 text-white"
                }`}>
                  {cur.isSafe ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="7" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                  )}
                </span>
                <div>
                  <p className="text-[15px] font-semibold text-white">
                    {cur.isSafe ? "Hôm nay đẹp trời để đi chơi" : "Hôm nay cần cẩn thận"}
                  </p>
                  <p className="text-[13.5px] text-white/70">
                    {cur.isSafe ? "Tất cả hoạt động mở cửa" : "Tạm dừng các hoạt động dưới nước"} · {safeDays}/7 ngày đẹp tuần này
                  </p>
                </div>
              </div>
            </div>

            {/* Forecast */}
            <div className="rounded-[28px] bg-white/10 p-3 ring-1 ring-white/15 backdrop-blur-xl">
              <div className="grid grid-cols-7 gap-1">
                {forecast.map((day, i) => (
                  <div
                    key={`${day.date}-${i}`}
                    className={`flex flex-col items-center gap-1.5 rounded-2xl py-4 ${i === 0 ? "bg-white text-ink" : "text-white"}`}
                  >
                    <p className={`text-[12px] font-semibold ${i === 0 ? "text-ink" : "text-white/80"}`}>
                      {i === 0 ? "Nay" : day.date}
                    </p>
                    <p className={`text-[11px] ${i === 0 ? "text-[#6B7671]" : "text-white/50"}`}>{day.dayNum}/{day.month}</p>
                    <Icon type={day.icon} size={30} />
                    <p className="text-[15px] font-semibold">{day.temp}°</p>
                    <span className={`h-1.5 w-1.5 rounded-full ${day.isSafe ? "bg-jade-300" : "bg-red-400"}`} />
                  </div>
                ))}
              </div>
              <div className="mt-3 flex flex-col items-center justify-between gap-3 px-3 pb-2 pt-1 sm:flex-row">
                <p className="flex items-center gap-4 text-[12.5px] text-white/70">
                  <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-jade-300" />Phù hợp</span>
                  <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-red-400" />Hạn chế</span>
                </p>
                <Link href="/booking" className="ds-btn-primary px-5 py-2.5 text-[14px]">
                  Chọn ngày đẹp & đặt vé
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
