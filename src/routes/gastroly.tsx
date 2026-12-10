import { createFileRoute } from "@tanstack/react-router";
import { ProductPage } from "@/components/product-page";
import { localizedSeo } from "@/lib/messages";

export const Route = createFileRoute("/gastroly")({
  head: localizedSeo("meta.gastroly.title", "meta.gastroly.description", "/gastroly"),
  component: () => <ProductPage id="gastroly" />,
});
