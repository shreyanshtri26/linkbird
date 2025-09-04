"use client";
import { create } from "zustand";

export type LeadFilters = {
  q: string;
  status: string[];
  campaignId?: string;
};

type FilterState = {
  leads: LeadFilters;
  setLeads: (patch: Partial<LeadFilters>) => void;
  clearLeads: () => void;
};

export const useFilterStore = create<FilterState>((set) => ({
  leads: { q: "", status: [] },
  setLeads: (patch) => set((s) => ({ leads: { ...s.leads, ...patch } })),
  clearLeads: () => set({ leads: { q: "", status: [] } })
}));
