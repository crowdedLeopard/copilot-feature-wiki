---
title: "Microsoft 365 Copilot connectors: ServiceNow Tickets connector ingests inactive tickets and refreshes ticket status"
slug: "m365-copilot-ticket-status-updates-more-frequently-in-servicenow-tickets-copilot-connector"
roadmapId: 505437
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "The ServiceNow Tickets Copilot connector now ingests inactive as well as active tickets by default, so ticket status in Copilot answers stays current. Admins can edit the query filter on existing connections to include inactive tickets."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2026"
previewDate: "December CY2025"
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "mixed"
  notes: "Per Microsoft's connector prerequisites, synced connectors serve Microsoft Search with any Microsoft 365 plan, and Copilot grounding with the Microsoft 365 Copilot add-on or Microsoft 365 E7; Microsoft 365 with a Copilot Studio licence, or Microsoft 365 Copilot pay-as-you-go, supports Microsoft Search and agents, but not Copilot grounding. Nothing specific to this change is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["copilot-connectors","servicenow","m365-copilot","m365-admin-center","admin-controls"]
sources:
  - title: "Microsoft 365 Roadmap 505437"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=505437"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Deploy the ServiceNow Tickets Copilot connector"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/servicenow-tickets-deployment"
    kind: "learn"
  - title: "ServiceNow Tickets connector overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/servicenow-tickets-overview"
    kind: "learn"
  - title: "Manage connector connections"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector"
    kind: "learn"
  - title: "Prerequisites for deploying connectors"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites"
    kind: "learn"
  - title: "Copilot connectors versus Power Platform connectors as knowledge sources"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/knowledge-graph-vs-power-platform-connectors"
    kind: "learn"
  - title: "Update externalConnection"
    url: "https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-update?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["m365-copilot-admins-can-now-edit-user-mappings-and-query-filters-for-servicenow-connector","copilot-connectors","m365-copilot-admins-can-manage-access-more-precisely-with-support-for-nested-permissions-i","m365-copilot-edit-capability-for-selecting-permission-reading-option-for-existing-servicen","m365-admin-center-usage-reports-m365-copilot-connectors"]
controls:
  - governs: "Which ServiceNow tickets an existing connection indexes (query string), including inactive tickets"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connection > Edit connection"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector"
    api: null
    note: "AI administrator role. The manage page lists Query string (ServiceNow) as editable on a published connection; editing might trigger a full crawl."
  - governs: "Which users can see indexed ServiceNow tickets, by table, user field or ServiceNow role"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Connectors > Gallery > ServiceNow Tickets > Users > Access permissions > Only people with access to this data source > table > Add rule"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/servicenow-tickets-deployment"
    api: null
    note: "Set when creating the connection: select Only people with access to this data source and add at least one rule per indexed table. Everyone isn't supported."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-02-10T00:15:36"
changes:
  - date: "2026-11-29"
    note: "New briefing: ServiceNow Tickets connector ingests inactive tickets by default; Learn gives two different default query filters, and existing connections are edited in place."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 62 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected: Copilot Studio and pay-as-you-go licences support Microsoft Search and agents but not grounding; newly indexed tickets described as inactive; authentication and connector-action statements narrowed; action set to prepare; access-rule path completed."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 75 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-11-29"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 75
  confirmed: 73
  unconfirmed: 1
  contradicted: 1
  attempts: 2
  hash: "ba2fd3781d10530ef5ef38033a368ac0"
---

## What's changing

The ServiceNow Tickets Copilot connector now indexes inactive tickets as well as active ones, so changes in ticket status show up in Copilot answers. The roadmap item explains that the connector "did not use to correctly update the ticket status because of not ingesting inactive tickets", and states that by default Copilot connectors now ingest both active and inactive tickets. Microsoft's release notes (February 10, 2026) say the same and add that admins can edit the data query filter to include inactive tickets for existing connections.

The query filter is the connection's **Query string**, a ServiceNow encoded query that decides which tickets are indexed. Microsoft Learn's deployment page gives two different defaults for it at the time of writing (November 2026): its table of default values lists `Active=true^sys_created_on>javascript:gs.beginningOfLast6Months()`, while its Query string section gives `sys_created_on>javascript:gs.beginningOfLast6Months()`, without the `Active=true` condition. This briefing reports both. Either way, the default keeps a creation-date condition, and the incident table is the only table selected by default.

