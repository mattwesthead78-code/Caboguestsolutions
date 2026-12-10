import type { CSSProperties } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Clock,
  MessageCircle,
  Play,
  Plus,
  QrCode,
  Sparkles,
} from "lucide-react";
import { HeroSection } from "@/components/hero-section";
import { ProblemFix } from "@/components/problem-fix";
import { LiveChip, ScreenFrame } from "@/components/screen-frame";
import { SiteShell, Title } from "@/components/site-shell";
import { SpeakButton } from "@/components/speak-button";
import { WhatYouGet } from "@/components/what-you-get";
import { whatsapp } from "@/lib/content";
import type { BusinessId } from "@/components/inquiry-form";
import { localizedSeo, type MessageKey } from "@/lib/messages";
import { useCopy } from "@/lib/use-copy";
import { cn } from "@/lib/utils";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "#org",
      name: "Cabo Guest Solutions",
      url: "https://www.caboguestsolutions.com",
      contactPoint: {
        "@type": "ContactPoint",
        telephone: whatsapp.phone,
        contactType: "sales",
      },
    },
    {
      "@type": "SoftwareApplication",
      name: "RackFolio",
      url: "https://www.caboguestsolutions.com/rackfolio",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web, Android",
      description:
        "Front-desk software for hotels, hostels and villas. Rooms, housekeeping, staff and the close of day, with the house's own name on it.",
      publisher: { "@id": "#org" },
    },
  ],
};

export const Route = createFileRoute("/rackfolio")({
  head: ({ matches }) => {
    const seo = localizedSeo("meta.rackfolio.title", "meta.rackfolio.description", "/rackfolio")({
      matches,
    });
    return {
      ...seo,
      scripts: [{ type: "application/ld+json", children: JSON.stringify(structuredData) }],
    };
  },
  component: RackFolio,
});

// The contact form's business choices; the Custom card ("villa") maps to "other".
const contactType = (id: string) => (id === "villa" ? "other" : id) as BusinessId;

const k = (value: string) => value as MessageKey;
const stagger = (i: number) => ({ "--i": i }) as CSSProperties;

const losses = [1, 2, 3, 4] as const;
const faq = [1, 2, 3, 4, 5, 6] as const;

const liveEvents = [
  { n: 1, icon: Sparkles, position: "-right-1 top-[32%] sm:landscape:-left-10 sm:landscape:right-auto sm:landscape:top-[22%]" },
  { n: 2, icon: QrCode, position: "-bottom-4 left-3 sm:landscape:-bottom-5 sm:landscape:left-[18%]" },
  { n: 3, icon: Clock, position: "hidden lg:landscape:block lg:-left-4 lg:top-[62%]" },
] as const;

