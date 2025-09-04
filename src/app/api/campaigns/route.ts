import { db } from "@/server/db";
import { campaigns } from "@/server/schema";
import { desc } from "drizzle-orm";

export async function GET() {
  const rows = await db.select().from(campaigns).orderBy(desc(campaigns.createdAt));
  return Response.json(rows);
}
