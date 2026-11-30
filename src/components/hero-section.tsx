import { useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import { useCopy } from "@/lib/use-copy";

/** Full-screen photo hero: veils for legible type, and a pause button for everything that changes by itself. */
export function HeroSection({
  image,
  alt,
  children,
}: {
  image: string;
  alt: string;
  children: ReactNode;
}) {
  const { t } = useCopy();
  const [paused, setPaused] = useState(false);
  const Icon = paused ? Play : Pause;

  return (
    <section data-paused={paused || undefined} className="relative min-h-[100svh] overflow-hidden">
      <img
        src={image}
        alt={alt}
        fetchPriority="high"
        className="hero-photo absolute inset-0 h-full w-full object-cover"
      />
      <div className="hero-veil absolute inset-0 bg-gradient-to-t from-bg via-bg/70 to-bg/30" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-bg/80 to-transparent" />
      {children}
      <button
        type="button"
        onClick={() => setPaused((v) => !v)}
        aria-label={t(paused ? "chrome.play" : "chrome.pause")}
        className="absolute bottom-4 left-4 z-20 grid size-11 place-items-center rounded-full bg-bg/60 text-fg shadow-[0_0_0_1px_var(--color-border-strong)] transition-colors hover:bg-bg motion-reduce:hidden"
      >
        <Icon className="size-4" aria-hidden="true" />
      </button>
    </section>
  );
}
