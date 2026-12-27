---
title: "PowerPoint for desktop: Copilot uses images from your Adobe Experience Manager Assets library when creating presentations"
slug: "m365-copilot-copilot-uses-enterprise-assets-hosted-on-adobe-experience-manager-when-creati"
roadmapId: 516039
topic: "m365-copilot"
products: ["PowerPoint","Microsoft Copilot (Microsoft 365)"]
summary: "On PowerPoint for desktop, Copilot can build presentations with images from an Adobe Experience Manager Assets library once an AI administrator connects it to Microsoft 365. Nothing reaches users until that connector is deployed."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "April CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's connectors prerequisites page lists Copilot grounding on synced connectors under Microsoft 365 with the Microsoft 365 Copilot add-on, or Microsoft 365 E7, and says no extra charges apply. No licence statement specific to this PowerPoint capability is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["powerpoint","m365-copilot","adobe-experience-manager","copilot-connectors","third-party-apps"]
sources:
  - title: "Microsoft 365 Roadmap 516039"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=516039"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Adobe Experience Manager Assets connector overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/adobe-experience-manager-assets-overview"
    kind: "learn"
  - title: "Deploy the Adobe Experience Manager Assets connector"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/adobe-experience-manager-assets-deployment"
    kind: "learn"
  - title: "Prerequisites for deploying connectors"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites"
    kind: "learn"
  - title: "Create, update, and delete connections in Microsoft Graph"
    url: "https://learn.microsoft.com/graph/connecting-external-content-manage-connections"
    kind: "learn"
  - title: "Staged rollout for connectors"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout"
    kind: "learn"
  - title: "Delete externalConnection"
    url: "https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-delete?view=graph-rest-1.0"
    kind: "learn"
  - title: "Whether a connection's data appears in Copilot Search and Copilot Chat (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector"
    kind: "learn"
videos: []
related: ["m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-adobe-experienc","copilot-connectors","m365-copilot-copilot-can-edit-your-document-in-powerpoint-499655","m365-copilot-m365-copilot-integrates-with-adobe-experience-manager"]
controls:
  - governs: "Whether an Adobe Experience Manager Assets connection exists for Copilot to draw images from"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > Adobe Experience Manager Assets > Roll out > Create"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/adobe-experience-manager-assets-deployment"
    api:
      kind: "graph"
      call: "DELETE /v1.0/external/connections/{connectionsId}"
      docs: "https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-delete?view=graph-rest-1.0"
    note: "AI administrator required; indexing starts on Create. The Graph call deletes the connection and does not deploy the AEM connector; it needs ExternalConnection.ReadWrite.OwnedBy or ExternalConnection.ReadWrite.All."
  - governs: "Which AEM assets the connection indexes, by content path and metadata"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > Adobe Experience Manager Assets > Custom setup > Customize content settings > Content ingestion filters"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/adobe-experience-manager-assets-deployment"
    api: null
    note: "Default is all published assets. Included paths must be exact; excluded paths use Java regular expressions and take priority."
  - governs: "Which users and groups see the connection's results during staged rollout"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connector > Staged Rollout > Edit"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout"
    api: null
    note: "Up to 100 users and 15 Microsoft 365 groups. Documented as applying to Search and Copilot experiences."
  - governs: "Whether a connection's data appears in Copilot Search and Copilot Chat"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connection > Copilot Visibility"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector"
    api: null
    note: "Documented for partner data sources; crawling continues while off. The page does not say whether it covers Copilot in PowerPoint."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-04"
roadmapModified: "2026-06-09T20:46:16"
changes:
  - date: "2026-12-03"
    note: "New briefing for the PowerPoint for desktop roadmap item: AEM Assets connector controls, its tenant-wide visibility and connector licensing."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 60 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Corrected: the connection row now gives the Microsoft Graph delete operation and the full deployment path, and staged rollout is stated to apply to all Search and Copilot experiences."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 69 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 79 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 72 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 72
  confirmed: 70
  unconfirmed: 0
  contradicted: 2
  attempts: 0
  hash: "e7dc1b75f21e17867292de04cb8f51e3"
---

## What's changing

Copilot in PowerPoint for desktop can now use images held in an organisation's Adobe Experience Manager (AEM) Assets library when it creates presentations. The roadmap item states that once the asset library is connected to Microsoft 365 and Copilot, "Copilot will create presentations using your organization's images".

