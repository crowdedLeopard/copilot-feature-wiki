---
title: "Microsoft 365 Copilot connectors: property descriptions, content category and more semantic labels for custom connectors"
slug: "m365-copilot-copilot-extensibility-devx-schema-enrichment-and-validation-for-custom-connec"
roadmapId: 502538
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Developers of custom Copilot connectors get richer schema metadata (property descriptions, a content category and more semantic labels) so Copilot reads their data better. Optional and set per connection; no admin action is required."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2025"
previewDate: "November CY2025"
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's connector prerequisites page states that connector grounding in Copilot is included with Microsoft 365 Copilot licences, and that indexing synced connector data has no extra cost for tenants with Microsoft 365 licences. Nothing specific to this feature is published."
audiences: ["m365-admin","service-owner"]
tags: ["copilot-connectors","m365-copilot","microsoft-graph","extensibility"]
sources:
  - title: "Microsoft 365 Roadmap 502538"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=502538"
    kind: "roadmap"
  - title: "property resource type"
    url: "https://learn.microsoft.com/graph/api/resources/externalconnectors-property?view=graph-rest-1.0"
    kind: "learn"
  - title: "externalConnection resource type"
    url: "https://learn.microsoft.com/graph/api/resources/externalconnectors-externalconnection?view=graph-rest-beta"
    kind: "learn"
  - title: "Update connection"
    url: "https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-update?view=graph-rest-beta"
    kind: "learn"
  - title: "Register and manage schema for the Microsoft 365 Copilot connectors"
    url: "https://learn.microsoft.com/graph/connecting-external-content-manage-schema"
    kind: "learn"
  - title: "Manage connector connections"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector"
    kind: "learn"
  - title: "Prerequisites for deploying connectors"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites"
    kind: "learn"
  - title: "Copilot connectors overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/overview"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "externalConnection resource type"
    url: "https://learn.microsoft.com/graph/api/resources/externalconnectors-externalconnection?view=graph-rest-1.0"
    kind: "learn"
  - title: "Create externalConnection"
    url: "https://learn.microsoft.com/graph/api/externalconnectors-external-post-connections?view=graph-rest-1.0"
    kind: "learn"
  - title: "Update externalConnection"
    url: "https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-update?view=graph-rest-1.0"
    kind: "learn"
  - title: "Property descriptions and semantic labels in a custom connector built with the Graph API (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-patch-schema?view=graph-rest-1.0"
    kind: "learn"
  - title: "Content category of a custom connection (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/externalconnectors-external-post-connections?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["copilot-connectors","m365-copilot-copilot-extensibility-connector-metadata-enrichment-for-custom-copilot-connec","m365-copilot-copilot-extensibility-graph-api-enhancements-for-better-relevance-and-ux","m365-copilot-copilot-extensibility-schema-recommendations-for-custom-connectors-in-m365-ad","declarative-agents"]
controls:
  - governs: "Property descriptions and semantic labels in a custom connector built with the Graph API"
    scope: "other"
    ui: null
    api:
      kind: "graph"
      call: "PATCH /v1.0/external/connections/{id}/schema"
      docs: "https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-patch-schema?view=graph-rest-1.0"
    note: "Developer-side. Each property in the request body sets description (up to 200 characters) and labels. SDK-built connectors use an Assign property labels page."
  - governs: "Content category of a custom connection"
    scope: "other"
    ui: null
    api:
      kind: "graph"
      call: "POST /beta/external/connections"
      docs: "https://learn.microsoft.com/graph/api/externalconnectors-external-post-connections?view=graph-rest-beta"
    note: "Beta. The body is an externalConnection object, which lists contentCategory (default uncategorized). The v1.0 create page and both update pages do not list contentCategory."
  - governs: "Whether a connection's data is used in Copilot Search and Copilot Chat"
    scope: "other"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connection > Copilot Visibility"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector"
    api: null
    note: "AI administrator. Learn describes it for partner connectors; visible by default; up to 30 minutes to take effect. Does not affect declarative agents."
  - governs: "Tenant-wide switch for schema enrichment on custom connectors"
    scope: "tenant"
    ui: null
    api: null
    note: "The metadata is set per connection by its developer or owning app."
confidence: "medium"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2025-10-16T23:15:52"
changes:
  - date: "2026-12-02"
    note: "New briefing: property descriptions, the contentCategory connection property and extra semantic labels are documented in Microsoft Graph; the planned schema validation is not yet described."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 65 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 75 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-20"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 75
  confirmed: 72
  unconfirmed: 2
  contradicted: 1
  attempts: 1
  hash: "3225c5de34c03fbd8132c75bcc15fb43"
---

## What's changing

Microsoft plans richer schema metadata for custom Microsoft 365 Copilot connectors (connectors an organisation or developer builds with the Copilot connector APIs): property descriptions, a content category for the connection and additional semantic labels, together with validation of the schema. The aim, in the roadmap's words, is better relevance and user experience.

