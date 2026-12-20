import type { CSSProperties } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUpRight,
  BellRing,
  Car,
  ChefHat,
  Martini,
  PackageMinus,
  QrCode,
  Sparkles,
  UserCheck,
  Rocket,
  BadgeCheck,
} from "lucide-react";
import { HeroSection } from "@/components/hero-section";
import { ProblemFix } from "@/components/problem-fix";
import { LiveChip, ScreenFrame } from "@/components/screen-frame";
import { SiteShell, Title } from "@/components/site-shell";
import { SpeakButton } from "@/components/speak-button";
import { email, socials } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { messages, type MessageKey } from "@/lib/messages";
import { pageSeo } from "@/lib/seo";
import { useCopy } from "@/lib/use-copy";
import { cn } from "@/lib/utils";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.caboguestsolutions.com/#org",
      name: "Cabo Guest Solutions",
      url: "https://www.caboguestsolutions.com",
      logo: "https://www.caboguestsolutions.com/images/logo.png",
      email,
      address: { "@type": "PostalAddress", addressCountry: "GB" },
      areaServed: "Worldwide",
      sameAs: socials.map((s) => s.href),
    },
    {
      "@type": "SoftwareApplication",
      name: "RackFolio",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web, Android",
      url: "https://www.caboguestsolutions.com/rackfolio",
      description:
        "Front-desk software for hotels, hostels and villas. Sold on its own.",
      publisher: { "@id": "https://www.caboguestsolutions.com/#org" },
    },
    {
      "@type": "SoftwareApplication",
      name: "Gastroly",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web, Android",
      url: "https://www.caboguestsolutions.com/gastroly",
      description: "Restaurant software. The register, the kitchen screen and the close of service. Sold on its own.",
      publisher: { "@id": "https://www.caboguestsolutions.com/#org" },
    },
    {
      "@type": "SoftwareApplication",
      name: "Barfect",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web, Android",
      url: "https://www.caboguestsolutions.com/barfect",
      description: "Bar and café software. Tabs, the ticket board and the close of night. Sold on its own.",
      publisher: { "@id": "https://www.caboguestsolutions.com/#org" },
    },
  ],
};

export const Route = createFileRoute("/")({
  // The root loader resolves the visitor's language, so the first HTML already carries the localized head.
  head: ({ matches }) => {
    const copy = messages[(matches[0]?.loaderData as Locale | undefined) ?? "en"];
    const locale = (matches[0]?.loaderData as Locale | undefined) ?? "en";
    const seo = pageSeo({
      title: copy["meta.home.title"],
      description: copy["meta.home.description"],
      path: "/",
      locale,
    });
    return {
      meta: seo.meta,
      links: seo.links,
      scripts: [{ type: "application/ld+json", children: JSON.stringify(structuredData) }],
    };
  },
  component: Home,
});

const k = (value: string) => value as MessageKey;
const stagger = (i: number) => ({ "--i": i }) as CSSProperties;
const turn = (i: number) => ({ "--w": i }) as CSSProperties;

// One entry drives a row of the catalogue and one turn of the hero: entry n pairs with `solutions.hero.word.n`.
// Adding one needs its `solutions.<id>.*` keys in every locale, and the five-step .cycle timing in motion.css.
const solutions = [
  {
    id: "rackfolio",
    image: "/images/portfolio/overview.webp",
    screen: true,
    link: { to: "/rackfolio" },
    live: [
      { icon: Sparkles, copy: "home.hero.live.1" },
      { icon: QrCode, copy: "home.hero.live.2" },
    ],
  },
  {
    id: "gastroly",
    image: "/images/portfolio/gastroly-register.webp",
    screen: true,
    link: { to: "/gastroly" },
    live: [
      { icon: ChefHat, copy: "solutions.gastroly.live.1" },
      { icon: PackageMinus, copy: "solutions.gastroly.live.2" },
    ],
  },
  {
    id: "bar",
    image: "/images/portfolio/bar-tickets.webp",
    screen: true,
    link: { to: "/barfect" },
    live: [
      { icon: Martini, copy: "solutions.bar.live.1" },
      { icon: BellRing, copy: "solutions.bar.live.2" },
    ],
  },
  {
    id: "guest",
    image: "/images/spa.webp",
    phone: "/images/portfolio/guest-app.jpg",
    screen: false,
    link: { to: "/gastroly", hash: "app" },
    live: [
      { icon: UserCheck, copy: "solutions.guest.live.1" },
      { icon: Car, copy: "solutions.guest.live.2" },
    ],
  },
  {
    id: "custom",
    image: "/images/custom-software.jpg",
    screen: false,
    link: { to: "/contact" },
    live: [
      { icon: Rocket, copy: "solutions.custom.live.1" },
      { icon: BadgeCheck, copy: "solutions.custom.live.2" },
    ],
  },
] as const;

