import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

export type Lang = 'bn' | 'en';

const dict = {
  nav_shop: { bn: 'দোকান', en: 'Shop' },
  nav_stories: { bn: 'গল্প', en: 'Stories' },
  nav_artisans: { bn: 'শিল্পীদের গল্প', en: 'Artisan Stories' },
  nav_our_story: { bn: 'আমাদের গল্প', en: 'Our Story' },
  nav_why: { bn: 'কেন যত্নের দোকান', en: 'Why Jotner Dokan' },
  nav_sign_in: { bn: 'সাইন ইন', en: 'Sign In' },
  hero_badge: { bn: 'প্রতিবন্ধী শিল্পীদের হাতে তৈরি', en: 'Handmade by artisans with disabilities' },
  hero_title_1: { bn: 'প্রতিটি কেনাকাটায়', en: 'Empowerment' },
  hero_title_2: { bn: 'ক্ষমতায়ন', en: 'in every purchase' },
  hero_body: {
    bn: 'যত্নের দোকান বাংলাদেশের প্রতিবন্ধী শিল্পীদের তৈরি হোম ডেকোর ও দৈনন্দিন ব্যবহারের পণ্য বাজারে আনে। আপনার প্রতিটি কেনাকাটা তাঁদের আয় ও আত্মনির্ভরতার পথ খুলে দেয়।',
    en: 'Jotner Dokan brings home décor and everyday products made by artisans with disabilities in Bangladesh to the market. Every purchase opens a path to their income and independence.',
  },
  hero_cta_shop: { bn: 'পণ্য দেখুন', en: 'Shop the collection' },
  hero_cta_story: { bn: 'শিল্পীদের গল্প', en: 'Meet the artisans' },
  footer_tagline: {
    bn: 'প্রতিবন্ধী মানুষদের জন্য অর্থনৈতিক সুযোগ, হোম ডেকোর ও দৈনন্দিন পণ্যের মাধ্যমে।',
    en: 'Economic opportunity for persons with disabilities, through home décor and everyday products.',
  },
  footer_shop_head: { bn: 'দোকান', en: 'Marketplace' },
  footer_community_head: { bn: 'সম্প্রদায়', en: 'Community' },
  footer_connect_head: { bn: 'আমাদের সঙ্গে থাকুন', en: 'Follow our journey' },
  lang_toggle: { bn: 'English', en: 'বাংলা' },
} as const;

export type TKey = keyof typeof dict;

interface LangCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (k: TKey) => string;
}

const Ctx = createContext<LangCtx | null>(null);
const STORAGE_KEY = 'jd_lang';

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === 'en' ? 'en' : 'bn';
    } catch {
      return 'bn';
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* storage unavailable: keep in-memory choice */
    }
  };

  const t = (k: TKey) => dict[k][lang];

  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}

export function useLang() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useLang must be used inside LanguageProvider');
  return v;
}
