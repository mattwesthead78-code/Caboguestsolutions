import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { useCopy } from "@/lib/use-copy";
import type { MessageKey } from "@/lib/messages";
import { cn } from "@/lib/utils";

export type Shot =
  | "overview"
  | "booking"
  | "calendar"
  | "housekeeping"
  | "laundry"
  | "payments"
  | "reports"
  | "staff"
  | "handover";

export function ScreenGallery({ shots }: { shots: readonly Shot[] }) {
  const { t } = useCopy();
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const shot = shots[active];
  const title = (s: Shot) => t(`portfolio.${s}.title` as MessageKey);
  const caption = (s: Shot) => t(`portfolio.${s}.caption` as MessageKey);
  const go = (dir: 1 | -1) =>
    setActive((i) => (i + dir + shots.length) % shots.length);
  const count = (i: number) =>
    `${String(i + 1).padStart(2, "0")} / ${String(shots.length).padStart(2, "0")}`;

  return (
    <>
      <figure>
        <div
          className="relative aspect-video overflow-hidden rounded-[1.5rem] bg-surface shadow-[0_0_0_1px_var(--color-border)]"
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") go(-1);
            if (e.key === "ArrowRight") go(1);
          }}
        >
          {/* All shots stay stacked so switching is a true crossfade, not a blank-then-fade. */}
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
                i === active
                  ? "scale-100 opacity-100"
                  : "scale-[1.015] opacity-0",
              )}
            />
          ))}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={t("portfolio.expand")}
            className="group absolute inset-0 cursor-zoom-in"
          >
            <span className="absolute right-3 top-3 inline-flex size-10 items-center justify-center rounded-full bg-bg/75 text-fg opacity-0 shadow-[0_0_0_1px_var(--color-border)] backdrop-blur transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 max-md:opacity-100">
              <Maximize2 className="size-4" />
            </span>
          </button>
          {([-1, 1] as const).map((dir) => {
            const Icon = dir < 0 ? ChevronLeft : ChevronRight;
            return (
              <button
                key={dir}
                type="button"
                onClick={() => go(dir)}
                aria-label={t(dir < 0 ? "portfolio.prev" : "portfolio.next")}
                className={cn(
                  "absolute top-1/2 inline-flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-bg/75 text-fg shadow-[0_0_0_1px_var(--color-border)] backdrop-blur transition-[background-color,scale] duration-200 hover:bg-bg active:scale-[0.94] md:size-16",
                  dir < 0 ? "left-3 md:left-5" : "right-3 md:right-5",
                )}
              >
                <Icon className="size-7 md:size-9" strokeWidth={1.75} />
              </button>
            );
          })}
        </div>
        <figcaption className="mt-5 grid gap-2 md:grid-cols-12 md:items-baseline">
          <span className="text-[12px] tabular-nums text-subtle md:col-span-1">
            {count(active)}
          </span>
          <h3
            key={`t-${shot}`}
            className="swap-in font-display text-2xl font-medium md:col-span-4"
          >
            {title(shot)}
          </h3>
          <p
            key={`c-${shot}`}
            className="swap-in text-sm leading-relaxed text-muted md:col-span-7"
          >
            {caption(shot)}
          </p>
        </figcaption>
      </figure>

      <ul
        style={{ "--n": shots.length } as CSSProperties}
        className={cn(
          "mt-8 grid gap-2 sm:gap-3",
          shots.length <= 5
            ? "grid-cols-[repeat(var(--n),minmax(0,1fr))]"
            : "grid-cols-3 md:grid-cols-[repeat(var(--n),minmax(0,1fr))]",
        )}
      >
        {shots.map((s, i) => (
          <li key={s}>
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-label={title(s)}
              aria-pressed={i === active}
              className={cn(
                "block w-full overflow-hidden rounded-xl transition-[opacity,box-shadow,transform] duration-300 hover:-translate-y-0.5",
                i === active
                  ? "opacity-100 shadow-[0_0_0_2px_var(--color-accent)]"
                  : "opacity-55 shadow-[0_0_0_1px_var(--color-border)] hover:opacity-100",
              )}
            >
              <img
                src={`/images/portfolio/${s}.webp`}
                alt=""
                loading="lazy"
                className="aspect-video w-full object-cover object-top"
              />
            </button>
          </li>
        ))}
      </ul>

      <ScreenLightbox
        shots={shots}
        index={active}
        open={open}
        onClose={() => setOpen(false)}
        onStep={go}
      />
    </>
  );
}

// Full-screen viewer for RackFolio screens, stepping through `shots` from `index`.
export function ScreenLightbox({
  shots,
  index,
  open,
  onClose,
  onStep,
}: {
  shots: readonly Shot[];
  index: number;
  open: boolean;
  onClose: () => void;
  onStep: (dir: 1 | -1) => void;
}) {
  const { t } = useCopy();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const shot = shots[index];
  const title = (s: Shot) => t(`portfolio.${s}.title` as MessageKey);
  const count = `${String(index + 1).padStart(2, "0")} / ${String(shots.length).padStart(2, "0")}`;

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") onStep(-1);
        if (e.key === "ArrowRight") onStep(1);
      }}
      className="m-0 h-dvh max-h-none w-dvw max-w-none bg-transparent p-0 text-fg backdrop:bg-black/95"
    >
      <div
        className="flex h-full w-full flex-col items-center justify-center gap-4 px-4 py-16 md:px-24"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <img
          key={shot}
          src={`/images/portfolio/${shot}.webp`}
          alt={title(shot)}
          className="swap-in min-h-0 max-h-full max-w-full rounded-xl object-contain shadow-[0_0_0_1px_var(--color-border)]"
        />
        <p className="text-center text-sm text-muted">
          <span className="tabular-nums text-subtle">{count}</span> ·{" "}
          {title(shot)}
        </p>
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label={t("portfolio.close")}
        className="absolute right-4 top-4 inline-flex size-12 items-center justify-center rounded-full bg-bg/80 text-fg shadow-[0_0_0_1px_var(--color-border)] transition-[background-color,scale] duration-200 hover:bg-bg active:scale-[0.94] md:right-6 md:top-6"
      >
        <X className="size-6" />
      </button>
      {([-1, 1] as const).map((dir) => {
        const Icon = dir < 0 ? ChevronLeft : ChevronRight;
        return (
          <button
            key={dir}
            type="button"
            onClick={() => onStep(dir)}
            aria-label={t(dir < 0 ? "portfolio.prev" : "portfolio.next")}
            className={cn(
              "absolute top-1/2 inline-flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-bg/80 text-fg shadow-[0_0_0_1px_var(--color-border)] transition-[background-color,scale] duration-200 hover:bg-bg active:scale-[0.94] md:size-16",
              dir < 0 ? "left-3 md:left-6" : "right-3 md:right-6",
            )}
          >
            <Icon className="size-7 md:size-9" strokeWidth={1.75} />
          </button>
        );
      })}
    </dialog>
  );
}
