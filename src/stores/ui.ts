"use client";
import { create } from "zustand";

type UIState = {
  collapsed: boolean;
  toggle: () => void;
};

export const useUIStore = create<UIState>((set, get) => ({
  collapsed: false,
  toggle: () => set({ collapsed: !get().collapsed })
}));
