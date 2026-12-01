import type { Metadata } from "next";
import CheckInClient from "@/components/checkin/CheckInClient";

export const metadata: Metadata = {
  title: "Check-in | Sơn Kiều",
  robots: { index: false, follow: false },
};

export default function CheckInPage() {
  return (
    <main className="min-h-screen bg-gray-950 pt-[68px]">
      <section className="relative overflow-hidden bg-ink px-5 pb-12 pt-10 text-center">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-jade/40 blur-[90px]" />
        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[13px] font-medium text-white/80 ring-1 ring-white/15">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-jade-300" />
            Dành cho nhân viên
          </span>
          <h1 className="mt-4 font-display text-[clamp(2rem,5vw,2.75rem)] font-medium tracking-[-0.02em] text-white">Check-in vé</h1>
          <p className="mt-2 text-[15px] text-white/65">Quét mã QR hoặc nhập mã để xác nhận vé của khách</p>
        </div>
      </section>
      <div className="mx-auto max-w-md px-4 py-8">
        <CheckInClient />
      </div>
    </main>
  );
}
