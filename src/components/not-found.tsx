import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageIntro, SiteShell } from "@/components/site-shell";
import { useCopy } from "@/lib/use-copy";

export function NotFound() {
  const { t } = useCopy();
  return (
    <SiteShell>
      <PageIntro title={t("chrome.notFound")} lede={t("chrome.notFoundLede")} />
      <div className="mx-auto max-w-6xl px-5 pb-24 md:px-8">
        <Link to="/" className="link-arrow inline-flex items-center gap-2 text-sm text-fg">
          {t("nav.home")} <ArrowRight className="size-4" />
        </Link>
      </div>
    </SiteShell>
  );
}
