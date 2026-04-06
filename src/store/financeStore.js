import { create } from 'zustand';
import transactionsData from '../data/transactions.json';

const getInitialRole = () => {
  // Default to Viewer; can be toggled in UI
  return 'Viewer';
};

export const useFinanceStore = create((set, get) => ({
  transactions: transactionsData,
  role: getInitialRole(),
  filter: {
    search: '',
    type: 'All',
    category: 'All',
  },
  setRole: (role) => set({ role }),
  addTransaction: (transaction) => {
    if (get().role !== 'Admin') return;
    set((state) => ({
      transactions: [
        ...state.transactions,
        { ...transaction, id: Date.now() },
      ],
    }));
  },
  setFilter: (filter) => set((state) => ({ filter: { ...state.filter, ...filter } })),
}));
