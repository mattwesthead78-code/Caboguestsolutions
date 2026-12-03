import { createFileRoute, redirect } from "@tanstack/react-router";

// Old URL; the guest app band sits at the foot of the Gastroly page.
export const Route = createFileRoute("/app")({
  beforeLoad: () => {
    throw redirect({ to: "/gastroly", hash: "app", replace: true });
  },
});
