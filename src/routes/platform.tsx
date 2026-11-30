import { createFileRoute, Link } from "@tanstack/react-router";
import { SpeakButton } from "@/components/speak-button";
import { Download, Play } from "lucide-react";
import { useState } from "react";
import { ModuleScreens } from "@/components/module-screens";
import { PageIntro, SiteShell } from "@/components/site-shell";
import { androidApk, customizations, whatsapp } from "@/lib/content";
import { useCopy } from "@/lib/use-copy";
import type { MessageKey } from "@/lib/messages";
import { cn } from "@/lib/utils";

// Each product's copy lives under `solutions.<id>.*`; RackFolio keeps the full page below.
const products = [
  { id: "rackfolio" },
  {
    id: "gastroly",
    screens: ["gastroly-register", "gastroly-kitchen"],
    features: 7,
  },
  { id: "bar", screens: ["bar-tickets", "bar-menu"], features: 6 },
] as const;
type ProductId = (typeof products)[number]["id"];
const isProductId = (v: unknown): v is ProductId =>
  products.some((p) => p.id === v);

export const Route = createFileRoute("/platform")({
  validateSearch: (search: Record<string, unknown>): { product?: ProductId } =>
    isProductId(search.product) && search.product !== "rackfolio"
      ? { product: search.product }
      : {},
  component: Platform,
});

const k = (value: string) => value as MessageKey;

function ProductSelect({ active }: { active: ProductId }) {
  const { t } = useCopy();
  return (
    <nav
      aria-label={t("solutions.list.kicker")}
      className="rise-in mb-10 inline-flex max-w-full overflow-x-auto rounded-full p-1 shadow-[0_0_0_1px_var(--color-border-strong)]"
    >
      {products.map((p) => (
        <Link
          key={p.id}
          to="/platform"
          search={p.id === "rackfolio" ? {} : { product: p.id }}
          replace
          resetScroll={false}
          aria-current={p.id === active ? "page" : undefined}
          className={cn(
            "whitespace-nowrap rounded-full px-4 py-2.5 text-[12px] font-medium uppercase tracking-[0.16em] transition-colors duration-200 md:px-5",
            p.id === active ? "bg-fg text-bg" : "text-fg/65 hover:text-fg",
          )}
        >
          {t(k(`solutions.${p.id}.name`))}
        </Link>
      ))}
    </nav>
  );
}

function ProductPanel({
  product,
}: {
  product: Exclude<(typeof products)[number], { id: "rackfolio" }>;
}) {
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

      {"features" in product && (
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
      )}
    </section>
  );
}

const shortFilm = "/videos/rackfolio-demo.mp4#t=3"; // media fragment: playback starts 3s in
const poster = "/videos/rackfolio-demo.jpg";
const youtube = "https://www.youtube.com/watch?v=G1ReKwM7EPs";
const youtubeEmbed = "https://www.youtube-nocookie.com/embed/G1ReKwM7EPs?autoplay=1";