function RackFolio() {
  const { t, company, industries, process } = useCopy();

  return (
    <SiteShell>
      {/* 1 · Hero: what it is and who it's for, on the house photo. */}
      <HeroSection image="/images/hero.webp" alt={t("alt.hero")}>
        <div className="relative z-10 mx-auto grid min-h-[100svh] max-w-6xl items-center gap-14 px-5 pb-20 pt-28 md:px-8 sm:landscape:grid-cols-12 sm:landscape:gap-8 max-lg:landscape:pb-12 max-lg:landscape:pt-24 [@media(orientation:landscape)_and_(max-height:30rem)]:pb-6! [@media(orientation:landscape)_and_(min-height:30.01rem)_and_(max-height:40rem)]:pb-12! lg:landscape:gap-10 lg:pb-24">
          <div className="sm:landscape:col-span-6">
            <p className="rise-in flex flex-wrap items-baseline gap-x-2.5 [@media(orientation:landscape)_and_(max-height:30rem)]:hidden">
              <span className="font-display text-2xl font-semibold tracking-tight text-fg">
                RackFolio
              </span>
              <span className="text-[13px] tracking-wide text-fg/75">{t("home.hero.brand")}</span>
            </p>
            <h1
              style={stagger(1)}
              className="rise-in mt-5 [@media(orientation:landscape)_and_(max-height:30rem)]:mt-0 font-display text-[clamp(2.5rem,9vw,4.5rem)] leading-[0.98] font-medium tracking-tight sm:landscape:text-[clamp(2rem,min(5.8vw,10svh),5.25rem)] max-lg:landscape:mt-3"
            >
              {t("home.hero.lead")}
              <span className="word-rotator text-accent" aria-hidden="true">
                {losses.map((n) => (
                  <span key={n} style={{ "--w": n - 1 } as CSSProperties}>
                    {t(k(`home.hero.loss.${n}`))}
                  </span>
                ))}
              </span>
              {" "}
              <span className="sr-only">
                {losses.map((n) => t(k(`home.hero.loss.${n}`))).join(" ")}
              </span>
            </h1>
            <p
              style={stagger(2)}
              className="rise-in mt-6 text-balance font-display text-[1.75rem] leading-[1.1] font-semibold tracking-tight text-fg md:text-[2.5rem] sm:landscape:text-[clamp(1.125rem,min(2.8vw,5svh),2.5rem)] max-lg:landscape:mt-3"
            >
              {t("home.hero.sub")}
            </p>
            <p
              style={stagger(2)}
              className="rise-in mt-5 max-w-xl text-base leading-relaxed text-fg/80 md:text-lg max-lg:landscape:mt-3 max-lg:landscape:text-sm [@media(orientation:landscape)_and_(max-height:30rem)]:hidden"
            >
              {company.lede}
            </p>
            <div style={stagger(3)} className="rise-in mt-8 flex flex-wrap gap-3 max-lg:landscape:mt-5">
              <SpeakButton />
              <a href="#demo" data-magnetic className="btn-ghost btn-motion h-12">
                <Play className="size-4" />
                {t("home.watch")}
              </a>
            </div>
          </div>

          {/* The real overview screen, with live events over it. */}
          <div style={stagger(4)} className="rise-in relative min-w-0 sm:landscape:col-span-6">
            <ScreenFrame
              title={<>RackFolio · {t("portfolio.overview.title")}</>}
              /* Side by side, grow past the 6xl container into the side margin; never taller than the screen leaves room for. */
              className="sm:landscape:w-[calc(100%_+_max(0px,(100vw_-_72rem)/2))] landscape:max-w-[calc((100svh_-_10rem)*1.6)]"
            >
              <img
                src="/images/portfolio/overview.webp"
                alt={t("portfolio.overview.title")}
                className="aspect-[16/10] w-full object-cover object-left-top"
              />
            </ScreenFrame>
            {liveEvents.map(({ n, icon: Icon, position }) => (
              <div key={n} style={stagger(n + 6)} className={cn("rise-in absolute", position)}>
                <LiveChip icon={Icon} i={n}>
                  {t(k(`home.hero.live.${n}`))}
                </LiveChip>
              </div>
            ))}
          </div>
        </div>

        <a
          href="#problem"
          className="scroll-cue absolute inset-x-0 bottom-5 z-10 mx-auto hidden w-fit flex-col items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-fg/70 hover:text-fg lg:flex [@media(max-height:40rem)]:hidden!"
        >
          {t("home.hero.cue")}
          <span className="scroll-line !h-8" aria-hidden="true" />
        </a>
      </HeroSection>

      {/* 2 · Problem → fix, one row per pain. */}
      <ProblemFix copy="home.problem" />

      {/* 3 · What you get: three apps, their screens, and the film. */}
      <WhatYouGet />

      {/* 4 · Who it's for. */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <Title>{t("home.whoTitle")}</Title>
          <div className="reveal-group mt-12 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
            {industries.map((ind) => (
              <Link
                key={ind.id}
                to="/contact"
                search={{ type: contactType(ind.id) }}
                className="zoom-media relative block aspect-[3/4] overflow-hidden rounded-[1.5rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <img
                  src={ind.image}
                  alt={ind.imageAlt}
                  loading="lazy"
                  className="img-frame absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white md:p-6">
                  <h3 className="font-display text-2xl font-medium md:text-3xl">{ind.name}</h3>
                  <p className="mt-1.5 text-[13px] leading-snug text-white/80 md:text-sm">
                    {ind.suite}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5 · How it works: three steps on one line. */}
      <section className="border-t border-border bg-surface/30">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <Title>{t("home.howTitle")}</Title>
          <ol className="reveal-group mt-14 grid gap-12 md:grid-cols-3 md:gap-8">
            {process.map((step, i) => {
              const last = i === process.length - 1;
              return (
                <li key={step.number} className="relative pl-20 md:pl-0">
                  {!last && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-12 left-7 top-14 w-px bg-gradient-to-b from-accent to-border md:-right-8 md:bottom-auto md:left-14 md:top-7 md:h-px md:w-auto md:bg-gradient-to-r"
                    />
                  )}
                  <span
                    className={cn(
                      "absolute left-0 top-0 grid size-14 place-items-center rounded-full font-display text-2xl font-medium md:relative",
                      last
                        ? "bg-accent text-accent-fg"
                        : "bg-bg text-accent shadow-[0_0_0_1px_var(--color-accent)]",
                    )}
                  >
                    {step.number}
                  </span>
                  <h3 className="pt-3 font-display text-2xl font-medium md:pt-8 md:text-3xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-fg/75">
                    {step.body}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 6 · The questions owners ask before they switch. */}
      <section className="border-t border-border">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <h2 className="reveal font-display text-[2.5rem] leading-[1] font-medium tracking-tight md:text-5xl">
                {t("home.faq.title")}
              </h2>
              <a
                href={whatsapp.href} target="_blank" rel="noopener noreferrer"
                className="link-arrow reveal mt-6 inline-flex items-center gap-2 text-sm text-fg"
              >
                <MessageCircle className="size-4" />
                {t("home.faq.more")}
              </a>
            </div>
          </div>
          <div className="reveal lg:col-span-8">
            {faq.map((n) => (
              <details key={n} className="group border-b border-border first:border-t">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 font-display text-2xl font-medium leading-snug md:text-[1.75rem] [&::-webkit-details-marker]:hidden">
                  {t(k(`home.faq.${n}.q`))}
                  <span className="mt-1 grid size-8 shrink-0 place-items-center rounded-full text-accent shadow-[0_0_0_1px_var(--color-border-strong)] transition-transform duration-300 group-open:rotate-45">
                    <Plus className="size-4" />
                  </span>
                </summary>
                {/* Offset, not a negative margin: a margin would collapse through the animated wrapper and pop 4px. */}
                <p className="relative -top-1 max-w-2xl pb-6 text-base leading-relaxed text-fg/75">
                  {t(k(`home.faq.${n}.a`))}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 7 · One clear next step. */}
      <section className="relative overflow-clip">
        <img
          src="/images/hotel.webp"
          alt={t("alt.corridor")}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-bg/80" />
        <div className="relative mx-auto max-w-4xl px-5 py-24 text-center md:px-8 md:py-36">
          <h2 className="reveal mx-auto max-w-3xl font-display text-5xl leading-[0.98] font-medium tracking-tight md:text-7xl">
            {t("home.nextTitle")}
          </h2>
          <p className="reveal mx-auto mt-6 max-w-lg text-base text-fg/80 md:text-lg">
            {t("home.nextBody")}
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <SpeakButton />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
