import { createFileRoute } from "@tanstack/react-router";
import { FramePage } from "@/components/AppNav";

export const Route = createFileRoute("/product")({
  head: () => ({
    meta: [
      { title: "Green Arabica Washed Grade AA — CAAFRAL" },
      {
        name: "description",
        content:
          "Premium Green Arabica Washed Grade AA. Transparent CIF pricing, free samples, freight calculator and order simulator — built for specialty buyers who care about origin, quality, and speed.",
      },
      { property: "og:title", content: "Green Arabica Washed Grade AA — CAAFRAL" },
      {
        property: "og:description",
        content:
          "Premium Green Arabica Washed Grade AA with transparent CIF pricing, free samples, and live commercial tools.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <FramePage src="/pages/product.html" title="CAAFRAL — Green Arabica Washed AA" />
  ),
});
