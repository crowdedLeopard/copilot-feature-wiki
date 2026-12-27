---
title: "Microsoft 365 Copilot connectors: full refresh of a custom connector's data source through Microsoft Graph"
slug: "m365-copilot-copilot-extensibility-full-refresh-of-custom-connectors-datasource"
roadmapId: 498910
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans a Graph API full sync for custom Copilot connectors that also removes items deleted in the source. It is a developer-side option; admins should ask connector owners whether they will adopt it."
status: "in-development"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Developer","Web"]
targetDate: "May CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Indexing synced connector data incurs no extra cost for tenants with Microsoft 365 licences; Copilot grounding on connector content needs the Microsoft 365 Copilot add-on or Microsoft 365 E7. Nothing specific to full sync is published."
audiences: ["m365-admin","service-owner"]
tags: ["copilot-connectors","m365-copilot","microsoft-graph","extensibility","stale-content"]
sources:
  - title: "Microsoft 365 Roadmap item 498910"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=498910"
    kind: "roadmap"
  - title: "Create, update, and delete items in a Microsoft Graph connection"
    url: "https://learn.microsoft.com/graph/connecting-external-content-manage-items"
    kind: "learn"
  - title: "externalConnection resource type"
    url: "https://learn.microsoft.com/graph/api/resources/externalconnectors-externalconnection?view=graph-rest-beta"
    kind: "learn"
  - title: "Prerequisites for deploying connectors"
    url: "https://learn.microsoft.com/microsoftsearch/licensing"
    kind: "learn"
  - title: "Manage connector connections"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector"
    kind: "learn"
  - title: "Search and validate indexed content"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/indexed-content"
    kind: "learn"
  - title: "Microsoft 365 Copilot connectors FAQ"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/frequently-asked-questions"
    kind: "learn"
  - title: "Work with the Copilot connectors API"
    url: "https://learn.microsoft.com/graph/connecting-external-content-connectors-api-overview"
    kind: "learn"
  - title: "Copilot connectors SDK overview"
    url: "https://learn.microsoft.com/graph/custom-connector-sdk-overview"
    kind: "learn"
  - title: "Microsoft 365 Copilot connectors overview"
    url: "https://learn.microsoft.com/plugins/overview-copilot-connector"
    kind: "learn"
  - title: "Use the Copilot connectors API"
    url: "https://learn.microsoft.com/graph/api/resources/connectors-api-overview?view=graph-rest-1.0"
    kind: "learn"
  - title: "Removing from the index an item deleted in the source (today's route) (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/externalconnectors-externalitem-delete?view=graph-rest-1.0"
    kind: "learn"
  - title: "Additional applications allowed to manage a connection and index content into it (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-update?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["copilot-connectors","m365-copilot-copilot-extensibility-delete-schema-properties-via-copilot-connector-apis","m365-copilot-support-permission-sync-missed-in-incremental-crawl","m365-copilot-copilot-extensibility-graph-api-enhancements-for-better-relevance-and-ux","m365-copilot-copilot-extensibility-adminx-pre-setup-guides-editability-actionable-errors-a"]
controls:
  - governs: "Full refresh of a custom connection's data source, with removal of items deleted at source"
    scope: "app"
    ui: null
    api: null
    note: "Roadmap capability. At the time of writing (November 2026) Microsoft Learn documents no operation or admin-centre setting for it."
  - governs: "Removing from the index an item deleted in the source (today's route)"
    scope: "app"
    ui: null
    api:
      kind: "graph"
      call: "DELETE /v1.0/external/connections/{connectionsId}/items/{externalItemId}"
      docs: "https://learn.microsoft.com/graph/api/externalconnectors-externalitem-delete?view=graph-rest-1.0"
    note: "One call per item. Least privileged permission ExternalItem.ReadWrite.OwnedBy; higher ExternalItem.ReadWrite.All."
  - governs: "Additional applications allowed to manage a connection and index content into it"
    scope: "app"
    ui: null
    api:
      kind: "graph"
      call: "PATCH /v1.0/external/connections/{connectionsId}"
      docs: "https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-update?view=graph-rest-1.0"
    note: "The request body sets configuration. Least privileged permission ExternalConnection.ReadWrite.OwnedBy."