function Platform() {
  const [playYoutube, setPlayYoutube] = useState(false);
  const { t, process: steps } = useCopy();
  const active = Route.useSearch().product ?? "rackfolio";
  const product = products.find((p) => p.id === active);

  return (
    <SiteShell>
      {product && product.id !== "rackfolio" ? (
        <>
          <PageIntro
            key={product.id}
            above={<ProductSelect active={active} />}
            title={t(k(`solutions.${product.id}.name`))}
            lede={t(k(`solutions.${product.id}.body`))}
          />
          <ProductPanel product={product} />
        </>
      ) : (
        <>
          <PageIntro
            above={<ProductSelect active={active} />}
            title={t("page.platform.title")}
            lede={t("page.platform.lede")}
          />

          <section className="mx-auto max-w-6xl px-5 pb-8 md:px-8">
            <figure className="reveal hero-frame">
              <img
                src="/images/portfolio/overview.webp"
                alt={t("portfolio.overview.title")}
                className="h-[240px] w-full object-cover object-left-top md:h-[380px]"
              />
            </figure>
          </section>

          <ModuleScreens />

          <section id="demo" className="scroll-mt-8 border-t border-border">
            <div className="mx-auto max-w-6xl px-5 py-16 md:px-8">
              <h2 className="reveal max-w-2xl font-display text-3xl font-medium tracking-tight md:text-4xl">
                {t("page.demo.title")}
              </h2>
              <p className="reveal mt-4 max-w-xl text-sm leading-relaxed text-muted">
                {t("page.demo.lede")}
              </p>
              <h3 className="reveal mt-10 font-display text-2xl font-medium tracking-tight md:text-3xl">
                {t("page.demo.short")}
              </h3>
              <div className="reveal mt-4 overflow-hidden rounded-[1.5rem] bg-black shadow-[0_0_0_1px_var(--color-border)]">
                <video
                  className="aspect-video w-full"
                  controls
                  playsInline
                  preload="metadata"
                  poster={poster}
                >
                  <source src={shortFilm} type="video/mp4" />
                </video>
              </div>
              <h3 className="reveal mt-12 font-display text-2xl font-medium tracking-tight md:text-3xl">
                {t("page.demo.full")}
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
                {t("page.demo.fullBody")}
              </p>
              <div className="reveal mt-6 overflow-hidden rounded-[1.5rem] bg-black shadow-[0_0_0_1px_var(--color-border)]">
                {/* GDPR: nothing loads from YouTube until the visitor chooses to play. */}
                {playYoutube ? (
                  <iframe
                    className="aspect-video w-full"
                    src={youtubeEmbed}
                    title={t("page.demo.full")}
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setPlayYoutube(true)}
                    className="group relative block aspect-video w-full"
                  >
                    <img src={poster} alt="" className="absolute inset-0 size-full object-cover opacity-50" />
                    <span className="relative flex size-full flex-col items-center justify-center gap-4 p-6 text-center text-white">
                      <span className="grid size-16 place-items-center rounded-full bg-white text-black transition-transform group-hover:scale-110">
                        <Play className="ml-1 size-6 fill-current" aria-hidden="true" />
                      </span>
                      <span className="text-sm font-medium">{t("page.demo.load")}</span>
                    </span>
                  </button>
                )}
              </div>
              {!playYoutube && (
                <p className="mt-3 max-w-2xl text-xs leading-relaxed text-muted">
                  {t("page.demo.consent")}{" "}
                  <Link to="/privacy" className="text-fg underline decoration-border underline-offset-4">
                    {t("chrome.privacy")}
                  </Link>
                </p>
              )}
              <a
                href={youtube} target="_blank" rel="noopener noreferrer"
                className="mt-5 inline-flex text-sm text-fg underline decoration-accent underline-offset-4"
              >
                {t("page.demo.youtube")}
              </a>
            </div>
          </section>

          <section className="border-t border-border">
            <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-12 md:px-8">
              <div className="md:col-span-5">
                <h2 className="reveal font-display text-3xl font-medium md:text-4xl">
                  {t("page.platform.customTitle")}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {t("page.platform.customBody")}
                </p>
              </div>
              <ul className="reveal-group space-y-4 md:col-span-7">
                {customizations.map((id) => (
                  <li
                    key={id}
                    data-spotlight
                    className="rounded-2xl bg-surface px-5 py-4 text-sm leading-relaxed text-muted"
                  >
                    {t(`custom.${id}` as MessageKey)}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* The guest app is a separate product: one compact band, out of the RackFolio story's way. */}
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
        </>
      )}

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
            <Link
              to="/pricing"
              className="text-sm text-fg underline decoration-accent underline-offset-4 hover:text-accent"
            >
              {t("cta.prices")}
            </Link>
          </div>
          <p className="mt-4 text-[12px] uppercase tracking-[0.16em] text-subtle">
            {t("chrome.direct")} · {whatsapp.phone}
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
