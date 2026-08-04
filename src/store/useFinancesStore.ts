import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Transaction = {
  id: string;
  type: "Income" | "Expense";
  category: string;
  amount: number;
  date: string;
  status: "Paid" | "Cleared" | "Pending";
};

export type Budget = {
  category: string;
  planned: number;
};

interface FinancesState {
  transactions: Transaction[];
  budgets: Budget[];
  setTransactions: (transactions: Transaction[]) => void;
  setBudgets: (budgets: Budget[]) => void;
}

export const useFinancesStore = create<FinancesState>()(
  persist(
    (set) => ({
      transactions: [],
      budgets: [
        { category: "Scouting & Transport", planned: 5000 },
        { category: "Legal Fees", planned: 20000 },
        { category: "Contractor Deposit", planned: 50000 },
        { category: "Furniture", planned: 100000 },
      ],
      setTransactions: (transactions) => set({ transactions }),
      setBudgets: (budgets) => set({ budgets }),
    }),
    {
      name: "bellvie-finances-storage",
    }
  )
);
