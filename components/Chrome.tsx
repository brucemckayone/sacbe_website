/* Plain <a> links on purpose: each page load starts its drawings fresh. */
/* eslint-disable @next/next/no-html-link-for-pages */
import { markPicture, wordPicture } from "@/lib/hero";

export function Header() {
  return (
    <header className="w top">
      <a className="brand" href="/" aria-label="Sacbe Cacao home">
        <svg className="mark" viewBox="0 38 500 380" aria-hidden="true" dangerouslySetInnerHTML={{ __html: markPicture() }} />
        <svg className="word" viewBox="76 424 344 64" aria-hidden="true" dangerouslySetInnerHTML={{ __html: wordPicture() }} />
      </a>
      <nav aria-label="Main">
        <a className="cacao" href="/#jungle-gold">Jungle Gold</a>
        <a className="whole" href="/wholesale">Wholesale</a>
        <a className="fac" href="/facilitators">Facilitators</a>
        <a className="btn" href="/#join">Join<span className="more">&nbsp;the list</span></a>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="w">
      <p>Sacbe Cacao. Part of Of Blood &amp; Bones.</p>
      <nav aria-label="More">
        <a href="/about">About</a>
        <a href="/resources">Recipes and reading</a>
        <a href="/facilitators">Facilitators</a>
        <a href="/wholesale">Wholesale</a>
        <a href="/legal/returns">Returns</a>
        <a href="/legal/privacy">Privacy</a>
        <a href="https://www.instagram.com/sacbe.cacao/">Instagram</a>
      </nav>
    </footer>
  );
}
