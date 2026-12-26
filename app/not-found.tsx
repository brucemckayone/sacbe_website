/* a full page load on purpose, as in the header */
/* eslint-disable @next/next/no-html-link-for-pages */
export default function NotFound() {
  return (
    <div className="prose">
      <h1>That page has moved on</h1>
      <p><a href="/">Back to Sacbe Cacao</a></p>
    </div>
  );
}
