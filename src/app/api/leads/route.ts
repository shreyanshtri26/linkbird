import { db } from "@/server/db";
import { leads, campaigns } from "@/server/schema";
import { and, ilike, eq, gt } from "drizzle-orm";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const q = url.searchParams.get("q")?.trim();
  const statuses = url.searchParams.getAll("status");
  const campaignId = url.searchParams.get("campaignId");
  const cursor = url.searchParams.get("cursor"); // ISO timestamp + id or just id

  const limit = 30;

  const where = and(
    q ? ilike(leads.name, `%${q}%`) : undefined,
    statuses.length ? (leads.status as any).in(statuses) : undefined,
    campaignId ? eq(leads.campaignId, campaignId) : undefined,
    cursor ? gt(leads.createdAt, new Date(cursor)) : undefined
  );

  const items = await db
    .select({
      id: leads.id,
      name: leads.name,
      email: leads.email,
      company: leads.company,
      campaignName: campaigns.name,
      status: leads.status,
      lastContactAt: leads.lastContactAt,
      createdAt: leads.createdAt
    })
    .from(leads)
    .leftJoin(campaigns, eq(leads.campaignId, campaigns.id))
    .where(where as any)
    .orderBy(leads.createdAt)
    .limit(limit);

  const nextCursor = items.length === limit ? items[items.length - 1].createdAt?.toISOString() : undefined;

  return Response.json({ items: items.map((i) => ({ ...i })), nextCursor });
}