confidence: "medium"
created: "2026-11-26"
updated: "2026-12-05"
roadmapModified: "2026-12-04T23:11:53"
changes:
  - date: "2026-11-26"
    note: "New briefing: planned Graph API full sync for custom Copilot connectors, with today's per-item delete route and app permissions as controls."
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 57 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-11-26"
    note: "Corrected four held statements: replaced the stale-items and partner-operations claims with the item guide and supported-operations table, removed the claim that allowed apps could run the full sync, and restated the controls note; added two sources."
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 69 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Target moved to May CY2027 in the roadmap record; replaced the unsupported claim that the change sits in connector code, and noted that ingestedItemsCount is a beta property."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 65 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 65
  confirmed: 64
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "68deb835f9287d394a42e5dede2e69f2"
---

## What's changing

Microsoft plans to let administrators and developers run a full refresh, or sync, of a custom Copilot connector's data source through Microsoft Graph APIs. The roadmap item states that items deleted in the source are deleted automatically during this full sync, so admins do not have to call separate delete APIs.

Custom connectors (synced connectors built with the Copilot connectors API, formerly Microsoft Graph connectors) push each item into the index as an **externalItem**. Microsoft's guide to managing items documents adding, updating and deleting items one at a time by item ID, describes a full crawl as "capturing all additions and deletions", and leaves the refresh strategy to the connector's owner. Connectors built on the Copilot connectors SDK already have a connector agent that detects items deleted from the source during periodic full crawls. Microsoft Learn does not describe this feature yet: at the time of writing (November 2026) the beta **externalConnection** reference lists no full-sync operation, so what follows about its behaviour is the roadmap's description.

The roadmap item is **In development** with a target of **May CY2027**, release phases General Availability and Targeted Release, for Worldwide (Standard Multi-Tenant), on the Developer and Web platforms.

## Why it matters

Stale items are the problem this addresses. Microsoft's connectors FAQ says an incremental crawl does not handle deletions, so items removed from the data source remain in the index; for a custom connector, Microsoft's item guide documents removal as a delete call per item. Content that was withdrawn at source can therefore keep appearing in Microsoft Search and, for users licensed for Copilot grounding, in Copilot answers. A full sync that reconciles deletions would close that gap for connectors whose code adopts it.

Microsoft has not stated what happens on arrival. The roadmap describes the full sync as something admins and developers "can do", and no source says existing connections change. The governance question for a service owner is which application is allowed to rewrite a connection's whole index, and whether a sync that sends an incomplete set of items could remove content that still exists: Microsoft has not described how the full sync decides an item was deleted, so confirm that before pointing it at a production connection.

## Risk assessment

**Data exposure**
- No new data source: the roadmap describes refreshing a connector's existing data source. The effect it describes is fewer stale items, not more data.
- For API-built custom connectors, Microsoft's item guide documents removal by deleting the externalItem using its unique identifier; the roadmap plans automatic source-deletion cleanup during the new full sync.

**Security & identity**
- Deleting an item today needs the Graph permission ExternalItem.ReadWrite.OwnedBy (least privileged) or ExternalItem.ReadWrite.All (row 2). The permission the full-sync operation will need is not yet documented.
- A connection's **configuration** property lists additional application IDs allowed to manage the connection and index content into it (row 3).

**Autonomy & actions**
- The roadmap says deletions happen automatically during the full sync. How an item is judged deleted, and what happens if a sync run ends early, is not described; test on a non-production connection first.

**Change & support**
- The roadmap describes a full-sync operation called through Graph APIs. For partner connections, the supported-operations table lists connection deletion and name and description editing.

## Cost and licensing

- **Licence.** The connectors prerequisites page says "Indexing of synced connector data incurs no extra cost for tenants with Microsoft 365 licenses", and Microsoft's connectors overview lists the Copilot connector APIs as one way to create a synced connector. Its licensing table shows synced connectors in Microsoft Search for any Microsoft 365 plan; Copilot grounding and agents need the Microsoft 365 Copilot add-on or Microsoft 365 E7; a Copilot Studio licence or Microsoft 365 Copilot pay-as-you-go gives agents only, with no Copilot grounding.
- **Item quota.** The Copilot connectors API overview still says items ingested through API-built connections consume your item quota, and links to the same licensing page, which no longer describes a quota. The two pages read differently.
- **Meter.** No charge or meter specific to the full sync is published.
- **Indirect costs.** Developer time to adopt the operation and test it. The Graph connectors API limits an application to 25 concurrent operations on a connection, which bears on how long a full refresh of a large source takes.

## Scope

