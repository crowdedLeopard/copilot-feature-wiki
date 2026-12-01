---
title: "Microsoft 365 Copilot: Graph API options for icons, visibility, metadata and labels on custom connectors"
slug: "m365-copilot-copilot-extensibility-graph-api-enhancements-for-better-relevance-and-ux"
roadmapId: 502537
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Launched: Graph API options let developers of custom Copilot connectors set icons, visibility, connection metadata, property descriptions and semantic labels. Developer-facing; no admin action is requested, and the default is not stated."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "mixed"
  notes: "The Copilot connectors prerequisites page lists synced connectors for Microsoft Search under any Microsoft 365 plan, and for Copilot grounding and agents with the Microsoft 365 Copilot add-on or Microsoft 365 E7. No price or meter specific to this item is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["m365-copilot","copilot-connectors","microsoft-graph","extensibility"]
sources:
  - title: "Microsoft 365 Roadmap item 502537"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=502537"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "property resource type"
    url: "https://learn.microsoft.com/graph/api/resources/externalconnectors-property"
    kind: "learn"
  - title: "externalConnection resource type"
    url: "https://learn.microsoft.com/graph/api/resources/externalconnectors-externalconnection"
    kind: "learn"
  - title: "Register and manage schema for the Microsoft 365 Copilot connectors"
    url: "https://learn.microsoft.com/graph/connecting-external-content-manage-schema"
    kind: "learn"
  - title: "Copilot connector experiences"
    url: "https://learn.microsoft.com/graph/connecting-external-content-experiences"
    kind: "learn"
  - title: "Microsoft 365 Copilot connectors FAQ"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/frequently-asked-questions"
    kind: "learn"
  - title: "Prerequisites for deploying connectors"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites"
    kind: "learn"
  - title: "Work with the Copilot connectors API"
    url: "https://learn.microsoft.com/graph/connecting-external-content-connectors-api-overview"
    kind: "learn"
  - title: "Manage access permissions for connectors"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-access-permissions"
    kind: "learn"
  - title: "Microsoft 365 Copilot connectors overview"
    url: "https://learn.microsoft.com/plugins/overview-copilot-connector"
    kind: "learn"
  - title: "Publish custom Copilot connectors to the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/graph/custom-connector-sdk-publish"
    kind: "learn"
  - title: "Whether a connection's data is used in Copilot Search and Copilot Chat results (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector"
    kind: "learn"
  - title: "Semantic labels and property descriptions in a custom connector built directly with the Graph API (not the SDK) (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-patch-schema"
    kind: "learn"
videos: []
related: ["copilot-connectors","m365-copilot-copilot-extensibility-customize-icons-and-display-names-for-custom-copilot-co","m365-copilot-copilot-extensibility-connector-metadata-enrichment-for-custom-copilot-connec","m365-copilot-copilot-extensibility-schema-recommendations-for-custom-connectors-in-m365-ad","m365-copilot-copilot-extensibility-admins-can-govern-and-manage-federated-copilot-connecto"]
controls:
  - governs: "Whether a connection's data is used in Copilot Search and Copilot Chat results"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connection > Copilot Visibility"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector"
    api: null
    note: "AI administrator role. Learn describes this toggle for partner data sources; visible by default; changes can take up to 30 minutes."
  - governs: "Semantic labels and property descriptions in a custom connector built directly with the Graph API (not the SDK)"
    scope: "app"
    ui: null
    api:
      kind: "graph"
      call: "PATCH /v1.0/external/connections/{id}/schema"
      docs: "https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-patch-schema"
    note: "Developer-side. The request body carries a schema whose properties set labels and description. SDK-built custom connectors have an Assign property labels page during admin-center publishing."
confidence: "medium"
created: "2026-11-22"
updated: "2026-12-01"
roadmapModified: "2026-11-30T23:56:15"
changes:
  - date: "2026-11-22"
    note: "New briefing: roadmap item 502537 still shows In development, while a May 19, 2026 Learn release note says the options are available."
  - date: "2026-11-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 70 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-11-22"
    note: "Corrected after the independent check: the schema call is described as setting descriptions and label mappings, not connector icons; three checklist steps with no controls row were removed; risk rationale reworded."
  - date: "2026-11-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 70 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-22"
    note: "Corrected after the independent check: the schema row is narrowed to connectors built directly with the Graph API, noting the SDK's Assign property labels page; removed an unbacked Permissions review bullet."
  - date: "2026-11-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 62 statements confirmed"
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 69 statements confirmed"
  - date: "2026-12-01"
    note: "Status moved to Launched; added the contentCategory connection property and the connectors FAQ's note that API-built connectors show a default icon."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 69 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 4
