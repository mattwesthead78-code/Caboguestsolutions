import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useCopy } from "@/lib/use-copy";
import { cn } from "@/lib/utils";

export const THEME_KEY = "caboguest-theme";

/** Runs in <head> before paint so a saved light choice never flashes dark. */
export const themeInitScript = `try{if(localStorage.getItem("${THEME_KEY}")==="light")document.documentElement.dataset.theme="light"}catch(e){}`;

// Every toggle reads the <html> attribute, so the header and menu-panel copies never disagree.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
const isLight = () => document.documentElement.dataset.theme === "light";

export function ThemeToggle({ className }: { className?: string }) {
  const { t } = useCopy();
  const light = useSyncExternalStore(subscribe, isLight, () => false);

  function toggle() {
    const next = !isLight();
    const apply = () => {
      if (next) document.documentElement.dataset.theme = "light";
      else delete document.documentElement.dataset.theme;
    };
    // Crossfade the two palettes where the browser can; the reduced-motion rule in styles.css cuts it short.
    if (document.startViewTransition) document.startViewTransition(apply);
    else apply();
    try {
      localStorage.setItem(THEME_KEY, next ? "light" : "dark");
    } catch {
      // Private mode: the choice just won't persist.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t("chrome.theme")}
      aria-pressed={light}
      title={t("chrome.theme")}
      className={cn(
        "inline-flex size-11 items-center justify-center rounded-full text-fg transition-colors duration-150 hover:bg-raised",
        className,
      )}
    >
      {light ? <Moon className="size-[18px]" /> : <Sun className="size-[18px]" />}
    </button>
  );
}
