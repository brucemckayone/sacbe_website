/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { Request } from "@/components/Forms";
import { getFacilitators } from "@/lib/facilitators";

export const revalidate = 300;
export const metadata: Metadata = { title: "Facilitators", description: "Find a Sacbe approved cacao facilitator near you." };

export default async function Facilitators() {
  const people = await getFacilitators();
  return (
    <div className="page w">
      <h1>Sacbe facilitators</h1>
      <p className="lede">Find a Sacbe approved cacao facilitator near you.</p>
      <div className="people">
        {people.map((f) => (
          <article key={f.id ?? f.name}>
            <img src={f.image || "/site/logo.png"} alt={f.name} loading="lazy" />
            <h2 style={{ fontSize: "1.6rem", margin: 0 }}>{f.name}</h2>
            <p>{f.bio}</p>
            <div className="links">
              {f.website && <a href={f.website}>Website</a>}
              {f.instagram && <a href={f.instagram}>Instagram</a>}
              {f.facebook && <a href={f.facebook}>Facebook</a>}
              {f.email && <a href={`mailto:${f.email}`}>Email</a>}
              {f.whatsapp && <a href={`https://wa.me/${f.whatsapp.replace(/\D/g, "")}`}>WhatsApp</a>}
            </div>
          </article>
        ))}
      </div>
      <div className="ask">
        <div>
          <h2>Do you hold cacao?</h2>
          <p>Ask to be listed. We read every request before anyone is added.</p>
        </div>
        <Request url="/api/facilitator-request" button="Send for review" thanks="Thank you. We have your request and will be in touch.">
          <label>Your name<input name="name" required /></label>
          <label>Your email<input name="email" type="email" required /></label>
          <label>Where you hold space<input name="where" /></label>
          <label>A few words about you<textarea name="about" rows={4} /></label>
        </Request>
      </div>
    </div>
  );
}
