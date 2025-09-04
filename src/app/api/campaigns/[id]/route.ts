import { db } from "@/server/db";
import { campaigns } from "@/server/schema";
import { eq } from "drizzle-orm";

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const id = params.id;
  const body = await req.json();
  if (!["draft", "active", "paused", "completed"].includes(body.status)) {
    return new Response("Bad status", { status: 400 });
  }
  await db.update(campaigns).set({ status: body.status }).where(eq(campaigns.id, id));
  return Response.json({ ok: true });
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  const id = params.id;
  await db.delete(campaigns).where(eq(campaigns.id, id));
  return Response.json({ ok: true });
}
