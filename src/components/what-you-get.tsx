import { useState, type CSSProperties, type KeyboardEvent } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Bath,
  BookOpen,
  ClipboardCheck,
  Download,
  MonitorSmartphone,
  Play,
  Sailboat,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { ScreenGallery, type Shot } from "@/components/screen-gallery";
import { guestApk } from "@/lib/content";
import type { MessageKey } from "@/lib/messages";
import { useCopy } from "@/lib/use-copy";
import { cn } from "@/lib/utils";

const apps = [
  {
    id: "desk",
    icon: MonitorSmartphone,
    shots: ["overview", "booking", "calendar", "payments", "reports"] as Shot[],
  },
  { id: "staff", icon: Smartphone, shots: ["housekeeping", "laundry", "staff", "handover"] as Shot[] },
  { id: "guest", icon: Sparkles, shots: null },
] as const;

const guestTiles = [
  { id: "checkin", icon: ClipboardCheck },
  { id: "towels", icon: Bath },
  { id: "tours", icon: Sailboat },
  { id: "guide", icon: BookOpen },
] as const;

function GuestPhone() {
  const { t } = useCopy();
  const g = (id: string) => t(`home.guest.${id}` as MessageKey);

  return (
    <div className="mx-auto w-[17.5rem] rounded-[2.75rem] bg-raised p-2.5 shadow-[0_0_0_1px_var(--color-border-strong),0_50px_90px_-40px_rgb(0_0_0/0.8)]">
      <div className="flex aspect-[9/18] flex-col gap-4 overflow-hidden rounded-[2.25rem] bg-bg px-5 pb-5 pt-7">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-full border border-dashed border-accent text-[10px] font-semibold uppercase tracking-wider text-accent">
            {g("logo")}
          </span>
          <span className="font-display text-xl font-medium">{g("house")}</span>
        </div>
        <div className="rounded-2xl bg-surface p-4 shadow-[0_0_0_1px_var(--color-border)]">
          <p className="font-display text-2xl font-medium leading-tight">{g("welcome")}</p>
          <p className="mt-1 text-[13px] text-muted">{g("stay")}</p>
        </div>
        <ul className="grid grid-cols-2 gap-2.5">
          {guestTiles.map(({ id, icon: Icon }) => (
            <li
              key={id}
              className="flex flex-col gap-3 rounded-2xl bg-surface p-3.5 text-[13px] leading-snug shadow-[0_0_0_1px_var(--color-border)]"
            >
              <Icon className="size-5 text-accent" />
              {g(id)}
            </li>
          ))}
        </ul>
        <p
          style={{ "--status": "var(--color-status-free)" } as CSSProperties}
          className="status-chip mt-auto self-start"
        >
          <span aria-hidden="true" />
          {g("sent")}
        </p>
      </div>
    </div>
  );
}

function DemoFilm() {
  const { t } = useCopy();
  const [playing, setPlaying] = useState(false);

  return (
    <>
    <div className="relative aspect-video overflow-hidden rounded-[1.5rem] bg-black shadow-[0_0_0_1px_var(--color-border),0_40px_80px_-40px_rgb(0_0_0/0.8)]">
      {/* GDPR: nothing loads from YouTube until the visitor chooses to play. */}
      {playing ? (
        <iframe
          className="h-full w-full"
          src="https://www.youtube-nocookie.com/embed/G1ReKwM7EPs?autoplay=1"
          title={t("home.demoTitle")}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={t("home.film.play")}
          className="group absolute inset-0"
        >
          <img
            src="/images/portfolio/film-poster.webp"
            alt=""
            loading="lazy"
            className="h-full w-full object-cover object-top transition-[scale] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <span className="absolute inset-0 grid place-items-center">
            <span className="grid size-20 place-items-center rounded-full bg-fg text-bg shadow-[0_20px_50px_-15px_rgb(0_0_0/0.8)] transition-[scale] duration-300 group-hover:scale-105 group-active:scale-95 md:size-24">
              <Play className="ml-1 size-8 fill-current md:size-9" />
            </span>
          </span>
        </button>
      )}
    </div>
    {!playing && (
      <p className="mt-3 text-xs leading-relaxed text-muted">
        {t("page.demo.consent")}{" "}
        <Link to="/privacy" className="text-fg underline decoration-border underline-offset-4">
          {t("chrome.privacy")}
        </Link>
      </p>
    )}
    </>
  );
}

