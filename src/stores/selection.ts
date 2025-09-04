"use client";
import { create } from "zustand";

type SelectionState = {
  selectedLeadIds: string[];
  setSelected: (ids: string[]) => void;
  clear: () => void;
};

export const useSelectionStore = create<SelectionState>((set) => ({
  selectedLeadIds: [],
  setSelected: (ids) => set({ selectedLeadIds: ids }),
  clear: () => set({ selectedLeadIds: [] })
}));
