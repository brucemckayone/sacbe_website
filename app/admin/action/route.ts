import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { deleteFromBrevo, sendToBrevo } from "@/lib/brevo";
import { db } from "@/lib/firebase";
import { isEmail } from "@/lib/forms";

const KEYS = ["name", "bio", "image", "website", "instagram", "facebook", "email", "whatsapp"];

export async function POST(request: Request) {
  const form = await request.formData();
  const text = (k: string) => String(form.get(k) ?? "").trim().slice(0, 2000);
  const store = db();
  const requestId = text("request");
  const back = (said: string) => NextResponse.redirect(new URL(`/admin?said=${said}`, request.url), 303);

  if (text("do") === "add" && text("name")) {
    const record = Object.fromEntries(KEYS.map((k) => [k, text(k)]).filter(([, v]) => v));
    // only web links: a "javascript:" address must never reach the public page
    for (const k of ["image", "website", "instagram", "facebook"]) if (record[k] && !/^(https:\/\/|\/)/.test(record[k])) delete record[k];
    await store.collection("facilitators").add(record);
    if (requestId) await store.collection("facilitator_requests").doc(requestId).delete();
  }
  if (text("do") === "dismiss" && requestId) await store.collection("facilitator_requests").doc(requestId).delete();
  if (text("do") === "remove" && text("id")) await store.collection("facilitators").doc(text("id")).delete();

  if (text("do") === "enquiry" && text("id")) await store.collection("wholesale_enquiries").doc(text("id")).delete();

  // someone has asked to be forgotten: everything private we hold under their address goes
  if (text("do") === "forget") {
    const email = text("email").toLowerCase();
    if (!isEmail(email)) return back("bad-email");
    let gone = 0;
    for (const name of ["mailing_list", "wholesale_enquiries", "facilitator_requests"]) {
      const all = await store.collection(name).select("email").get();
      const theirs = all.docs.filter((d) => String(d.data().email ?? "").toLowerCase() === email);
      await Promise.all(theirs.map((d) => d.ref.delete()));
      gone += theirs.length;
    }
    return back((await deleteFromBrevo(email)) ? (gone ? "forgotten" : "not-found") : "brevo-failed");
  }

  if (text("do") === "brevo") {
    const all = await store.collection("mailing_list").orderBy("updatedAt", "desc").limit(500).get();
    await sendToBrevo(all.docs.filter((d) => !d.data().inBrevo).slice(0, 200).map((d) => ({ id: d.id, email: d.data().email })));
  }

  revalidatePath("/facilitators");
  return NextResponse.redirect(new URL("/admin", request.url), 303);
}
