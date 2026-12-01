import Image from "next/image";
import Link from "next/link";
import HeroSection       from "@/components/home/HeroSection";
import StatsBar          from "@/components/home/StatsBar";
import ActivityCard      from "@/components/home/ActivityCard";
import WhyUs             from "@/components/home/WhyUs";
import Testimonials      from "@/components/home/Testimonials";
import DiningSection     from "@/components/home/DiningSection";
import BlogSection       from "@/components/home/BlogSection";
import WeatherWidget, { type WeatherData } from "@/components/home/WeatherWidget";
import HowItWorks        from "@/components/home/HowItWorks";
import AboutSection      from "@/components/home/AboutSection";
import { ACTIVITIES } from "@/lib/mock-data";
import { supabaseAdmin }  from "@/lib/supabase-admin";
import type { Activity }  from "@/types";

function ArrowRightIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M12 5l7 7-7 7"/>
    </svg>
  );
}

export const revalidate = 60;

/* ── Weather helpers ─────────────────────────────────────── */
type WmoKey = "sunny" | "cloudy" | "rainy" | "storm" | "shower";

function isUnsafeWeather(code: number, windSpeed = 0, rainProbability = 0): boolean {
  // Open-Meteo WMO codes: thunderstorms and heavy rain are the risky cases
  // for water/cave/outdoor activities. Light cloud or brief drizzle should not
  // mark the whole resort as closed.
  const severeCodes = new Set([65, 67, 82, 95, 96, 99]);
  return severeCodes.has(code) || windSpeed >= 38 || rainProbability >= 80;
}

function wmoKey(c: number): WmoKey {
  if (c <= 1)               return "sunny";
  if (c <= 3)               return "cloudy";
  if (c >= 95)              return "storm";
  if (c >= 80 && c <= 82)   return "shower";
  if (c >= 61 && c <= 67)   return "rainy";
  if (c >= 51 && c <= 57)   return "shower";
  if (c >= 45 && c <= 48)   return "cloudy";
  return "shower";
}
function wmoLabel(c: number): string {
  if (c === 0) return "Nắng đẹp";
  if (c === 1) return "Quang đãng";
  if (c <=  3) return "Có mây";
  if (c <= 48) return "Sương mù";
  if (c <= 57) return "Mưa phùn";
  if (c <= 63) return "Có mưa";
  if (c <= 67) return "Mưa lớn";
  if (c <= 77) return "Mưa tuyết";
  if (c <= 81) return "Mưa rào";
  if (c === 82) return "Mưa rào mạnh";
  return "Có dông";
}
function wmoDesc(c: number): string {
  if (c === 0) return "Nắng đẹp, trời quang đãng";
  if (c === 1) return "Quang đãng, ít mây";
  if (c <=  3) return "Có mây, nắng xen kẽ";
  if (c <= 48) return "Sương mù, tầm nhìn hạn chế";
  if (c <= 57) return "Mưa phùn nhẹ";
  if (c <= 63) return "Trời có mưa";
  if (c <= 67) return "Mưa lớn, cần cẩn thận";
  if (c <= 77) return "Mưa tuyết";
  if (c <= 81) return "Mưa rào ngắn";
  if (c === 82) return "Mưa rào mạnh, hạn chế hoạt động nước";
  return "Dông sét, cần cẩn thận";
}
const WEATHER_URL =
  "https://api.open-meteo.com/v1/forecast" +
  "?latitude=17.1893&longitude=106.5845" +
  "&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code" +
  "&daily=weather_code,temperature_2m_max,precipitation_probability_max&forecast_days=7&timezone=Asia%2FBangkok";
