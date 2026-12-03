import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Property {
  id: string;
  title: string;
  badge: string;
  price: string;
  size: string; // CSS class for grid span, e.g. "md:col-span-2 md:row-span-2"
  gradient: string; // CSS class for background, e.g. "from-[#00d4ff]/20 to-[#12121a]"
  stars: number;
  imageUrl?: string;
}

interface PortfolioState {
  properties: Property[];
  setProperties: (properties: Property[]) => void;
}

const defaultProperties: Property[] = [
  { 
    id: "prop-1",
    title: "Executive Suite 101", 
    size: "md:col-span-2 md:row-span-2", 
    badge: "High Yield", 
    price: "4,500 EGP/night", 
    gradient: "from-[#00d4ff]/20 to-[#12121a]",
    stars: 5
  },
  { 
    id: "prop-2",
    title: "Boutique Studio 102", 
    size: "md:col-span-1 md:row-span-1", 
    badge: "Solo / Couple", 
    price: "2,800 EGP/night", 
    gradient: "from-[#b300ff]/20 to-[#12121a]",
    stars: 5
  },
  { 
    id: "prop-3",
    title: "Rooftop Penthouse", 
    size: "md:col-span-1 md:row-span-2", 
    badge: "Luxury", 
    price: "8,500 EGP/night", 
    gradient: "from-[#ffeb3b]/20 to-[#12121a]",
    stars: 5
  },
  { 
    id: "prop-4",
    title: "Garden Suite G01", 
    size: "md:col-span-1 md:row-span-1", 
    badge: "Standard", 
    price: "3,200 EGP/night", 
    gradient: "from-[#00ff88]/20 to-[#12121a]",
    stars: 5
  },
  { 
    id: "prop-5",
    title: "Family 2BR Suite 201", 
    size: "md:col-span-2 md:row-span-1", 
    badge: "Family", 
    price: "5,400 EGP/night", 
    gradient: "from-[#ff00ff]/20 to-[#12121a]",
    stars: 5
  },
];

export const usePortfolioStore = create<PortfolioState>()(
  persist(
    (set) => ({
      properties: defaultProperties,
      setProperties: (properties) => set({ properties }),
    }),
    {
      name: "bellvie-portfolio-storage",
      version: 2,
      migrate: (persistedState: any, version: number) => {
        if (version < 2) {
          return { properties: defaultProperties };
        }
        return persistedState as PortfolioState;
      },
    }
  )
);
