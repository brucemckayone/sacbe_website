import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { sendToBrevo } from "@/lib/brevo";
import { db } from "@/lib/firebase";

const KEYS = ["name", "bio", "image", "website", "instagram", "facebook", "email", "whatsapp"];

export async function POST(request: Request) {
  const form = await request.formData();
  const text = (k: string) => String(form.get(k) ?? "").trim().slice(0, 2000);
  const store = db();
  const requestId = text("request");

  if (text("do") === "add" && text("name")) {
    const record = Object.fromEntries(KEYS.map((k) => [k, text(k)]).filter(([, v]) => v));
    // only web links: a "javascript:" address must never reach the public page
    for (const k of ["image", "website", "instagram", "facebook"]) if (record[k] && !/^(https:\/\/|\/)/.test(record[k])) delete record[k];
    await store.collection("facilitators").add(record);
    if (requestId) await store.collection("facilitator_requests").doc(requestId).delete();
  }
  if (text("do") === "dismiss" && requestId) await store.collection("facilitator_requests").doc(requestId).delete();
  if (text("do") === "remove" && text("id")) await store.collection("facilitators").doc(text("id")).delete();

  if (text("do") === "brevo") {
    const all = await store.collection("mailing_list").orderBy("updatedAt", "desc").limit(500).get();
    await sendToBrevo(all.docs.filter((d) => !d.data().inBrevo).slice(0, 200).map((d) => ({ id: d.id, email: d.data().email })));
  }

  revalidatePath("/facilitators");
  return NextResponse.redirect(new URL("/admin", request.url), 303);
}
