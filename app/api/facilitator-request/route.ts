import { db } from "@/lib/firebase";
import { fail, isEmail, notify, ok, readForm } from "@/lib/forms";

export async function POST(request: Request) {
  const form = await readForm(request);
  if (!form || !form.name || !isEmail(form.email)) return fail("Please give your name and a valid email address.");
  try {
    await db().collection("facilitator_requests").add({ ...form, createdAt: new Date() });
  } catch (error) {
    console.error("could not save to facilitator_requests", (error as Error).message);
    return fail("We could not send that just now. Please try again.", 500);
  }
  await notify("New facilitator request", form);
  return ok();
}
