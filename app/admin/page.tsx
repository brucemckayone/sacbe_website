import { brevoStatus } from "@/lib/brevo";
import { db } from "@/lib/firebase";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin", robots: { index: false, follow: false } };

async function read(collection: string, order: string) {
  const snap = await db().collection(collection).orderBy(order, "desc").limit(500).get();
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Record<string, any>);
}

const FIELDS = [["name", "Name"], ["bio", "About them"], ["image", "Photo address (https://…)"], ["website", "Website"], ["instagram", "Instagram link"], ["facebook", "Facebook link"], ["email", "Public email"], ["whatsapp", "WhatsApp number"]];

function AddForm({ from }: { from?: Record<string, any> }) {
  return (
    <form method="post" action="/admin/action" className="stack">
      <input type="hidden" name="do" value="add" />
      {from && <input type="hidden" name="request" value={from.id} />}
      {FIELDS.map(([key, label]) => (
        <label key={key}>{label}
          {key === "bio"
            ? <textarea name={key} rows={4} required defaultValue={from?.about ?? ""} />
            : <input name={key} required={key === "name"} defaultValue={key === "name" ? from?.name ?? "" : ""} />}
        </label>
      ))}
      <button className="btn">Add to the facilitators page</button>
    </form>
  );
}

const SAID: Record<string, string> = {
  forgotten: "Done. Their details are deleted here, and in Brevo if it is connected.",
  "not-found": "The site holds nothing under that address. If they were in Brevo, they are deleted there too.",
  "brevo-failed": "Deleted from the site, but Brevo did not accept it. Delete them in Brevo as well, or they may still get emails.",
  "bad-email": "That does not look like an email address, so nothing was deleted.",
};
const TWO_YEARS = 2 * 365.25 * 24 * 3600 * 1000;

export default async function Admin({ searchParams }: { searchParams: Promise<{ said?: string }> }) {
  const said = SAID[(await searchParams).said ?? ""];
  const old = new Date(new Date().getTime() - TWO_YEARS);
  const [requests, added, enquiries, list, brevo] = await Promise.all([
    read("facilitator_requests", "createdAt"), read("facilitators", "name"), read("wholesale_enquiries", "createdAt"), read("mailing_list", "updatedAt"), brevoStatus(),
  ]);
  const waiting = list.filter((m) => !m.inBrevo).length;
  return (
    <div className="w page admin">
      <h1>Admin</h1>
      {said && <p className="said" role="status">{said}</p>}

      <h2>Facilitator requests ({requests.length})</h2>
      {requests.map((r) => (
        <details key={r.id}>
          <summary>{r.name}, {r.where || "place not given"}</summary>
          <p>{r.email}</p><p>{r.about}</p>
          <AddForm from={r} />
          <form method="post" action="/admin/action"><input type="hidden" name="do" value="dismiss" /><input type="hidden" name="request" value={r.id} /><button className="link">Dismiss this request</button></form>
        </details>
      ))}

      <h2>Facilitators you have added ({added.length})</h2>
      {added.map((f) => (
        <form key={f.id} method="post" action="/admin/action" className="row-line">
          <span>{f.name}</span><input type="hidden" name="do" value="remove" /><input type="hidden" name="id" value={f.id} /><button className="link">Remove</button>
        </form>
      ))}
      <details><summary>Add a facilitator</summary><AddForm /></details>

      <h2>Wholesale enquiries ({enquiries.length})</h2>
      {enquiries.map((e) => {
        const sent: Date = e.createdAt.toDate();
        return (
          <details key={e.id}>
            <summary>{e.name} ({e.email}), {sent.toLocaleDateString("en-GB")}{sent < old && ", over two years old"}</summary>
            <p>{e.amount}</p><p>{e.message}</p>
            <form method="post" action="/admin/action"><input type="hidden" name="do" value="enquiry" /><input type="hidden" name="id" value={e.id} /><button className="link">Delete this enquiry</button></form>
          </details>
        );
      })}

      <h2>Mailing list ({list.length})</h2>
      <p>{brevo.message}</p>
      {brevo.ready && (waiting > 0
        ? <form method="post" action="/admin/action"><input type="hidden" name="do" value="brevo" /><p>{waiting} not in Brevo yet.</p><button className="btn">Send them to Brevo</button></form>
        : <p>Everyone here is in Brevo.</p>)}
      <p>Send your emails from Brevo, not from this box: people who unsubscribe there still show here.</p>
      <textarea readOnly rows={8} aria-label="Email addresses on the list" defaultValue={list.map((m) => m.email).join("\n")} />

      <h2>Delete someone&rsquo;s details</h2>
      <p>Use this when someone asks to be forgotten. It takes them off the list and out of Brevo, and deletes their enquiries and requests. It cannot be undone. Their page listing and your own inbox are separate.</p>
      <form method="post" action="/admin/action" className="stack">
        <input type="hidden" name="do" value="forget" />
        <label>Their email address<input name="email" type="email" required autoComplete="off" /></label>
        <button className="btn">Delete their details</button>
      </form>
    </div>
  );
}
