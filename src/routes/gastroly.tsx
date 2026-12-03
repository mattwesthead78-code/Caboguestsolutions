import { createFileRoute } from "@tanstack/react-router";
import { ProductPage } from "@/components/product-page";
import { localizedTitle } from "@/lib/messages";

export const Route = createFileRoute("/gastroly")({
  head: localizedTitle("meta.gastroly.title"),
  component: () => <ProductPage id="gastroly" />,
});
