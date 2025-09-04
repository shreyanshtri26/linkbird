import { NextResponse } from "next/server";

export async function GET() {
  // TODO: verify "ba_session" via Better Auth and return current user.
  return NextResponse.json({
    user: {
      id: "u_123",
      email: "demo@linkbird.ai",
      name: "Demo User",
      image: null
    }
  });
}
