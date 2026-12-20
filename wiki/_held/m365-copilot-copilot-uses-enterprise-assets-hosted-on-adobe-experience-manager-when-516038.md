---
title: "PowerPoint on the web: Copilot uses images from your Adobe Experience Manager Assets library when creating presentations"
slug: "m365-copilot-copilot-uses-enterprise-assets-hosted-on-adobe-experience-manager-when-516038"
roadmapId: 516038
topic: "m365-copilot"
products: ["PowerPoint","Microsoft Copilot (Microsoft 365)"]
summary: "In PowerPoint on the web, Copilot can build presentations with images from an Adobe Experience Manager Assets library once an AI administrator connects it to Microsoft 365. Admins decide whether to deploy that connector and what it indexes."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "April CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's connectors prerequisites page lists Copilot grounding on synced connectors under Microsoft 365 plus the Microsoft 365 Copilot add-on, or Microsoft 365 E7, and says no extra charges apply. No licence statement specific to this PowerPoint capability is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["powerpoint","m365-copilot","adobe-experience-manager","copilot-connectors","third-party-apps"]
sources:
  - title: "Microsoft 365 Roadmap 516038"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=516038"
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
  - title: "Staged rollout for connectors"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout"
    kind: "learn"
  - title: "Manage connector connections"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector"
    kind: "learn"
  - title: "externalConnection resource type"
    url: "https://learn.microsoft.com/graph/api/resources/externalconnectors-externalconnection?view=graph-rest-1.0"
    kind: "learn"
  - title: "Whether an Adobe Experience Manager Assets connection exists for Copilot to draw images from (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-delete?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["m365-copilot-copilot-uses-enterprise-assets-hosted-on-adobe-experience-manager-when-creati","m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-adobe-experienc","copilot-connectors","m365-copilot-m365-copilot-integrates-with-adobe-experience-manager"]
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
    note: "AI administrator required; indexing starts on Create. The Graph call deletes a connection and does not deploy the AEM connector; it needs ExternalConnection.ReadWrite.OwnedBy or ExternalConnection.ReadWrite.All."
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
    note: "Up to 100 users and 15 Microsoft 365 groups. Documented as applying to all Search and Copilot experiences. AI administrator required."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-06-09T20:46:16"
changes:
  - date: "2026-12-04"
    note: "New briefing for the PowerPoint on the web roadmap item: AEM Assets connector controls, tenant-wide visibility of indexed assets and connector licensing."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 64 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 65 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-20"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 65
  confirmed: 64
  unconfirmed: 1
  contradicted: 0
  attempts: 1
  hash: "f8377f75559f24061ba421848c149ec6"
---

## What's changing

Copilot in PowerPoint on the web can use images held in an organisation's Adobe Experience Manager (AEM) Assets library when it creates presentations. The roadmap item states that once the asset library is connected to Microsoft 365 and Copilot, "Copilot will create presentations using your organization's images".

The Microsoft 365 Copilot release notes (August 11, 2026, Web) say Copilot in PowerPoint "now accesses enterprise image assets hosted on Adobe Experience Manager when creating presentations in Edit mode", that previously Copilot used only publicly available or user-uploaded images, and that the integration requires connecting the AEM library to Microsoft 365. Microsoft's way of connecting AEM Assets is the [Adobe Experience Manager Assets Copilot connector](https://learn.microsoft.com/microsoft-365/copilot/connectors/adobe-experience-manager-assets-deployment), which indexes published assets from AEM Assets (Cloud) so Copilot and Microsoft Search can surface them. Microsoft Learn does not describe how PowerPoint picks or inserts the images beyond this.

The roadmap item is **Launched** for General Availability, with a target of April CY2026, on the Web platform in the Worldwide (Standard Multi-Tenant) cloud. Microsoft lists the same feature for PowerPoint for Mac (roadmap 516037) and PowerPoint for desktop (roadmap 516039); this page covers the web item only.

## Why it matters

This puts brand-approved images into Copilot's presentation drafts, but through a connector whose access model is coarse. The connector does not crawl AEM user identities or access permissions, so every published asset it indexes is visible to all Microsoft 365 users in the tenant through Microsoft Search and Copilot. Anything published in AEM and inside the connector's filters becomes material any user's Copilot can draw on, including images published for a narrow campaign or region.