const WMO_DAYS = ["CN","T2","T3","T4","T5","T6","T7"] as const;

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.khudulichsonkieu.vn";
const SOCIAL_IMAGE = `${SITE}/opengraph-image`;

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type":       "TouristAttraction",
      "@id":         `${SITE}/#resort`,
      "name":        "Khu Du Lịch Sinh Thái Sơn Kiều",
      "description": "Khu du lịch sinh thái & homestay tại Trường Sơn, Quảng Ninh, tỉnh Quảng Trị — hang động triệu năm tuổi, hồ bơi thiên nhiên ngọc bích, rừng nguyên sinh.",
      "url":         SITE,
      "image":       SOCIAL_IMAGE,
      "telephone":   "+84374245367",
      "address": {
        "@type":           "PostalAddress",
        "streetAddress":   "Trường Sơn, Quảng Ninh",
        "addressRegion":   "Quảng Trị",
        "addressCountry":  "VN",
      },
      "touristType":    ["Gia đình", "Sinh thái", "Khám phá thiên nhiên"],
      "potentialAction": {
        "@type":  "ReserveAction",
        "target": `${SITE}/booking`,
        "result": { "@type": "Reservation", "name": "Đặt vé hoạt động" },
      },
    },
    {
      "@type":     "Organization",
      "@id":       `${SITE}/#organization`,
      "name":      "Khu Du Lịch Sinh Thái Sơn Kiều",
      "url":       SITE,
      "logo":      `${SITE}/icon.png`,
      "telephone": "+84374245367",
      "address": {
        "@type":           "PostalAddress",
        "streetAddress":   "Trường Sơn, Quảng Ninh",
        "addressRegion":   "Quảng Trị",
        "addressCountry":  "VN",
      },
      "sameAs": [],
    },
  ],
};

