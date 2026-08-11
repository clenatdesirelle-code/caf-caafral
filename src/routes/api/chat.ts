import { createFileRoute } from "@tanstack/react-router";

type Msg = { role: "user" | "assistant"; content: string };

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const key = process.env.ANTHROPIC_API_KEY;
        if (!key) {
          return Response.json(
            { error: { message: "ANTHROPIC_API_KEY not configured" } },
            { status: 500 },
          );
        }
        let body: { system?: string; messages?: Msg[]; max_tokens?: number };
        try {
          body = await request.json();
        } catch {
          return Response.json({ error: { message: "Invalid JSON" } }, { status: 400 });
        }
        const messages = Array.isArray(body.messages) ? body.messages : [];
        if (messages.length === 0) {
          return Response.json({ error: { message: "messages required" } }, { status: 400 });
        }

        const res = await fetch("https://api.anthropic.com/v1/messages", {
          method: "POST",
          headers: {
            "content-type": "application/json",
            "x-api-key": key,
            "anthropic-version": "2023-06-01",
          },
          body: JSON.stringify({
            model: "claude-haiku-4-5",
            max_tokens: Math.min(Math.max(body.max_tokens ?? 1000, 1), 4096),
            system: body.system ?? "You are a helpful assistant.",
            messages: messages.map((m) => ({ role: m.role, content: m.content })),
          }),
        });

        const text = await res.text();
        // Return provider response verbatim so the agents.html client can read
        // data.content[0].text on success or data.error on failure.
        return new Response(text, {
          status: res.status,
          headers: { "content-type": "application/json" },
        });
      },
    },
  },
});
