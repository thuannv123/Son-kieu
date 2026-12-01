import Image from "next/image";
import Link from "next/link";

const HERO =
  "https://ortoyhoexbattwdogatq.supabase.co/storage/v1/object/public/media/hero/1784017531610-wvnstaloy5n.jpg";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center overflow-hidden bg-ink">
      <Image src={HERO} alt="" fill priority sizes="100vw" className="object-cover opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/40" />

      <div className="ds-container-wide relative z-10 py-32">
        <p className="font-display text-[clamp(5rem,16vw,11rem)] font-medium leading-none tracking-[-0.04em] text-white/15">404</p>
        <h1 className="mt-2 max-w-2xl font-display text-[clamp(2.2rem,5vw,3.75rem)] font-medium leading-[1.06] tracking-[-0.025em] text-white">
          Lạc đường giữa rừng rồi…
        </h1>
        <p className="mt-5 max-w-lg text-[17px] leading-[1.7] text-white/75">
          Trang bạn tìm không tồn tại hoặc đã được chuyển đi. Quay lại trang chủ hoặc khám phá các trải nghiệm của Sơn Kiều.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/" className="ds-btn-primary px-7 py-3.5">Về trang chủ</Link>
          <Link href="/activities" className="ds-btn-outline-white px-7 py-3.5">Xem trải nghiệm</Link>
        </div>
      </div>
    </main>
  );
}
