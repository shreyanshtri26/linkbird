import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PROTECTED = ["/leads", "/campaigns", "/settings", "/"];

export function middleware(req: NextRequest) {
  const hasSession = Boolean(req.cookies.get("ba_session")?.value);
  const { pathname } = req.nextUrl;

  const isProtected = PROTECTED.some((p) => pathname === p || pathname.startsWith(p + "/"));
  if (isProtected && !hasSession) {
    const url = new URL("/(auth)/login", req.url);
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!.+\\.[\\w]+$|_next).*)"]
};
