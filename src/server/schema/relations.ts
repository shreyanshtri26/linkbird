import { relations } from "drizzle-orm";
import { campaigns } from "./campaigns";
import { leads } from "./leads";

export const campaignsRelations = relations(campaigns, ({ many }) => ({
  leads: many(leads)
}));

export const leadsRelations = relations(leads, ({ one }) => ({
  campaign: one(campaigns, {
    fields: [leads.campaignId],
    references: [campaigns.id]
  })
}));
