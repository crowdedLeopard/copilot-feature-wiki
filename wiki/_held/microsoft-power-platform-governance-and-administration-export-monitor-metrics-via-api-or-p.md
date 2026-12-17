---
title: "Power Platform Monitor: export daily metrics in OpenTelemetry format through the Power Platform API"
slug: "microsoft-power-platform-governance-and-administration-export-monitor-metrics-via-api-or-p"
roadmapId: 581784
topic: "power-platform"
products: ["Microsoft Power Platform governance and administration","Microsoft 365 admin center"]
summary: "Tenant admins can pull Monitor's daily metric totals for apps, flows and agents as OTLP JSON through a preview Power Platform API endpoint. Nothing leaves until an admin calls it; plan storage, access and the calling account first."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2027"
previewDate: "November CY2026"
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "unknown"
  notes: "Not yet published. The export page's prerequisites list an admin account, tenant-level analytics, resource IDs, dates, a REST client and a storage plan, and name no licence. Tenant-level analytics is free."
audiences: ["power-platform-admin","service-owner","security"]
tags: ["power-platform","power-platform-admin-center","monitor-hub","monitoring","data-export","telemetry","power-platform-cli","copilot-managed-runtime","analytics"]
sources:
  - title: "Export Monitor metrics with the Power Platform API"
    url: "https://learn.microsoft.com/power-platform/admin/monitoring/monitor-data-export"
    kind: "learn"
  - title: "Export Monitor metrics with the Power Platform API (preview)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/apps/monitor-export-metrics"
    kind: "learn"
  - title: "Monitor the health of your resources"
    url: "https://learn.microsoft.com/power-platform/admin/monitoring/monitoring-overview"
    kind: "learn"
  - title: "Tenant-level analytics"
    url: "https://learn.microsoft.com/power-platform/admin/tenant-level-analytics"
    kind: "learn"
  - title: "Permission reference"
    url: "https://learn.microsoft.com/power-platform/admin/programmability-permission-reference"
    kind: "learn"
  - title: "Microsoft Power Platform CLI Command Groups"
    url: "https://learn.microsoft.com/power-platform/developer/cli/reference/"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 581784"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=581784"
    kind: "roadmap"
  - title: "Which accounts hold an admin role that can call the export (Microsoft Entra admin center)"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    kind: "learn"
videos: []
related: ["power-pages-track-power-pages-performance-and-usage-with-monitor-hub","power-apps-monitor-generative-pages-with-out-of-the-box-application-insights-telemetry","data-residency"]
controls:
  - governs: "Whether Monitor collects the metrics the export returns (tenant-level analytics)"
    scope: "tenant"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Tenant settings > Analytics > Tenant-level analytics"
      docs: "https://learn.microsoft.com/power-platform/admin/tenant-level-analytics"
    api: null
    note: "Power Platform admin, Microsoft 365 Global admin or Delegated admin. Turning it off permanently deletes tenant-level aggregated data."
  - governs: "Which accounts hold an admin role that can call the export"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Identity > Roles & admins > role > Add assignments"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    api:
      kind: "graph"
      call: "POST /v1.0/roleManagement/directory/roleAssignments"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    note: "The request body sets principalId and roleDefinitionId. Microsoft 365 page: Power Platform, Global and AI admins can export; Power Platform page: tenant admins only."
confidence: "medium"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2026-12-01T23:59:32"
changes:
  - date: "2026-12-02"
    note: "New briefing: preview Power Platform API endpoint for exporting Monitor daily metrics, with its prerequisites, role rules and limits."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 78 statements confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 75 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-17"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 75
  confirmed: 71
  unconfirmed: 0
  contradicted: 4
  attempts: 1
  hash: "49a1183b23f6761a288e56d5f7b44009"
---

## What's changing

Tenant administrators get a Power Platform API endpoint that returns the daily metric totals shown in **Monitor** (the operational health area of the Power Platform admin center) in OpenTelemetry Protocol JSON (OTLP JSON), so they can keep the figures in storage they manage. Microsoft Learn documents it as the Monitor metrics export API (preview), called as `POST https://api.powerplatform.com/monitoringhub/environments/{environmentId}/resourceType/{resourceType}/resourceSubType/{resourceSubType}/exports/metrics?api-version=1`, which the page calls the "current draft route template". Results come back in pages linked by an `x-ms-continuation` header.

Each request covers one environment, one product and type, and 1 to 10 resource IDs; for more resources the page says to split the list into batches of at most 10. Supported resources are canvas, model-driven and code apps, cloud and desktop flows, and Copilot Studio agents. A separate Microsoft 365 admin page documents the same endpoint for Copilot Managed Runtime apps. Data points are aggregate measurements, such as app open success rate or cloud flow run count, not individual sessions or runs. Logs, recommendation text and triggered-alert records are not exported, and there is no hourly or current-day data.

