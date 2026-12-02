import type { CSSProperties, ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown } from "lucide-react";
import { SpeakButton } from "@/components/speak-button";
import { PageIntro, SiteShell } from "@/components/site-shell";
import { useCopy } from "@/lib/use-copy";
import { localizedTitle, type MessageKey } from "@/lib/messages";

export const Route = createFileRoute("/pricing")({
  head: localizedTitle("meta.pricing.title"),
  component: Pricing,
});

// One price table per product. Ids are message-key stems: `price.<plan>.*`, `addon.<addon>.*`.
const products = [
  {
    id: "rackfolio",
    plans: [
      { id: "house", featured: false, report: false },
      { id: "property", featured: true, report: true },
      { id: "group", featured: false, report: true },
    ],
    items: ["price.item.logo", "price.item.phones", "price.item.guest", "price.item.host"],
    fine: "page.pricing.fine",
    addons: ["property", "booking", "concierge", "whatsapp", "tables", "report"],
  },
  {
    id: "gastroly",
    plans: [
      { id: "gastroly.cafe", featured: false, report: false },
      { id: "gastroly.restaurant", featured: true, report: true },
      { id: "gastroly.busy", featured: false, report: true },
    ],
    items: ["price.gastroly.item.1", "price.gastroly.item.2", "price.gastroly.item.3", "price.item.host"],
    fine: "page.pricing.fineVenue",
    addons: ["gastroly.location", "gastroly.qr", "gastroly.report", "gastroly.weekly"],
  },
  {
    id: "bar",
    plans: [
      { id: "bar.counter", featured: false, report: false },
      { id: "bar.bar", featured: true, report: true },
      { id: "bar.busy", featured: false, report: true },
    ],
    items: ["price.bar.item.1", "price.bar.item.2", "price.bar.item.3", "price.item.host"],
    fine: "page.pricing.fineVenue",
    addons: ["bar.location", "bar.qr", "bar.report", "bar.weekly"],
  },
] as const;

// Ordered from the smallest job to the biggest: the bars above them climb in the same order.
const custom = ["tweak", "connect", "workflow", "feature"] as const;

const process = [1, 2, 3, 4] as const;

const breaks = ["fit", "phones", "guest", "host"] as const;

const key = (value: string) => value as MessageKey;

function SectionHead({ title, lede }: { title: string; lede: ReactNode }) {
  return (
    <>
      <h2 className="reveal max-w-3xl font-display text-3xl font-medium md:text-4xl">{title}</h2>
      <p className="reveal mt-3 max-w-2xl text-sm leading-relaxed text-muted md:text-base">{lede}</p>
    </>
  );
}

