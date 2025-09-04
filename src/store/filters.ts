import { create } from 'zustand';

type LeadStatus = 'pending' | 'contacted' | 'responded' | 'converted';

interface FiltersState {
  leads: {
    q: string;
    status: LeadStatus[];
  };
  setLeads: (filters: Partial<FiltersState['leads']>) => void;
  clearLeads: () => void;
}

export const useFilterStore = create<FiltersState>((set) => ({
  leads: {
    q: '',
    status: [],
  },
  setLeads: (filters) =>
    set((state) => ({
      leads: { ...state.leads, ...filters },
    })),
  clearLeads: () =>
    set({
      leads: {
        q: '',
        status: [],
      },
    }),
}));