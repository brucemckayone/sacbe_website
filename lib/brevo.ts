import { db } from "./firebase";

const API = "https://api.brevo.com/v3";
const settings = () => ({ key: process.env.BREVO_API_KEY, list: Number(process.env.BREVO_LIST_ID) || null });

async function call(path: string, body?: object, method = body ? "POST" : "GET") {
  const res = await fetch(API + path, {
    method,
    headers: { "api-key": settings().key ?? "", "Content-Type": "application/json", accept: "application/json" },
    body: body && JSON.stringify(body),
    signal: AbortSignal.timeout(8000),
    cache: "no-store",
  });
  if (!res.ok) {
    const problem = await res.json().catch(() => null);
    throw new Error(problem?.message ?? `Brevo answered ${res.status}`, { cause: res.status });
  }
  return res.status === 204 ? null : res.json();
}

/** Puts one address on the drop list. Someone who has unsubscribed in Brevo stays unsubscribed. */
export async function addToBrevo(email: string): Promise<boolean> {
  const { key, list } = settings();
  if (!key || !list) return false;
  try {
    await call("/contacts", { email, listIds: [list], updateEnabled: true });
    return true;
  } catch (error) {
    console.error("brevo signup failed:", (error as Error).message);
    return false;
  }
}

/** Removes someone from Brevo altogether. True when they are gone, or Brevo was never connected. */
export async function deleteFromBrevo(email: string): Promise<boolean> {
  if (!settings().key) return true;
  try {
    await call(`/contacts/${encodeURIComponent(email)}`, undefined, "DELETE");
    return true;
  } catch (error) {
    if ((error as Error).cause === 404) return true; // they were not there
    console.error("brevo delete failed:", (error as Error).message);
    return false;
  }
}

/** Sends the given sign-ups to Brevo, a few at a time, and marks each one that arrived. */
export async function sendToBrevo(people: { id: string; email: string }[]) {
  const store = db().collection("mailing_list");
  let sent = 0;
  for (let i = 0; i < people.length; i += 5) {
    const results = await Promise.all(
      people.slice(i, i + 5).map(async (p) => {
        if (!(await addToBrevo(p.email))) return false;
        await store.doc(p.id).set({ inBrevo: true }, { merge: true });
        return true;
      }),
    );
    sent += results.filter(Boolean).length;
    if (!results.some(Boolean)) break; // Brevo is refusing everything: stop, they stay marked as waiting
  }
  return sent;
}

/** Runs after each sign-up. Sends the new address and quietly catches up on any that failed earlier. */
export async function catchUp() {
  const { key, list } = settings();
  if (!key || !list) return;
  try {
    const waiting = await db().collection("mailing_list").where("inBrevo", "==", false).limit(20).get();
    await sendToBrevo(waiting.docs.map((d) => ({ id: d.id, email: d.data().email })));
  } catch (error) {
    console.error("brevo catch-up failed:", (error as Error).message);
  }
}

/** Plain words about the connection, for the admin page. */
export async function brevoStatus(): Promise<{ ready: boolean; message: string }> {
  const { key, list } = settings();
  if (!key) return { ready: false, message: "Brevo is not connected yet: BREVO_API_KEY is not set in Vercel." };
  try {
    const { lists = [] } = await call("/contacts/lists?limit=50");
    const found = lists.find((l: { id: number }) => l.id === list);
    if (found) return { ready: true, message: `Connected to the Brevo list "${found.name}" (${found.id}).` };
    const options = lists.map((l: { id: number; name: string }) => `${l.name} = ${l.id}`).join(", ") || "none yet";
    return { ready: false, message: `The Brevo key works, but BREVO_LIST_ID ${list ? `(${list}) is not one of your lists` : "is not set in Vercel"}. Your lists: ${options}.` };
  } catch (error) {
    return { ready: false, message: `Brevo refused the connection: ${(error as Error).message}` };
  }
}
