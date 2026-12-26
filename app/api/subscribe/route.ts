import { after } from "next/server";
import { addToBrevo, catchUp } from "@/lib/brevo";
import { db } from "@/lib/firebase";
import { docId, fail, isEmail, ok, readForm } from "@/lib/forms";

export async function POST(request: Request) {
  const form = await readForm(request);
  if (!form || !isEmail(form.email)) return fail("Please enter a valid email address.");
  const email = form.email.toLowerCase();

  // Our own copy first, so an address is never lost if Brevo is missing or down.
  try {
    await db().collection("mailing_list").doc(docId(email)).set({ email, updatedAt: new Date(), inBrevo: false }, { merge: true });
  } catch (error) {
    console.error("could not save signup", (error as Error).message);
    return (await addToBrevo(email)) ? ok() : fail("We could not add you just now. Please try again.", 500);
  }
  after(catchUp); // the visitor does not wait for Brevo
  return ok();
}
