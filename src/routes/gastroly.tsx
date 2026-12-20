import { createFileRoute } from "@tanstack/react-router";
import { ProductPage } from "@/components/product-page";
import { localizedSeo, messages } from "@/lib/messages";
import { softwareJsonLd } from "@/lib/seo";
import type { Locale } from "@/lib/i18n";

export const Route = createFileRoute("/gastroly")({
  head: ({ matches }) => {
    const seo = localizedSeo("meta.gastroly.title", "meta.gastroly.description", "/gastroly")({
      matches,
    });
    const locale = (matches[0]?.loaderData as Locale | undefined) ?? "en";
    return {
      ...seo,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            softwareJsonLd("Gastroly", "/gastroly", messages[locale]["meta.gastroly.description"]),
          ),
        },
      ],
    };
  },
  component: () => <ProductPage id="gastroly" />,
});
