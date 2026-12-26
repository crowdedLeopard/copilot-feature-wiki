---
title: "Microsoft 365 Copilot: Adobe Experience Manager Sites connector for published web content"
slug: "m365-copilot-m365-copilot-integrates-with-adobe-experience-manager"
roadmapId: 515164
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "A Copilot connector indexes published Adobe Experience Manager (AEM) Sites pages so Copilot and Microsoft Search can find and summarise them. Nothing happens until an AI administrator deploys it, and indexed pages are visible to all users."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2026"
previewDate: null
risk: "medium"
cost: "variable"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "Microsoft's connectors prerequisites page ties surfaces to licences: any Microsoft 365 plan gives Microsoft Search results, a Microsoft 365 Copilot add-on (or Microsoft 365 E7) adds Copilot grounding, and a Copilot Studio licence or Copilot pay-as-you-go gives agents only."
audiences: ["m365-admin","service-owner","security","change-adoption"]
tags: ["copilot-connectors","m365-copilot","copilot-search","oversharing","declarative-agents","adobe-experience-manager"]
sources:
  - title: "Microsoft 365 Roadmap 515164"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=515164"
    kind: "roadmap"
  - title: "Adobe Experience Manager Sites connector overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/adobe-experience-manager-sites-overview"
    kind: "learn"
  - title: "Deploy the Adobe Experience Manager Sites connector"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/adobe-experience-manager-sites-deployment"
    kind: "learn"
  - title: "Prerequisites for deploying connectors"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites"
    kind: "learn"
  - title: "Manage connector connections"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector"
    kind: "learn"
  - title: "Staged rollout for connectors"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout"
    kind: "learn"
  - title: "Microsoft Copilot Search frequently asked questions"
    url: "https://learn.microsoft.com/copilot/manage/copilot-search-faq"
    kind: "learn"
  - title: "Use the Copilot connectors API"
    url: "https://learn.microsoft.com/graph/api/resources/connectors-api-overview?view=graph-rest-1.0"
    kind: "learn"
  - title: "Set up your development environment for your plugin"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/prerequisites#agent-capabilities-and-licensing-models"
    kind: "learn"
  - title: "Billing rates and management"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management"
    kind: "learn"
videos: []
related: ["copilot-connectors","m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-adobe-experienc","oversharing","declarative-agents","m365-admin-center-usage-reports-m365-copilot-connectors"]
controls:
  - governs: "Whether an AEM Sites connection is created for the organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > Adobe Experience Manager (AEM) Sites > Create"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/adobe-experience-manager-sites-deployment"
    api: null
    note: "AI administrator role. Needs AEM author and publish URLs and an Adobe technical account. Indexing starts as soon as the connection is created."
  - governs: "AEM content paths excluded from indexing"
    scope: "other"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > Adobe Experience Manager (AEM) Sites > Custom setup > Customize content settings > Content ingestion filters > Content paths that should not be fetched"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/adobe-experience-manager-sites-deployment"
    api: null
    note: "Java regular expressions; exclusions take priority over Content paths that should be fetched (exact paths under /content)."
  - governs: "Which users see the connection's results during staged rollout"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > Adobe Experience Manager (AEM) Sites > Rollout to limited audience"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout"
    api: null
    note: "Up to 100 users and 15 Microsoft 365 groups. Applies to Search and Copilot experiences. Edit or end it later from the Staged Rollout column on Your Connections."
  - governs: "Whether a partner connector connection appears in Copilot Search and Copilot Chat"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connection > Copilot Visibility"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector"
    api: null
    note: "Visible by default. Off excludes it from Copilot Search and Copilot Chat; the page says declarative agents are not affected. Microsoft documents this for partner connectors; applicability to AEM Sites is not established."
confidence: "medium"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2025-10-24T22:00:49"
changes:
  - date: "2026-12-02"
    note: "New briefing: AEM Sites Copilot connector, its all-users visibility, licensing by surface and per-connection controls."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 75 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-02"
    note: "Corrected: cost now variable (pay-as-you-go agents consume Copilot Credits); Copilot Visibility marked as documented for partner connectors only; licensing advice to users reworded; admin paths completed."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 84 statements confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 85 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 97 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-26"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 97
  confirmed: 95
  unconfirmed: 0
  contradicted: 2
  attempts: 0
  hash: "ef752ee56c39761689ecbea636200529"
