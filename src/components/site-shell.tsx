import type { CSSProperties, ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { useCopy } from "@/lib/use-copy";
import { cn } from "@/lib/utils";

export function SiteShell({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const { t } = useCopy();
  return (
    <div className={cn("min-h-screen text-fg", className)}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-fg focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-bg"
      >
        {t("chrome.skip")}
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}

export function PageIntro({
  title,
  lede,
  above,
}: {
  title: string;
  lede: string;
  above?: ReactNode;
}) {
  return (
    <section className="relative isolate">
      <div className="mesh" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="mx-auto max-w-6xl px-5 pb-12 pt-32 md:px-8 md:pb-16 md:pt-40">
        {above}
        <h1
          className="rise-in max-w-3xl font-display text-5xl font-medium tracking-tight md:text-7xl"
          style={{ "--i": 1 } as CSSProperties}
        >
          {title}
        </h1>
        <p
          className="rise-in mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg"
          style={{ "--i": 2 } as CSSProperties}
        >
          {lede}
        </p>
      </div>
    </section>
  );
}

/** Section heading, revealed on scroll. */
export function Title({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={cn(
        "reveal max-w-3xl font-display text-[2.5rem] leading-[1] font-medium tracking-tight md:text-6xl",
        className,
      )}
    >
      {children}
    </h2>
  );
}
