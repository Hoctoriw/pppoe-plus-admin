import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const confirmProspectUnsubscribe = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => z.object({ token: z.string().min(10).max(800) }).parse(d))
  .handler(async ({ data }) => {
    const secret = process.env["PROSPECT_UNSUBSCRIBE_SECRET"];
    if (!secret) return { ok: false as const };
    const { verifyUnsubscribeToken, markProspectUnsubscribed } = await import("@/lib/prospect-unsubscribe.server");
    const email = verifyUnsubscribeToken(secret, data.token);
    if (!email) return { ok: false as const };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    await markProspectUnsubscribed(supabaseAdmin, email);
    return { ok: true as const };
  });
