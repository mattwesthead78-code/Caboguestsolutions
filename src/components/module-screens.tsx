import { useState } from "react";
import { Maximize2 } from "lucide-react";
import { ScreenLightbox, type Shot } from "@/components/screen-gallery";
import type { MessageKey } from "@/lib/messages";
import { useCopy } from "@/lib/use-copy";
import { useScrollActive } from "@/lib/use-scroll-active";
import { cn } from "@/lib/utils";

// The RackFolio screen that does each module's job.
const screenFor: Record<string, Shot> = {
  desk: "booking",
  rooms: "overview",
  cleaning: "housekeeping",
  laundry: "laundry",
  staff: "staff",
  pay: "payments",
  channels: "calendar",
  reports: "reports",
};

const frame =
  "overflow-hidden rounded-[1.25rem] bg-surface shadow-[0_0_0_1px_var(--color-border),0_40px_80px_-50px_rgb(0_0_0/0.8)]";

// What RackFolio does, module by module, each next to its real screen.
// Desktop: the list scrolls past a pinned screen that swaps to the module in the middle of the viewport.
// Phones: each module carries its own screen inline.
export function ModuleScreens() {
  const { t, modules } = useCopy();
  const { active, register } = useScrollActive<HTMLLIElement>();
  const [viewer, setViewer] = useState<number | null>(null);
  const shots = modules.map((m) => screenFor[m.id]);
  const title = (s: Shot) => t(`portfolio.${s}.title` as MessageKey);
  const caption = (s: Shot) => t(`portfolio.${s}.caption` as MessageKey);
  const shot = shots[active];

  return (
    <section id="portfolio" className="scroll-mt-8">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <h2 className="reveal max-w-3xl font-display text-3xl leading-tight font-medium tracking-tight md:text-4xl">
          {t("portfolio.body")}
        </h2>

        <div className="mt-12 grid gap-x-14 lg:mt-16 lg:grid-cols-12">
          <ol className="divide-y divide-border lg:col-span-5">
            {modules.map((mod, i) => (
              <li
                key={mod.id}
                ref={register(i)}
                className={cn(
                  "py-10 transition-opacity duration-500 first:pt-0 lg:py-14",
                  i === active ? "lg:opacity-100" : "lg:opacity-85",
                )}
              >
                <div className="flex items-baseline gap-4">
                  <span className="text-[12px] tabular-nums text-subtle">{mod.number}</span>
                  <h3 className="font-display text-3xl font-medium tracking-tight">{mod.name}</h3>
                </div>
                <p className="mt-2 text-sm text-accent">{mod.summary}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{mod.detail}</p>

                <button
                  type="button"
                  onClick={() => setViewer(i)}
                  aria-label={`${t("portfolio.expand")}: ${title(shots[i])}`}
                  className={cn(frame, "mt-6 block w-full cursor-zoom-in lg:hidden")}
                >
                  <img
                    src={`/images/portfolio/${shots[i]}.webp`}
                    alt=""
                    loading="lazy"
                    width={1600}
                    height={900}
                    className="aspect-[16/10] w-full object-cover object-top"
                  />
                </button>
                <p className="mt-3 text-[12px] uppercase tracking-[0.16em] text-subtle lg:hidden">
                  {title(shots[i])}
                </p>
              </li>
            ))}
          </ol>

          <div className="hidden lg:col-span-7 lg:block">
            <figure className="sticky top-28">
              <button
                type="button"
                onClick={() => setViewer(active)}
                aria-label={`${t("portfolio.expand")}: ${title(shot)}`}
                className={cn(frame, "group relative block aspect-[16/10] w-full cursor-zoom-in")}
              >
                {/* All screens stay stacked so switching is a crossfade, not a blank-then-fade. */}
                {shots.map((s, i) => (
                  <img
                    key={s}
                    src={`/images/portfolio/${s}.webp`}
                    alt={i === active ? title(s) : ""}
                    aria-hidden={i !== active}
                    width={1600}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className={cn(
                      "absolute inset-0 h-full w-full object-cover object-top transition-[opacity,scale] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      i === active ? "scale-100 opacity-100" : "scale-[1.015] opacity-0",
                    )}
                  />
                ))}
                <span className="absolute right-3 top-3 inline-flex size-10 items-center justify-center rounded-full bg-bg/75 text-fg opacity-0 shadow-[0_0_0_1px_var(--color-border)] backdrop-blur transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Maximize2 className="size-4" />
                </span>
              </button>
              <figcaption className="mt-5">
                <p key={`t-${shot}`} className="swap-in font-display text-2xl font-medium">
                  {title(shot)}
                </p>
                <p key={`c-${shot}`} className="swap-in mt-1 max-w-xl text-sm leading-relaxed text-muted">
                  {caption(shot)}
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      <ScreenLightbox
        shots={shots}
        index={viewer ?? 0}
        open={viewer !== null}
        onClose={() => setViewer(null)}
        onStep={(dir) => setViewer((i) => ((i ?? 0) + dir + shots.length) % shots.length)}
      />
    </section>
  );
}