Nothing reaches users until an AI administrator deploys the connector. In a tenant that already runs the AEM Assets connector for Copilot and Microsoft Search, expect Copilot in PowerPoint on the web to draw on the same index, so review its filters and audience now rather than after authors find unexpected images in their decks.

## Risk assessment

**Data exposure**
- The connector indexes metadata for all published assets by default, and the file content of PDFs under 100 MB. Every indexed asset is visible to all Microsoft 365 users in the tenant. Narrow what is indexed with the content ingestion filters (paths and metadata) when setting up the connection.
- AEM permissions do not carry over, because the connector does not crawl them. Staged rollout limits who sees the connection's results, up to 100 users and 15 Microsoft 365 groups.

**Security & identity**
- The connector authenticates to Adobe Experience Cloud with a technical account that has credentials to access published assets and metadata. Treat that credential as a tenant-wide read path into AEM and give it a named owner.
- Deploying the connector requires the AI administrator role in the Microsoft 365 tenant.

**Autonomy & actions**
- No change: the release notes describe Copilot using the images when a user asks it to create or enhance slides; no autonomous action is described.

**Change & support**
- Indexing starts as soon as the connection is created, with an incremental crawl every 15 minutes and a full crawl every day by default. Confirm in the pilot how soon an asset unpublished in AEM stops appearing.
- Expect brand and marketing teams to ask why particular images appear or do not; the connector indexes AEM metadata such as title, description, alt text and tags.

## Cost and licensing

**Licence.** Microsoft's [connectors prerequisites page](https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites#licensing) lists Copilot grounding and agents on synced connectors for Microsoft 365 plus the Microsoft 365 Copilot add-on, and for Microsoft 365 E7. It states that with Microsoft 365 Copilot licences, connector grounding in Copilot is included and no extra charges apply. Microsoft 365 with a Copilot Studio licence, or Microsoft 365 Copilot pay-as-you-go, is listed for agents only, with no Copilot grounding.

**Meter.** The same page says indexing of synced connector data incurs no extra cost for tenants with Microsoft 365 licences.

**Indirect costs.** An AEM Assets (Cloud) instance, a technical account on the Adobe side, and admin time to set filters and metadata so images are found.

**Not yet published.** Microsoft has not published which Copilot licence a PowerPoint on the web user needs for this capability specifically.

## Scope

- **Platform and cloud:** PowerPoint on the web, Worldwide (Standard Multi-Tenant), per the roadmap record. Mac and desktop are separate roadmap items.
- **Source system:** Adobe Experience Manager Assets (Cloud) only; other AEM solutions such as Sites need separate connectors.
- **Who configures it:** an AI administrator in the Microsoft 365 admin center, with the AEM author and publish environment URLs and an AEM technical account.
- **Content in scope:** published assets only. Full content retrieval is limited to PDFs under 100 MB; other file types are indexed by metadata.
- **Users:** all Microsoft 365 users in the tenant unless staged rollout is used.

## Governance guidance

### Before rollout
- Decide with the brand team which AEM folders and metadata values hold images fit for every employee, and express them as content ingestion filters.
- Check that AEM assets carry useful titles, descriptions, alt text and tags, since these are among the properties the connector indexes.
- Confirm which Copilot licences your PowerPoint authors hold against the connectors licensing table.
- Create the AEM technical account with access to published assets and metadata, and record its owner.

### At rollout
- Deploy the Adobe Experience Manager Assets connector from the Gallery tab with Custom setup, setting content ingestion filters before choosing Create.
- Turn on Rollout to limited audience and add a pilot group of presentation authors.
- Test Copilot in PowerPoint on the web in Edit mode with the pilot group and check which images it uses.

