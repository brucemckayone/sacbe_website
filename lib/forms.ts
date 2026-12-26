import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

/** Reads a JSON body into trimmed, length-limited strings. "website" is a field people never see: bots fill it. */
export async function readForm(request: Request) {
  const raw = await request.json().catch(() => null);
  if (!raw || typeof raw !== "object" || raw.website) return null;
  const out: Record<string, string> = {};
  for (const [key, value] of Object.entries(raw)) {
    if (typeof value === "string") out[key] = value.trim().slice(0, 2000);
  }
  return out;
}

export const isEmail = (v = "") => v.length <= 200 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
export const docId = (email: string) => encodeURIComponent(email.toLowerCase());
export const ok = () => NextResponse.json({ ok: true });
export const fail = (error: string, status = 400) => NextResponse.json({ ok: false, error }, { status });

/** Tells the owner something arrived. The record is already saved, so a mail failure only gets logged. */
export async function notify(subject: string, fields: Record<string, string>) {
  const { SMTP_HOST, NO_REPLY_PASSWORD, NOTIFY_EMAIL } = process.env;
  if (!SMTP_HOST || !NO_REPLY_PASSWORD) return;
  try {
    const from = "no-reply@sacbe-ceremonial-cacao.com";
    await nodemailer
      .createTransport({ host: SMTP_HOST, port: 465, secure: true, auth: { user: from, pass: NO_REPLY_PASSWORD }, connectionTimeout: 8000 })
      .sendMail({
        from,
        to: NOTIFY_EMAIL || "brucemckayone@gmail.com",
        replyTo: fields.email,
        subject,
        text: Object.entries(fields).map(([k, v]) => `${k}: ${v}`).join("\n"),
      });
  } catch (error) {
    console.error("notification email failed", (error as Error).message);
  }
}
