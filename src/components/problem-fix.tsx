import { ArrowRight, Check, X } from "lucide-react";
import { Title } from "@/components/site-shell";
import type { MessageKey } from "@/lib/messages";
import { useCopy } from "@/lib/use-copy";

const k = (value: string) => value as MessageKey;

/** Problem → fix, one row per pain. `copy` is the message prefix for the rows; each needs `b1…bN` and `a1…aN`. */
export function ProblemFix({
  copy,
  rows = 4,
}: {
  copy: "home.problem" | "solutions.problem";
  rows?: number;
}) {
  const { t } = useCopy();
  const problems = Array.from({ length: rows }, (_, i) => i + 1);
  return (
    <section id="problem" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 md:px-8 md:py-28">
      <Title>{t(`${copy}.title`)}</Title>
      <div className="reveal mt-12 overflow-clip rounded-[1.75rem] bg-surface/40 shadow-[0_0_0_1px_var(--color-border)]">
        <div className="hidden grid-cols-[1fr_4rem_1fr] px-9 py-4 text-[12px] font-semibold uppercase tracking-[0.2em] md:grid">
          <p className="text-fg/70">{t("home.problem.before")}</p>
          <span />
          <p className="text-accent">{t(`${copy}.after`)}</p>
        </div>
        <ul>
          {problems.map((n) => (
            <li
              key={n}
              className="pf-row grid gap-3 border-t border-border px-6 py-6 first:border-t-0 md:grid-cols-[1fr_4rem_1fr] md:items-center md:gap-0 md:px-9 md:py-7 md:first:border-t"
            >
              <p className="flex gap-3.5 text-base leading-snug text-fg/70">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-danger/15 text-danger">
                  <X className="size-3.5" strokeWidth={3} />
                </span>
                <span className="pf-strike">{t(k(`${copy}.b${n}`))}</span>
              </p>
              <ArrowRight
                aria-hidden="true"
                className="pf-arrow ml-1 size-4 rotate-90 text-subtle md:mx-auto md:size-5 md:rotate-0"
              />
              <p className="pf-fix flex gap-3.5 text-base leading-snug font-medium text-fg">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-accent text-accent-fg">
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
                {t(k(`${copy}.a${n}`))}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
