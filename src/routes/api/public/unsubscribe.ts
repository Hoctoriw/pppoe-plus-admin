import { createFileRoute } from "@tanstack/react-router";

// One-click unsubscribe (RFC 8058) used by Gmail/Outlook "Cancelar inscrição".
export const Route = createFileRoute("/api/public/unsubscribe")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const secret = process.env["PROSPECT_UNSUBSCRIBE_SECRET"];
        const token = new URL(request.url).searchParams.get("t") ?? "";
        if (!secret || token.length > 800) return new Response("invalid", { status: 400 });
        const { verifyUnsubscribeToken, markProspectUnsubscribed } = await import("@/lib/prospect-unsubscribe.server");
        const email = verifyUnsubscribeToken(secret, token);
        if (!email) return new Response("invalid", { status: 400 });
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        await markProspectUnsubscribed(supabaseAdmin, email);
        return new Response("ok");
      },
    },
  },
});
