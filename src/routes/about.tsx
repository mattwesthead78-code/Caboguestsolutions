import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro, SiteShell } from "@/components/site-shell";
import { whatsapp } from "@/lib/content";
import { localizedTitle } from "@/lib/messages";
import { useCopy } from "@/lib/use-copy";

export const Route = createFileRoute("/about")({
  head: localizedTitle("meta.about.title"),
  component: About,
});

function About() {
  const { t, company, process } = useCopy();

  return (
    <SiteShell>
      <PageIntro
        title={t("page.about.title")}
        lede={t("page.about.lede")}
      />

      <section className="mx-auto max-w-6xl px-5 pb-8 md:px-8">
        <div className="reveal zoom-media rounded-[1.75rem]">
          <img
            src="/images/hero.webp"
            alt={t("alt.about")}
            className="img-frame h-[260px] w-full object-cover md:h-[400px]"
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <h2 className="reveal font-display text-3xl font-medium tracking-tight md:col-span-4 md:text-4xl">
            {company.slogan}
          </h2>
          <p className="reveal max-w-[38rem] text-base leading-relaxed text-muted md:col-span-8 md:text-lg">
            {company.engineering} {t("page.about.close")}
          </p>
        </div>
      </section>

      <section className="border-y border-border">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8">
          <h2 className="reveal font-display text-3xl font-medium tracking-tight md:text-4xl">
            {t("page.about.team")}
          </h2>
          <article
            data-spotlight
            className="reveal mt-8 grid gap-6 rounded-[1.5rem] bg-surface p-7 md:grid-cols-12 md:gap-10 md:p-10"
          >
            <h3 className="font-display text-2xl font-medium tracking-tight md:col-span-5 md:text-3xl">
              {t("team.title")}
            </h3>
            <div className="md:col-span-7">
              <p className="text-base leading-relaxed text-muted">{t("team.body")}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link
                  to="/contact"
                  data-magnetic
                  className="btn-motion inline-flex min-h-11 items-center rounded-full bg-fg px-5 text-sm font-medium text-bg hover:bg-accent hover:text-accent-fg"
                >
                  {t("cta.talk")}
                </Link>
                <a
                  href={whatsapp.href} target="_blank" rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-sm text-fg underline decoration-border underline-offset-4 hover:decoration-fg"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8">
        <h2 className="reveal font-display text-3xl font-medium tracking-tight md:text-4xl">
          {t("page.about.approach")}
        </h2>
        <div className="reveal-group mt-8 grid gap-10 md:grid-cols-3">
          {process.map((step) => (
            <article key={step.number}>
              <p className="text-[12px] tabular-nums text-subtle">{step.number}</p>
              <h3 className="mt-3 font-display text-2xl font-medium">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{step.body}</p>
            </article>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
