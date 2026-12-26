import { NextRequest, NextResponse } from "next/server";

/** The only sign-in on the site: one admin password, asked for by the browser. Closed until it is set. */
export function proxy(request: NextRequest) {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return new NextResponse("Admin is switched off until ADMIN_PASSWORD is set in the hosting settings.", { status: 503 });

  // Browsers resend the password by themselves, so refuse posts that come from another site.
  if (request.method === "POST") {
    const origin = request.headers.get("origin");
    if (!origin || new URL(origin).host !== request.headers.get("host")) return new NextResponse("Forbidden", { status: 403 });
  }

  const [scheme, encoded] = (request.headers.get("authorization") ?? "").split(" ");
  if (scheme === "Basic" && encoded) {
    const given = atob(encoded);
    if (given.slice(given.indexOf(":") + 1) === password) return NextResponse.next();
  }
  return new NextResponse("Sign in required", { status: 401, headers: { "WWW-Authenticate": 'Basic realm="Sacbe admin"' } });
}

export const config = { matcher: ["/admin", "/admin/:path*"] };
