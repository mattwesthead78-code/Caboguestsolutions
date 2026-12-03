import { SpeakButton } from "@/components/speak-button";
import { Download } from "lucide-react";
import { PageIntro, SiteShell } from "@/components/site-shell";
import { androidApk, whatsapp } from "@/lib/content";
import { useCopy } from "@/lib/use-copy";
import type { MessageKey } from "@/lib/messages";

// Each product's copy lives under `solutions.<id>.*`; each one has its own page.
const products = {
  gastroly: { id: "gastroly", screens: ["gastroly-register", "gastroly-kitchen"], features: 7 },
  bar: { id: "bar", screens: ["bar-tickets", "bar-menu"], features: 6 },
} as const;

const k = (value: string) => value as MessageKey;

function ProductPanel({ product }: { product: (typeof products)[keyof typeof products] }) {
  const { t } = useCopy();
  return (
    <section className="mx-auto max-w-6xl px-5 pb-16 md:px-8 md:pb-24">
      <div className="grid items-center gap-10 md:grid-cols-12 md:gap-12">
        <div className="reveal space-y-5 md:col-span-7">
          {product.screens.map((s, i) => (
            <figure key={s} className="hero-frame">
              <img
                src={`/images/portfolio/${s}.webp`}
                alt={t(k(`solutions.${product.id}.alt${i ? i + 1 : ""}`))}
                className="aspect-[16/10] w-full object-cover object-left-top"
              />
            </figure>
          ))}
        </div>
        <div className="reveal md:col-span-5">
          <ul className="border-t border-border">
            {[1, 2, 3].map((n) => (
              <li
                key={n}
                className="border-b border-border py-4 text-base leading-snug text-fg/85"
              >
                {t(k(`solutions.${product.id}.point.${n}`))}
              </li>
            ))}
          </ul>
          <SpeakButton className="mt-8" />
        </div>
      </div>

      <div className="mt-20 border-t border-border pt-14 md:mt-28">
        <h2 className="reveal font-display text-3xl font-medium tracking-tight md:text-4xl">
          {t("solutions.inside")}
        </h2>
        <ol className="reveal-group mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: product.features }, (_, i) => i + 1).map(
            (n) => (
              <li key={n} className="border-t border-accent pt-5">
                <span className="text-[12px] tabular-nums text-accent">
                  {String(n).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-display text-2xl font-medium">
                  {t(k(`solutions.${product.id}.f.${n}.title`))}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-fg/75">
                  {t(k(`solutions.${product.id}.f.${n}.text`))}
                </p>
              </li>
            ),
          )}
        </ol>
      </div>
    </section>
  );
}

export function ProductPage({ id }: { id: keyof typeof products }) {
  const { t, process: steps } = useCopy();
  const product = products[id];

  return (
    <SiteShell>
      <PageIntro
        title={t(k(`solutions.${product.id}.name`))}
        lede={t(k(`solutions.${product.id}.body`))}
      />
      <ProductPanel product={product} />

      {/* The guest app is a separate product: one compact band below the product. */}
      <section id="app" className="scroll-mt-8 border-t border-border">
        <div className="mx-auto max-w-6xl px-5 py-14 md:px-8">
          <div
            data-spotlight
            className="reveal grid gap-8 rounded-[1.75rem] bg-surface p-7 md:grid-cols-12 md:items-center md:p-10"
          >
            <div className="md:col-span-8">
              <h2 className="max-w-xl font-display text-2xl font-medium tracking-tight md:text-3xl">
                {t("page.app.title")}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
                {t("page.app.lede")}
              </p>
              <p className="mt-3 max-w-xl text-[13px] leading-relaxed text-subtle">
                {t("page.app.note")}
              </p>
            </div>
            <div className="flex flex-col items-start gap-3 md:col-span-4 md:items-end">
              <a
                href={androidApk.href}
                download={androidApk.fileName}
                data-magnetic
                className="btn-motion inline-flex min-h-12 items-center gap-2 rounded-full bg-fg px-5 text-sm font-medium text-bg hover:bg-accent hover:text-accent-fg"
              >
                <Download className="size-4" />
                {t("cta.download")}
              </a>
              <p className="text-[12px] uppercase tracking-[0.16em] text-subtle">
                {t("page.app.android")} · {t("page.app.version")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The close: the three steps the title promises, then one way to start — WhatsApp. */}
      <section className="border-t border-border bg-surface/40">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <h2 className="reveal font-display text-4xl font-medium tracking-tight md:text-5xl">
            {t("home.howTitle")}
          </h2>
          <ol className="reveal-group mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
            {steps.map((step) => (
              <li
                key={step.number}
                className="border-t border-border-strong pt-5"
              >
                <span className="text-[12px] tabular-nums text-accent">
                  {step.number}
                </span>
                <h3 className="mt-2 font-display text-2xl font-medium">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5">
            <SpeakButton href={whatsapp.href} />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
