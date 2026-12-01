---
title: "Microsoft 365 Copilot: Adobe Experience Manager Assets connector for marketing and creative assets"
slug: "m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-adobe-experienc"
roadmapId: 513286
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "A Copilot connector indexes published Adobe Experience Manager Assets content for Copilot and Microsoft Search. Nothing changes until an AI administrator deploys it; once deployed, every user can see every indexed asset."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Copilot grounding on synced connector data comes with the Microsoft 365 Copilot add-on or Microsoft 365 E7. Any Microsoft 365 plan covers Microsoft Search results. Copilot Studio and pay-as-you-go cover agents only. Microsoft has published no licence specific to this connector."
audiences: ["m365-admin","service-owner","security","change-adoption"]
tags: ["m365-copilot","copilot-connectors","copilot-search","oversharing","declarative-agents","m365-admin-center"]
sources:
  - title: "Microsoft 365 Roadmap 513286"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=513286"
    kind: "roadmap"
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
    url: "https://learn.microsoft.com/graph/api/resources/externalconnectors-externalconnection?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["copilot-connectors","oversharing","m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-egnyte-to-colla","declarative-agents","m365-admin-center-usage-reports-m365-copilot-connectors"]
controls:
  - governs: "Whether an Adobe Experience Manager Assets connection is created for the tenant"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > Adobe Experience Manager Assets"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/adobe-experience-manager-assets-deployment"
    api: null
    note: "AI administrator required. Indexing starts as soon as the connection is created."
  - governs: "Which AEM assets the connection indexes (path and metadata filters)"
    scope: "other"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > Adobe Experience Manager Assets > Custom setup > Content ingestion filters"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/adobe-experience-manager-assets-deployment"
    api: null
    note: "Included paths must be exact; excluded paths use Java regular expressions and take priority. Default is all published assets."
  - governs: "Which users and groups see the connection's results during staged rollout"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connector > Staged Rollout > Edit"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout"
    api: null
    note: "Up to 100 users and 15 Microsoft 365 groups. Applies to Search and Copilot experiences. AI administrator required."
  - governs: "Whether a synced connection's data appears in Copilot Search and Copilot Chat"
    scope: "other"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connection > Copilot Visibility"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector"
    api: null
    note: "Learn describes this under partner data sources. It does not affect declarative agents, and crawling continues while it is off."
confidence: "high"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2025-11-04T00:00:10"
changes:
  - date: "2026-12-01"
    note: "New briefing: AEM Assets connector, its tenant-wide visibility of indexed assets, and the filter, staged rollout and visibility controls."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 73 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-01"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 73
  confirmed: 69
  unconfirmed: 2
  contradicted: 2
  attempts: 1
  hash: "a669128344c37bb74b037cf6a640a99d"
---

## What's changing

Microsoft 365 Copilot can now index published assets from Adobe Experience Manager (AEM) Assets, Adobe's digital asset management system, through a Copilot connector. Users can then find, preview and reuse brand-approved images, documents and templates in Copilot and Microsoft Search. Microsoft Learn describes the connector as indexing "published assets from your AEM Assets instance". It supports only AEM Assets (Cloud). Other AEM products such as Sites need separate connectors.

An AI administrator adds the connector from the **Gallery** tab under **Copilot > Connectors** in the Microsoft 365 admin center. The connector signs in to AEM with a technical account (a service-based Adobe account) and starts indexing as soon as the connection is created. By default, it indexes metadata for every published asset. It also indexes the file content of PDFs under 100 MB, but only metadata for other file types. Incremental crawls run every 15 minutes and full crawls run daily. Developers can also use the connection as a knowledge source in declarative agents built with Copilot Studio, Agent Builder or the Microsoft 365 Agents Toolkit.

The roadmap item is listed as **In development** for General Availability, with a target of December CY2025, on the web, in the Worldwide (Standard Multi-Tenant) cloud. That target has passed, yet the roadmap record still says In development. Microsoft Learn, meanwhile, documents the connector as available to deploy from the admin centre gallery.

## Why it matters

The key point is the permissions model. According to Microsoft Learn, the connector "doesn't crawl user identities or access permissions", so every asset it indexes is visible to every Microsoft 365 user in the tenant through Copilot and Microsoft Search. Published AEM assets are usually meant for wide use. However, an AEM instance can also contain published material intended for a narrower audience, such as embargoed campaign assets or regional pricing sheets. Any such material becomes searchable by everyone, and Copilot can summarise it.

If nobody acts, nothing happens: no connection exists until an AI administrator creates one. The decision comes at deployment. Use the path and metadata filters to decide which assets are indexed, use staged rollout to decide who sees them first, and agree with the AEM owners which content counts as 'published' for this purpose.

## Risk assessment

**Data exposure**
- The connector does not read AEM permissions. Every indexed published asset is visible to all Microsoft 365 users in Copilot and Microsoft Search. Content ingestion filters (paths and metadata properties) are the documented way to keep assets out of the index.
- The full text of PDFs under 100 MB is indexed, so Copilot can quote from it, not just list file names.

