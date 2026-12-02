import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle } from "lucide-react";
import { type BusinessId, InquiryForm, isBusinessId } from "@/components/inquiry-form";
import { PageIntro, SiteShell } from "@/components/site-shell";
import { lines } from "@/lib/content";
import { localizedTitle } from "@/lib/messages";
import { useCopy } from "@/lib/use-copy";

export const Route = createFileRoute("/contact")({
  head: localizedTitle("meta.contact.title"),
  validateSearch: (search: Record<string, unknown>): { type?: BusinessId } =>
    isBusinessId(search.type) ? { type: search.type } : {},
  component: Contact,
});

const steps = [1, 2, 3] as const;

function Contact() {
  const { t } = useCopy();
  const { type } = Route.useSearch();

  return (
    <SiteShell>
      <PageIntro
        title={t("page.contact.title")}
        lede={t("page.contact.lede")}
      />

      <section className="mx-auto max-w-6xl px-5 pb-20 md:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="reveal lg:col-span-7">
            <InquiryForm key={type} business={type} />
          </div>

          <aside className="reveal-group space-y-6 self-start lg:sticky lg:top-28 lg:col-span-5">
            <div data-spotlight className="rounded-[1.75rem] bg-surface p-6 md:p-8">
              <h2 className="font-display text-3xl font-medium tracking-tight">
                {t("team.title")}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{t("team.body")}</p>
              <p className="mt-5 flex items-center gap-2.5 text-sm text-fg">
                <span className="pulse-dot shrink-0" aria-hidden="true" />
                {t("page.contact.replies")}
              </p>
              <p className="mt-5 border-t border-border pt-5 text-sm text-muted">
                {t("contact.direct")}
              </p>
              <ul className="mt-3 space-y-2.5">
                {lines.map((line) => (
                  <li key={line.id}>
                    <a
                      href={line.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex min-h-16 items-center gap-4 rounded-2xl bg-bg/40 px-4 py-3 shadow-[0_0_0_1px_var(--color-border)] transition-[background-color,box-shadow] duration-150 hover:bg-raised hover:shadow-[0_0_0_1px_var(--color-accent)]"
                    >
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                        <MessageCircle className="size-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-medium text-fg">
                          {t(`contact.role.${line.id}`)}
                        </span>
                        <span className="block text-sm tabular-nums text-muted">
                          WhatsApp
                        </span>
                      </span>
                      <ArrowRight
                        className="ml-auto size-4 shrink-0 text-subtle transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-accent"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[1.75rem] p-6 shadow-[0_0_0_1px_var(--color-border)] md:p-8">
              <h2 className="font-display text-2xl font-medium tracking-tight">
                {t("contact.next.title")}
              </h2>
              <ol className="mt-5 space-y-5">
                {steps.map((n) => (
                  <li key={n} className="grid grid-cols-[2rem_1fr] gap-x-3">
                    <span className="pt-1.5 text-[12px] tabular-nums text-subtle" aria-hidden="true">
                      0{n}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-medium">
                        {t(`contact.next.${n}.title`)}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        {t(`contact.next.${n}.body`)}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 px-2 text-sm">
              <span className="text-muted">{t("contact.look")}</span>
              <Link
                to="/pricing"
                className="link-arrow inline-flex min-h-11 items-center gap-2 font-medium text-accent"
              >
                {t("cta.prices")} <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/demo"
                className="link-arrow inline-flex min-h-11 items-center gap-2 font-medium text-accent"
              >
                {t("home.watch")} <ArrowRight className="size-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </SiteShell>
  );
}
