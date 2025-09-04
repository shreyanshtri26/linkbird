"use server";

import { cookies } from "next/headers";

export type SessionUser = {
  id: string;
  email: string;
  name?: string | null;
  image?: string | null;
};

export async function getSession(): Promise<SessionUser | null> {
  const cookie = cookies().get("ba_session")?.value;
  if (!cookie) return null;
  try {
    const res = await fetch(`${process.env.APP_URL}/api/auth/session`, {
      headers: { cookie: `ba_session=${cookie}` },
      cache: "no-store"
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.user ?? null;
  } catch {
    return null;
  }
}