- **Who:** administrators and developers who own custom connectors built on the Copilot connectors API, per the roadmap item. Microsoft-built connections already offer scheduled and on-demand full or incremental crawls in the admin centre; on-demand crawl needs Microsoft Graph connector agent 2.1.0.0 or later.
- **Roles:** the connectors prerequisites page says configuring and deploying Copilot connectors needs the AI administrator role, and Microsoft's connectors overview says an AI administrator registers the application and grants admin consent for its Graph permissions in the Microsoft Entra admin center. The connectors FAQ says creating a custom connector needs the Global administrator role. The pages differ.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the record lists.
- **Platforms:** Developer and Web.
- **Rollout:** General Availability and Targeted Release phases; target May CY2027, status In development.

## Governance guidance

### Before rollout
- List custom connections under **Copilot > Connectors > Your Connections** in the Microsoft 365 admin center and record each one's owner and build route (Graph API code, connector SDK or partner).
- Ask each owner how deletions are handled today (per-item DELETE calls, SDK full crawls or nothing) and whether they plan to adopt the full sync.
- Review which applications hold ExternalItem.ReadWrite.All or ExternalItem.ReadWrite.OwnedBy, and which app IDs each connection's **configuration** property allows (rows 2 and 3).

### At rollout
- Run the first full sync against a test connection and, for beta testing, compare its **ingestedItemsCount** before and after; Microsoft says the value refreshes every 15 minutes. This property is documented in the beta externalConnection reference, and Microsoft does not support beta APIs in production applications.
- Spot-check items deleted at source with the index browser (see [Search and validate indexed content](https://learn.microsoft.com/microsoft-365/copilot/connectors/indexed-content)) to confirm they are gone and that live items remain.

### After rollout
- Check the externalConnection reference for the full-sync operation and the permission it requires, and add that permission to the app review in row 3.
- Retire per-item delete jobs only once the full sync has run cleanly on that connection.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Full refresh of a custom connection's data source, with removal of items deleted at source</strong><br><small>App</small><br><small class="controls__note">Roadmap capability. At the time of writing (November 2026) Microsoft Learn documents no operation or admin-centre setting for it.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Removing from the index an item deleted in the source (today's route)</strong><br><small>App</small><br><small class="controls__note">One call per item. Least privileged permission ExternalItem.ReadWrite.OwnedBy; higher ExternalItem.ReadWrite.All.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>DELETE /v1.0/external/connections/{connectionsId}/items/{externalItemId}</code> <a href="https://learn.microsoft.com/graph/api/externalconnectors-externalitem-delete?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Additional applications allowed to manage a connection and index content into it</strong><br><small>App</small><br><small class="controls__note">The request body sets configuration. Least privileged permission ExternalConnection.ReadWrite.OwnedBy.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/external/connections/{connectionsId}</code> <a href="https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn does not document an admin-centre setting for the planned full sync at the time of writing (November 2026). Rows 2 and 3 describe existing Graph operations, not confirmed authorization requirements for full sync. For partner connections, the supported-operations table lists connection deletion and name and description editing. The index browser shows an item's status, properties and permissions; Microsoft does not document deleting items there. Row 2's per-item delete and row 3's list of allowed apps both rest on the connection's application identity, so review them together. See the [Copilot connectors](/concepts/copilot-connectors/) concept page for the wider control set.

## Open questions

- Which Graph operation and API version will carry the full sync, and will it need more than ExternalItem.ReadWrite.OwnedBy? Watch the externalConnection reference.
- How does the full sync decide an item was deleted, and are items removed if a sync run ends early or fails part-way?
- Will administrators be able to start or watch a full sync from **Copilot > Connectors** in the Microsoft 365 admin center, or is it API-only?
- Does an item quota still apply to API-built connections, given that the API overview and the licensing page read differently?
- Will the May CY2027 target hold, given the status is still In development? Watch Message center and the roadmap item.

<!-- rationale
risk: Low. The roadmap describes an option that developers and admins call to bring a custom connection's index in line with its source, deletions included; no source says existing connections change on arrival.
cost: Low. Microsoft's connector prerequisites page says indexing of synced connector data incurs no extra cost for tenants with Microsoft 365 licences; the known cost is developer and admin time. No charge specific to full sync is published.
impact: Low. Connector developers and AI administrators notice it; users only see search and Copilot results that drop items already deleted in the source system.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance: At rollout; Governance controls / consistency: The checklist's ingestedItemsCount comparison and index-browser validation have no corresponding controls-table rows. | Found: Checklist: compare its ingestedItemsCount before and after; Spot-check items deleted at source with the index browser. Table: Full refresh; Removing from the index an item deleted in the source; Additional applications allowed to manage a connection and index content into it. | Fix: The two At rollout checks, comparing ingestedItemsCount and validating items with the index browser, have no corresponding controls-table row. No additional row is requested by this correction.
-->
