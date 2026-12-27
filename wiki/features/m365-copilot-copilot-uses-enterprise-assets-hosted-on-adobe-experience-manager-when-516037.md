---
title: "PowerPoint for Mac: Copilot uses images from your Adobe Experience Manager Assets library when creating presentations"
slug: "m365-copilot-copilot-uses-enterprise-assets-hosted-on-adobe-experience-manager-when-516037"
roadmapId: 516037
topic: "m365-copilot"
products: ["PowerPoint","Microsoft Copilot (Microsoft 365)"]
summary: "On PowerPoint for Mac, Copilot can build presentations with images from an Adobe Experience Manager Assets library once an AI administrator connects it to Microsoft 365. Microsoft's release notes so far list the feature for Web and Windows only."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Mac"]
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
tags: ["powerpoint","m365-copilot","adobe-experience-manager","copilot-connectors","macos","third-party-apps"]
sources:
  - title: "Microsoft 365 Roadmap 516037"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=516037"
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
  - title: "Update externalConnection"
    url: "https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-update?view=graph-rest-1.0"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Whether an Adobe Experience Manager Assets connection exists for Copilot to draw images from (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-delete?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["m365-copilot-copilot-uses-enterprise-assets-hosted-on-adobe-experience-manager-when-creati","m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-adobe-experienc","copilot-connectors","m365-copilot-copilot-can-edit-your-document-in-powerpoint-557177","oversharing"]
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
    note: "AI administrator required; indexing starts on Create. The Graph call deletes a connection and does not deploy one; it needs ExternalConnection.ReadWrite.OwnedBy or ExternalConnection.ReadWrite.All."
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
    note: "Up to 100 users and 15 Microsoft 365 groups. Applies to all Search and Copilot experiences; End Staging opens results to all users with access."
  - governs: "Whether a connection's data appears in Copilot Search and Copilot Chat"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connection > Copilot Visibility"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector"
    api: null
    note: "Documented for partner data sources; visible by default, and crawling continues while off. Coverage of Copilot in PowerPoint is not stated."
  - governs: "PowerPoint-side switch for AEM images, separate from the connection"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (December 2026); the connection controls above are the alternatives."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-06-09T20:46:16"
changes:
  - date: "2026-12-04"
    note: "New briefing for the PowerPoint for Mac roadmap item: AEM Assets connector controls, connector licensing, and the absence of a Mac entry in the release notes."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 76 statements confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 78 statements confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 85 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 85
  confirmed: 85
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "c4c6ef613d254724cef0c0f89f695ddd"
---

## What's changing

Copilot in PowerPoint for Mac is to use images held in an organisation's Adobe Experience Manager (AEM) Assets library when it creates presentations. The roadmap item states that once the asset library is connected to Microsoft 365 and Copilot, "Copilot will create presentations using your organization's images".

The Microsoft 365 Copilot release notes (August 11, 2026) say Copilot in PowerPoint "now accesses enterprise image assets hosted on Adobe Experience Manager when creating presentations in Edit mode", that previously Copilot used only publicly available or user-uploaded images, and that the integration requires connecting the AEM library to Microsoft 365. They link to the [Adobe Experience Manager Assets Copilot connector](https://learn.microsoft.com/microsoft-365/copilot/connectors/adobe-experience-manager-assets-deployment), which indexes published assets from AEM Assets (Cloud) into Microsoft 365. Those release-note entries are marked Web and Windows; the release notes carry no entry for this feature on Mac at the time of writing (December 2026). Microsoft Learn does not describe how PowerPoint selects or inserts the images.

The roadmap item 516037 is **Launched** for General Availability, with a target of April CY2026, on the Mac platform in the Worldwide (Standard Multi-Tenant) cloud. Microsoft lists the same feature for PowerPoint on the web (roadmap 516038) and PowerPoint for desktop (roadmap 516039, see [the desktop briefing](/features/m365-copilot-copilot-uses-enterprise-assets-hosted-on-adobe-experience-manager-when-creati/)); this page covers the Mac item only.

## Why it matters

This puts brand-approved images into Copilot's presentation drafts through a connector with a coarse access model. The connector does not crawl AEM user identities or access permissions, so every published asset it indexes is visible to all Microsoft 365 users in the tenant through Microsoft Search and Copilot. Anything published in AEM and inside the connector's filters becomes material that any user's Copilot can draw on, including images published for a narrow campaign or region.

The release notes make the AEM connection a requirement, and deploying the connector needs an AI administrator, so a tenant without the connector sees nothing. In a tenant that already runs the AEM Assets connector for Microsoft Search and Copilot, expect Mac authors to be able to draw on the same index once the feature reaches them, so review its filters and audience now rather than after authors find unexpected images in their decks.

## Risk assessment

**Data exposure**
- By default the connector indexes metadata for all published assets, and the file content of PDFs under 100 MB, and every indexed asset is visible to all Microsoft 365 users in the tenant. Narrow what is indexed with the content ingestion filters (paths and metadata) before creating the connection.
- AEM permissions do not carry over, because the connector does not crawl them. Staged rollout limits who sees the connection's results, up to 100 users and 15 Microsoft 365 groups.

**Security & identity**
- The connector authenticates to Adobe Experience Cloud with a technical account whose credentials reach published assets and metadata. Treat that credential as a tenant-wide read path into AEM and give it a named owner.
- Deploying the connector requires the AI administrator role in the Microsoft 365 tenant.

**Autonomy & actions**
- No change: the release notes describe Copilot using the images when a user asks it to create or enhance slides in Edit mode; no autonomous action is described.

**Change & support**
- Indexing starts as soon as the connection is created, with an incremental crawl every 15 minutes and a full crawl every day by default. Confirm in the pilot how soon an asset unpublished in AEM stops appearing.
- Mac users may not see the feature yet while Web and Windows users do, since the release notes list only those platforms. Expect questions from brand teams about why particular images appear; findability depends on AEM metadata such as title, description, alt text and tags.

## Cost and licensing

**Licence.** Microsoft's [connectors prerequisites page](https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites#licensing) lists Copilot grounding and agents on synced connectors for Microsoft 365 plus the Microsoft 365 Copilot add-on, and for Microsoft 365 E7. It says that with Microsoft 365 Copilot licences, connector grounding in Copilot is included and no extra charges apply. Microsoft 365 with a Copilot Studio licence, and Microsoft 365 Copilot pay-as-you-go, are listed as "Agents only (no Copilot grounding)".

**Meter.** The same page says indexing of synced connector data incurs no extra cost for tenants with Microsoft 365 licences.

**Indirect costs.** An AEM Assets (Cloud) instance, a technical account on the Adobe side, and admin time to set filters and tidy metadata so the right images are found.

**Not yet published.** Which Copilot licence a PowerPoint for Mac user needs for this capability specifically.

## Scope

- **Platform and cloud:** PowerPoint for Mac, Worldwide (Standard Multi-Tenant), per the roadmap record. Web and desktop are separate roadmap items.
- **Source system:** Adobe Experience Manager Assets (Cloud) only; other AEM solutions such as Sites need separate connectors.
- **Who configures it:** an AI administrator in the Microsoft 365 admin center, with the AEM author and publish environment URLs and an AEM technical account.
- **Content in scope:** published assets only. Full content retrieval covers PDFs under 100 MB; other file types, images included, are indexed by metadata.
- **Users:** all Microsoft 365 users in the tenant unless staged rollout is used.

## Governance guidance

### Before rollout
- Agree with the brand team which AEM folders and metadata values hold images fit for every employee, and express them as content ingestion filters.
- Check that AEM assets carry useful titles, descriptions, alt text and tags, the properties the connector indexes.
- Create the AEM technical account with credentials for published assets and metadata, and record its owner.

### At rollout
- Deploy the Adobe Experience Manager Assets connector from the Gallery tab with Custom setup, setting content ingestion filters before choosing Create.
- Turn on Rollout to limited audience and add a pilot group that includes PowerPoint for Mac authors.
- Test Copilot in PowerPoint for Mac in Edit mode with the pilot group, and record whether AEM images appear yet on Mac.

### After rollout
- End staged rollout only when the pilot finds no images that should not be shared tenant-wide.
- Revisit the content ingestion filters when AEM folder structure or publishing practice changes.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether an Adobe Experience Manager Assets connection exists for Copilot to draw images from</strong><br><small>Tenant</small><br><small class="controls__note">AI administrator required; indexing starts on Create. The Graph call deletes a connection and does not deploy one; it needs ExternalConnection.ReadWrite.OwnedBy or ExternalConnection.ReadWrite.All.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Adobe Experience Manager Assets › Roll out › Create <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/adobe-experience-manager-assets-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>DELETE /v1.0/external/connections/{connectionsId}</code> <a href="https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-delete?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which AEM assets the connection indexes, by content path and metadata</strong><br><small>Tenant</small><br><small class="controls__note">Default is all published assets. Included paths must be exact; excluded paths use Java regular expressions and take priority.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Adobe Experience Manager Assets › Custom setup › Customize content settings › Content ingestion filters <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/adobe-experience-manager-assets-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users and groups see the connection's results during staged rollout</strong><br><small>Group</small><br><small class="controls__note">Up to 100 users and 15 Microsoft 365 groups. Applies to all Search and Copilot experiences; End Staging opens results to all users with access.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connector › Staged Rollout › Edit <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a connection's data appears in Copilot Search and Copilot Chat</strong><br><small>Tenant</small><br><small class="controls__note">Documented for partner data sources; visible by default, and crawling continues while off. Coverage of Copilot in PowerPoint is not stated.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connection › Copilot Visibility <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>PowerPoint-side switch for AEM images, separate from the connection</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (December 2026); the connection controls above are the alternatives.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

All the documented controls act on the connection, not on PowerPoint, so they also change what Microsoft Search and other Copilot experiences return. The AI administrator role is required to deploy connectors, edit staged rollout and manage connections. Excluded content paths take priority over included paths. Staged rollout settings apply to all Search and Copilot experiences. The Copilot Visibility toggle is described under partner data sources and excludes the connection from Copilot Search and Copilot Chat, with up to 30 minutes to propagate; the page does not say whether it applies to this connector or to Copilot in PowerPoint. The Microsoft Graph update operation for a connection changes only its configuration, description and name, and Microsoft Learn documents no API for ingestion filters, staged rollout or Copilot Visibility at the time of writing (December 2026).

## Open questions

- Has the feature reached PowerPoint for Mac, given that the roadmap item is Launched but the release notes list only Web and Windows? Watch the Mac tab of the Microsoft 365 Copilot release notes.
- Which licence must a PowerPoint for Mac user hold to receive AEM images: a Microsoft 365 Copilot licence only, or also Copilot Chat users of Edit mode?
- Does turning off Copilot Visibility for the AEM Assets connection also remove its images from Copilot in PowerPoint?
- Does Copilot in PowerPoint insert images from the index or fetch them from AEM when inserting, and how soon does an asset unpublished in AEM stop appearing?
- Will Microsoft add a PowerPoint-side setting to turn AEM images off while keeping the connector for Microsoft Search? Watch Message center and the Copilot settings page.

<!-- rationale
risk: Medium. The Adobe Experience Manager Assets connector does not crawl Adobe permissions, so every published asset it indexes is visible to all Microsoft 365 users in the tenant; content ingestion filters and staged rollout are the controls.
cost: Low. Microsoft's connectors licensing table includes Copilot grounding on synced connectors with the Microsoft 365 Copilot add-on or Microsoft 365 E7, with no extra charge; the cost is set-up work. A licence rule specific to this PowerPoint capability is not yet published.
impact: Medium. Presentation authors using Copilot in PowerPoint for Mac notice it, in organisations that connect an Adobe Experience Manager Assets library; other tenants see no change.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The connection-creation path is Microsoft 365 admin center > Copilot > Connectors > Gallery > Adobe Experience Manager Assets > Roll out > Create. | Found: choose Copilot > Connectors. ... Choose the Gallery tab. ... choose Adobe Experience Manager Assets. ... Set display name ... Set instance URL ... Choose authentication type ... Roll out ... Choose Create to deploy the connection. | Fix: Expand controls[0].ui.path and the matching table path to 'Copilot > Connectors > Gallery > Adobe Experience Manager Assets > Set display name > Set instance URL > Choose authentication type > Roll out > Create'. These intervening headings appear in the cited deployment guide; the existing route is otherwise correct. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/adobe-experience-manager-assets-deployment
-->
