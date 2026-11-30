import { useState, type FormEvent } from "react";
import { BedDouble, Building2, Martini, Mail, UtensilsCrossed } from "lucide-react";
import { Input, Label, Textarea } from "@/components/ui/field";
import { email } from "@/lib/content";
import type { MessageKey } from "@/lib/messages";
import { useCopy } from "@/lib/use-copy";

const businesses = [
  { id: "hotel", icon: BedDouble },
  { id: "restaurant", icon: UtensilsCrossed },
  { id: "bar", icon: Martini },
  { id: "other", icon: Building2 },
] as const;

export type BusinessId = (typeof businesses)[number]["id"];

export const isBusinessId = (value: unknown): value is BusinessId =>
  businesses.some((b) => b.id === value);
type Translate = (key: MessageKey) => string;

export type Draft = {
  business: BusinessId;
  name: string;
  property: string;
  note: string;
};

function businessLabel(id: BusinessId, kind: "short" | "name", t: Translate): string {
  return id === "other" ? t("form.other") : t(`ind.${id}.${kind}`);
}

export function composeMessage(draft: Draft, t: Translate): string {
  const type = businessLabel(draft.business, "name", t);
  const property = draft.property.trim();
  const name = draft.name.trim();
  const note = draft.note.trim();
  // Function replacers, so a "$&" typed by the visitor stays literal.
  return [
    t("form.wa.hello"),
    t("form.wa.business").replace("{type}", () => type),
    property && t("form.wa.property").replace("{property}", () => property),
    name && t("form.wa.name").replace("{name}", () => name),
    note,
  ]
    .filter(Boolean)
    .join("\n");
}

const legendClass = "font-display text-xl font-medium text-fg";
const focusRing =
  "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent";

export function InquiryForm({ business = "hotel" }: { business?: BusinessId }) {
  const { t } = useCopy();
  const [draft, setDraft] = useState<Draft>({
    business,
    name: "",
    property: "",
    note: "",
  });
  const message = composeMessage(draft, t);
  const type = businessLabel(draft.business, "name", t);
  const subject = `RackFolio · ${type}`;
  // RFC 6068 wants CRLF line breaks in a mailto body.
  const body = message.replaceAll("\n", "\r\n");
  const href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  function set<K extends keyof Draft>(field: K, value: Draft[K]) {
    setDraft((d) => ({ ...d, [field]: value }));
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    window.location.href = href;
  }

  const optional = (
    <span className="ml-2 font-normal normal-case tracking-normal text-subtle">
      {t("form.optional")}
    </span>
  );

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-10 rounded-[1.75rem] bg-surface p-6 shadow-[0_0_0_1px_var(--color-border)] md:p-10"
    >
      <fieldset>
        <legend className={legendClass}>{t("form.type")}</legend>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {businesses.map(({ id, icon: Icon }) => {
            return (
              <label
                key={id}
                className={`group flex min-h-20 cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl bg-bg/40 px-3 py-4 text-sm font-medium text-muted shadow-[0_0_0_1px_var(--color-border)] transition-[background-color,box-shadow,color] duration-150 hover:text-fg has-checked:bg-raised has-checked:text-fg has-checked:shadow-[0_0_0_2px_var(--color-accent)] ${focusRing}`}
              >
                <input
                  type="radio"
                  name="business"
                  value={id}
                  checked={draft.business === id}
                  onChange={() => set("business", id)}
                  className="sr-only"
                />
                <Icon
                  className="size-5 text-subtle transition-colors group-has-checked:text-accent"
                  aria-hidden="true"
                />
                {businessLabel(id, "short", t)}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <Label htmlFor="name">
              {t("form.name")}
              {optional}
            </Label>
            <Input
              id="name"
              autoComplete="name"
              value={draft.name}
              onChange={(e) => set("name", e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="property">
              {t("form.property")}
              {optional}
            </Label>
            <Input
              id="property"
              autoComplete="organization"
              value={draft.property}
              onChange={(e) => set("property", e.target.value)}
            />
          </div>
        </div>
        <div>
          <Label htmlFor="note">
            {t("form.topic")}
          </Label>
          <Textarea
            id="note"
            className="min-h-24"
            value={draft.note}
            // mailto: links over ~2,000 characters are dropped by Outlook and Windows Mail.
            maxLength={500}
            onChange={(e) => set("note", e.target.value)}
            placeholder={t("form.placeholder")}
          />
        </div>
      </div>

      <div>
        <a
          href={href}
          data-magnetic
          className="btn-motion inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-fg px-6 text-sm font-medium text-bg hover:bg-accent hover:text-accent-fg sm:w-auto"
        >
          <Mail className="size-4" aria-hidden="true" />
          {t("form.send")}
        </a>
        <p className="mt-3 text-xs leading-relaxed text-muted">
          {t("form.sendNote")}{" "}
          <a
            href={`mailto:${email}`}
            className="font-medium text-fg underline decoration-border underline-offset-4 hover:decoration-fg"
          >
            {email}
          </a>
        </p>
        {/* Two text inputs block implicit submission unless the form has a submit button. */}
        <button type="submit" tabIndex={-1} aria-hidden="true" className="sr-only">
          {t("form.send")}
        </button>
      </div>
    </form>
  );
}
