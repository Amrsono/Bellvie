import { useLanguageStore } from '@/store/useLanguageStore';
import { translations } from '@/i18n/translations';

export const useTranslation = () => {
  const lang = useLanguageStore((state) => state.lang);
  const t = translations[lang];

  return { t, lang };
};
