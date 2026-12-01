import { Link } from "@tanstack/react-router";
import { BrandLogo } from "@/components/brand-logo";
import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import type { ReactNode } from "react";
import { email, socials, whatsapp } from "@/lib/content";
import { useCopy } from "@/lib/use-copy";

// lucide has no TikTok mark; this is the official one from Simple Icons (simple-icons@13.21.0).
const TikTok = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
  </svg>
);

const socialIcon: Record<(typeof socials)[number]["id"], ReactNode> = {
  youtube: <Youtube className="size-5" aria-hidden="true" />,
  instagram: <Instagram className="size-5" aria-hidden="true" />,
  tiktok: <TikTok className="size-[18px]" />,
  facebook: <Facebook className="size-5" aria-hidden="true" />,
  linkedin: <Linkedin className="size-5" aria-hidden="true" />,
};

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
          <ul className="mt-6 flex flex-wrap gap-2">
            {socials.map((s) => (
              <li key={s.id}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="grid size-11 place-items-center rounded-full text-muted shadow-[0_0_0_1px_var(--color-border)] transition-[color,box-shadow] duration-150 hover:text-fg hover:shadow-[0_0_0_1px_var(--color-border-strong)]"
                >
                  {socialIcon[s.id]}
                </a>
              </li>
            ))}
          </ul>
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
        <p className="giant-mark">CaboGuest Solutions</p>
      </div>
    </footer>
  );
}