const heroChips = [
  "-right-1 top-[30%] justify-items-end sm:landscape:-left-10 sm:landscape:right-auto sm:landscape:top-[22%] sm:landscape:justify-items-start",
  "-bottom-4 left-3 justify-items-start sm:landscape:-bottom-5 sm:landscape:left-[18%]",
] as const;

/* The real guest app, standing on the photo. Taller-than-wide frame crops off the Android nav bar. */
function Phone({ src, alt }: { src: string; alt: string }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className="absolute left-1/2 top-1/2 aspect-[9/18] h-[88%] -translate-x-1/2 -translate-y-1/2 rounded-[1.25rem] border-4 border-neutral-950 object-cover object-top shadow-2xl shadow-black/50"
    />
  );
}

function Home() {
  const { t } = useCopy();

  return (
    <SiteShell>
      {/* 1 · Hero: headline, product screen and live events take turns together, one business at a time. */}
      <HeroSection image="/images/dining.webp" alt="">
        <div className="relative z-10 mx-auto grid min-h-[100svh] max-w-6xl items-center gap-14 px-5 pb-20 pt-28 md:px-8 sm:landscape:grid-cols-12 sm:landscape:gap-8 max-lg:landscape:pb-12 max-lg:landscape:pt-24 [@media(orientation:landscape)_and_(max-height:30rem)]:pb-6! [@media(orientation:landscape)_and_(min-height:30.01rem)_and_(max-height:40rem)]:pb-12! lg:landscape:gap-10 lg:pb-24">
          <div className="sm:landscape:col-span-6">
            <h1
              style={stagger(1)}
              className="rise-in font-display text-[clamp(2.5rem,9vw,4.5rem)] leading-[0.98] font-medium tracking-tight sm:landscape:text-[clamp(2rem,min(5.8vw,10svh),5.25rem)]"
            >
              {t("solutions.hero.lead")}{" "}
              {/* The rotating words are drawn by CSS from data-word, so crawlers index only the sentence below. */}
              <span className="cycle italic text-accent" aria-hidden="true">
                {solutions.map((s, i) => (
                  <span key={s.id} style={turn(i)} data-word={t(k(`solutions.hero.word.${i + 1}`))} />
                ))}
              </span>
              <span className="sr-only">{t("solutions.hero.seo")}</span>
            </h1>
            <p
              style={stagger(2)}
              className="rise-in mt-6 max-w-xl text-base leading-relaxed text-fg/80 md:text-lg max-lg:landscape:mt-4 max-lg:landscape:text-sm [@media(orientation:landscape)_and_(max-height:30rem)]:hidden"
            >
              {t("solutions.hero.lede")}
            </p>
            <div style={stagger(3)} className="rise-in mt-8 flex flex-wrap gap-3 max-lg:landscape:mt-5">
              <SpeakButton />
              <a href="#solutions" data-magnetic className="btn-ghost btn-motion h-12">
                <ArrowDown className="size-4" />
                {t("solutions.hero.browse")}
              </a>
            </div>
          </div>

          {/* Decorative: the catalogue below describes every product. */}
          <div
            style={stagger(4)}
            className="rise-in relative min-w-0 sm:landscape:col-span-6"
            aria-hidden="true"
          >
            <div className="hero-depth relative">
              <ScreenFrame
                title={
                  <span className="cycle">
                    {solutions.map((s, i) => (
                      <span key={s.id} style={turn(i)}>
                        {t(k(`solutions.${s.id}.name`))}
                      </span>
                    ))}
                  </span>
                }
                /* Side by side, grow past the 6xl container into the side margin; never taller than the screen leaves room for. */
                className="sm:landscape:w-[calc(100%_+_max(0px,(100vw_-_72rem)/2))] landscape:max-w-[calc((100svh_-_10rem)*1.6)]"
              >
                <div className="cycle">
                  {solutions.map((s, i) => (
                    <div key={s.id} style={turn(i)} className="relative">
                      <img
                        src={s.image}
                        alt=""
                        className={cn(
                          "aspect-[16/10] w-full object-cover",
                          s.screen && "object-left-top",
                        )}
                      />
                      {"phone" in s && <Phone src={s.phone} alt="" />}
                    </div>
                  ))}
                </div>
              </ScreenFrame>
              {heroChips.map((position, n) => (
                <div
                  key={position}
                  style={stagger(n + 7)}
                  className={cn("rise-in absolute", position)}
                >
                  <div className="cycle [justify-items:inherit]">
                    {solutions.map((s, i) => (
                      <div key={s.id} style={turn(i)}>
                        <LiveChip icon={s.live[n].icon} i={n}>
                          {t(s.live[n].copy)}
                        </LiveChip>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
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
      <ProblemFix copy="solutions.problem" rows={5} />

      {/* 3 · The catalogue: one editorial row per solution. */}
      <section id="solutions" className="scroll-mt-20 border-t border-border">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <Title>{t("solutions.list.title")}</Title>

          <ol className="mt-16 space-y-20 md:space-y-28">
            {solutions.map((s, i) => (
              <li key={s.id} className="grid items-center gap-8 md:grid-cols-12 md:gap-12">
                {/* Picture repeats the title link, so keep it out of the tab order. */}
                <Link
                  {...s.link}
                  tabIndex={-1}
                  aria-hidden="true"
                  className={cn("reveal relative block md:col-span-7", i % 2 === 1 && "md:order-2")}
                >
                  {s.screen ? (
                    <ScreenFrame
                      title={t(k(`solutions.${s.id}.name`))}
                    >
                      <img
                        src={s.image}
                        alt={t(k(`solutions.${s.id}.alt`))}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover object-left-top"
                      />
                    </ScreenFrame>
                  ) : (
                    <div className="zoom-media relative overflow-hidden rounded-[1.75rem]">
                      <img
                        src={s.image}
                        alt={"phone" in s ? "" : t(k(`solutions.${s.id}.alt`))}
                        loading="lazy"
                        className="img-frame aspect-[16/10] w-full object-cover"
                      />
                      {"phone" in s && (
                        <Phone src={s.phone} alt={t(k(`solutions.${s.id}.alt`))} />
                      )}
                    </div>
                  )}
                  {s.live.map((event, n) => (
                    <div
                      key={event.copy}
                      className={cn("absolute", n === 0 ? "-right-2 top-[18%]" : "-bottom-4 left-5")}
                    >
                      <LiveChip icon={event.icon} i={n + i}>
                        {t(event.copy)}
                      </LiveChip>
                    </div>
                  ))}
                </Link>

                <div className="reveal md:col-span-5">
                  <p className="flex items-baseline gap-4">
                    <span className="font-display text-5xl font-medium leading-none text-accent/80 tabular-nums md:text-6xl">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-fg/60">
                      {t(k(`solutions.${s.id}.tag`))}
                    </span>
                  </p>
                  <h3 className="mt-5 font-display text-3xl font-medium tracking-tight md:text-[2.75rem] md:leading-[1.05]">
                    <Link {...s.link} className="transition-colors hover:text-accent">
                      {t(k(`solutions.${s.id}.name`))}
                    </Link>
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-fg/75">
                    {t(k(`solutions.${s.id}.body`))}
                  </p>
                  <ul className="mt-6 border-t border-border">
                    {[1, 2, 3].map((n) => (
                      <li
                        key={n}
                        className="border-b border-border py-3 text-[15px] leading-snug text-fg/85"
                      >
                        {t(k(`solutions.${s.id}.point.${n}`))}
                      </li>
                    ))}
                  </ul>
                  <Link
                    {...s.link}
                    className="link-arrow mt-7 inline-flex items-center gap-2 text-sm font-medium text-fg"
                  >
                    {t(k(`solutions.${s.id}.cta`))}
                    <ArrowUpRight className="size-4" />
                  </Link>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4 · One clear next step. */}
      <section className="relative overflow-clip">
        <img
          src="/images/villa.webp"
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-bg/80" />
        <div className="relative mx-auto max-w-4xl px-5 py-24 text-center md:px-8 md:py-36">
          <h2 className="reveal mx-auto max-w-3xl font-display text-5xl leading-[0.98] font-medium tracking-tight md:text-7xl">
            {t("solutions.next.title")}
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
