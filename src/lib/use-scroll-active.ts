import { useEffect, useRef, useState } from "react";

// Which item of a scrolling list sits in the middle band of the viewport.
// Pass register(i) as each item's ref.
export function useScrollActive<T extends HTMLElement>() {
  const [active, setActive] = useState(0);
  const refs = useRef<(T | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting)
            setActive(refs.current.indexOf(entry.target as T));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    for (const el of refs.current) if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const register = (i: number) => (el: T | null) => {
    refs.current[i] = el;
  };

  return { active, register };
}