### After rollout
- End staged rollout only when the pilot finds no images that should not be shared tenant-wide.
- Revisit the content ingestion filters when AEM folder structure or publishing practice changes.
- Delete the connection if AEM images should no longer reach Copilot and Microsoft Search.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether an Adobe Experience Manager Assets connection exists for Copilot to draw images from</strong><br><small>Tenant</small><br><small class="controls__note">AI administrator required; indexing starts on Create. The Graph call deletes a connection and does not deploy the AEM connector; it needs ExternalConnection.ReadWrite.OwnedBy or ExternalConnection.ReadWrite.All.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Adobe Experience Manager Assets › Roll out › Create <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/adobe-experience-manager-assets-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>DELETE /v1.0/external/connections/{connectionsId}</code> <a href="https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-delete?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which AEM assets the connection indexes, by content path and metadata</strong><br><small>Tenant</small><br><small class="controls__note">Default is all published assets. Included paths must be exact; excluded paths use Java regular expressions and take priority.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Adobe Experience Manager Assets › Custom setup › Customize content settings › Content ingestion filters <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/adobe-experience-manager-assets-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users and groups see the connection's results during staged rollout</strong><br><small>Group</small><br><small class="controls__note">Up to 100 users and 15 Microsoft 365 groups. Documented as applying to all Search and Copilot experiences. AI administrator required.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connector › Staged Rollout › Edit <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The controls are on the connection in the Microsoft 365 admin center, which feeds Microsoft Search and Copilot generally. The AI administrator role is required to deploy connectors and to use staged rollout. Excluded content paths take priority over included paths. Staged rollout settings apply to all Search and Copilot experiences. The connection pane also has a [Copilot Visibility](https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector#manage-visibility-of-partner-data-sources-in-copilot) toggle, documented for partner data sources as excluding a connector from Copilot Search and Copilot Chat; its effect on Copilot in PowerPoint is not stated. The Microsoft Graph externalConnection resource (v1.0) lists no property for ingestion filters or staged rollout at the time of writing (December 2026).

## Open questions

- Which licence must a PowerPoint on the web user hold to receive AEM images: Microsoft 365 Copilot only, or also Copilot Chat users of Edit with Copilot? Watch the release notes and the Copilot in PowerPoint documentation.
- Does the Copilot Visibility toggle on the AEM Assets connection also remove its images from Copilot in PowerPoint?
- Does Copilot in PowerPoint use only images indexed by the connector, or fetch them from AEM when inserting, and what happens when an asset is unpublished?
- Will there be a PowerPoint-side setting to turn AEM images off while keeping the connector for Microsoft Search?

<!-- rationale
risk: Medium. The Adobe Experience Manager Assets connector does not crawl Adobe permissions, so every published asset it indexes is visible to all Microsoft 365 users; path and metadata filters and staged rollout are the controls.
cost: Low. Microsoft's connectors licensing table includes Copilot grounding on synced connectors with the Microsoft 365 Copilot add-on or Microsoft 365 E7, with no extra charges; the cost is admin and Adobe-side set-up time.
impact: Medium. Presentation authors using Copilot in PowerPoint on the web, in organisations that keep brand images in Adobe Experience Manager Assets, notice it; other tenants see no change.
-->

<!-- verifier-findings (2026-12-20, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Governance controls: 'The connection pane also has'; Open questions: AEM Assets connection / applicability: The AEM Assets connection's pane has a Copilot Visibility toggle. | Found: Searched: "Adobe Experience Manager" "Copilot Visibility"; "Copilot Visibility" "Microsoft" "prebuilt" connectors. Read manage-connector and AEM overview/deployment; the toggle guidance names partner connectors, not the AEM Assets connector. | Fix: Replace the Copilot Visibility sentence with 'Microsoft documents a Copilot Visibility toggle for partner connectors that excludes them from Copilot Search and Copilot Chat; its availability on the AEM Assets connector and effect on PowerPoint are not stated.' Replace the second open question with 'Is Copilot Visibility available for the AEM Assets connector, and does it affect images in PowerPoint?' Keep the existing manage-connector citation.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing / behaviour: The August release notes say that previously Copilot used only publicly available or user-uploaded images. | Found: Previously, Copilot used only publicly available or user-uploaded images. | Fix: Remove the clause 'that previously Copilot used only publicly available or user-uploaded images'. The same cited page's June 16, 2026 entry says 'Previously, Copilot could only pull images from a single Organizational Asset Library. It can now access enterprise assets stored across multiple SharePoint OALs'. | Source: https://learn.microsoft.com/microsoft-365/copilot/release-notes
-->
