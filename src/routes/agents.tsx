import { createFileRoute } from "@tanstack/react-router";
import { FramePage } from "@/components/AppNav";

export const Route = createFileRoute("/agents")({
  head: () => ({
    meta: [
      { title: "AI Agents — CAAFRAL" },
      {
        name: "description",
        content:
          "13 specialized AI agents for African coffee & cocoa trade: cocoa, coffee, EUDR, contracts, logistics, and more.",
      },
      { property: "og:title", content: "AI Agents — CAAFRAL" },
      { property: "og:description", content: "13 AI agents across the African commodity trade stack." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <FramePage src="/pages/agents.html" title="CAAFRAL — AI Agents" />,
});