The connector indexes a **Status** property, which Learn describes as the current state of the ticket in its lifecycle (New, In Progress or Closed are its examples), and users can filter results by ticket status. Microsoft's default crawl schedule for the connector is a daily full crawl and an incremental crawl every 15 minutes. The roadmap states the connector "updates the change in ticket status more frequently"; Microsoft has not described what changed in the crawl to achieve that.

The roadmap record gives the status as Launched, with a preview target of December CY2025 and a general availability target of January CY2026, for Web in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

Before this change, a ticket that became inactive in ServiceNow could keep appearing in Copilot with an out-of-date status, because inactive tickets were not ingested; Microsoft's release notes give that as the reason for the change. For a service desk that encourages people to ask Copilot "what is the status of my ticket", a stale open status generates repeat contacts.

On arrival, the record says the new default ingests both active and inactive tickets. Existing connections are the decision point: Microsoft's release notes ask admins to review the query filter on existing ServiceNow Tickets connections and update it to include inactive tickets if needed. Including them adds inactive tickets to the index, which improves status answers and also puts more historical ticket text (descriptions, resolution notes) in front of users who pass the connection's access rules.

## Risk assessment

**Data exposure**
- Including inactive tickets adds inactive records to the index, with properties such as **CompletedWork** (resolution notes) and **Description**. Who can see them is decided by the connection's access rules on the **Users** tab, set per table by user fields (Assigned to, Opened by, Closed by) or ServiceNow roles; check those rules before widening the filter.
- Microsoft's deployment page says the **Everyone** option isn't supported for this connector and the overview says it doesn't process any permissions; a test connection left on Everyone would expose the wider ticket set to all users.

**Security & identity**
- The connector supports ServiceNow service-account authentication and OAuth/OIDC authentication. Learn notes that incremental crawls don't update permissions or group memberships; only full crawls do, so access changes in ServiceNow reach the index on the next full crawl (daily by default).

**Autonomy & actions**
- The connector reads and indexes ticket content for search and Copilot.

**Change & support**
- Microsoft's manage page says editing a connection might trigger a full crawl. Schedule query string edits on large ServiceNow instances outside busy periods.
- Learn's two different default filters mean a new connection's filter should be checked on screen rather than assumed.

## Cost and licensing

Microsoft's connector prerequisites page states: "Indexing of synced connector data incurs no extra cost for tenants with Microsoft 365 licenses." ServiceNow is named there as a prebuilt synced connector.

The same page's licensing table sets which experiences each licence supports for synced connectors: Microsoft 365 (any plan) supports Microsoft Search only; Microsoft 365 with the Microsoft 365 Copilot add-on, or Microsoft 365 E7, supports Microsoft Search and Copilot grounding and agents; Microsoft 365 with a Copilot Studio licence, or Microsoft 365 Copilot pay-as-you-go, supports Microsoft Search and agents, but not Copilot grounding. It adds that with Microsoft 365 Copilot licences, connector grounding in Copilot is included and no extra charges apply, and points to Copilot Studio's billing rates page for usage billing rates.

Indirect costs: admin time to review filters and access rules, and a possible full crawl after an edit. Copilot Studio's comparison of knowledge sources notes that an indexing quota applies to ingested items, so adding inactive tickets adds to what the connection ingests. Microsoft publishes no licence or price specific to this change.

## Scope

**Who configures it:** an AI administrator in the Microsoft 365 admin center. For prebuilt synced connectors such as ServiceNow, Microsoft also requires admin access to the external service; the deployment page assigns ServiceNow environment configuration to a ServiceNow admin.

**Who sees the result:** users who query ServiceNow ticket content in Microsoft 365 Copilot, Microsoft Search or agents that use the connector as a knowledge source, subject to the connection's access rules and their licence.

**Where:** the roadmap record lists the Worldwide (Standard Multi-Tenant) cloud and the Web platform, with release phases General Availability and Preview.

**What is covered:** the ServiceNow Tickets connector only, which indexes records from the ServiceNow `task` table and its child tables (incidents, change requests, problems, service catalog requests and items, and catalog and change tasks).

## Governance guidance

### Before rollout
- List existing ServiceNow Tickets connections under Copilot > Connectors > Your Connections and record each connection's current query string.
- Check each connection's access rules on the Users tab, per indexed table, so that inactive tickets will only reach the users who should see them.
- Decide with the ServiceNow owner whether closed and resolved tickets should be searchable, and for how far back.

