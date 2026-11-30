import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { messages, type MessageKey } from "@/lib/messages";
import { cn } from "@/lib/utils";

export const locales = ["en", "es", "pt", "fr", "de", "zh"] as const;
export type Locale = (typeof locales)[number];

export const localeMeta: Record<
  Locale,
  { name: string; native: string; html: string }
> = {
  en: { name: "English", native: "English", html: "en" },
  es: { name: "Spanish", native: "Español", html: "es" },
  pt: { name: "Portuguese", native: "Português", html: "pt" },
  fr: { name: "French", native: "Français", html: "fr" },
  de: { name: "German", native: "Deutsch", html: "de" },
  zh: { name: "Chinese", native: "中文", html: "zh-CN" },
};

type I18nValue = {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: (key: MessageKey) => string;
};

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({
  initialLocale,
  children,
}: {
  initialLocale: Locale;
  children: ReactNode;
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  useEffect(() => {
    document.documentElement.lang = localeMeta[locale].html;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    // Read by the server on the next request, so the first paint is already in this language.
    document.cookie = `caboguest-locale=${next}; path=/; max-age=31536000; samesite=lax`;
  }, []);

  const t = useCallback(
    (key: MessageKey) => messages[locale][key] ?? messages.en[key] ?? key,
    [locale],
  );

  const value = useMemo(
    () => ({ locale, setLocale, t }),
    [locale, setLocale, t],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}

export function Flag({
  locale,
  className,
}: {
  locale: Locale;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 21 15"
      className={cn("shrink-0 overflow-hidden rounded-[2px]", className)}
      aria-hidden
    >
      {locale === "en" ? (
        <>
          <rect width="21" height="15" fill="#012169" />
          <path d="M0 0L21 15M21 0L0 15" stroke="#fff" strokeWidth="3" />
          <path d="M0 0L21 15M21 0L0 15" stroke="#C8102E" strokeWidth="1" />
          <path d="M10.5 0V15M0 7.5H21" stroke="#fff" strokeWidth="5" />
          <path d="M10.5 0V15M0 7.5H21" stroke="#C8102E" strokeWidth="3" />
        </>
      ) : null}
      {locale === "es" ? (
        <>
          <rect width="21" height="15" fill="#AA151B" />
          <rect y="3.75" width="21" height="7.5" fill="#F1BF00" />
          <rect x="4.6" y="5.6" width="2.6" height="3.4" rx="0.6" fill="#AA151B" />
        </>
      ) : null}
      {locale === "pt" ? (
        <>
          <rect width="21" height="15" fill="#DA291C" />
          <rect width="8.4" height="15" fill="#046A38" />
          <circle cx="8.4" cy="7.5" r="2.7" fill="#FFE900" />
          <rect x="7.3" y="6.1" width="2.2" height="2.6" rx="0.5" fill="#fff" stroke="#DA291C" strokeWidth="0.6" />
        </>
      ) : null}
      {locale === "fr" ? (
        <>
          <rect width="7" height="15" fill="#002395" />
          <rect x="7" width="7" height="15" fill="#fff" />
          <rect x="14" width="7" height="15" fill="#ED2939" />
        </>
      ) : null}
      {locale === "de" ? (
        <>
          <rect width="21" height="5" fill="#000" />
          <rect y="5" width="21" height="5" fill="#DD0000" />
          <rect y="10" width="21" height="5" fill="#FFCE00" />
        </>
      ) : null}
      {locale === "zh" ? (
        <>
          <rect width="21" height="15" fill="#DE2910" />
          <polygon
            points="4.2,3.2 4.9,5.4 2.8,4.1 5.6,4.1 3.5,5.4"
            fill="#FFDE00"
          />
        </>
      ) : null}
    </svg>
  );
}
