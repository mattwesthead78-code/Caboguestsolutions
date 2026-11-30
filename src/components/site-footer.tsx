import { Link } from "@tanstack/react-router";
import { BrandLogo } from "@/components/brand-logo";
import { email, whatsapp } from "@/lib/content";
import { useCopy } from "@/lib/use-copy";

export function SiteFooter() {
  const { t, nav, company } = useCopy();

  return (
    <footer className="relative overflow-clip border-t border-border bg-bg/60">
      <div className="reveal-group mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-12 md:px-8">
        <div className="md:col-span-5">
          <BrandLogo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            {company.footer}
          </p>
        </div>
        <div className="md:col-span-3">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-subtle">
            {t("chrome.navigate")}
          </p>
          <ul className="mt-3 space-y-1">
            {nav.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="nav-link inline-block py-1 text-sm text-muted transition-colors after:bottom-0! hover:text-fg"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-4">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-subtle">
            {t("chrome.direct")}
          </p>
          <a
            href={whatsapp.href} target="_blank" rel="noopener noreferrer"
            className="nav-link mt-3 inline-block py-1 text-sm text-muted transition-colors hover:text-fg"
          >
            {whatsapp.phone}
          </a>
          <p className="mt-8 text-[11px] font-medium uppercase tracking-[0.18em] text-subtle">
            {t("chrome.email")}
          </p>
          <a
            href={`mailto:${email}`}
            className="nav-link mt-3 inline-block py-1 text-sm text-muted transition-colors hover:text-fg"
          >
            {email}
          </a>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl flex-col gap-2 border-t border-border px-5 py-5 text-[11px] uppercase tracking-[0.16em] text-subtle md:flex-row md:justify-between md:px-8">
        <span>{t("chrome.native")}</span>
        <Link to="/privacy" className="inline-flex min-h-7 w-fit items-center transition-colors hover:text-fg">
          {t("chrome.privacy")}
        </Link>
      </div>
      <div className="giant reveal mx-auto max-w-6xl px-5 md:px-8" aria-hidden="true">
        <p className="giant-mark">CaboGuestSolutions</p>
      </div>
    </footer>
  );
}
