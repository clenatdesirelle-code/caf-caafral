import { createFileRoute } from "@tanstack/react-router";
import { FramePage } from "@/components/AppNav";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CAAFRAL — African Coffee & Cocoa Trade" },
      {
        name: "description",
        content:
          "CAAFRAL: origin-direct African coffee & cocoa trade platform, powered by 13 specialized AI agents.",
      },
      { property: "og:title", content: "CAAFRAL — African Coffee & Cocoa Trade" },
      { property: "og:description", content: "CAAFRAL: origin-direct African coffee & cocoa trade platform, powered by 13 specialized AI agents." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <FramePage src="/pages/home.html" title="CAAFRAL — Home" />,
});
