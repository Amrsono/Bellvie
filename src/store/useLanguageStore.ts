import { create } from 'zustand';

type LanguageState = {
  lang: 'en' | 'ar';
  toggleLanguage: () => void;
  setLanguage: (lang: 'en' | 'ar') => void;
};

export const useLanguageStore = create<LanguageState>((set) => ({
  lang: 'en',
  toggleLanguage: () => set((state) => ({ lang: state.lang === 'en' ? 'ar' : 'en' })),
  setLanguage: (lang) => set({ lang }),
}));