export function WhatYouGet() {
  const { t } = useCopy();
  const [active, setActive] = useState(0);
  const app = apps[active];
  const a = (id: string, field: string) => t(`home.get.${id}.${field}` as MessageKey);

  const onKey = (e: KeyboardEvent) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    const next = (active + dir + apps.length) % apps.length;
    setActive(next);
    document.getElementById(`app-tab-${apps[next].id}`)?.focus();
  };

  return (
    <section className="border-t border-border bg-surface/30">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <h2 className="reveal max-w-3xl font-display text-[2.5rem] leading-[1] font-medium tracking-tight md:text-6xl">
          {t("home.get.title")}
        </h2>

        <div role="tablist" onKeyDown={onKey} className="reveal mt-12 grid grid-cols-3 border-b border-border">
          {apps.map(({ id, icon: Icon }, i) => (
            <button
              key={id}
              id={`app-tab-${id}`}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-controls="app-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className={cn(
                "group relative flex flex-col items-start gap-2 pb-5 pr-3 text-left transition-colors duration-300",
                i === active ? "text-fg" : "text-muted hover:text-fg",
              )}
            >
              <span className="flex items-center gap-2 text-[12px] tabular-nums text-subtle">
                <Icon className={cn("size-4", i === active && "text-accent")} />0{i + 1}
              </span>
              <span className="font-display text-xl font-medium leading-tight md:hidden">
                {a(id, "tab")}
              </span>
              <span className="hidden font-display text-3xl font-medium leading-tight md:block">
                {a(id, "title")}
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-x-0 -bottom-px h-0.5 origin-left bg-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  i === active ? "scale-x-100" : "scale-x-0",
                )}
              />
            </button>
          ))}
        </div>

        <div
          id="app-panel"
          role="tabpanel"
          aria-labelledby={`app-tab-${app.id}`}
          key={app.id}
          className="swap-in mt-8"
        >
          <p className="max-w-2xl text-base leading-relaxed text-fg/80 md:text-lg">
            <span className="font-medium text-fg md:hidden">{a(app.id, "title")}. </span>
            {a(app.id, "body")}
          </p>
          <div className="mt-8">
            {app.shots ? (
              <ScreenGallery shots={app.shots} />
            ) : (
              <div className="grid items-center gap-10 rounded-[1.75rem] bg-surface p-8 shadow-[0_0_0_1px_var(--color-border)] md:grid-cols-2 md:p-12">
                <GuestPhone />
                <div>
                  <p className="text-sm leading-relaxed text-muted">{t("home.get.guest.note")}</p>
                  <a
                    href={guestApk.href}
                    download={guestApk.fileName}
                    className="btn-ghost btn-motion mt-6 h-12"
                  >
                    <Download className="size-4" />
                    {t("home.get.guest.try")}
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>

        <div id="demo" className="mt-20 grid scroll-mt-24 gap-8 md:mt-24 md:grid-cols-12 md:items-center">
          <div className="reveal md:col-span-4">
            <h3 className="font-display text-3xl font-medium leading-tight md:text-4xl">
              {t("home.demoTitle")}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-fg/75">{t("home.demoBody")}</p>
            <a
              href="https://www.youtube.com/watch?v=G1ReKwM7EPs" target="_blank" rel="noopener noreferrer"
              className="link-arrow mt-5 inline-flex items-center gap-2 text-sm text-fg"
            >
              {t("home.demoLink")} <ArrowRight className="size-4" />
            </a>
          </div>
          <div className="reveal md:col-span-8">
            <DemoFilm />
          </div>
        </div>
      </div>
    </section>
  );
}
