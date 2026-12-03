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

export const DEFAULT_EGYPT_BUDGETS: Budget[] = [
  { category: "Land Acquisition (أرض الشيخ زايد)", planned: 10000000 },
  { category: "Legal, NUCA & Permits (التراخيص والشهر العقاري)", planned: 650000 },
  { category: "Excavation & Concrete (الحفر والهيكل الخرساني)", planned: 4500000 },
  { category: "Masonry & MEP Rough-ins (المباني والتأسيسات)", planned: 1800000 },
  { category: "Finishing & Facade (التشطيبات والواجهة)", planned: 3200000 },
  { category: "Hotel Furniture & Smart Setup (الفرش الفندقي)", planned: 2100000 },
  { category: "Marketing & Launch Ops (التسويق والتشغيل)", planned: 250000 },
];

export const useFinancesStore = create<FinancesState>()(
  persist(
    (set) => ({
      transactions: [],
      budgets: DEFAULT_EGYPT_BUDGETS,
      setTransactions: (transactions) => set({ transactions }),
      setBudgets: (budgets) => set({ budgets }),
    }),
    {
      name: "bellvie-finances-storage",
      version: 2,
      migrate: (persistedState: any, version: number) => {
        if (version < 2) {
          return {
            ...(persistedState || {}),
            budgets: DEFAULT_EGYPT_BUDGETS,
          };
        }
        return persistedState as FinancesState;
      },
    }
  )
);