export default async function HomePage() {
  const weatherPromise = fetch(WEATHER_URL, { next: { revalidate: 1800 } })
    .then(r => r.ok ? r.json() : null).catch(() => null);

  const [{ data: activityRows }, { data: posts }, { data: dishes }, { data: heroSetting }, { data: weatherSetting }, { data: aboutSetting }, { data: reviewRows }] = await Promise.all([
    supabaseAdmin
      .from("activities")
      .select("id,name,category,description,safety_guideline,difficulty_level,price,max_capacity,max_per_slot,cover_gradient,image_url,rating,review_count,highlights,duration_minutes")
      .eq("is_active", true)
      .order("category")
      .order("name"),
    supabaseAdmin
      .from("posts")
      .select("id,title,slug,excerpt,category,author,published_at,cover_image,cover_image_alt")
      .eq("is_published", true)
      .order("published_at", { ascending: false })
      .limit(4),
    supabaseAdmin
      .from("dishes")
      .select("id,name,description,price,tag,emoji,color,image_url")
      .eq("is_active", true)
      .order("sort_order")
      .limit(4),
    supabaseAdmin
      .from("site_settings")
      .select("value")
      .eq("key", "hero_image_url")
      .maybeSingle(),
    supabaseAdmin
      .from("site_settings")
      .select("value")
      .eq("key", "weather_bg_url")
      .maybeSingle(),
    supabaseAdmin
      .from("site_settings")
      .select("value")
      .eq("key", "about_image_url")
      .maybeSingle(),
    supabaseAdmin
      .from("reviews")
      .select("id, guest_name, rating, comment, created_at")
      .eq("is_approved", true)
      .gte("rating", 4)
      .order("created_at", { ascending: false })
      .limit(6),
  ]);

  const heroImageUrl    = heroSetting?.value    ?? "https://ortoyhoexbattwdogatq.supabase.co/storage/v1/object/public/media/hero/1784017531610-wvnstaloy5n.jpg";
  const weatherBgUrl    = weatherSetting?.value ?? "";
  const aboutImageUrl   = aboutSetting?.value   ?? undefined;
  const reviews         = reviewRows ?? [];

  const weatherRaw = await weatherPromise;
  let weatherData: WeatherData | null = null;
  if (weatherRaw?.current && weatherRaw?.daily) {
    const c = weatherRaw.current;
    const d = weatherRaw.daily;
    const todayCode = Number(d.weather_code?.[0] ?? c.weather_code);
    const todayRainProbability = Number(d.precipitation_probability_max?.[0] ?? 0);
    const currentCode = Number(c.weather_code);
    const currentWind = Number(c.wind_speed_10m ?? 0);
    const isTodaySafe =
      !isUnsafeWeather(currentCode, currentWind) &&
      !isUnsafeWeather(todayCode, currentWind, todayRainProbability);

    weatherData = {
      current: {
        temp:     Math.round(c.temperature_2m),
        humidity: Math.round(c.relative_humidity_2m),
        wind:     Math.round(c.wind_speed_10m),
        icon:     wmoKey(currentCode),
        desc:     isTodaySafe ? wmoDesc(currentCode) : wmoDesc(todayCode),
        isSafe:   isTodaySafe,
      },
      forecast: (d.time as string[]).map((dateStr: string, i: number) => {
        const dt   = new Date(dateStr + "T00:00:00");
        const code = Number(d.weather_code[i]);
        const rainProbability = Number(d.precipitation_probability_max?.[i] ?? 0);
        return {
          date:   i === 0 ? "HN" : WMO_DAYS[dt.getDay()],
          dayNum: dt.getDate(),
          month:  dt.getMonth() + 1,
          icon:   wmoKey(code),
          label:  wmoLabel(code),
          temp:   Math.round(d.temperature_2m_max[i]),
          isSafe: !isUnsafeWeather(code, 0, rainProbability),
        };
      }),
    };
  }

  const activities: Activity[] = activityRows && activityRows.length > 0
    ? activityRows.map(r => ({
        id:              r.id,
        name:            r.name,
        category:        r.category,
        description:     r.description ?? "",
        safetyGuideline: r.safety_guideline ?? "",
        difficultyLevel: r.difficulty_level ?? undefined,
        price:           Number(r.price),
        maxCapacity:     r.max_capacity,
        maxPerSlot:      r.max_per_slot,
        coverGradient:   r.cover_gradient ?? "from-emerald-800 via-emerald-700 to-teal-800",
        image_url:       r.image_url ?? undefined,
        rating:          Number(r.rating ?? 4.5),
        reviewCount:     r.review_count ?? 0,
        highlights:      r.highlights ?? [],
        durationMinutes: r.duration_minutes ?? 60,
      }))
    : ACTIVITIES;

  const featured = activities.filter(a => a.category !== "DINING").slice(0, 3);

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />

      {/* 1 ── Hero */}
      <HeroSection heroImageUrl={heroImageUrl} activities={activities} />

      {/* 2 ── Stats bar */}
      <StatsBar />

      {/* 3 ── About */}
      <AboutSection imageUrl={aboutImageUrl} />

      {/* 4 ── Featured activities */}
      <section className="bg-sand-100">
        <div className="ds-container-wide">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="ds-eyebrow">Trải nghiệm nổi bật</p>
              <h2 className="ds-title mt-4">Một ngày, ba thế giới: hang, suối và rừng</h2>
            </div>
            <Link href="/activities" className="ds-btn-outline shrink-0">
              Xem tất cả <ArrowRightIcon />
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((a, i) => <ActivityCard key={a.id} activity={a} featured={i === 0} />)}
          </div>
        </div>
      </section>

      {/* 5 ── Dining */}
      <DiningSection dishes={dishes ?? []} />

      {/* 6 ── Why us */}
      <WhyUs />

      {/* 7 ── Testimonials */}
      <Testimonials reviews={reviews} />

      {/* 8 ── Blog */}
      <BlogSection posts={posts ?? []} />

      {/* 9 ── Weather */}
      <WeatherWidget bgUrl={weatherBgUrl} weather={weatherData} />

      {/* 10 ── How it works */}
      <HowItWorks />

      {/* 11 ── Final CTA */}
      <section className="bg-white !pt-0">
        <div className="ds-container-wide">
          <div className="relative overflow-hidden rounded-[36px] bg-ink">
            <Image
              src={heroImageUrl}
              alt=""
              fill
              className="object-cover"
              sizes="100vw"
              unoptimized={heroImageUrl.startsWith("http")}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
            <div className="relative flex flex-col items-center px-6 py-20 text-center md:py-28">
              <h2 className="max-w-3xl font-display text-[clamp(2.2rem,5.5vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.025em] text-white">
                Thiên nhiên đang chờ bạn <em className="font-normal italic text-sun-100">cuối tuần này</em>
              </h2>
              <p className="mt-5 max-w-xl text-[17px] leading-[1.7] text-white/75">
                Chọn ngày, chọn trải nghiệm và nhận vé điện tử — bắt đầu một chuyến đi nhẹ nhàng giữa rừng Sơn Kiều.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <Link href="/booking" className="ds-btn-primary px-8 py-4 text-[15px]">
                  Đặt vé ngay <ArrowRightIcon />
                </Link>
                <a href="tel:+84374245367" className="ds-btn-outline-white px-8 py-4 text-[15px]">
                  Gọi 037 424 5367
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
