"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";

interface FormData {
  name: string; email: string; phone: string; subject: string; message: string;
}
const INITIAL: FormData = { name: "", email: "", phone: "", subject: "", message: "" };

const CONTACT_CARDS = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    gradient: "from-emerald-500 to-teal-600",
    glow: "rgba(16,185,129,0.35)",
    label: "Địa chỉ",
    value: " Xã Trường Sơn, Tỉnh Quảng Trị",
    sub: "Cách Đồng Hới ~60km về phía Tây",
    href: undefined as string | undefined,
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6.09 6.09l1.19-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
      </svg>
    ),
    gradient: "from-blue-500 to-indigo-600",
    glow: "rgba(99,102,241,0.35)",
    label: "Điện thoại",
    value: " 037 424 5367",
    sub: "Hỗ trợ 08:00 – 17:00 hàng ngày",
    href: "tel:+84374245367",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2"/>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
      </svg>
    ),
    gradient: "from-violet-500 to-purple-600",
    glow: "rgba(139,92,246,0.35)",
    label: "Email",
    value: "thuannv06022001@gmail.com",
    sub: "Phản hồi trong vòng 24 giờ",
    href: "mailto:thuannv06022001@gmail.com",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
    gradient: "from-amber-500 to-orange-600",
    glow: "rgba(249,115,22,0.35)",
    label: "Giờ làm việc",
    value: "08:00 – 17:00",
    sub: "Mở cửa tất cả các ngày trong tuần",
    href: undefined,
  },
];

const inputBase  = "ds-input";
const inputError = "!border-red-400 !bg-red-50";
const inputOk    = "";

