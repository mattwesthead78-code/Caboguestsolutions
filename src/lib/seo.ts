const SITE = "https://www.caboguestsolutions.com";

const ogLocale: Record<string, string> = {
  en: "en_GB",
  es: "es",
  pt: "pt_BR",
  fr: "fr_FR",
  de: "de_DE",
  zh: "zh_CN",
};

export function pageSeo(opts: {
  title: string;
  description: string;
  path: string;
  locale?: string;
}) {
  const url = `${SITE}${opts.path === "/" ? "/" : opts.path}`;
  const image = `${SITE}/og.jpg`;
  const locale = ogLocale[opts.locale ?? "en"] ?? "en_GB";
  return {
    meta: [
      { title: opts.title },
      { name: "description", content: opts.description },
      { name: "robots", content: "index, follow" },
      { name: "author", content: "Cabo Guest Solutions" },
      { property: "og:title", content: opts.title },
      { property: "og:description", content: opts.description },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Cabo Guest Solutions" },
      { property: "og:locale", content: locale },
      { property: "og:image", content: image },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: opts.title },
      { name: "twitter:description", content: opts.description },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