The Microsoft 365 Copilot release notes (August 11, 2026, Windows) say Copilot in PowerPoint "now accesses enterprise image assets hosted on Adobe Experience Manager when creating presentations in Edit mode", and that the integration requires connecting the AEM library to Microsoft 365. The connection is the [Adobe Experience Manager Assets Copilot connector](https://learn.microsoft.com/microsoft-365/copilot/connectors/adobe-experience-manager-assets-deployment), which the release notes link to. It indexes published assets from AEM Assets (Cloud) into Microsoft 365. Microsoft Learn does not describe how PowerPoint selects or inserts the images beyond this.

The roadmap item is **Launched** for General Availability, with a target of April CY2026, on the Desktop platform in the Worldwide (Standard Multi-Tenant) cloud. Microsoft lists the same feature for PowerPoint for Mac (roadmap 516037) and PowerPoint on the web (roadmap 516038); this page covers the desktop item only.

## Why it matters

This puts brand-approved images inside Copilot's presentation drafts, but it does so through a connector whose access model is coarse. The connector does not crawl AEM user identities or access permissions, so every published asset it indexes is visible to all Microsoft 365 users in the tenant through Microsoft Search and Copilot. Whatever is published in AEM and inside the connector's filters becomes material any user's Copilot can draw on, including images marked as published for a narrow campaign or region.

Nothing happens until an AI administrator deploys the connector. In a tenant that already runs the AEM Assets connector for Copilot and Microsoft Search, expect Copilot in PowerPoint to start drawing on the same index, so review its filters and audience now rather than after authors find unexpected images in their decks.

## Risk assessment

**Data exposure**
- The connector indexes metadata for all published assets by default, and the file content of PDFs under 100 MB. Every indexed asset is visible to all Microsoft 365 users in the tenant. Narrow what is indexed with the content ingestion filters (paths and metadata) before creating the connection.
- Images that should reach only some users cannot be kept to them through AEM permissions, because the connector does not crawl them. Staged rollout limits who sees the connection's results, up to 100 users and 15 Microsoft 365 groups.

**Security & identity**
- The connector authenticates to Adobe Experience Cloud with a technical account that can read published assets and metadata. Treat that credential as a tenant-wide read path into AEM and assign an owner for it.
- Deployment requires the AI administrator role in the Microsoft 365 tenant.

**Autonomy & actions**
- No change: the release notes describe Copilot using images when a user asks it to create or enhance slides; no autonomous action is described.

**Change & support**
- Indexing starts as soon as the connection is created, with an incremental crawl every 15 minutes and a full crawl daily by default. Confirm with the pilot how soon an asset unpublished in AEM stops appearing.
- Expect brand and marketing teams to ask why particular images appear or do not; image findability depends on AEM metadata such as title, description, alt text and tags.

## Cost and licensing

**Licence.** Microsoft's [connectors prerequisites page](https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites#licensing) lists Copilot grounding and agents on synced connectors for Microsoft 365 plus the Microsoft 365 Copilot add-on, and for Microsoft 365 E7. It states that with Microsoft 365 Copilot licences, connector grounding in Copilot is included and no extra charges apply. Microsoft 365 with a Copilot Studio licence, or Microsoft 365 Copilot pay-as-you-go, is listed for agents only, with no Copilot grounding.

**Meter.** The same page says indexing of synced connector data incurs no extra cost for tenants with Microsoft 365 licences.

**Indirect costs.** An AEM Assets (Cloud) instance, a technical account on the Adobe side, and admin time to set filters and metadata so images are found.

**Not yet published.** Microsoft has not published which Copilot licence a PowerPoint user needs for this capability specifically, or whether Copilot Chat users of Edit with Copilot receive it.

## Scope

- **Platform and cloud:** PowerPoint for desktop (the release notes list it under Windows), Worldwide (Standard Multi-Tenant), per the roadmap record. Mac and web are separate roadmap items.
- **Source system:** Adobe Experience Manager Assets (Cloud) only; other AEM products such as Sites need separate connectors.
- **Who configures it:** an AI administrator in the Microsoft 365 admin center, with the AEM author and publish environment URLs and an AEM technical account.
- **Content in scope:** published assets only. Full content retrieval is limited to PDFs under 100 MB; other files, images included, are indexed by metadata.
- **Users:** all Microsoft 365 users in the tenant unless staged rollout is used.

## Governance guidance

### Before rollout
- Decide with the brand team which AEM folders and metadata values hold images fit for every employee, and express them as content ingestion filters.
- Check that AEM assets carry useful titles, descriptions, alt text and tags, since these are the properties the connector indexes.
- Confirm which Copilot licences your PowerPoint authors hold against the connectors licensing table.
- Create the AEM technical account with read access to published assets only, and record its owner.

### At rollout
- Deploy the Adobe Experience Manager Assets connector from the Gallery tab with Custom setup, setting content ingestion filters before choosing Create.
- Turn on Rollout to limited audience and add a pilot group of presentation authors.
- Test Copilot in PowerPoint for desktop in Edit mode with the pilot group and check which images it uses.

### After rollout
- Watch the connection state on the Your Connections tab for failed or paused crawls.
- End staged rollout only when the pilot finds no images that should not be shared tenant-wide.
- Revisit the filters when AEM folder structure or publishing practice changes.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether an Adobe Experience Manager Assets connection exists for Copilot to draw images from</strong><br><small>Tenant</small><br><small class="controls__note">AI administrator required; indexing starts on Create. The Graph call deletes the connection and does not deploy the AEM connector; it needs ExternalConnection.ReadWrite.OwnedBy or ExternalConnection.ReadWrite.All.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Adobe Experience Manager Assets › Roll out › Create <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/adobe-experience-manager-assets-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>DELETE /v1.0/external/connections/{connectionsId}</code> <a href="https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-delete?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which AEM assets the connection indexes, by content path and metadata</strong><br><small>Tenant</small><br><small class="controls__note">Default is all published assets. Included paths must be exact; excluded paths use Java regular expressions and take priority.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Adobe Experience Manager Assets › Custom setup › Customize content settings › Content ingestion filters <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/adobe-experience-manager-assets-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users and groups see the connection's results during staged rollout</strong><br><small>Group</small><br><small class="controls__note">Up to 100 users and 15 Microsoft 365 groups. Documented as applying to Search and Copilot experiences.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connector › Staged Rollout › Edit <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a connection's data appears in Copilot Search and Copilot Chat</strong><br><small>Tenant</small><br><small class="controls__note">Documented for partner data sources; crawling continues while off. The page does not say whether it covers Copilot in PowerPoint.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connection › Copilot Visibility <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

All the controls are on the connection, not on PowerPoint: Microsoft Learn documents no PowerPoint-specific setting that turns AEM images on or off at the time of writing (December 2026). The AI administrator role is required to deploy connectors. Excluded content paths take priority over included paths. Staged rollout settings apply to all Search and Copilot experiences. Copilot Visibility is documented as excluding the connection from Copilot Search and Copilot Chat results; its coverage of Copilot in PowerPoint is not stated. Microsoft Graph documents updating and deleting connections in general, but no operation was found for AEM ingestion filters, staged rollout or Copilot Visibility.

## Open questions

- Which licence must a PowerPoint for desktop user hold to receive AEM images: Microsoft 365 Copilot only, or also Copilot Chat with Edit with Copilot? Watch the release notes and the Copilot in PowerPoint documentation.
- Does the Copilot Visibility toggle for the AEM Assets connection also remove its images from Copilot in PowerPoint?
- Does Copilot in PowerPoint use only images indexed by the connector, or does it fetch them from AEM at insertion time, and what happens when an asset is unpublished?
- Is there, or will there be, a PowerPoint-side setting to turn this off while keeping the connector for Microsoft Search?

<!-- rationale
risk: Medium. The Adobe Experience Manager Assets connector does not carry Adobe permissions, so every published asset it indexes is visible to all Microsoft 365 users; path and metadata filters and staged rollout are the controls.
cost: Low. The connectors licensing table puts Copilot grounding on synced connectors with the Microsoft 365 Copilot add-on or Microsoft 365 E7, with no extra charge; the cost is the admin and Adobe-side set-up work.
impact: Medium. Presentation authors using Copilot in PowerPoint for desktop in organisations that keep their brand images in Adobe Experience Manager Assets notice it; other tenants see no change.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The connection-state monitoring instruction has a corresponding control row. | Found: Watch the connection state on the Your Connections tab for failed or paused crawls. The four rows cover connection existence, ingestion filters, staged rollout and Copilot Visibility, not monitoring. | Fix: Remove the checklist bullet 'Watch the connection state on the Your Connections tab for failed or paused crawls.': its monitoring control has no table row.
- [contradicted, minor] Governance controls: notes; Governance controls table / consistency: The explicitly absent PowerPoint-specific AEM switch is represented by a both-null control row. | Found: Microsoft Learn documents no PowerPoint-specific setting that turns AEM images on or off at the time of writing (December 2026). The table contains no both-null row for this absent control. | Fix: Remove the sentence 'All the controls are on the connection, not on PowerPoint: Microsoft Learn documents no PowerPoint-specific setting that turns AEM images on or off at the time of writing (December 2026).' Retain the PowerPoint-side switch open question.
-->
