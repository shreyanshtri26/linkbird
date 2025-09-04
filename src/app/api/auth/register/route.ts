import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();
  // TODO: call Better Auth server action/SDK to create user with email/password.
  // This is a placeholder; wire it to your Better Auth server according to your deployment.
  if (!body.email || !body.password) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
  return NextResponse.json({ ok: true });
}
