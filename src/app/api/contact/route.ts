import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SUBJECTS: Record<string, string> = {
  booking:     "Đặt vé",
  support:     "Hỗ trợ",
  feedback:    "Phản hồi",
  partnership: "Hợp tác",
};

/* Inbox that receives contact-form messages (override with CONTACT_EMAIL) */
const CONTACT_TO = process.env.CONTACT_EMAIL ?? "thuannv06022001@gmail.com";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch {
    return NextResponse.json({ ok: false, error: "Dữ liệu không hợp lệ." }, { status: 400 });
  }

  const name    = String(body.name ?? "").trim().slice(0, 120);
  const email   = String(body.email ?? "").trim().slice(0, 200);
  const phone   = String(body.phone ?? "").trim().slice(0, 30);
  const subject = SUBJECTS[String(body.subject ?? "")] ?? "Khác";
  const message = String(body.message ?? "").trim().slice(0, 5000);

  if (!name || !EMAIL_RE.test(email) || !message) {
    return NextResponse.json({ ok: false, error: "Vui lòng điền đủ họ tên, email hợp lệ và nội dung." }, { status: 400 });
  }

  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json({ ok: false, error: "Hệ thống email chưa được cấu hình." }, { status: 503 });
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from:    process.env.EMAIL_FROM ?? "Sơn Kiều <onboarding@resend.dev>",
      to:      [CONTACT_TO],
      replyTo: email,
      subject: `[Liên hệ website] ${subject} — ${name}`,
      html: `
        <div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.6;color:#14211C">
          <h2 style="margin:0 0 12px">Tin nhắn mới từ website Sơn Kiều</h2>
          <p><b>Họ tên:</b> ${esc(name)}<br/>
             <b>Email:</b> ${esc(email)}<br/>
             <b>Điện thoại:</b> ${esc(phone || "—")}<br/>
             <b>Chủ đề:</b> ${esc(subject)}</p>
          <p style="white-space:pre-wrap;background:#F6F1E8;padding:12px 14px;border-radius:10px">${esc(message)}</p>
          <p style="color:#6B7671;font-size:13px">Trả lời email này để phản hồi trực tiếp cho khách.</p>
        </div>`,
    });
    if (error) throw new Error(error.message);
  } catch (e) {
    console.error("contact email failed", e);
    return NextResponse.json({ ok: false, error: "Chưa gửi được tin nhắn. Vui lòng gọi 037 424 5367." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
