import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  const body = await req.json();
  // TODO: delegate to Better Auth credentials sign-in and set "ba_session" cookie from response.
  if (!body.email || !body.password) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
  cookies().set("ba_session", "mock-session", { httpOnly: true, path: "/" });
  return NextResponse.json({ ok: true });
}
