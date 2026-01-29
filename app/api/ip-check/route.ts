import { NextResponse } from "next/server";

const allowedIps = ["127.0.0.1", "::1", "192.168.19.1"];

export async function POST(request: Request) {
  const formData = await request.formData();
  const inputIp = formData.get("ip")?.toString().trim() || "";

  const headers = request.headers;
  const forwardedHost = headers.get("x-forwarded-host") || headers.get("host") || "";
  const forwardedProto = headers.get("x-forwarded-proto") || "http";
  const origin = forwardedHost
    ? `${forwardedProto}://${forwardedHost}`
    : new URL(request.url).origin;
  const requestIp =
    headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headers.get("x-real-ip") ||
    "";

  // Only validate the user-entered IP. In Docker, request IP can be a bridge/gateway
  // address (e.g. 172.x) which would incorrectly block valid entries.
  const isAllowedIp = inputIp.length > 0 && allowedIps.includes(inputIp);

  if (!isAllowedIp) {
    return NextResponse.redirect(new URL("/ip-blocked", origin));
  }

  const response = NextResponse.redirect(new URL("/admin", origin));
  response.cookies.set("ip_ok", "1", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });
  response.cookies.set("ip_addr", inputIp, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });
  return response;
}
