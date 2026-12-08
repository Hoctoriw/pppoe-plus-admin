import { createHmac, timingSafeEqual } from "crypto";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

const SITE = "https://rede.syncrontelecom.com";
const b64 = (s: string) => Buffer.from(s, "utf8").toString("base64url");
const sign = (secret: string, email: string) => createHmac("sha256", secret).update("prospect-unsubscribe:" + email).digest("base64url");

export function unsubscribeToken(secret: string, email: string) {
  const e = email.trim().toLowerCase();
  return `${b64(e)}.${sign(secret, e)}`;
}

/** Returns the email only when the token was signed by this panel. */
export function verifyUnsubscribeToken(secret: string, token: string): string | null {
  const [p, s] = token.split(".");
  if (!p || !s || token.split(".").length !== 2) return null;
  let email: string;
  try { email = Buffer.from(p, "base64url").toString("utf8"); } catch { return null; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 255) return null;
  const a = Buffer.from(s), b = Buffer.from(sign(secret, email));
  return a.length === b.length && timingSafeEqual(a, b) ? email : null;
}

export const unsubscribeLinks = (token: string) => ({
  page: `${SITE}/descadastrar?t=${encodeURIComponent(token)}`,
  oneClick: `${SITE}/api/public/unsubscribe?t=${encodeURIComponent(token)}`,
});

/** Marks only an existing prospect as unsubscribed; never creates rows. */
export async function markProspectUnsubscribed(db: SupabaseClient<Database>, email: string) {
  const { error } = await db.from("prospects").update({ status: "descadastrado", claimed_at: null }).eq("email", email);
  if (error) throw new Error(error.message);
}