Microsoft Learn already documents three of these pieces in Microsoft Graph:

- **Property descriptions.** The v1.0 schema `property` resource has a `description` of up to 200 characters that "enhances semantic understanding by helping Copilot interpret queries". It is optional; Microsoft recommends it for queryable properties.
- **Content category.** The `externalConnection` resource (v1.0 and beta) has a `contentCategory` property that signals the domain of the content (for example `knowledgeBase`, `wikis`, `crm`, `taskManagement`). It is optional and defaults to `uncategorized`.
- **Semantic labels.** The documented label values include `assignedTo`, `dueDate`, `severity`, `state`, `priority`, `tags` and `itemType`.

Microsoft Learn does not describe what the planned "validation" will check or where it will run. The schema guidance gives a validation checklist for labels: a labelled property must be retrievable, its data type must match the label, and each label should map to exactly one property.

The roadmap record lists the item as In development, with a preview target of November CY2025 and a general availability target of December CY2025, for the worldwide cloud on the web. Both targets have passed and the record has not changed since October 2025. Learn is ahead of and partly at odds with it: the schema guide still says property description support "is expected in Q4 2025", while the v1.0 reference documents the property, and Microsoft's release notes of 19 May 2026 say developers can now configure property descriptions and semantic labels for custom connectors.

## Why it matters

This is a developer feature with a governance edge. A connection's schema decides how Copilot reads external data, so well-written descriptions and accurate labels should improve answers. Wrong ones work against you: Microsoft's guidance warns that incorrect label mappings degrade the experience and that labelling a property holding large content might increase search latency. Expect the quality of Copilot answers from in-house connectors to depend more on the people who write the schema.

If nobody acts, existing connections keep their current schema. The new values are optional, and `contentCategory` defaults to `uncategorized`. The practical choice for a service owner is whether to ask connector developers to adopt the new metadata, and to agree who reviews it.

## Risk assessment

**Data exposure**
- Learn describes each ingested item as carrying an access control list that enforces permissions; the new metadata describes properties and the connection, not who has access.
- Property descriptions are free text written by the developer. Keep them to what a property means, not sample values from the source system.

**Security & identity**
- The schema call needs the Graph permission ExternalConnection.ReadWrite.OwnedBy or ExternalConnection.ReadWrite.All. An app holding either permission can call it.

**Autonomy & actions**
- No change: the feature adds descriptive metadata, and none of it is documented as an action on the source system.

**Change & support**
- After a schema update Microsoft recommends reindexing items; without it, item behaviour might be inconsistent. Adding or removing a search capability requires reingestion.
- A badly mapped label can make a connection's results worse. If that happens, the **Copilot Visibility** toggle (row 3) takes a connection out of Copilot Search and Copilot Chat while it is fixed.

## Cost and licensing

- **Licence.** Microsoft's [connector prerequisites page](https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites) says that where an organisation has Microsoft 365 Copilot licences, connector grounding in Copilot is included and no extra charges apply.
- **Meter.** The same page states that indexing synced connector data incurs no extra cost for tenants with Microsoft 365 licences. Microsoft publishes no meter or price specific to schema enrichment at the time of writing (December 2026).
- **Indirect cost.** Developer time to write descriptions and map labels, and the reindexing Microsoft recommends after a schema change.

## Scope

- **Who:** developers of custom Copilot connectors built with the Microsoft Graph connector APIs, and the AI administrators who manage connections in the Microsoft 365 admin center (Learn names the AI administrator role for managing connectors).
- **Where it lands:** per connection. `description` is on the v1.0 schema property; `contentCategory` is on the connection (`externalConnection`).
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant).
- **Platforms:** Web, as the record lists it.
- **Prerequisites:** a registered schema; Learn's schema reference says schema creation can take 5 to 15 minutes.

## Governance guidance

### Before rollout
- List the custom connections in the Microsoft 365 admin center and ask each developer whether they will add property descriptions and semantic labels through the schema call (row 1).
- Agree with developers which `contentCategory` value fits each new custom connection before it is created (row 2), since the Update connection pages do not list it among the properties that can be updated.
- Confirm which apps hold ExternalConnection.ReadWrite.OwnedBy or ExternalConnection.ReadWrite.All, because those apps can change the schema (row 1).

### At rollout
- Ask developers to reindex items after each schema change, as Microsoft recommends, and to check labels against the validation checklist in the schema guidance (row 1).

