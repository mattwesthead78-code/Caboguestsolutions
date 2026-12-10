import { createFileRoute } from "@tanstack/react-router";
import { ProductPage } from "@/components/product-page";
import { localizedSeo } from "@/lib/messages";

export const Route = createFileRoute("/barfect")({
  head: localizedSeo("meta.barfect.title", "meta.barfect.description", "/barfect"),
  component: () => <ProductPage id="bar" />,
});