Nothing is exported on arrival. Microsoft describes a historical pull that an admin makes, and says export doesn't schedule recurring calls, create a datastore or ingest data into a destination. The roadmap item also names the Power Platform CLI (PAC CLI) as a route. At the time of writing (December 2026) the CLI command reference lists no Monitor export command; Learn's sample script uses a PAC CLI authentication profile only to obtain the access token.

The roadmap item is **In development**, with preview targeted for November CY2026 and general availability for February CY2027. Learn already documents the endpoint as prerelease preview documentation.

## Why it matters

Monitor keeps daily aggregates for 30 days, so any longer trend needs a copy kept elsewhere. This endpoint lets the platform team keep that history and feed it into the same observability tools (Datadog, Splunk or any OTLP receiver) that watch the rest of the estate. It also lets operations colleagues see app, flow and agent health without being given Monitor or an admin role.

The trade-off is that every copy leaves Power Platform's own access model. Microsoft's page says sharing an exported copy doesn't grant access to Monitor or the export API, and who can read the copy is managed in your destination system, independently of Power Platform roles. Microsoft documents the call for tenant-level admin roles only, so the main design decision is which privileged identity a scheduled job will use. If nobody acts, nothing is exported.

## Risk assessment

**Data exposure**
- Exports hold per-resource daily aggregates keyed by resource ID, not sessions or raw events. Copies sit in your storage, outside Power Platform roles; apply your own classification, retention and access controls there.
- The prerequisite, tenant-level analytics, copies aggregated data from environments in every region into the default environment's region. Check this against data residency commitments before turning it on for the first time.

**Security & identity**
- The Power Platform page says only tenant admins can export; the Microsoft 365 page says Power Platform, Global and AI admins can, and Global Reader and AI Reader cannot. A scheduled export therefore needs a token for one of these roles (see the role row in the controls table).
- The Power Platform API permission reference lists no Monitor permission at the time of writing (December 2026), so a narrower app permission for unattended jobs is not yet documented.

**Autonomy & actions**
- No change: the endpoint returns data when called and does not schedule or deliver anything itself.

**Change & support**
- The route, `api-version=1` and the paging contract are described as draft preview. Expect changes before general availability, and do not treat the preview as production-ready.
- Turning off tenant-level analytics permanently deletes the tenant-level aggregated data, so exports are the only copy of older history.

## Cost and licensing

