import { db } from "@/lib/firebase";
import { docId, fail, isEmail, ok, readForm } from "@/lib/forms";
import { addToMailchimp } from "@/lib/mailchimp";

export async function POST(request: Request) {
  const form = await readForm(request);
  if (!form || !isEmail(form.email)) return fail("Please enter a valid email address.");

  // Our own copy first, so an address is never lost if Mailchimp is missing or down.
  let saved = false;
  try {
    await db().collection("mailing_list").doc(docId(form.email)).set({ email: form.email.toLowerCase(), updatedAt: new Date() }, { merge: true });
    saved = true;
  } catch (error) {
    console.error("could not save signup", (error as Error).message);
  }
  const listed = await addToMailchimp(form.email);
  return saved || listed ? ok() : fail("We could not add you just now. Please try again.", 500);
}
