import { createFileRoute } from "@tanstack/react-router";
import { ProductPage } from "@/components/product-page";
import { localizedSeo, messages } from "@/lib/messages";
import { softwareJsonLd } from "@/lib/seo";
import type { Locale } from "@/lib/i18n";

export const Route = createFileRoute("/barfect")({
  head: ({ matches }) => {
    const seo = localizedSeo("meta.barfect.title", "meta.barfect.description", "/barfect")({
      matches,
    });
    const locale = (matches[0]?.loaderData as Locale | undefined) ?? "en";
    return {
      ...seo,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            softwareJsonLd("Barfect", "/barfect", messages[locale]["meta.barfect.description"]),
          ),
        },
      ],
    };
  },
  component: () => <ProductPage id="bar" />,
});
