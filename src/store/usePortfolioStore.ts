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
    title: "Premium Flat A", 
    size: "md:col-span-2 md:row-span-2", 
    badge: "High Yield", 
    price: "$150/night", 
    gradient: "from-[#00d4ff]/20 to-[#12121a]",
    stars: 5
  },
  { 
    id: "prop-2",
    title: "Studio B", 
    size: "md:col-span-1 md:row-span-1", 
    badge: "Budget", 
    price: "$80/night", 
    gradient: "from-[#b300ff]/20 to-[#12121a]",
    stars: 5
  },
  { 
    id: "prop-3",
    title: "Penthouse", 
    size: "md:col-span-1 md:row-span-2", 
    badge: "Luxury", 
    price: "$300/night", 
    gradient: "from-[#ffeb3b]/20 to-[#12121a]",
    stars: 5
  },
  { 
    id: "prop-4",
    title: "Flat C", 
    size: "md:col-span-1 md:row-span-1", 
    badge: "Standard", 
    price: "$100/night", 
    gradient: "from-[#00ff88]/20 to-[#12121a]",
    stars: 5
  },
  { 
    id: "prop-5",
    title: "Flat D", 
    size: "md:col-span-2 md:row-span-1", 
    badge: "Family", 
    price: "$180/night", 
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
    }
  )
);
