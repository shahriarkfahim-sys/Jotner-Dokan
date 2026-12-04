import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { content, Content, Lang } from './content';

export type { Lang };

interface LangCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  /** Copy for the active language. */
  c: Content;
}

const Ctx = createContext<LangCtx | null>(null);
const STORAGE_KEY = 'jd_lang';

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'bn';
    } catch {
      return 'bn';
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang === 'bn' ? 'bn' : 'en';
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* private mode or blocked storage: keep the in-memory choice */
    }
  };

  return (
    <Ctx.Provider value={{ lang, setLang, c: content[lang] as Content }}>
      {children}
    </Ctx.Provider>
  );
}

export function useLang() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useLang must be used inside LanguageProvider');
  return v;
}
