import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  const username = body?.username?.toString() ?? "";
  const password = body?.password?.toString() ?? "";

  if (username !== "admin" || password !== "123456") {
    return NextResponse.json(
      { success: false, message: "Sai tai khoan hoac mat khau" },
      { status: 401 }
    );
  }

  const response = NextResponse.json({ success: true });
  response.cookies.set("auth_token", "test-token", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });
  return response;
}
