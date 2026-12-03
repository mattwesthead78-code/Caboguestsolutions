import { createFileRoute, redirect } from "@tanstack/react-router";

// Old URL; the demo film now lives on the RackFolio page.
export const Route = createFileRoute("/demo")({
  beforeLoad: () => {
    throw redirect({ to: "/rackfolio", hash: "demo", replace: true });
  },
});
