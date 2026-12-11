import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

// Next.js 16 renamed middleware to "Proxy", which always forces the
// Node.js runtime — unsupported by OpenNext's Cloudflare adapter. Using the
// legacy `middleware.ts` filename/export keeps identical request-handling
// logic but still allows picking the Edge runtime below, which this file
// is compatible with (no Node-only APIs, just fetch/NextResponse).
export const runtime = "experimental-edge";

// This previously redirected every non-"owner" visitor on most routes to
// /maintenance (the original repo's own maintenance-mode toggle, left on).
// Disabled so the real application loads for everyone again. The
// /maintenance page itself is untouched and still reachable directly.
export async function middleware(_request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico
     * - maintenance page itself
     * - api routes (needed for auth to work)
     * - public folder assets (assets/, lib/, .well-known/)
     */
    "/((?!_next/static|_next/image|favicon.ico|maintenance|api|assets|lib|\\.well-known).*)",
  ],
};
