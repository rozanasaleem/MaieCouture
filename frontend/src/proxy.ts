import { NextRequest, NextResponse } from "next/server";
import { adminApiBase } from "@/lib/admin-api-base";

const noStore = { "Cache-Control": "private, no-store" };

function challenge() {
  return new NextResponse("Sign in with your Maie Couture admin account.", {
    status: 401,
    headers: { ...noStore, "WWW-Authenticate": 'Basic realm="Maie Couture Admin", charset="UTF-8"' },
  });
}

export async function proxy(request: NextRequest) {
  const authorization = request.headers.get("authorization");
  if (!authorization?.startsWith("Basic ")) return challenge();

  try {
    const response = await fetch(`${adminApiBase}/admin/auth/me`, {
      headers: { Authorization: authorization },
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(8000),
    });
    if (response.ok) return NextResponse.next({ headers: noStore });
    if (response.status === 401 || response.status === 403) return challenge();
  } catch {
    // Return a service error when the authentication backend is unavailable.
  }
  return new NextResponse("The admin service is temporarily unavailable.", {
    status: 503,
    headers: noStore,
  });
}

export const config = { matcher: "/admin/:path*" };