export default function ContactPage() {
  const [form,      setForm]      = useState<FormData>(INITIAL);
  const [errors,    setErrors]    = useState<Partial<FormData>>({});
  const [loading,   setLoading]   = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [sendError, setSendError] = useState("");

  function validate(): boolean {
    const e: Partial<FormData> = {};
    if (!form.name.trim())   e.name    = "Vui lòng nhập họ tên.";
    if (!form.email.trim())  e.email   = "Vui lòng nhập email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
                              e.email   = "Email không hợp lệ.";
    if (!form.subject)        e.subject = "Vui lòng chọn chủ đề.";
    if (!form.message.trim()) e.message = "Vui lòng nhập nội dung.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) setErrors(prev => ({ ...prev, [name]: undefined }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setSendError("");
    try {
      const res  = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error ?? "Chưa gửi được tin nhắn.");
      setSubmitted(true);
    } catch (err) {
      setSendError(err instanceof Error ? err.message : "Chưa gửi được tin nhắn. Vui lòng gọi 037 424 5367.");
    } finally {
      setLoading(false);
    }
  }

  const Label = ({ children, required }: { children: React.ReactNode; required?: boolean }) => (
    <span className="mb-2 block text-[14px] font-semibold text-ink">
      {children}{required && <span className="text-sun-600"> *</span>}
    </span>
  );
  const Err = ({ msg }: { msg?: string }) => msg ? <p className="mt-1.5 text-[13px] text-red-600">{msg}</p> : null;

  return (
    <main className="min-h-screen bg-white">

      <PageHero
        title="Liên hệ với chúng tôi"
        eyebrow="Luôn sẵn sàng hỗ trợ"
        subtitle="Gọi hotline để được tư vấn nhanh nhất, hoặc để lại tin nhắn — chúng tôi phản hồi trong vòng 24 giờ."
        crumbs={[{ label: "Liên hệ" }]}
        size="compact"
        cta={{ label: "Gọi 037 424 5367", href: "tel:+84374245367" }}
      />

      {/* ── Contact cards ── */}
      <section className="bg-white">
        <div className="ds-container-wide">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CONTACT_CARDS.map(card => {
              const inner = (
                <>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-jade-50 text-jade">{card.icon}</span>
                  <p className="mt-6 text-[13px] font-semibold text-[#6B7671]">{card.label}</p>
                  <p className="mt-1 break-words font-display text-[19px] font-medium leading-snug text-ink">{card.value.trim()}</p>
                  <p className="mt-1 text-[14px] text-[#6B7671]">{card.sub}</p>
                </>
              );
              const cls = "flex flex-col rounded-[28px] bg-sand-50 p-6 ring-1 ring-ink/[0.05] transition-all duration-300";
              return card.href ? (
                <a key={card.label} href={card.href} className={`${cls} hover:-translate-y-1 hover:bg-white hover:shadow-lift`}>{inner}</a>
              ) : (
                <div key={card.label} className={cls}>{inner}</div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Form + Map ── */}
      <section className="bg-white !pt-0">
        <div className="ds-container-wide grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-10">

          <div className="rounded-[28px] bg-white p-6 ring-1 ring-ink/[0.08] sm:p-10">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-14 text-center">
                <span className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-jade-50 text-jade">
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                </span>
                <h2 className="font-display text-[28px] font-medium text-ink">Đã gửi tin nhắn!</h2>
                <p className="mt-3 max-w-sm text-[15.5px] leading-relaxed text-[#5A6762]">
                  Cảm ơn bạn đã liên hệ. Chúng tôi sẽ phản hồi qua email trong vòng <strong className="text-ink">24 giờ</strong> làm việc.
                </p>
                <button onClick={() => { setForm(INITIAL); setSubmitted(false); }} className="ds-btn-outline mt-8">
                  Gửi tin nhắn khác
                </button>
              </div>
            ) : (
              <>
                <h2 className="font-display text-[clamp(1.6rem,2.8vw,2.1rem)] font-medium tracking-[-0.02em] text-ink">Gửi tin nhắn</h2>
                <p className="mt-1.5 text-[15px] text-[#6B7671]">Điền thông tin bên dưới — chúng tôi sẽ liên hệ lại sớm nhất.</p>

                <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                  <label className="block">
                    <Label required>Họ và tên</Label>
                    <input name="name" value={form.name} onChange={handleChange} placeholder="Nguyễn Văn A" autoComplete="name"
                      className={`${inputBase} ${errors.name ? inputError : inputOk}`} />
                    <Err msg={errors.name} />
                  </label>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block">
                      <Label required>Email</Label>
                      <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" autoComplete="email"
                        className={`${inputBase} ${errors.email ? inputError : inputOk}`} />
                      <Err msg={errors.email} />
                    </label>
                    <label className="block">
                      <Label>Số điện thoại</Label>
                      <input name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="0912 345 678" autoComplete="tel"
                        className={inputBase} />
                    </label>
                  </div>

                  <label className="block">
                    <Label required>Chủ đề</Label>
                    <select name="subject" value={form.subject} onChange={handleChange}
                      className={`${inputBase} ${errors.subject ? inputError : inputOk} ${!form.subject ? "!text-[#8A938F]" : ""}`}>
                      <option value="" disabled>Chọn chủ đề...</option>
                      <option value="booking">Đặt vé</option>
                      <option value="support">Hỗ trợ</option>
                      <option value="feedback">Phản hồi</option>
                      <option value="partnership">Hợp tác</option>
                    </select>
                    <Err msg={errors.subject} />
                  </label>

                  <label className="block">
                    <Label required>Nội dung</Label>
                    <textarea name="message" rows={5} value={form.message} onChange={handleChange}
                      placeholder="Nhập nội dung bạn muốn trao đổi..."
                      className={`${inputBase} resize-none ${errors.message ? inputError : inputOk}`} />
                    <Err msg={errors.message} />
                  </label>

                  {sendError && (
                    <p role="alert" className="rounded-2xl bg-red-50 px-4 py-3 text-[14px] text-red-700">{sendError}</p>
                  )}

                  <button type="submit" disabled={loading} className="ds-btn-primary w-full py-4 text-[15px] disabled:opacity-60">
                    {loading ? "Đang gửi…" : "Gửi tin nhắn"}
                  </button>
                </form>
              </>
            )}
          </div>

          <div className="flex flex-col gap-5">
            <div className="overflow-hidden rounded-[28px] ring-1 ring-ink/[0.08]">
              <iframe
                src="https://maps.google.com/maps?q=Khu+Du+Lich+Sinh+Thai+Son+Kieu,+Truong+Son,+Quang+Tri&output=embed"
                width="100%" height="340"
                style={{ border: 0, display: "block" }}
                allowFullScreen loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Bản đồ Khu Du Lịch Sơn Kiều"
              />
            </div>

            <Link href="/directions" className="ds-btn-outline w-full py-3.5">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
              </svg>
              Xem hướng dẫn đường đến
            </Link>

            <ul className="space-y-3 rounded-[28px] bg-sand-50 p-6 ring-1 ring-ink/[0.05]">
              {["Phản hồi trong vòng 24 giờ", "Hỗ trợ 7 ngày / tuần", "Tư vấn miễn phí", "Bảo mật thông tin"].map(item => (
                <li key={item} className="flex items-center gap-3 text-[15px] text-[#3B4A44]">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-jade-50 text-jade">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
