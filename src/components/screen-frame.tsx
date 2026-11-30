import type { CSSProperties, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { useCopy } from "@/lib/use-copy";
import { cn } from "@/lib/utils";

/** A product screen in glass with a window bar, leaning toward the pointer. */
export function ScreenFrame({
  title,
  children,
  className,
  liveClassName,
}: {
  title: ReactNode;
  children: ReactNode;
  className?: string;
  liveClassName?: string;
}) {
  const { t } = useCopy();
  return (
    <figure data-tilt className={cn("hero-frame", className)}>
      <figcaption className="flex items-center gap-2 px-4 py-2.5 text-[12px] font-medium tracking-wide text-fg/75">
        <span className="flex gap-1.5" aria-hidden="true">
          <i className="size-2 rounded-full bg-fg/25" />
          <i className="size-2 rounded-full bg-fg/25" />
          <i className="size-2 rounded-full bg-fg/25" />
        </span>
        <span className="ml-2">{title}</span>
        <span className={cn("ml-auto inline-flex items-center gap-2 text-accent", liveClassName)}>
          <span className="pulse-dot" aria-hidden="true" />
          {t("sim.guest")}
        </span>
      </figcaption>
      {children}
    </figure>
  );
}

/** A live event floating over a screen; `i` offsets its float. */
export function LiveChip({
  icon: Icon,
  i,
  children,
}: {
  icon: LucideIcon;
  i: number;
  children: ReactNode;
}) {
  return (
    <p style={{ "--i": i } as CSSProperties} className="live-chip">
      <span className="grid size-7 place-items-center rounded-full bg-accent text-accent-fg">
        <Icon className="size-3.5" strokeWidth={2.5} />
      </span>
      {children}
    </p>
  );
}
