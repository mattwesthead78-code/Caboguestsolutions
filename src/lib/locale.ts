import { createIsomorphicFn } from "@tanstack/react-start";
import { locales, type Locale } from "@/lib/i18n";

export const LOCALE_COOKIE = "caboguest-locale";

function isLocale(value: string | undefined): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

/** First supported language in an Accept-Language style list, by q-weight. */
export function pickLocale(acceptLanguage: string | undefined): Locale {
  const ranked = (acceptLanguage ?? "")
    .split(",")
    .map((part, i) => {
      const [tag, ...params] = part.trim().toLowerCase().split(";");
      const q = Number(params.find((p) => p.trim().startsWith("q="))?.split("=")[1] ?? 1);
      return { base: tag.split("-")[0], q: Number.isNaN(q) ? 0 : q, i };
    })
    .filter((l) => l.base && l.q > 0)
    .sort((a, b) => b.q - a.q || a.i - b.i);
  return ranked.map((l) => l.base).find(isLocale) ?? "en";
}

/** Saved choice from the language menu wins; otherwise the browser's languages. */
export const getInitialLocale = createIsomorphicFn()
  .server(async (): Promise<Locale> => {
    const { getCookie, getRequestHeader } = await import("@tanstack/react-start/server");
    const saved = getCookie(LOCALE_COOKIE);
    return isLocale(saved) ? saved : pickLocale(getRequestHeader("accept-language"));
  })
  .client(async (): Promise<Locale> => {
    const saved = document.cookie.match(/(?:^|; )caboguest-locale=([^;]*)/)?.[1];
    return isLocale(saved) ? saved : pickLocale(navigator.languages.join(","));
  });
