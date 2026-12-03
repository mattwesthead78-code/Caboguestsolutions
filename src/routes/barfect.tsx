import { createFileRoute } from "@tanstack/react-router";
import { ProductPage } from "@/components/product-page";
import { localizedTitle } from "@/lib/messages";

export const Route = createFileRoute("/barfect")({
  head: localizedTitle("meta.barfect.title"),
  component: () => <ProductPage id="bar" />,
});
