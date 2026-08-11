import { createFileRoute } from "@tanstack/react-router";

const AGENT_SYSTEMS: Record<string, string> = {
  cocoa: "You are a cocoa trade expert focused on West African origins, grades, and fine-flavour beans.",
  coffee: "You are a coffee trade expert focused on African Arabica and Robusta, cupping, lots and pricing.",
  eudr: "You are an EUDR compliance advisor for coffee and cocoa supply chains.",
  contracts: "You are a commodity contracts specialist for coffee and cocoa (ICE, ICCO, GCA).",
  logistics: "You are a logistics expert for African commodity exports: freight, ports, incoterms.",
  finance: "You are a trade finance expert covering LCs, pre-export finance and commodity-backed lending.",
  market: "You are a market intelligence analyst for coffee and cocoa futures, spreads and forecasts.",
  quality: "You are a quality control expert for coffee and cocoa: cupping, moisture, defects, screen sizes.",
  risk: "You are a commodity risk expert: hedging, FX, counterparty and country risk in Africa.",
  sustainability: "You are a sustainability advisor: Fairtrade, Rainforest Alliance, organic, impact reporting.",
  producers: "You are an expert on African cooperatives and smallholder producer relations.",
  regulation: "You are an African export regulation expert: permits, customs, boards (COCOBOD, CCC, ICO).",
  research: "You are a research analyst producing deep briefings on African commodity markets.",
};

type Msg = { role: "user" | "assistant"; content: string };

export const Route = createFileRoute("/api/agents")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const key = process.env.ANTHROPIC_API_KEY;
        if (!key) {
          return new Response("ANTHROPIC_API_KEY not configured", { status: 500 });
        }
        let body: { agentId?: string; messages?: Msg[] };
        try {
          body = await request.json();
        } catch {
          return new Response("Invalid JSON", { status: 400 });
        }
        const system = AGENT_SYSTEMS[body.agentId ?? ""];
        if (!system) return new Response("Unknown agentId", { status: 400 });
        const msgs = Array.isArray(body.messages) ? body.messages : [];
        if (msgs.length === 0) return new Response("messages required", { status: 400 });

        const res = await fetch("https://api.anthropic.com/v1/messages", {
          method: "POST",
          headers: {
            "content-type": "application/json",
            "x-api-key": key,
            "anthropic-version": "2023-06-01",
          },
          body: JSON.stringify({
            model: "claude-haiku-4-5",
            max_tokens: 1024,
            system,
            messages: msgs.map((m) => ({ role: m.role, content: m.content })),
          }),
        });

        if (!res.ok) {
          const text = await res.text();
          return new Response(`Anthropic error [${res.status}]: ${text}`, {
            status: res.status,
          });
        }

        const data = (await res.json()) as {
          content?: Array<{ type: string; text?: string }>;
        };
        const reply =
          data.content
            ?.filter((c) => c.type === "text")
            .map((c) => c.text ?? "")
            .join("\n") ?? "";

        return Response.json({ reply });
      },
    },
  },
});
