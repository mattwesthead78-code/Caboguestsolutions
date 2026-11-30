import { createFileRoute, redirect } from "@tanstack/react-router";

// Old URL; the page now lives inside the Software section.
export const Route = createFileRoute("/demo")({
  beforeLoad: () => {
    throw redirect({ to: "/platform", hash: "demo", replace: true });
  },
});