### After rollout
- Compare Copilot answers from each enriched connection with earlier results, and turn off **Copilot Visibility** for a connection whose new labels make results worse until the schema is fixed (row 3).
- Open each published custom connection's schema recommendations in the Microsoft 365 admin center, which flag missing `title`, `url`, `lastModifiedBy` and `lastModifiedDateTime` labels; see [/features/m365-copilot-copilot-extensibility-schema-recommendations-for-custom-connectors-in-m365-ad/](/features/m365-copilot-copilot-extensibility-schema-recommendations-for-custom-connectors-in-m365-ad/).

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Property descriptions and semantic labels in a custom connector built with the Graph API</strong><br><small class="controls__note">Developer-side. Each property in the request body sets description (up to 200 characters) and labels. SDK-built connectors use an Assign property labels page.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/external/connections/{id}/schema</code> <a href="https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-patch-schema?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Content category of a custom connection</strong><br><small class="controls__note">Beta. The body is an externalConnection object, which lists contentCategory (default uncategorized). The v1.0 create page and both update pages do not list contentCategory.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/external/connections</code> <a href="https://learn.microsoft.com/graph/api/externalconnectors-external-post-connections?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a connection's data is used in Copilot Search and Copilot Chat</strong><br><small class="controls__note">AI administrator. Learn describes it for partner connectors; visible by default; up to 30 minutes to take effect. Does not affect declarative agents.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connection › Copilot Visibility <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for schema enrichment on custom connectors</strong><br><small>Tenant</small><br><small class="controls__note">The metadata is set per connection by its developer or owning app.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Rows 1 and 2 are developer-side: the metadata is set by the app or developer that owns the connection, through Microsoft Graph, and Microsoft Learn documents no admin-centre field for property descriptions or content category at the time of writing (December 2026). Connectors built with the SDK assign semantic labels on an **Assign property labels** page instead. Row 2 is a beta call, which Microsoft says is not supported for production use; the v1.0 create page does not list `contentCategory` among the properties it accepts. Row 3 needs the AI administrator role; Learn describes it for partner connectors, and it hides a connection from Copilot Search and Copilot Chat without stopping crawls and without affecting declarative agents.

## Open questions

- What will the planned schema validation check, and will it reject a schema or only warn? Watch the schema guidance page and Message center.
- Which v1.0 call sets `contentCategory`, and will it become updatable on an existing connection?
- Will the roadmap item move to Launched, given that the v1.0 reference already documents property descriptions?
- Will the admin centre show or let AI administrators edit property descriptions for custom connections?

<!-- rationale
risk: Low. The change adds descriptive metadata to a connection and its schema; items still carry the access control list that decides who sees them, and each value is optional.
cost: Low. The cost is developer and admin time. Microsoft's connector licensing page includes connector grounding with Microsoft 365 Copilot licences and publishes nothing specific to schema enrichment.
impact: Low. Developers who build custom connectors with Microsoft Graph and the AI administrators who publish them notice; users see only whatever difference in answer quality follows.
-->

<!-- verifier-findings (2026-12-20, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Why it matters: If nobody acts / default: If nobody acts, existing connections keep their current schema. | Found: Searched: custom Copilot connectors "property descriptions" admin enable disable; schema enrichment switch connectors. Read property, externalConnection, manage-schema and release notes. Optional metadata is documented, but no passage guarantees unchanged existing schemas on arrival. | Fix: Replace 'If nobody acts, existing connections keep their current schema.' with 'The sources do not state whether arrival changes existing schemas; no source reviewed says existing schemas change automatically.' Retain the separately documented optional-property statements.
- [unsupported, blocker] Risk assessment: Change & support; Governance guidance: After rollout / applicability: Copilot Visibility can be used to hide an in-house custom connection whose enriched labels make results worse. | Found: Searched: "Copilot Visibility" "custom" "synced"; Microsoft Graph externalConnection Copilot visibility settings API. Read manage-connector, SDK overview and release notes. The toggle is documented for partners; generic custom visibility enhancements do not establish this admin toggle. | Fix: Replace the final sentence of Change & support with 'Microsoft documents the Copilot Visibility toggle for partner connectors; its availability for in-house custom connections is not established by that guidance.' Replace the first After rollout bullet with 'Compare Copilot answers from each enriched connection with earlier results and ask its developer to correct labels that make results worse.' Keep row 3 explicitly scoped to partner connectors.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Scope: Who; controls[2].note; Governance controls / role: The cited connector-management page requires the AI administrator role. | Found: To access and manage your Microsoft 365 Copilot connectors, you must be an AI administrator for your organization. | Fix: Retain the AI administrator requirement, but add 'The Graph connection-management guide instead says a search admin can view and manage all tenant connections.' Cite https://learn.microsoft.com/graph/connecting-external-content-manage-connections, which states 'A search admin can view and manage all the connections in the tenant'. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: Every control the governance checklist asks readers to inspect appears in the controls table. | Found: Checklist: 'Open each published custom connection's schema recommendations'. Table: property descriptions and labels; content category; Copilot Visibility; tenant-wide schema enrichment switch. No schema-recommendations row is present. | Fix: Remove the final After rollout bullet beginning 'Open each published custom connection's schema recommendations'. Do not add a control row as part of this correction.
-->
