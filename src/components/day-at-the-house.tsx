import type { CSSProperties } from "react";
import type { MessageKey } from "@/lib/messages";
import { useCopy } from "@/lib/use-copy";
import { useScrollActive } from "@/lib/use-scroll-active";
import { cn } from "@/lib/utils";

type Status = "dirty" | "free" | "taken" | "closed";
type Step = { time: string; status: Status };
type Moment = { n: number; time: string; hour: number; status: Status; image: string; steps?: Step[] };

// Room 8 through one day: each moment is a real RackFolio screen and the room's board colour at that hour.
// Cleaning and laundry also show the pipeline the screen walks through, step by step.
const moments: Moment[] = [
  { n: 1, time: "07:00", hour: 7, status: "dirty", image: "/images/portfolio/clockin.webp" },
  {
    n: 2,
    time: "09:40",
    hour: 9.67,
    status: "free",
    image: "/images/portfolio/housekeeping.webp",
    steps: [
      { time: "09:40", status: "dirty" },
      { time: "09:45", status: "dirty" },
      { time: "10:20", status: "free" },
      { time: "10:30", status: "free" },
    ],
  },
  {
    n: 5,
    time: "11:00",
    hour: 11,
    status: "free",
    image: "/images/portfolio/laundry.webp",
    steps: [
      { time: "11:00", status: "dirty" },
      { time: "11:10", status: "closed" },
      { time: "12:00", status: "closed" },
      { time: "12:50", status: "closed" },
      { time: "13:20", status: "free" },
    ],
  },
  { n: 3, time: "14:00", hour: 14, status: "taken", image: "/images/portfolio/booking.webp" },
  { n: 4, time: "23:00", hour: 23, status: "closed", image: "/images/portfolio/night-audit.webp" },
];

const DAY_START = 6;
const DAY_LENGTH = 18;
const along = (hour: number) => `${((hour - DAY_START) / DAY_LENGTH) * 100}%`;
const statusVar = (s: Status) => ({ "--status": `var(--color-status-${s})` }) as CSSProperties;

function StatusChip({ status, label }: { status: Status; label: string }) {
  return (
    <p style={statusVar(status)} className="status-chip">
      <span aria-hidden="true" />
      {label}
    </p>
  );
}

// The pipeline fills node by node while its moment is the one on screen, and empties again when you scroll past.
function StepTrack({ steps, on, label }: { steps: Step[]; on: boolean; label: (j: number) => string }) {
  return (
    <ol data-on={on} className="day-steps" style={{ "--count": steps.length } as CSSProperties}>
      {steps.map((s, j) => (
        <li key={s.time} style={{ ...statusVar(s.status), "--i": j } as CSSProperties}>
          <span aria-hidden="true" className="day-steps-node" />
          <time className="mt-3 block text-[11px] tabular-nums tracking-[0.08em] text-subtle">{s.time}</time>
          <span className="mt-0.5 block text-[13px] leading-snug font-medium text-fg/85">{label(j + 1)}</span>
        </li>
      ))}
    </ol>
  );
}

// The time and the day's sky with Room 8's moments on it.
function Clock({ now, active }: { now: Moment; active: number }) {
  return (
    <>
      <p key={now.time} className="swap-in font-display text-3xl leading-none font-medium tabular-nums lg:text-5xl">
        {now.time}
      </p>
      <div className="relative h-1.5 flex-1">
        <div className="day-sky absolute inset-0 rounded-full" />
        {moments.map((m, i) => (
          <span
            key={m.n}
            style={{ left: along(m.hour) }}
            className={cn(
              "absolute top-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors duration-500",
              i <= active ? "bg-bg" : "bg-bg/40",
            )}
          />
        ))}
        <span
          style={{ left: along(now.hour) }}
          className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fg shadow-[0_0_0_4px_var(--color-bg),0_0_0_5px_var(--color-border-strong)] transition-[left] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        />
      </div>
    </>
  );
}

const frame =
  "rounded-[1.25rem] shadow-[0_0_0_1px_var(--color-border),0_40px_80px_-50px_rgb(0_0_0/0.8)]";

// Desktop: the moments scroll past a pinned screen and clock that swap to the moment in the middle of the viewport,
// the same way the product section above works. Phones: the clock pins under the header and each moment carries its screen.
export function DayAtTheHouse() {
  const { t } = useCopy();
  const { active, register } = useScrollActive<HTMLLIElement>();
  const k = (n: number, field: string) => t(`home.day.${n}.${field}` as MessageKey);
  const now = moments[active];

  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <p className="reveal text-[12px] font-semibold uppercase tracking-[0.22em] text-accent">
          {t("home.day.kicker")}
        </p>
        <h2 className="reveal mt-3 max-w-3xl font-display text-[2.5rem] leading-[1] font-medium tracking-tight md:text-6xl">
          {t("home.day.title")}
        </h2>

        <div className="mt-12 grid gap-x-14 lg:mt-16 lg:grid-cols-12">
          <div
            aria-hidden="true"
            className="sticky top-[4.25rem] z-20 -mx-5 flex items-center gap-4 border-b border-border bg-bg/90 px-5 py-3 backdrop-blur-md lg:hidden"
          >
            <Clock now={now} active={active} />
          </div>

          <ol className="divide-y divide-border lg:col-span-5">
            {moments.map((m, i) => (
              <li
                key={m.n}
                ref={register(i)}
                className={cn(
                  "py-12 transition-opacity duration-500 first:pt-10 lg:py-16 lg:first:pt-0",
                  i === active ? "lg:opacity-100" : "lg:opacity-35",
                )}
              >
                <p className="text-[12px] font-semibold tabular-nums tracking-[0.2em] text-accent">
                  {m.time}
                </p>
                <h3 className="mt-3 font-display text-3xl font-medium leading-tight md:text-4xl">
                  {k(m.n, "title")}
                </h3>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-fg/75">
                  {k(m.n, "body")}
                </p>
                {m.steps && (
                  <StepTrack steps={m.steps} on={i === active} label={(j) => k(m.n, `step.${j}`)} />
                )}
                <figure className="relative mt-7 lg:hidden">
                  <img
                    src={m.image}
                    alt={k(m.n, "title")}
                    loading="lazy"
                    width={1600}
                    height={900}
                    className={cn(frame, "aspect-[16/10] w-full object-cover object-top")}
                  />
                  <figcaption className="absolute bottom-4 left-4">
                    <StatusChip status={m.status} label={k(m.n, "status")} />
                  </figcaption>
                </figure>
              </li>
            ))}
          </ol>

          <div className="hidden lg:col-span-7 lg:block">
            <div className="sticky top-28">
              <div aria-hidden="true" className="mb-6 flex items-center gap-6">
                <Clock now={now} active={active} />
              </div>
              <figure className={cn(frame, "relative aspect-[16/10] overflow-hidden bg-surface")}>
                {/* All screens stay stacked so switching is a crossfade, not a blank-then-fade. */}
                {moments.map((m, i) => (
                  <img
                    key={m.n}
                    src={m.image}
                    alt={i === active ? k(m.n, "title") : ""}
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
                <figcaption key={now.n} className="swap-in absolute bottom-4 left-4">
                  <StatusChip status={now.status} label={k(now.n, "status")} />
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
