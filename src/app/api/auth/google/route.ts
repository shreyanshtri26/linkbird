import { NextResponse } from "next/server";
import { cookies } from "next/headers";

const GOOGLE_AUTH = "https://accounts.google.com/o/oauth2/v2/auth";
const GOOGLE_TOKEN = "https://oauth2.googleapis.com/token";
const GOOGLE_SCOPE = [
  "openid",
  "email",
  "profile"
].join(" ");

export async function GET(req: Request) {
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  const redirectUri = `${process.env.APP_URL}/api/auth/google`;

  if (!code) {
    const authUrl = new URL(GOOGLE_AUTH);
    authUrl.searchParams.set("client_id", process.env.GOOGLE_CLIENT_ID!);
    authUrl.searchParams.set("redirect_uri", redirectUri);
    authUrl.searchParams.set("response_type", "code");
    authUrl.searchParams.set("scope", GOOGLE_SCOPE);
    authUrl.searchParams.set("prompt", "select_account consent");
    authUrl.searchParams.set("access_type", "offline");
    return NextResponse.redirect(authUrl.toString());
  }

  const tokenRes = await fetch(GOOGLE_TOKEN, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: process.env.GOOGLE_CLIENT_ID!,
      client_secret: process.env.GOOGLE_CLIENT_SECRET!,
      redirect_uri: redirectUri,
      grant_type: "authorization_code"
    })
  });

  if (!tokenRes.ok) {
    return NextResponse.redirect(`${process.env.APP_URL}/(auth)/login?error=google`);
  }

  const tokens = await tokenRes.json();
  // TODO: call Better Auth signIn.social with Google ID token/access token to establish session and set cookie.
  cookies().set("ba_session", "mock-session", { httpOnly: true, path: "/" });
  return NextResponse.redirect(`${process.env.APP_URL}`);
}
