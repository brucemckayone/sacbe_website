"use client";
import { FormEvent, ReactNode, useState } from "react";

/** One way of sending a form: post it as JSON, say what happened, keep what was typed if it failed. */
function useSend(url: string) {
  const [state, setState] = useState<{ busy?: boolean; done?: boolean; error?: string }>({});
  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget, body = Object.fromEntries(new FormData(form));
    setState({ busy: true });
    try {
      const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const json = await res.json();
      setState(json.ok ? { done: true } : { error: json.error });
      // the drawings answer to this
      if (json.ok) form.dispatchEvent(new CustomEvent("joined", { bubbles: true }));
    } catch {
      setState({ error: "We could not reach the site. Please try again." });
    }
  }
  return { ...state, send };
}

const Trap = () => <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />;

const Small = () => <small>Small drops through the year. You order by email. <a href="/legal/privacy">Privacy</a></small>;

export function SignUp() {
  const { busy, done, error, send } = useSend("/api/subscribe");
  return (
    <form className="join" onSubmit={send}>
      {done ? (
        <>
          <div className="row done"><p className="said" role="status">You are on the list. We will write when the next drop lands.</p></div>
          <Small />
        </>
      ) : (
        <>
          <Trap />
          <div className="row">
            <input name="email" type="email" required autoComplete="email" placeholder="Your email" aria-label="Your email" />
            <button className="btn" disabled={busy}>{busy ? "Adding you…" : "Tell me about the next drop"}</button>
          </div>
          <Small />
          {error && <p className="said" role="alert">{error}</p>}
        </>
      )}
    </form>
  );
}

export function Request({ url, button, thanks, children }: { url: string; button: string; thanks: string; children: ReactNode }) {
  const { busy, done, error, send } = useSend(url);
  if (done) return <p className="said" role="status">{thanks}</p>;
  return (
    <form className="stack" onSubmit={send}>
      <Trap />
      {children}
      <button className="btn" disabled={busy}>{busy ? "Sending…" : button}</button>
      <small>We only use what you send to answer you. <a href="/legal/privacy">Privacy</a></small>
      {error && <p className="said" role="alert">{error}</p>}
    </form>
  );
}
