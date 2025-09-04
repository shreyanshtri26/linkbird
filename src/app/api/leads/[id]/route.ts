import { db } from "@/server/db";
import { leads, campaigns } from "@/server/schema";
import { eq } from "drizzle-orm";

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const id = params.id;
  const [row] = await db
    .select({
      id: leads.id,
      name: leads.name,
      email: leads.email,
      company: leads.company,
      status: leads.status,
      lastContactAt: leads.lastContactAt,
      campaignName: campaigns.name,
      campaignId: campaigns.id
    })
    .from(leads)
    .leftJoin(campaigns, eq(leads.campaignId, campaigns.id))
    .where(eq(leads.id, id))
    .limit(1);
  if (!row) return new Response("Not found", { status: 404 });
  return Response.json({ ...row, campaign: { id: row.campaignId, name: row.campaignName } });
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const id = params.id;
  const body = await req.json();
  if (!["pending", "contacted", "responded", "converted"].includes(body.status)) {
    return new Response("Bad status", { status: 400 });
  }
  await db.update(leads).set({ status: body.status }).where(eq(leads.id, id));
  return Response.json({ ok: true });
}
