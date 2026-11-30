import { createFileRoute, redirect } from "@tanstack/react-router";

// Old URL; the page now lives inside the Software section.
export const Route = createFileRoute("/work")({
  beforeLoad: () => {
    throw redirect({ to: "/platform", hash: "portfolio", replace: true });
  },
});
