import { expect, test } from "bun:test";
import { unsubscribeToken, verifyUnsubscribeToken } from "../src/lib/prospect-unsubscribe.server";

const S = "segredo-de-teste-com-tamanho-suficiente";

test("unsubscribe link identifies the recipient it was signed for", () => {
  expect(verifyUnsubscribeToken(S, unsubscribeToken(S, " Provedor@Exemplo.com "))).toBe("provedor@exemplo.com");
});

test("forged or altered unsubscribe links cannot remove another contact", () => {
  const t = unsubscribeToken(S, "a@exemplo.com");
  const forged = Buffer.from("b@exemplo.com").toString("base64url") + "." + t.split(".")[1];
  expect(verifyUnsubscribeToken(S, forged)).toBeNull();
  expect(verifyUnsubscribeToken("outro-segredo-qualquer-123456", t)).toBeNull();
  expect(verifyUnsubscribeToken(S, "lixo")).toBeNull();
});