verification:
  status: "held"
  date: "2026-12-01"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 69
  confirmed: 68
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "2e27c6c84bbe7ad3d9e0574e8caa00d2"
---

## What's changing

The roadmap item says the Microsoft Graph API for custom connectors provides options to configure icons, visibility, connection metadata, property descriptions and more semantic labels, for better relevance and user experience. A custom connector is one a developer builds with the Copilot connectors API to index content from their own data source.

Microsoft Learn documents several of these pieces. The schema `property` resource has an optional `description` of up to 200 characters, which Learn says helps Copilot map queries to properties. The `iconUrl` semantic label is among the labels a property can carry, and Learn says the `iconUrl`, `title` and `url` labels must be applied for content to surface in Copilot. The `externalConnection` resource has a `description` shown in the Microsoft 365 admin center and a `contentCategory` property that Learn says helps Microsoft Graph optimise relevance and ranking. A Microsoft 365 Copilot release note dated May 19, 2026 states that developers can now configure icons, visibility settings, connection metadata, property descriptions and semantic labels for custom connectors. Learn does not say which API property the roadmap's "visibility" refers to.

Two Learn pages lag the release note: the schema page still says property description support is expected in Q4 2025, and the connectors FAQ says custom connectors built with the Connectors API show a default connection name and icon in Copilot Search's data source filter, while the release note says to add custom icons. Treat these as statements to reconcile.

The roadmap record now shows the item as Launched, with a target of December CY2025, for Worldwide (Standard Multi-Tenant), on the Web platform, at General Availability. Microsoft has not stated what happens on arrival or whether an admin switch applies, so the default state is Not stated.

## Why it matters

Custom connectors feed organisational content into Copilot, and their metadata decides how well that content is found and presented. Learn says rich connection descriptions improve the likelihood of content being displayed in Copilot, and that semantic labels help Copilot interpret the schema. Expect connector builders to revisit their schemas, which changes what Copilot surfaces from those sources.

No source says existing connections change unless a developer applies the options, so this is a review item rather than a deadline. The practical risk is indirect: better relevance makes content in a poorly permissioned connection easier to surface, so check connection access permissions before builders tune relevance.

## Risk assessment

**Data exposure**
- Labels, descriptions and icons are metadata about indexed content; the roadmap describes no new data sources. Better relevance can still surface more of an over-shared connection: Learn warns that granting access to **Everyone** can lead to oversharing of sensitive content, and that deployed connectors are tenant-wide unless external item security is restricted.

**Security & identity**
- The schema operation that carries labels and property descriptions lists ExternalConnection.ReadWrite.OwnedBy as its least privileged permission, with ExternalConnection.ReadWrite.All as the higher one.

**Autonomy & actions**
- No change documented: the options describe how indexed content is labelled and shown, not new actions.

**Change & support**
- Schema changes take time: Learn says creating a schema can take between 5 and 15 minutes, recommends reindexing items after a schema update, and says adding or removing a search capability requires reingestion.
- Learn says visibility changes at the connection level can take up to 30 minutes to propagate across Copilot experiences.
- Learn says incorrect label mappings degrade the experience, so wrongly mapped labels are a likely support source.

## Cost and licensing

Microsoft publishes no price or meter specific to these options at the time of writing (December 2026). The Copilot connectors prerequisites page covers connector licensing generally: synced connectors for Microsoft Search under any Microsoft 365 plan, and synced connectors for Copilot grounding and agents under Microsoft 365 plus the Microsoft 365 Copilot add-on, or Microsoft 365 E7. It says that if your organisation has Microsoft 365 Copilot licences, connector grounding in Copilot is included and no extra charges apply, and that indexing of synced connector data incurs no extra cost for tenants with Microsoft 365 licences.

Items ingested through connections built with the Copilot connectors API consume your item quota, per the Copilot connectors API overview. Indirect cost is developer time to revise schemas and admin time to review connections.

## Scope

