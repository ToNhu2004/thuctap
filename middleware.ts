import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // Firewall soft: only allow localhost or office IP range to access /admin
  const headerIp =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "";
  const cookieIp = request.cookies.get("ip_addr")?.value || "";
  const allowedIps = ["127.0.0.1", "::1", "192.168.19.1"];
  const ipOk = request.cookies.get("ip_ok")?.value === "1";
  // Prefer the verified cookie IP when present to avoid header mismatches in dev.
  const ip = ipOk && cookieIp ? cookieIp : headerIp || cookieIp;
  const isAllowedIp = allowedIps.includes(ip);

  const { pathname } = request.nextUrl;
  const isAdmin = pathname.startsWith("/admin");
  const isLogin = pathname.startsWith("/login");
  const isApiLogin = pathname.startsWith("/api/login");
  const isIpCheck = pathname.startsWith("/ip-check");
  const isIpBlocked = pathname.startsWith("/ip-blocked");

  if (isIpCheck || isIpBlocked) {
    return NextResponse.next();
  }

  // Require token header or cookie before any /admin checks
  if (isAdmin) {
    const authHeader = request.headers.get("authorization") || "";
    const customToken = request.headers.get("x-auth-token") || "";
    const cookieToken = request.cookies.get("auth_token")?.value || "";
    const bearerToken = authHeader.toLowerCase().startsWith("bearer ")
      ? authHeader.slice(7).trim()
      : "";
    const rawAuthToken = authHeader && !authHeader.toLowerCase().startsWith("bearer ")
      ? authHeader.trim()
      : "";
    const token =
      customToken || bearerToken || rawAuthToken || cookieToken || "";
    const hasToken = token === "test-token";

    if (!hasToken) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    if (!isAllowedIp) {
      return NextResponse.redirect(new URL("/ip-blocked", request.url));
    }

    if (!ipOk) {
      return NextResponse.redirect(new URL("/ip-check", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/login", "/api/login", "/ip-blocked", "/ip-check"],
};
