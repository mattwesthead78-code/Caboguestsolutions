import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { I18nProvider, localeMeta } from "@/lib/i18n";
import { getInitialLocale } from "@/lib/locale";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { themeInitScript } from "@/components/theme-toggle";
import { Pointer } from "@/components/pointer";
import appCss from "../styles.css?url";

const APP_NAME = "CaboGuest Solutions";
const APP_DESC =
  "RackFolio and guest apps for Hotels, Restaurants, Villas, Bars and Cafés. Subscription software, hosted for speed, cut to each house.";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      { name: "description", content: APP_DESC },
      { name: "theme-color", content: "#032736" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
      // Fonts are self-hosted (see styles.css) so no visitor request reaches Google.
      ...["outfit-latin", "cormorant-latin"].map((f) => ({
        rel: "preload",
        href: `/fonts/${f}.woff2`,
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous" as const,
      })),
    ],
  }),
  loader: () => getInitialLocale(),
  component: Root,
});

// Runs before first paint: the logo intro plays once per browser session, then the flag clears.
// The flag outlives the last delayed rise-in (3.3s); clearing it sooner snaps those to their end.
const introScript = `(function(){try{if(!sessionStorage.getItem("cgs-seen")){document.documentElement.dataset.intro="";sessionStorage.setItem("cgs-seen","1");setTimeout(function(){delete document.documentElement.dataset.intro},4000)}}catch(e){}})()`;

function Root() {
  const locale = Route.useLoaderData();
  return (
    <html lang={localeMeta[locale].html} className="antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <HeadContent />
      </head>
      <body className="text-fg">
        <PreviewHostBridge />
        <Pointer />
        <div className="intro" aria-hidden="true">
          <div className="intro-mark flex items-center gap-3">
            <img src="/images/logo-icon.png" alt="" className="size-14 rounded-lg" />
            <span className="font-display text-4xl font-medium tracking-tight md:text-5xl">
              CaboGuest
            </span>
          </div>
        </div>
        <AuthProvider>
          <I18nProvider initialLocale={locale}>
            <Outlet />
          </I18nProvider>
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  );
}
