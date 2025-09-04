import { pgTable, uuid, varchar, integer, timestamp, pgEnum, boolean } from "drizzle-orm/pg-core";

export const campaignStatus = pgEnum("campaign_status", ["draft", "active", "paused", "completed"]);

export const campaigns = pgTable("campaigns", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: varchar("name", { length: 256 }).notNull(),
  status: campaignStatus("status").notNull().default("draft"),
  totalLeads: integer("total_leads").notNull().default(0),
  successLeads: integer("success_leads").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  archived: boolean("archived").notNull().default(false)
});
