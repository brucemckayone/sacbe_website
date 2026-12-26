/* Plain <a> links on purpose: each page load starts its drawings fresh. */
/* eslint-disable @next/next/no-html-link-for-pages */
export function Header() {
  return (
    <header className="w top">
      <a className="brand" href="/" aria-label="Sacbe Cacao home">
        <svg className="mark" viewBox="0 8 500 410" aria-hidden="true"><image href="/site/logo.png" width="500" height="500" /></svg>
        <svg className="word" viewBox="76 424 344 64" aria-hidden="true"><image href="/site/logo.png" width="500" height="500" /></svg>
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
        <a href="https://www.instagram.com/sacbe.cacao/">Instagram</a>
      </nav>
    </footer>
  );
}
