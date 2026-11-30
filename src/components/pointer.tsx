import { useEffect } from "react";

/**
 * Pointer effects for mouse users, from one delegated listener:
 * a spotlight that follows the pointer across [data-spotlight] surfaces (via --sx/--sy),
 * [data-magnetic] buttons that drift toward the pointer while hovered,
 * and [data-tilt] figures that lean toward the pointer (via --rx/--ry).
 * Does nothing on touch screens or under reduced motion.
 */
export function Pointer() {
  useEffect(() => {
    const mq = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let magnet: HTMLElement | null = null;
    let tilt: HTMLElement | null = null;

    const onMove = (e: PointerEvent) => {
      if (!mq.matches) return;
      const target = e.target instanceof Element ? e.target : null;

      const spot = target?.closest<HTMLElement>("[data-spotlight]");
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty("--sx", `${e.clientX - r.left}px`);
        spot.style.setProperty("--sy", `${e.clientY - r.top}px`);
      }

      const next = target?.closest<HTMLElement>("[data-magnetic]") ?? null;
      if (next !== magnet && magnet) magnet.style.translate = "";
      magnet = next;
      if (magnet) {
        const r = magnet.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        magnet.style.translate = `${dx * 0.22}px ${dy * 0.3}px`;
      }

      const nextTilt = target?.closest<HTMLElement>("[data-tilt]") ?? null;
      if (nextTilt !== tilt && tilt) {
        tilt.style.removeProperty("--rx");
        tilt.style.removeProperty("--ry");
      }
      tilt = nextTilt;
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        tilt.style.setProperty("--rx", `${(px - 0.5) * 10}deg`);
        tilt.style.setProperty("--ry", `${(0.5 - py) * 8}deg`);
      }
    };

    // No pointermove arrives once the pointer is outside the window, so let go of everything here.
    const release = () => {
      if (magnet) magnet.style.translate = "";
      tilt?.style.removeProperty("--rx");
      tilt?.style.removeProperty("--ry");
      magnet = tilt = null;
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", release);
    return () => {
      release();
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", release);
    };
  }, []);

  return null;
}