---

## What's changing

Microsoft plans to let organisations connect Microsoft 365 Copilot to Adobe Experience Manager (AEM) through a Copilot connector, so users can query and summarise web content. Microsoft Learn documents this as the **Adobe Experience Manager Sites** connector: it indexes published webpages from AEM Sites so people can find them in Microsoft 365 Copilot and any Microsoft Search client, and use them as a knowledge source in declarative agents built with Copilot Studio, Agent Builder or the Microsoft 365 Agents Toolkit.

It is a synced connector: once an AI administrator creates the connection in the Microsoft 365 admin center, it starts indexing published pages immediately, then runs an incremental crawl every 15 minutes and a full crawl every day by default. By default all published pages are indexed, with properties such as title, description, tags, link and timestamps. Page body text (the **HtmlContent** property) is indexed for static webpages and, per the deployment page, is not available for dynamic webpages. Comments are not indexed. The connector signs in to AEM with an Adobe technical account, which Microsoft describes as a service-based account.

The roadmap item is **In development**, targeted for **January CY2026**, for general availability on the web in the Worldwide (Standard Multi-Tenant) cloud. That target has passed, and Microsoft Learn already publishes deployment steps for the connector from the admin centre's **Gallery** tab. The two sources disagree on status; check the Gallery in your tenant before planning around either. The related AEM Assets connector is covered in [its own briefing](/features/m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-adobe-experienc/).

## Why it matters

The decisive point is permissions. Microsoft states that user identities and access permissions in AEM are not crawled, and that every indexed page is visible to all Microsoft 365 users in the tenant through Microsoft Search and Copilot. Published AEM pages are often public, but if your publish tier also serves internal or access-restricted sections, those pages become readable by everyone once indexed. The content path filters and the staged rollout audience are what stand between AEM and the whole tenant.

If nobody acts, nothing is indexed: a connection exists only once an AI administrator creates it with AEM author and publish URLs and technical account credentials. Expect requests from marketing, web and support teams, who are the use cases Microsoft names, and decide in advance which site sections are fit for every employee to see in Copilot answers.

## Risk assessment

**Data exposure**
- AEM page permissions are not carried across: all indexed pages are visible to all Microsoft 365 users. Use **Content paths that should not be fetched** to exclude restricted sections; excluded paths take priority over included ones.
- Removing items already indexed is not a simple edit: the manage page says to delete the connection and create a new one with an exclusion filter.

**Security & identity**
- The connector authenticates with an Adobe technical account that has access to published pages and metadata. Who holds and rotates that credential is an Adobe-side decision to settle before deployment.
- User identity mapping matches Adobe Experience Cloud accounts to Microsoft Entra ID user principal names for activity signal, not for access control.

**Autonomy & actions**
- The overview lists indexing, path filters, crawl schedules, Copilot Studio workflows and semantic search as the connector’s capabilities; agents built on the connection inherit the all-users visibility of its content.

**Change & support**
- For partner connectors, turning Copilot Visibility off excludes their data from Copilot Search and Copilot Chat without affecting declarative agents; its applicability to AEM Sites is not established.
- A connection that fails is marked **Failed** and raises a service health notification; data indexed until then stays searchable.

## Cost and licensing

**Licence.** Microsoft's [connectors prerequisites page](https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites) sets out which licence unlocks which surface for synced connectors such as this one: any Microsoft 365 plan gives results in Microsoft Search; Microsoft 365 plus the Microsoft 365 Copilot add-on, or Microsoft 365 E7, adds Copilot grounding and agents; a Copilot Studio licence or Microsoft 365 Copilot pay-as-you-go gives agents only, with no Copilot grounding. The same page says that where the organisation has Microsoft 365 Copilot licences, connector grounding is included and no extra charges apply, and that advanced features such as semantic search need at least one Microsoft 365 Copilot licence in the tenant.

