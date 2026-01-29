import { NextResponse } from "next/server";

const MOCK_API_URL = "https://6965bf71f6de16bde44afe7d.mockapi.io/can_bo";

export async function GET() {
  const res = await fetch(MOCK_API_URL, {
    cache: "no-store",
  });

  const data = await res.json();
  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const body = await request.json();

  const res = await fetch(MOCK_API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await res.json();
  return NextResponse.json(data, { status: 201 });
}
export async function PUT(request: Request) {
  const body = await request.json();
  const res = await fetch(`${MOCK_API_URL}/${body.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  return NextResponse.json(data);
}
export async function DELETE(request: Request) {
  const { id } = await request.json();

  await fetch(`${MOCK_API_URL}/${id}`, {
    method: "DELETE",
  });

  return NextResponse.json({ message: "Xóa thành công" });
}
