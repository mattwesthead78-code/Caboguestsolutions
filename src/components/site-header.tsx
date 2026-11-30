import { useEffect, useState, type CSSProperties } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { SpeakButton } from "@/components/speak-button";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { LanguageSwitcher } from "@/components/language-switcher";
import { ThemeToggle } from "@/components/theme-toggle";
import { useCopy } from "@/lib/use-copy";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { t, nav } = useCopy();
  const [scrolled, setScrolled] = useState(false);

  // Frosted glass once the page has scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock the page behind the open mobile menu.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 border-b text-fg transition-[background-color,border-color] duration-300",
          scrolled
            ? "border-border bg-bg/70 backdrop-blur-xl backdrop-saturate-150"
            : "border-transparent",
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 transition-[padding] duration-300 md:gap-6 md:px-8",
            scrolled ? "py-3" : "py-5",
          )}
        >
          <BrandLogo onClick={() => setOpen(false)} />

          <nav className="hidden items-center gap-5 2xl:gap-7 lg:flex">
            {nav.map((item) => {
              const active =
                item.to === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  data-active={active || undefined}
                  className={cn(
                    "nav-link whitespace-nowrap text-[12px] font-medium uppercase tracking-[0.12em] transition-opacity duration-200",
                    active ? "opacity-100" : "opacity-85 hover:opacity-100",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-3">
            <LanguageSwitcher />
            <ThemeToggle />
            <SpeakButton compact className="hidden xl:inline-flex" />
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-full lg:hidden"
              aria-label={open ? t("chrome.menuClose") : t("chrome.menuOpen")}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Outside the header: its backdrop-filter would become this fixed panel's containing block. */}
      <div
        data-open={open || undefined}
        inert={!open}
        className="menu-panel fixed inset-0 z-50 flex flex-col bg-bg/95 px-6 pt-6 backdrop-blur-xl lg:hidden"
      >
        <div className="flex items-center justify-between gap-3">
          <BrandLogo onClick={() => setOpen(false)} />
          <div className="flex items-center gap-1">
            <LanguageSwitcher />
            <ThemeToggle />
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center"
              aria-label={t("chrome.menuClose")}
              onClick={() => setOpen(false)}
            >
              <X className="size-5" />
            </button>
          </div>
        </div>
        <nav className="mt-12 flex flex-col gap-6">
          {nav.map((item, i) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              style={{ "--i": i } as CSSProperties}
              className="font-display text-4xl font-medium tracking-tight"
            >
              {item.label}
            </Link>
          ))}
          <SpeakButton
            className="mt-4"
            style={{ "--i": nav.length } as CSSProperties}
            onClick={() => setOpen(false)}
          />
        </nav>
        <p className="mt-auto pb-10 text-sm text-muted">
          {t("company.eyebrow")}
        </p>
      </div>
    </>
  );
}
