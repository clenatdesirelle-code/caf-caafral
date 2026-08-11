import { createFileRoute } from "@tanstack/react-router";
import { FramePage } from "@/components/AppNav";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — CAAFRAL" },
      { name: "description", content: "CAAFRAL trade dashboard: live prices, contracts, logistics, and market intelligence." },
      { property: "og:title", content: "Dashboard — CAAFRAL" },
      { property: "og:description", content: "Live prices, contracts, and market intelligence." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <FramePage src="/pages/dashboard.html" title="CAAFRAL Dashboard" />,
});