The roadmap record lists Worldwide (Standard Multi-Tenant), the Web platform and General Availability. It lists no US Government clouds; that is a record fact, not a statement that the options are unavailable there.

The people affected are developers who build custom connectors with the Copilot connectors API, and the AI administrators who manage connections: Learn says you must be an AI administrator to access and manage Microsoft 365 Copilot connectors. Copilot grounding with synced connectors needs the Microsoft 365 Copilot add-on or Microsoft 365 E7, per the prerequisites page. Rollout mechanics are not stated.

## Governance guidance

### Before rollout
- Inventory custom connections in Copilot > Connectors > Your Connections and note who built each one (row 1).
- Ask connector builders which of icons, descriptions, labels and connection metadata they plan to set through the schema call (row 2).

### At rollout
- Test relevance with a pilot group before widening, allowing up to 30 minutes after a visibility change (row 1).

### After rollout
- Revisit the Copilot Visibility toggle for any connection whose results look wrong (row 1).
- Watch the Microsoft 365 Copilot release notes and the schema page for the Q4 2025 note to be updated.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a connection's data is used in Copilot Search and Copilot Chat results</strong><br><small>App</small><br><small class="controls__note">AI administrator role. Learn describes this toggle for partner data sources; visible by default; changes can take up to 30 minutes.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connection › Copilot Visibility <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Semantic labels and property descriptions in a custom connector built directly with the Graph API (not the SDK)</strong><br><small>App</small><br><small class="controls__note">Developer-side. The request body carries a schema whose properties set labels and description. SDK-built custom connectors have an Assign property labels page during admin-center publishing.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/external/connections/{id}/schema</code> <a href="https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-patch-schema" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The Copilot Visibility toggle is described on Learn for partner data sources; turning it off excludes the connection from Copilot Search and Copilot Chat results without affecting declarative agents and their data. The admin centre also shows schema recommendations for published custom connectors, which highlight missing semantic labels. Property descriptions and semantic label mappings, including `iconUrl`, are set by the developer through the Graph schema call in row 2. Learn also asks search administrators to check that connections are enabled for inline results under Search & intelligence > Customizations > Verticals. The admin centre role Learn names is AI administrator.

## Open questions

- Which API property does the roadmap mean by "visibility", and is it the same as the admin centre's Copilot Visibility toggle? Watch the externalConnection resource page.
- Does the Copilot Visibility toggle apply to custom connectors built with the Graph API, and will a Graph property control it?
- Can a connection-level icon now be set for API-built connectors, given the FAQ still describes a default icon? Watch the connectors FAQ and release notes.
- Is any licence or meter specific to these options planned? Watch the Copilot connectors prerequisites page.

<!-- rationale
risk: Low. The options describe how content in existing custom connections is labelled and shown, not new data sources or actions; connector access permissions remain the exposure to check.
cost: Low. Only developer and admin time is known; Microsoft publishes no charge or meter specific to these options, and connector licensing follows the Copilot connectors prerequisites page.
impact: Low. Developers and AI administrators of custom connectors notice first; users may see different icons, titles and relevance in Copilot results once builders apply the options.
-->

<!-- verifier-findings (2026-12-01, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance guidance: Before rollout, second bullet / command: Connection metadata is among the options builders can set through the schema call in row 2. | Found: properties | property collection | The properties defined for the items in the connection. | Fix: Replace the bullet with: "Ask connector builders which property descriptions and semantic label mappings they plan to set through the schema call (row 2)." The schema operates on item property definitions, not connection metadata. Connection description is instead documented on https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-update. | Source: https://learn.microsoft.com/graph/api/resources/externalconnectors-schema
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance controls: inline results path / admin-path: Learn asks search administrators to check inline results under Search & intelligence > Customizations > Verticals. | Found: Open the Admin Center, go to Search & intelligence > Customizations > Verticals and select the All vertical. Select Manage connector result. Ensure that Show results inline is selected | Fix: Replace the sentence with: "Learn also asks search administrators to open Microsoft 365 admin center > Search & intelligence > Customizations > Verticals > All > Manage connector result, select Show results inline, and check the intended connections." The full route is at https://learn.microsoft.com/graph/connecting-external-content-experiences. | Source: https://learn.microsoft.com/graph/connecting-external-content-experiences
-->