function Pricing() {
  const { t } = useCopy();

  return (
    <SiteShell>
      <PageIntro
        title={t("page.pricing.title")}
        lede={t("page.pricing.lede")}
      />

      {/* Index of the three tables: product, who it is for, and its entry price. */}
      <nav aria-label={t("nav.pricing")} className="mx-auto max-w-6xl px-5 md:px-8">
        <ol className="reveal-group grid gap-3 md:grid-cols-3 md:gap-4">
          {products.map((product) => (
            <li key={product.id}>
              <a
                href={`#${product.id}`}
                data-spotlight
                className="group flex h-full flex-col rounded-[1.25rem] bg-surface p-5 shadow-[0_0_0_1px_var(--color-border)] transition-shadow duration-300 hover:shadow-[0_0_0_1px_var(--color-accent)] focus-visible:shadow-[0_0_0_2px_var(--color-accent)] focus-visible:outline-none md:p-6"
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="font-display text-3xl font-medium leading-none md:text-4xl">
                    {t(key(`solutions.${product.id}.name`))}
                  </span>
                  <ArrowDown
                    aria-hidden="true"
                    className="size-4 shrink-0 text-subtle transition-transform duration-300 group-hover:translate-y-0.5 group-hover:text-accent"
                  />
                </span>
                <span className="mt-2 text-sm text-muted">{t(key(`page.pricing.for.${product.id}`))}</span>
                <span className="mt-6 border-t border-border pt-4 text-sm text-fg/80">
                  {t("page.pricing.from")}{" "}
                  <span className="font-display text-xl font-medium text-accent">
                    {t(key(`price.${product.plans[0].id}.amount`))}
                  </span>{" "}
                  {t("page.pricing.month")}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {/* 1. One table per product: its plans, then its add-ons as menu rows (name · dotted leader · price). */}
      {products.map((product) => (
      <section
        key={product.id}
        id={product.id}
        aria-labelledby={`${product.id}-title`}
        className="mx-auto max-w-6xl scroll-mt-24 px-5 pt-14 md:px-8 md:pt-20"
      >
        <div className="reveal flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-border pb-5">
          <h2 id={`${product.id}-title`} className="font-display text-4xl font-medium md:text-5xl">
            {t(key(`solutions.${product.id}.name`))}
          </h2>
          <p className="text-sm text-muted md:text-base">{t(key(`page.pricing.for.${product.id}`))}</p>
        </div>
        <div className="reveal-group mt-8 grid gap-4 md:grid-cols-3">
          {product.plans.map((plan) => (
            <article
              key={plan.id}
              data-spotlight
              className={`flex flex-col rounded-[1.5rem] bg-surface p-6 md:p-7 ${
                plan.featured ? "shadow-[0_0_0_1px_var(--color-accent)]" : ""
              }`}
            >
              <div>
                <h3 className="font-display text-3xl font-medium">
                  {t(key(`price.${plan.id}.name`))}
                </h3>
                {plan.featured ? (
                  <p className="mt-2 text-[11px] uppercase tracking-[0.16em] text-accent">
                    {t("page.pricing.recommended")}
                  </p>
                ) : (
                  <p className="mt-2 min-h-4" aria-hidden="true" />
                )}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {t(key(`price.${plan.id}.who`))}
              </p>
              <p className="mt-6 font-display text-5xl font-medium tracking-tight">
                {t(key(`price.${plan.id}.amount`))}
              </p>
              <p className="text-sm text-muted">{t("page.pricing.month")}</p>
              <p className="mt-2 text-sm text-fg/80">{t(key(`price.${plan.id}.year`))}</p>
              <ul className="mt-6 space-y-3 border-t border-border pt-5 text-sm leading-relaxed">
                {product.items.map((item) => (
                  <li key={item}>{t(item)}</li>
                ))}
                {plan.report && <li>{t("price.item.report")}</li>}
              </ul>
            </article>
          ))}
        </div>
        <p className="reveal mt-6 max-w-2xl text-sm leading-relaxed text-subtle">
          {t(product.fine)}
        </p>

        <div className="reveal mt-10 flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <h3 className="font-display text-2xl font-medium">{t("page.pricing.addTitle")}</h3>
          <p className="text-sm text-muted">{t("page.pricing.addLede")}</p>
        </div>
        <ul className="reveal-group mt-4 grid gap-x-12 md:grid-cols-2">
          {product.addons.map((id) => (
            <li key={id} className="border-t border-border py-5">
              <div className="flex items-baseline gap-3">
                <h4 className="font-display text-xl font-medium">{t(key(`addon.${id}.name`))}</h4>
                <span
                  aria-hidden="true"
                  className="min-w-6 flex-1 translate-y-[-0.25em] border-b border-dotted border-fg/25"
                />
                <p className="shrink-0 text-right text-sm font-medium tabular-nums text-accent">
                  {t(key(`addon.${id}.price`))}
                </p>
              </div>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                {t(key(`addon.${id}.body`))}
              </p>
            </li>
          ))}
        </ul>
      </section>
      ))}

      {/* 3. Custom work: a scale from the smallest job to the biggest, then how a change happens. */}
      <section className="mx-auto max-w-6xl px-5 pt-16 md:px-8 md:pt-24">
        <SectionHead
          title={t("page.pricing.customTitle")}
          lede={t("page.pricing.customLede")}
        />

        <div className="reveal mt-10 flex items-center gap-4 text-[11px] uppercase tracking-[0.16em] text-subtle">
          <span>{t("page.pricing.scaleSmall")}</span>
          <span
            aria-hidden="true"
            className="h-px flex-1 bg-[linear-gradient(to_right,var(--color-border),var(--color-accent))]"
          />
          <span className="text-accent">{t("page.pricing.scaleBig")}</span>
        </div>
        <ol className="reveal-group mt-8 grid gap-8 md:grid-cols-4 md:gap-6">
          {custom.map((id, i) => (
            <li key={id}>
              {/* Phones: bars grow in width. Desktop: they climb in height, a staircase across the row. */}
              <div aria-hidden="true" className="flex h-1.5 items-end md:h-16">
                <span
                  style={{ "--size": `${(i + 1) * 25}%`, opacity: 0.35 + i * 0.2 } as CSSProperties}
                  className="block h-full w-[var(--size)] rounded-full bg-accent md:h-[var(--size)] md:w-full md:rounded-md"
                />
              </div>
              <h3 className="mt-5 font-display text-xl font-medium">{t(key(`custom.${id}.name`))}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{t(key(`custom.${id}.body`))}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 rounded-[1.5rem] bg-surface p-6 md:mt-16 md:p-8">
          <h3 className="reveal font-display text-2xl font-medium md:text-3xl">
            {t("page.pricing.processKicker")}
          </h3>
          <ol className="reveal-group mt-6 grid gap-6 md:grid-cols-4">
            {process.map((n) => (
              <li key={n} className="border-t border-border-strong pt-4">
                <span className="text-[12px] tabular-nums text-accent">0{n}</span>
                <h4 className="mt-2 font-display text-xl font-medium">
                  {t(key(`page.pricing.process.${n}.title`))}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {t(key(`page.pricing.process.${n}.body`))}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. Why it costs what it costs, then one way to start. */}
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <h2 className="reveal font-display text-3xl font-medium md:text-4xl">
          {t("page.pricing.breakKicker")}
        </h2>
        <div className="reveal-group mt-8 grid gap-10 md:grid-cols-2">
          {breaks.map((id) => (
            <article key={id}>
              <h3 className="font-display text-2xl font-medium">
                {t(key(`price.break.${id}.title`))}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
                {t(key(`price.break.${id}.body`))}
              </p>
            </article>
          ))}
        </div>
        <SpeakButton className="mt-12" />
      </section>
    </SiteShell>
  );
}