**Security & identity**
- The connection uses an AEM technical account with credentials for published assets and metadata. Treat that credential as a service secret owned by the AEM team.
- User identity mapping matches Adobe Experience Cloud accounts to Microsoft Entra ID user principal names. Microsoft Learn says the mapping rules provide activity signal; access is not mapped, because the connector does not crawl permissions.

**Autonomy & actions**
- No new autonomy is documented: Microsoft Learn describes the connector as indexing published assets so users and agents can find and preview them.

**Change & support**
- Once AEM assets show up in Copilot answers, expect users to treat them as authoritative, so agree who answers questions about wrong or outdated assets. Crawl failures appear in Service health and on the admin centre home page.

## Cost and licensing

**Licence.** The connector prerequisites page on Microsoft Learn sets out which licence unlocks which experience for synced connectors:
- Microsoft Search: any Microsoft 365 plan.
- Copilot grounding and agents: Microsoft 365 plus the Microsoft 365 Copilot add-on, or Microsoft 365 E7.
- Agents only, without Copilot grounding: a Copilot Studio licence or Microsoft 365 Copilot pay-as-you-go.

The same page states that connector grounding is included with Microsoft 365 Copilot licences with no extra charges. It also says advanced features such as semantic search need at least one Microsoft 365 Copilot licence in the tenant.

**Meter.** The prerequisites page states that indexing synced connector data costs nothing extra for tenants with Microsoft 365 licences. For agents used under Copilot Studio or pay-as-you-go, it refers readers to Copilot Studio's billing rates page. See [Copilot Credits](/concepts/copilot-credits/).

**Indirect costs.** Admin time to set up the AEM technical account and to design ingestion filters.

**Not yet published.** Microsoft has published no price or licence specific to this connector.

## Scope

- **Who configures it:** an AI administrator in the Microsoft 365 tenant, working with an AEM administrator who supplies the author and publish environment URLs and the technical account.
- **Who sees results:** by default, all Microsoft 365 users in the tenant. Staged rollout can limit this to up to 100 users and 15 Microsoft 365 groups.
- **Source:** AEM Assets (Cloud) only. Only published assets are indexed.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists. **Platforms:** Web.
- **Surfaces:** Microsoft 365 Copilot, Copilot Search and Microsoft Search, plus declarative agents that use the connection as knowledge.

## Governance guidance

### Before rollout
- Agree with the AEM owners which published folders and metadata values belong in Copilot, and record them as path and metadata ingestion filters.
- Confirm which users hold a Microsoft 365 Copilot licence, because users with only a Microsoft 365 plan see the content in Microsoft Search but not in Copilot grounding.
- Ask the AEM team to create a technical account limited to published assets and metadata, and agree who rotates its credentials.

### At rollout
- Choose **Custom setup** when creating the connection and set the content ingestion filters, rather than accepting the default of all published assets.
- Turn on **Rollout to limited audience** and start with a marketing pilot group.
- Set a display name that users recognise, because it appears in Copilot references and acts as a content source filter.

### After rollout
- Check the connection state on **Your Connections** and subscribe to Service health email for 'Issues in your environment that require action' to hear about crawl failures.
- End staging only after the pilot confirms that no restricted assets appear in Copilot answers.
- Use **Copilot Visibility** to pull the connection out of Copilot Search and Copilot Chat if a problem appears. It does not remove the content from declarative agents.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether an Adobe Experience Manager Assets connection is created for the tenant</strong><br><small>Tenant</small><br><small class="controls__note">AI administrator required. Indexing starts as soon as the connection is created.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Adobe Experience Manager Assets <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/adobe-experience-manager-assets-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which AEM assets the connection indexes (path and metadata filters)</strong><br><small class="controls__note">Included paths must be exact; excluded paths use Java regular expressions and take priority. Default is all published assets.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Adobe Experience Manager Assets › Custom setup › Content ingestion filters <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/adobe-experience-manager-assets-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users and groups see the connection's results during staged rollout</strong><br><small>Group</small><br><small class="controls__note">Up to 100 users and 15 Microsoft 365 groups. Applies to Search and Copilot experiences. AI administrator required.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connector › Staged Rollout › Edit <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a synced connection's data appears in Copilot Search and Copilot Chat</strong><br><small class="controls__note">Learn describes this under partner data sources. It does not affect declarative agents, and crawling continues while it is off.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connection › Copilot Visibility <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

All connector settings require the AI administrator role. Filters decide what enters the index. Staged rollout and Copilot Visibility only decide where indexed content appears; neither removes it. Microsoft Learn states that turning Copilot Visibility off excludes the connection from Copilot Search and Copilot Chat but does not affect declarative agents and their data. The connection keeps crawling while it is off, and changes take up to 30 minutes to propagate. Microsoft Learn also describes a **Pause** button that stops crawls, while already indexed data stays searchable. To remove items from the index, Learn advises deleting the connection and creating a new one with an exclusion filter. At the time of writing (December 2026), the Microsoft Graph external connection reference documents no property for staged rollout audiences, Copilot visibility or this connector's ingestion filters.

## Open questions

