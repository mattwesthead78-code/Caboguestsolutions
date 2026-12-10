import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro, SiteShell } from "@/components/site-shell";
import { email, whatsapp } from "@/lib/content";
import { localizedSeo } from "@/lib/messages";
import { useCopy } from "@/lib/use-copy";

export const Route = createFileRoute("/about")({
  head: localizedSeo("meta.about.title", "meta.about.description", "/about"),
  component: About,
});

function About() {
  const { t } = useCopy();

  return (
    <SiteShell>
      <PageIntro title={t("page.about.title")} lede={t("page.about.lede")} />

      <section className="mx-auto max-w-6xl px-5 pb-8 md:px-8">
        <div className="reveal zoom-media rounded-[1.75rem]">
          <img
            src="/images/hero.webp"
            alt={t("alt.about")}
            className="img-frame h-[260px] w-full object-cover md:h-[400px]"
          />
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-10 md:px-8">
        <p className="reveal text-base leading-relaxed text-muted md:text-lg">
          {t("page.about.origin")}
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-6 md:px-8">
        <h2 className="reveal font-display text-3xl font-medium tracking-tight md:text-4xl">
          {t("page.about.products")}
        </h2>
        <div className="mt-6 space-y-5 text-base leading-relaxed text-muted">
          <p>{t("page.about.rackfolio")}</p>
          <p>{t("page.about.gastroly")}</p>
          <p>{t("page.about.barfect")}</p>
          <p>{t("page.about.guest")}</p>
          <p>{t("page.about.separate")}</p>
          <p>{t("page.about.languages")}</p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-10 md:px-8">
        <h2 className="reveal font-display text-3xl font-medium tracking-tight md:text-4xl">
          {t("page.about.how")}
        </h2>
        <p className="mt-6 text-base leading-relaxed text-muted">{t("page.about.howBody")}</p>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-10 pb-16 md:px-8">
        <h2 className="reveal font-display text-3xl font-medium tracking-tight md:text-4xl">
          {t("page.about.talk")}
        </h2>
        <p className="mt-6 text-base leading-relaxed text-muted">{t("page.about.talkBody")}</p>
        <div className="mt-6 flex flex-col gap-3 text-sm">
          <a
            href="https://www.caboguestsolutions.com"
            className="text-fg underline decoration-border underline-offset-4 hover:decoration-fg"
          >
            www.caboguestsolutions.com
          </a>
          <a
            href={`mailto:${email}`}
            className="text-fg underline decoration-border underline-offset-4 hover:decoration-fg"
          >
            {email}
          </a>
          <a
            href={whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-fg underline decoration-border underline-offset-4 hover:decoration-fg"
          >
            WhatsApp
          </a>
          <Link
            to="/contact"
            className="text-fg underline decoration-border underline-offset-4 hover:decoration-fg"
          >
            {t("cta.talk")}
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