**Meter.** The prerequisites page says indexing of synced connector data incurs no extra cost for tenants with Microsoft 365 licences, and points to Copilot Studio's billing rates page for usage billing. Agents that use the connection under pay-as-you-go are billed there: Microsoft's [agent capabilities and licensing models](https://learn.microsoft.com/microsoft-365/copilot/extensibility/prerequisites#agent-capabilities-and-licensing-models) say pay-as-you-go consumption is measured in Copilot Credits and that usage billing applies to agents grounded in tenant data, with rates on [Billing rates and management](https://learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management). The [Copilot Search FAQ](https://learn.microsoft.com/copilot/manage/copilot-search-faq) says more loosely that Copilot connectors may incur additional costs depending on data volume and type; the connector-specific page is the more precise statement.

**Indirect costs.** Admin time to agree content paths, an Adobe technical account, and communication to users that AEM pages will appear in Copilot answers. No price specific to the AEM Sites connector is published.

## Scope

- **Users:** all Microsoft 365 users in the tenant see indexed pages, or only the staged rollout audience (up to 100 users and 15 Microsoft 365 groups) while staging is on. What each user gets depends on their licence (see Cost and licensing).
- **Role:** AI administrator in the Microsoft 365 admin center, plus an AEM Sites technical account and the instance's author and publish environment URLs (the documented URL format uses `adobeaemcloud.com` hosts).
- **Content:** published AEM Sites pages only; content paths must be exact and start at `/content` with at least two levels; exclusions use Java regular expressions.
- **Clouds and platforms:** the roadmap item lists Worldwide (Standard Multi-Tenant) and Web.
- **Agents:** usable as a knowledge source in declarative agents built with Copilot Studio, Agent Builder or the Microsoft 365 Agents Toolkit.

## Governance guidance

### Before rollout
- Ask the AEM site owners which sections of the publish tier carry internal or restricted pages, since those permissions are not carried into Microsoft 365.
- Agree the include and exclude content paths and record them before anyone opens the Gallery.
- Arrange an Adobe technical account with read access to published pages only, and decide who owns its credentials.
- Tell users that Microsoft Search results are available with Microsoft 365; access to Copilot grounding and connector-grounded agents depends on the licensing and pay-as-you-go options described in Cost and licensing.

### At rollout
- Create the connection as an AI administrator under Copilot > Connectors > Gallery, choosing **Custom setup** to set **Content paths that should not be fetched**.
- Turn on **Rollout to limited audience** with a pilot group of web and support staff.
- Check that the first full crawl reaches **Ready** on the Your Connections tab before widening the audience.

### After rollout
- Search for pages from excluded paths as a pilot user to confirm they are absent before ending staging.
- End staging under Copilot > Connectors > Your Connections > connection > Staged Rollout > Edit > End Staging only after the content owners sign off.
- Confirm whether Copilot Visibility is available for this AEM Sites connection before relying on it to withdraw content.
- Watch the service health **Issues** section for **Failed** connection notifications.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether an AEM Sites connection is created for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">AI administrator role. Needs AEM author and publish URLs and an Adobe technical account. Indexing starts as soon as the connection is created.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Adobe Experience Manager (AEM) Sites › Create <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/adobe-experience-manager-sites-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>AEM content paths excluded from indexing</strong><br><small class="controls__note">Java regular expressions; exclusions take priority over Content paths that should be fetched (exact paths under /content).</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Adobe Experience Manager (AEM) Sites › Custom setup › Customize content settings › Content ingestion filters › Content paths that should not be fetched <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/adobe-experience-manager-sites-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users see the connection's results during staged rollout</strong><br><small>User</small><br><small class="controls__note">Up to 100 users and 15 Microsoft 365 groups. Applies to Search and Copilot experiences. Edit or end it later from the Staged Rollout column on Your Connections.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Adobe Experience Manager (AEM) Sites › Rollout to limited audience <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a partner connector connection appears in Copilot Search and Copilot Chat</strong><br><small>App</small><br><small class="controls__note">Visible by default. Off excludes it from Copilot Search and Copilot Chat; the page says declarative agents are not affected. Microsoft documents this for partner connectors; applicability to AEM Sites is not established.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connection › Copilot Visibility <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

All four controls need the AI administrator role, and each acts on one connection.

The content path filters decide which AEM pages are indexed; staged rollout decides who sees results, and ending staging shows the connection’s results to all users in the organisation who have access. Copilot Visibility is described on the manage page under partner data sources; confirm it appears on this connection. Microsoft Graph's Copilot connectors API documents building custom connectors, and Microsoft Learn documents no API for deploying or configuring this connector at the time of writing (December 2026). The manage page lists deleting a connection among the admin centre operations for connectors.

## Open questions

- When will the roadmap item move from In development, given that Learn already documents deployment? Watch the roadmap item and Message center.
- Does the **Copilot Visibility** toggle, documented under partner data sources, apply to this connection? Check the manage connector page.
- Will the connector ever honour AEM access restrictions such as closed user groups, rather than showing all indexed pages to everyone? Watch the AEM Sites connector overview.
- How much of a dynamic page can Copilot summarise when its body text (HtmlContent) is not indexed? Watch the deployment page's property table.
- Will Microsoft publish an API to deploy or reconfigure gallery connections such as this one? Watch the Microsoft Graph connectors API overview.

<!-- rationale
risk: Medium. The connector does not crawl AEM permissions, so every indexed page is visible to all Microsoft 365 users; content path filters and staged rollout are the controls, and nothing is indexed until an AI administrator deploys it.
cost: Variable. Synced indexing incurs no extra cost for Microsoft 365 licensed tenants, but pay-as-you-go agent use consumes Copilot Credits. Copilot grounding requires the documented Copilot entitlement; administration also takes staff time.
impact: Low. Users see nothing until an AI administrator creates a connection; after that, everyone in the rollout audience can find AEM pages in Copilot and Microsoft Search.
-->

<!-- verifier-findings (2026-12-26, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Change & support / behaviour: A connection that fails is marked Failed. | Found: Some failures are temporary, and crawl resume automatically, while others are permanent and require administrative intervention to restart. If a permanent failure occurs, the connection is marked as Failed | Fix: Replace the sentence with 'A connection with a permanent crawl failure is marked Failed and raises a service health notification; data indexed until then stays searchable.' This preserves the qualification at https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector
- [contradicted, minor] Governance guidance: At rollout and After rollout / consistency: The checklist's connection-state and service-health monitoring controls have corresponding rows in the controls table. | Found: Check that the first full crawl reaches Ready ... Watch the service health Issues section ... The table contains connection creation, content-path exclusions, staged audience and Copilot Visibility, but no connection-state or service-health monitoring rows. | Fix: Remove the checklist bullets 'Check that the first full crawl reaches Ready on the Your Connections tab before widening the audience' and 'Watch the service health Issues section for Failed connection notifications'; those monitoring controls have no table rows.
- [contradicted, minor] Governance guidance: Before rollout / consistency: The checklist's content inclusion-path control has a corresponding controls-table row. | Found: Agree the include and exclude content paths and record them ... The relevant table row governs AEM content paths excluded from indexing, not inclusion paths. | Fix: Replace the checklist bullet with 'Agree the exclude content paths and record them before anyone opens the Gallery.' This keeps the checklist aligned with the existing exclusion control.
- [supported, minor] Governance guidance: At rollout / admin-path: Connection creation and Custom setup are reached under Copilot > Connectors > Gallery. | Found: Choose the Gallery tab. From the list of available connectors, choose Adobe Experience Manager (AEM) Sites. To customize settings, on the connector page in the admin center, choose Custom setup. | Fix: Replace the checklist bullet with 'Create the connection as an AI administrator under Copilot > Connectors > Gallery > Adobe Experience Manager (AEM) Sites > Custom setup > Customize content settings > Content ingestion filters > Content paths that should not be fetched.' The current route stops early on the correct gallery page. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/adobe-experience-manager-sites-deployment
-->
