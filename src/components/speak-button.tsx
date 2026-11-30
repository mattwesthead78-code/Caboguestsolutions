import type { CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useCopy } from "@/lib/use-copy";
import { cn } from "@/lib/utils";

export function SpeakButton({
  className,
  compact = false,
  href,
  onClick,
  style,
}: {
  className?: string;
  compact?: boolean;
  /** External link (e.g. WhatsApp) instead of the contact page. */
  href?: string;
  onClick?: () => void;
  style?: CSSProperties;
}) {
  const { t } = useCopy();
  const shared = {
    onClick,
    style,
    "data-magnetic": true,
    className: cn(
      "btn-motion group inline-flex w-fit shrink-0 items-center whitespace-nowrap gap-3 rounded-full bg-fg pl-5 pr-1 font-medium text-bg",
      "hover:bg-accent hover:text-accent-fg",
      compact
        ? "h-10 gap-2 pl-4 text-[13px]"
        : "h-12 text-sm",
      className,
    ),
  };
  const inner = (
    <>
      {t("cta.talk")}
      <span
        className={cn(
          "grid place-items-center rounded-full bg-bg text-fg",
          compact ? "size-8" : "size-10",
        )}
      >
        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
      </span>
    </>
  );

  return href ? (
    <a {...shared} href={href} target="_blank" rel="noopener noreferrer">
      {inner}
    </a>
  ) : (
    <Link {...shared} to="/contact">
      {inner}
    </Link>
  );
}
