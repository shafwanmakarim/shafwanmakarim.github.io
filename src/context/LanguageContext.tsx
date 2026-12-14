import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  PORTFOLIO_TRANSLATIONS,
  type PortfolioCopy,
} from '../data/translations';
import {
  LOCALE_STORAGE_KEY,
  getLocaleDirection,
  resolveInitialLocale,
  type Locale,
  type TextDirection,
} from '../utils/i18n';

interface LanguageContextValue {
  locale: Locale;
  dir: TextDirection;
  setLocale: (locale: Locale) => void;
  copy: PortfolioCopy;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    if (typeof window === 'undefined') {
      return 'id';
    }
    try {
      const urlParam = new URLSearchParams(window.location.search).get('lang');
      const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
      return resolveInitialLocale(stored, urlParam);
    } catch {
      return 'id';
    }
  });

  const dir = getLocaleDirection(locale);
  const copy = PORTFOLIO_TRANSLATIONS[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
    document.title = copy.documentTitle;

    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // Abaikan jika storage dibatasi di lingkungan sandbox/private mode
    }
  }, [locale, dir, copy.documentTitle]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      dir,
      setLocale: setLocaleState,
      copy,
    }),
    [locale, dir, copy]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