### At rollout
- Edit the query string on connections that should include inactive tickets, using Edit connection, and keep the creation-date condition unless a longer history is wanted.
- Check the filter shown on screen when creating a new ServiceNow Tickets connection, since Learn gives two different defaults.
- Tell service desk staff and requesters that ticket status in Copilot answers now follows ServiceNow more closely.

### After rollout
- Spot-check a recently closed ticket in Copilot to confirm its status matches ServiceNow.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which ServiceNow tickets an existing connection indexes (query string), including inactive tickets</strong><br><small>Tenant</small><br><small class="controls__note">AI administrator role. The manage page lists Query string (ServiceNow) as editable on a published connection; editing might trigger a full crawl.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connection › Edit connection <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users can see indexed ServiceNow tickets, by table, user field or ServiceNow role</strong><br><small>Tenant</small><br><small class="controls__note">Set when creating the connection: select Only people with access to this data source and add at least one rule per indexed table. Everyone isn't supported.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Connectors › Gallery › ServiceNow Tickets › Users › Access permissions › Only people with access to this data source › table › Add rule <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/servicenow-tickets-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Both controls need the AI administrator role; setting up the ServiceNow side also needs a ServiceNow admin. The query string decides which tickets are indexed; the access rules decide who can see them in results. Learn says the Everyone option isn't supported for this connector. Microsoft Graph's update operation for external connections documents only `configuration`, `description` and `name` as updatable properties at the time of writing (November 2026), so neither the query string nor the access rules can be set through it. Access rule changes in ServiceNow reach the index only on a full crawl.

## Open questions

- Which default filter does a new ServiceNow Tickets connection use today: the one with `Active=true` in Learn's defaults table, or the one in its Query string section? Watch the deployment page.
- Do existing connections that keep an `Active=true` filter also get the more frequent status updates, or only after the filter is edited? Watch the release notes and Message center.
- How long does the full crawl triggered by a query string edit take on a large ServiceNow instance, and are tickets searchable throughout? Watch the manage connections page.
- Does Microsoft plan an API to set a Microsoft-built connector's query string? Watch the Microsoft Graph external connections reference.

<!-- rationale
risk: Low. More tickets (inactive ones) reach the index, but they stay behind the connection's existing ServiceNow-based access rules; nothing new is exposed beyond the connector's own permission model.
cost: Low. Microsoft says indexing synced connector data incurs no extra cost for tenants with Microsoft 365 licences, and Copilot grounding is included with Microsoft 365 Copilot licences; the cost is admin time to review filters.
impact: Medium. People who ask Copilot about ServiceNow tickets, mostly IT support staff and requesters checking their own tickets, see more up-to-date status; others notice nothing.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] controls[0].ui; Governance controls table; Governance guidance: At rollout / admin-path: The query-filter editing route is Copilot > Connectors > Your Connections > connection > Edit connection. | Found: Searched: 'Copilot connectors Edit connection' and 'connectors Edit connection query Copilot'; opened manage-connector, view-details and deployment-overview. The connection-pane route is stated, but the Edit connection button is not. | Fix: Shorten controls[0].ui.path and its rendered table path to 'Copilot > Connectors > Your Connections > connection'. Keep the note that Query string (ServiceNow) is editable on a published connection. In Governance guidance replace 'using Edit connection' with 'as supported for published connections'; no read Microsoft text establishes that button label.
- [contradicted, blocker] controls[1].ui; Governance controls table / admin-path: After selecting ServiceNow Tickets in the gallery, the route proceeds directly to Users and Access permissions. | Found: On the connector page in the admin center, select Custom setup. This option includes three tabs: Users, Content, Sync. | Fix: Replace controls[1].ui.path and its rendered table path with 'Copilot > Connectors > Connectors > Gallery > ServiceNow Tickets > Custom setup > Users > Access permissions > Only people with access to this data source > table > Add rule'. Add https://learn.microsoft.com/microsoft-365/copilot/connectors/deployment-overview to sources for the Custom setup step; keep the deployment URL as the control's docs. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/deployment-overview
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Data exposure / applicability: An Everyone connection grants access to the indexed tickets to all users in the organization. | Found: Visible to everyone: The connector grants access to all users in the organization. | Fix: Cite https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-access-permissions for the statement that Everyone grants access to all users in the organization. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-access-permissions
-->