- **Licence:** Not yet published. The [export page](https://learn.microsoft.com/power-platform/admin/monitoring/monitor-data-export) lists admin roles, tenant-level analytics, IDs, dates, a REST client and a storage plan as prerequisites and names no licence.
- **Meter:** Microsoft documents no meter for the export at the time of writing. The [tenant-level analytics page](https://learn.microsoft.com/power-platform/admin/tenant-level-analytics) says tenant-level analytics is free and comes with no additional cost.
- **Indirect costs:** your organisation owns the storage, scheduler, retry logic, ingestion pipeline and retention, so destination storage and any Datadog or Splunk ingestion charges fall on you. Microsoft notes that OTLP output is not itself an ingestion pipeline; a receiver, exporter or transformation might be needed. The [Monitor overview](https://learn.microsoft.com/power-platform/admin/monitoring/monitoring-overview) says Monitor doesn't require Azure subscriptions.

## Scope

- **Who can export:** tenant admins only, per the Power Platform page and the roadmap item; Power Platform, Global and AI admins, per the Microsoft 365 page for Copilot Managed Runtime apps. Environment admins are not supported yet; the roadmap says they will be in a future release.
- **Resources:** Power Apps canvas, model-driven and code apps; Power Automate cloud and desktop flows; Copilot Studio agents; Copilot Managed Runtime apps.
- **Dates:** whole days at least one day old and within the last 30 days. Microsoft's Monitor overview separately says metrics are available for up to 28 days, so confirm the usable window.
- **Prerequisite:** tenant-level analytics turned on.
- **Clouds:** the roadmap lists Worldwide (Standard Multi-Tenant). The tenant-level analytics page says that feature is pending availability in Government and Sovereign clouds.
- **Platform:** Web, per the roadmap.

## Governance guidance

### Before rollout
- Turn on tenant-level analytics if it is off, after checking the cross-region copy against your [data residency](/concepts/data-residency/) commitments.
- Decide which admin account or role holder will run exports, and assign the role in Microsoft Entra rather than reusing a personal Global Administrator account.
- Choose the destination store and set its access, encryption and retention before the first export.
- List the app, flow and agent IDs to export per environment, in batches of at most 10.

### At rollout
- Schedule each export at most once a day per day of data, as Microsoft advises, since repeat requests return the same figures.
- Follow every `x-ms-continuation` page before marking an export complete.
- Confirm that the destination accepts historical timestamps, units and dimensions before a large backfill.

### After rollout
- Reconcile returned coverage against the resource list, treating missing points as missing rather than zero.
- Review who can read the destination store, since Power Platform roles do not govern it.
- Recheck the route and version on the Learn page before general availability, targeted for February CY2027.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Monitor collects the metrics the export returns (tenant-level analytics)</strong><br><small>Tenant</small><br><small class="controls__note">Power Platform admin, Microsoft 365 Global admin or Delegated admin. Turning it off permanently deletes tenant-level aggregated data.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Tenant settings › Analytics › Tenant-level analytics <a href="https://learn.microsoft.com/power-platform/admin/tenant-level-analytics" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which accounts hold an admin role that can call the export</strong><br><small>Tenant</small><br><small class="controls__note">The request body sets principalId and roleDefinitionId. Microsoft 365 page: Power Platform, Global and AI admins can export; Power Platform page: tenant admins only.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Identity › Roles &amp; admins › role › Add assignments <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/roleManagement/directory/roleAssignments</code> <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Access to the export follows from holding a qualifying admin role, and Monitor data exists only when tenant-level analytics is on. Turning on tenant-level analytics needs a Power Platform admin, Microsoft 365 Global admin or Delegated admin. Assigning Entra roles needs at least Privileged Role Administrator. Turning tenant-level analytics off removes Monitor data but also permanently deletes tenant-level aggregates, so it is not a practical way to block exports. Access to exported copies is managed in your destination system, independently of Power Platform roles.

## Open questions

- Will a service principal be able to call the export endpoint for unattended jobs, and which Power Platform API permission will it need? Watch the permission reference.
- Will the PAC CLI get a dedicated export command, as the roadmap item says, and under which command group?
- Which window applies in practice: the export page's 30 days or the Monitor overview's 28 days?
- When will environment admins be able to export, and will they be limited to their own environments?
- Will the route or `api-version` change between preview and general availability?

<!-- rationale
risk: Low. Export is a pull that only tenant-level admins can make, and it returns daily aggregates rather than sessions or raw events; the exposure is in the copies your organisation stores.
cost: Low. Microsoft publishes no licence or meter for the export at the time of writing, and tenant-level analytics is free; the known costs are admin time and the storage and ingestion your organisation runs.
impact: Low. Only Power Platform and tenant administrators call the export; makers and users see no change.
-->

<!-- verifier-findings (2026-12-17, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Open questions: dedicated PAC CLI command; What's changing: CLI paragraph / absence: Whether PAC CLI will get a dedicated export command, and its command group, remain open questions. | Found: If you don't want to write a script, use the `pac monitoring-hub export-metrics` command to send an export request from your terminal. | Fix: Remove the PAC CLI open question. Replace the stale CLI caveat in What's changing with: 'Learn now documents pac monitoring-hub export-metrics for PAC CLI 2.16.1 or later, using an active admin authentication profile in the same tenant as the environment.' Cite https://learn.microsoft.com/power-platform/admin/monitoring/monitor-data-export#export-the-metrics. | Source: https://learn.microsoft.com/power-platform/admin/monitoring/monitor-data-export
- [contradicted, blocker] Scope: Prerequisite; Cost and licensing: Licence; front matter: licensing.notes / applicability: The environment prerequisite is presented as tenant-level analytics turned on, without a Managed Environment restriction. | Found: The environment where you're exporting from needs to be a Managed Environment. | Fix: Qualify Scope's prerequisite and the prerequisite descriptions in licensing.notes and Cost and licensing with: 'The Power Platform export page requires tenant-level analytics to be turned on and the source environment to be a Managed Environment.' Cite https://learn.microsoft.com/power-platform/admin/monitoring/monitor-data-export#prerequisites. Attribute this requirement to that page rather than to the separate Copilot Managed Runtime article. | Source: https://learn.microsoft.com/power-platform/admin/monitoring/monitor-data-export
- [contradicted, blocker] front matter: licensing.model; Cost and licensing: Licence; rationale: cost / licensing: The export's licensing model is unknown and licensing is not yet published. | Found: Managed environments are included as an entitlement in the following licenses: Power Apps Premium, Power Automate Premium, Microsoft Copilot Studio | Fix: Set licensing.model to 'included'. Replace the unqualified 'Not yet published' licensing statements in licensing.notes, Cost and licensing and the cost rationale with: 'The Power Platform export page requires a Managed Environment. Managed Environments are included in qualifying standalone licences, including Power Apps Premium and Power Automate Premium; qualifying pay-as-you-go meters also satisfy the entitlement. No export-specific meter is published.' Cite https://learn.microsoft.com/power-platform/admin/monitoring/monitor-data-export#prerequisites and https://learn.microsoft.com/power-platform/admin/managed-environment-licensing. Do not imply that a qualifying user licence is a separate export-operator licence. | Source: https://learn.microsoft.com/power-platform/admin/managed-environment-licensing
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance: Before rollout; Governance controls / consistency: The checklist's destination access, encryption and retention controls are not represented in the controls table. | Found: Choose the destination store and set its access, encryption and retention before the first export. / Controls table: tenant-level analytics; which accounts hold an admin role that can call the export. | Fix: The checklist step 'Choose the destination store and set its access, encryption and retention before the first export' has no corresponding row. Clarify that destination-specific controls are outside this Power Platform controls table; do not add an unverified destination path or command.
-->
