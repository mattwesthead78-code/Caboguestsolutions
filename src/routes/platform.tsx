import { createFileRoute, redirect } from "@tanstack/react-router";

// Old URL; Gastroly and Barfect now each have their own page.
export const Route = createFileRoute("/platform")({
  beforeLoad: ({ search, location }) => {
    const to = (search as { product?: string }).product === "bar" ? "/barfect" : "/gastroly";
    throw redirect({ to, hash: location.hash || undefined, replace: true });
  },
});
