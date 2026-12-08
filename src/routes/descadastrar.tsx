import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { CheckCircle2, MailX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { confirmProspectUnsubscribe } from "@/lib/prospect-unsubscribe.functions";

const TITLE = "Cancelar recebimento de e-mails | Syncron ISP";
const DESC = "Confirme que não deseja mais receber e-mails de apresentação do Syncron ISP.";

export const Route = createFileRoute("/descadastrar")({
  validateSearch: (s: Record<string, unknown>) => ({ t: typeof s["t"] === "string" ? s["t"] : "" }),
  head: () => ({
    meta: [
      { title: TITLE }, { name: "description", content: DESC },
      { property: "og:title", content: TITLE }, { property: "og:description", content: DESC },
      { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Unsubscribe,
});

function Unsubscribe() {
  const { t } = Route.useSearch();
  const confirm = useServerFn(confirmProspectUnsubscribe);
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  const run = async () => {
    setState("busy");
    try { setState((await confirm({ data: { token: t } })).ok ? "done" : "error"); } catch { setState("error"); }
  };
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md rounded-xl border bg-card p-8 text-center">
        {state === "done" ? (
          <>
            <CheckCircle2 className="mx-auto h-10 w-10 text-primary" />
            <h1 className="mt-4 text-2xl font-bold">E-mail removido</h1>
            <p className="mt-2 text-muted-foreground">Você não receberá mais e-mails de apresentação do Syncron ISP.</p>
          </>
        ) : (
          <>
            <MailX className="mx-auto h-10 w-10 text-muted-foreground" />
            <h1 className="mt-4 text-2xl font-bold">Parar de receber e-mails?</h1>
            <p className="mt-2 text-muted-foreground">Confirme para sair da nossa lista de contatos.</p>
            {state === "error" && <p className="mt-3 text-sm text-destructive">Link inválido ou expirado. Responda o e-mail com "SAIR".</p>}
            <Button className="mt-6 w-full" disabled={!t || state === "busy"} onClick={run}>
              {state === "busy" ? "Removendo…" : "Sim, quero sair da lista"}
            </Button>
          </>
        )}
      </div>
    </main>
  );
}
