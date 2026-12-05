<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->
- MikroTik integration uses RouterOS 7 REST (HTTPS, basic auth) from server functions in src/lib/mikrotik.*; router credentials live in admin-only `routers` table and are read via service role after role check — why: Workers can only reach routers over HTTP(S), and passwords must never reach the browser.
- Boleto emission goes through provider adapters in src/lib/billing.server.ts (Asaas first); API keys live in admin-only `bank_accounts` table, read via service role after role check. The Asaas webhook (/api/public/webhooks/asaas) never trusts the payload — it confirms payment status via the provider API before marking invoices paid — why: fake webhook posts must not trigger baixa automática.
- The local FreeRADIUS server (installed by public/radius-install.sh) queries the panel through rlm_rest at /api/public/radius/{authorize,accounting}, authenticated by a per-owner token (owner_id.HMAC of RADIUS_API_TOKEN; legacy global token maps to the platform admin) and every query filters by that owner — why: one appliance must never see another tenant's routers/customers; also: the database password isn't available and RADIUS uses UDP, so HTTPS is the only bridge.
- Multi-tenant: every business table (plans, customers, routers, bank_accounts, invoices, customer_equipment) has owner_id (default auth.uid()) and RLS owner_id = auth.uid(); service-role server code must always filter by owner_id = context.userId — why: each user runs a fully isolated ISP panel. user_roles 'admin' now means platform admin (users page, RADIUS installer).
- Maps use Leaflet + OpenStreetMap tiles (loaded dynamically in the browser); address geocoding is authenticated and server-side via Nominatim — why: no API key/referer restrictions, and coordinates stay tenant-scoped.
- License Pix supports Asaas or Mercado Pago (license_settings.provider); both webhooks re-check status on the provider API before approving — why: fake webhook posts must not unlock licenses.
- New-account trials read app_settings through the signup license trigger; only platform admins may change the duration via set_trial_days, and existing expirations are never recalculated — why: configurable trials must not modify purchased or already granted access.
- FTTH data is client-edited under tenant RLS; each child stores cable data, selected fiber, and ordered anchors, with live signal and routed-distance calculation. New children of unbalanced splitters default to the higher-percentage pass output.
- Fiber colors share a browser-safe reference module and semantic CSS tokens; CEO connection diagrams derive from existing parent/fiber/port records, not separate splice records — why: color labels and diagrams must stay consistent without duplicating network data.
- Routers with via_agent=true are reached through the local Syncron Bridge (public/radius-bridge.sh) polling /api/public/radius/{commands,result}; ros() queues into router_commands (service-role only) and waits — why: the cloud cannot reach private router IPs.
- Direct RouterOS requests use a shared guard that matches an approval to the router UUID, tenant and canonical HTTPS origin on every request, with redirects disabled; approval actions check platform admin before privileged access — why: edits, backups and alternate callers must not bypass destination authorization.
- Appliance heartbeats retire legacy empty-machine-ID copies only when owner, hostname and nonempty local IP match; shared lists apply the same rule and UI keys use UUIDs — why: agent upgrades must not duplicate appliances or merge different servers by name.
- User contact history is platform-admin-only; each recipient gets a durable row before delivery, with provider acceptance distinguished from confirmed delivery and continuations linked to the original message — why: support follow-ups must not lose context or falsely claim inbox delivery.
- Prospect automation is platform-admin-only and paused by default; a managed daily callback claims each local day atomically, and manual/automatic Brevo sends share per-contact reservations — why: concurrent or repeated requests must not duplicate prospecting emails.
- Manual and automatic prospect quantities share a browser-safe validation schema — why: both server entry points must enforce the same configurable range.
- Role lookup is self-only except platform admins and trusted service calls; FTTH entitlement is enforced by a restrictive database policy, customer-plan links require matching owners, and agent cleanup is owner-scoped — why: direct calls must preserve tenant isolation and paid access.
- Subscriber portal tokens bind to current customer credentials, owner and status and are rechecked before invoice reads; never return the credential digest or password — why: changed credentials or status must revoke previously issued access without blocking suspended customers from paying bills.