- The roadmap item still says In development with a December CY2025 target, while Learn documents the connector as deployable from the gallery. Does the roadmap item track further work beyond what Learn documents? Watch the roadmap item and Message center.
- Learn describes Copilot Visibility under 'Manage visibility of partner data sources'. Does the toggle apply to this gallery connector? Check the connection pane after deployment.
- Will the connector ever honour AEM access permissions, rather than showing every indexed asset to every user? Watch the connector's Learn overview page.
- Will full-content indexing extend beyond PDFs under 100 MB, for example to Office documents stored in AEM? Watch the connector's Learn overview page.

<!-- rationale
risk: Low. Nothing is indexed until an AI administrator deploys the connector. Once deployed, it ignores Adobe permissions and shows every indexed published asset to every Microsoft 365 user, so scope it with filters and staged rollout first.
cost: Low. Microsoft states that indexing synced connector data costs nothing extra for tenants with Microsoft 365 licences, and that connector grounding is included with Microsoft 365 Copilot licences. The direct cost is admin time to set up and scope the connection.
impact: Low. Only AI administrators see a change until someone deploys the connection. After deployment, marketing, sales and other users find AEM assets in Copilot and Microsoft Search.
-->

<!-- verifier-findings (2026-12-01, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Data exposure / behaviour: Copilot can quote the indexed text of PDFs under 100 MB. | Found: Searched: 'Adobe Experience Manager Assets quote Copilot' and 'Copilot connectors quote content'; read AEM overview, deployment and connector overview search excerpts. They document retrieval, referencing, summaries and citations, but not the claimed quotation behavior. | Fix: Replace the second Data exposure bullet with 'The full text of PDFs under 100 MB is indexed, supporting full content-based retrieval.' This is stated at https://learn.microsoft.com/microsoft-365/copilot/connectors/adobe-experience-manager-assets-overview.
- [contradicted, blocker] Cost and licensing: Licence, third bullet; front matter: licensing.notes / licensing: A Copilot Studio licence is the stated entitlement for agents-only use, without mentioning the accompanying Microsoft 365 requirement. | Found: Your tenant must have Microsoft 365 licenses. ... Microsoft 365 + Copilot Studio license | ✅ | Agents only (no Copilot grounding) | ❌ | Fix: Change the third licensing bullet to 'Agents only, without Copilot grounding: Microsoft 365 plus a Copilot Studio licence, or Microsoft 365 Copilot pay-as-you-go.' In licensing.notes, replace 'Copilot Studio and pay-as-you-go cover agents only' with 'Microsoft 365 plus Copilot Studio, or Microsoft 365 Copilot pay-as-you-go, covers agents only'. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites
- [unsupported, blocker] Governance guidance: After rollout; controls[3].governs; Governance controls / applicability: Administrators can use Copilot Visibility to withdraw this AEM Assets gallery connection from Copilot Search and Copilot Chat. | Found: Searched: 'Adobe Experience Manager Assets Copilot Visibility' and 'Copilot Visibility Microsoft connectors toggle'; opened AEM overview, deployment, manage-connector and prebuilt-connectors-overview. Visibility is documented for partner connectors, not established for this AEM gallery connector. | Fix: Replace the final After rollout bullet with 'Microsoft documents Copilot Visibility for partner connectors; whether it applies to this AEM Assets gallery connector is not documented.' In controls[3].governs and the matching table row, replace 'a synced connection' with 'a partner connection'. Introduce the visibility discussion below the table with 'For partner connectors, Microsoft documents the following visibility behavior; its applicability to this AEM Assets gallery connector is not established.' Retain the existing open question.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls table / admin-path: Ingestion filters are reached through the connector's Custom setup > Content ingestion filters. | Found: To customize settings, on the connector page in the admin center, choose Custom setup. ... Customize content settings ... Content ingestion filters | Fix: Include the intervening heading: 'Copilot > Connectors > Gallery > Adobe Experience Manager Assets > Custom setup > Customize content settings > Content ingestion filters', in the front matter and rendered table. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/adobe-experience-manager-assets-deployment
- [supported, minor] Risk assessment: Change & support; Governance guidance: After rollout / behaviour: Crawl failure notifications appear in Service health and on the admin center home page, with an email subscription option. | Found: If a permanent failure occurs, the connection is marked as Failed, and notifications are sent to the service health dashboard ... If there are active notifications, admins receive alerts in the form of notification bars on the Microsoft 365 admin center home page. | Fix: Change 'Crawl failures appear in Service health and on the admin centre home page' to 'Permanent crawl failures generate notifications in Service health and on the admin centre home page.' Describe email notifications as covering permanent crawl failures too. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector
- [contradicted, minor] Governance guidance: At rollout and After rollout; Governance controls table / consistency: Every control the governance checklist tells administrators to configure has a corresponding controls-table row. | Found: 'Set a display name that users recognise' and 'subscribe to Service health email' have no matching row; the table covers connection creation, ingestion filters, staged rollout and Copilot Visibility. | Fix: The display-name instruction and Service health email-subscription instruction have no corresponding table rows. Remove the display-name bullet and remove the subscription clause from the first After rollout bullet, retaining 'Check the connection state on Your Connections.' Do not add control rows as part of this correction.
-->
