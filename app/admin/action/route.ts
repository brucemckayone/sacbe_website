import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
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

  revalidatePath("/facilitators");
  return NextResponse.redirect(new URL("/admin", request.url), 303);
}
