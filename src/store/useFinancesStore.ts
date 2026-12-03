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

export type ProjectArea = "sheikh-zayed" | "october-gardens" | "new-october";

export interface AreaForecast {
  id: ProjectArea;
  nameEn: string;
  nameAr: string;
  landPricePerSqm: string;
  targetAdrEgp: string;
  notes: string;
  budgets: Budget[];
}

export const AREA_FORECASTS: Record<ProjectArea, AreaForecast> = {
  "sheikh-zayed": {
    id: "sheikh-zayed",
    nameEn: "Sheikh Zayed / New Zayed",
    nameAr: "الشيخ زايد / زايد الجديدة",
    landPricePerSqm: "11k–15k EGP/m² (New Zayed) | 25k–50k+ (Old Zayed)",
    targetAdrEgp: "3,500–6,000 EGP/night",
    notes: "Highest GCC/expat ADR; New Zayed resale plots 6.5M–10M EGP (500 m²).",
    budgets: [
      { category: "Land Acquisition (أرض الشيخ زايد)", planned: 10000000 },
      { category: "Legal, NUCA & Permits (التراخيص والشهر العقاري)", planned: 650000 },
      { category: "Excavation & Concrete (الحفر والهيكل الخرساني)", planned: 4500000 },
      { category: "Masonry & MEP Rough-ins (المباني والتأسيسات)", planned: 1800000 },
      { category: "Finishing & Facade (التشطيبات والواجهة)", planned: 4800000 },
      { category: "Hotel Furniture & Smart Setup (الفرش الفندقي)", planned: 2200000 },
      { category: "Marketing & Launch Ops (التسويق والتشغيل)", planned: 250000 },
    ],
  },
  "october-gardens": {
    id: "october-gardens",
    nameEn: "October Gardens",
    nameAr: "حدائق أكتوبر",
    landPricePerSqm: "11k–15k EGP/m² (Free Market) | ~5.5k (Maskan)",
    targetAdrEgp: "2,200–3,800 EGP/night",
    notes: "Strong value near Fayoum Rd, Zewail City & Pyramids/GEM tourism.",
    budgets: [
      { category: "Land Acquisition (أرض حدائق أكتوبر)", planned: 6500000 },
      { category: "Legal, NUCA & Permits (التراخيص والشهر العقاري)", planned: 550000 },
      { category: "Excavation & Concrete (الحفر والهيكل الخرساني)", planned: 4500000 },
      { category: "Masonry & MEP Rough-ins (المباني والتأسيسات)", planned: 1800000 },
      { category: "Finishing & Facade (التشطيبات والواجهة)", planned: 4500000 },
      { category: "Hotel Furniture & Smart Setup (الفرش الفندقي)", planned: 2100000 },
      { category: "Marketing & Launch Ops (التسويق والتشغيل)", planned: 250000 },
    ],
  },
  "new-october": {
    id: "new-october",
    nameEn: "New October",
    nameAr: "أكتوبر الجديدة",
    landPricePerSqm: "10k–16k EGP/m² (Beit El Watan/Uptown) | 22k–25k (Commercial)",
    targetAdrEgp: "2,000–3,500 EGP/night",
    notes: "Emerging West Cairo growth corridor near Sphinx Airport & North Airport.",
    budgets: [
      { category: "Land Acquisition (أرض أكتوبر الجديدة)", planned: 6200000 },
      { category: "Legal, NUCA & Permits (التراخيص والشهر العقاري)", planned: 540000 },
      { category: "Excavation & Concrete (الحفر والهيكل الخرساني)", planned: 4500000 },
      { category: "Masonry & MEP Rough-ins (المباني والتأسيسات)", planned: 1800000 },
      { category: "Finishing & Facade (التشطيبات والواجهة)", planned: 4500000 },
      { category: "Hotel Furniture & Smart Setup (الفرش الفندقي)", planned: 2100000 },
      { category: "Marketing & Launch Ops (التسويق والتشغيل)", planned: 250000 },
    ],
  },
};

export const DEFAULT_EGYPT_BUDGETS: Budget[] = AREA_FORECASTS["sheikh-zayed"].budgets;

interface FinancesState {
  selectedArea: ProjectArea;
  transactions: Transaction[];
  budgets: Budget[];
  setSelectedArea: (area: ProjectArea) => void;
  setTransactions: (transactions: Transaction[]) => void;
  setBudgets: (budgets: Budget[]) => void;
}

export const useFinancesStore = create<FinancesState>()(
  persist(
    (set) => ({
      selectedArea: "sheikh-zayed",
      transactions: [],
      budgets: DEFAULT_EGYPT_BUDGETS,
      setSelectedArea: (area) =>
        set({
          selectedArea: area,
          budgets: AREA_FORECASTS[area].budgets,
        }),
      setTransactions: (transactions) => set({ transactions }),
      setBudgets: (budgets) => set({ budgets }),
    }),
    {
      name: "bellvie-finances-storage",
      version: 3,
      migrate: (persistedState: any, version: number) => {
        if (version < 3) {
          const area: ProjectArea = persistedState?.selectedArea || "sheikh-zayed";
          return {
            ...(persistedState || {}),
            selectedArea: area,
            budgets: AREA_FORECASTS[area]?.budgets || DEFAULT_EGYPT_BUDGETS,
          };
        }
        return persistedState as FinancesState;
      },
    }
  )
);
