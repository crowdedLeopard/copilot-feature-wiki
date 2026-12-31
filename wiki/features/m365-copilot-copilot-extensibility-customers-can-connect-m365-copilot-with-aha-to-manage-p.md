---
title: "Microsoft 365 Copilot: Aha! connector for indexing Aha! features and ideas"
slug: "m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-aha-to-manage-p"
roadmapId: 515159
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "A Copilot connector indexes Aha! features and ideas so people can find them in Microsoft 365 Copilot and Microsoft Search. Nothing reaches users until an administrator creates the connection in the Microsoft 365 admin center."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "Per Microsoft's connector prerequisites page: any Microsoft 365 plan gives synced connector results in Microsoft Search; Copilot grounding needs the Microsoft 365 Copilot add-on or Microsoft 365 E7; a Copilot Studio licence or Copilot pay-as-you-go gives agents only."
audiences: ["m365-admin","security","service-owner"]
tags: ["copilot-connectors","m365-copilot","copilot-search","oversharing","declarative-agents","third-party-apps","m365-admin-center"]
sources:
  - title: "Microsoft 365 Roadmap 515159"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=515159"
    kind: "roadmap"
  - title: "Aha! connector overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/aha-overview"
    kind: "learn"
  - title: "Deploy the Aha! connector"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/aha-deployment"
    kind: "learn"
  - title: "Set up the Aha! service for connector ingestion"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/aha-admin-setup"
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
  - title: "Manage access permissions for connectors"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-access-permissions"
    kind: "learn"
  - title: "Create, update, and delete connections in Microsoft Graph"
    url: "https://learn.microsoft.com/graph/connecting-external-content-manage-connections"
    kind: "learn"
  - title: "Deleting an Aha! connection (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-delete?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["copilot-connectors","oversharing","m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-asana-to-manage","m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-monday-com-to-t","declarative-agents"]
controls:
  - governs: "Whether an Aha! connection is created for the organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > Aha! > Create"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/aha-deployment"
    api: null
    note: "Needs the Aha! instance URL and an Aha! OAuth application client ID and secret. Indexing starts right away once the connection is created."
  - governs: "Who can see indexed Aha! content in search and Copilot"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > Aha! > Custom setup > Customize user settings > Access permissions"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/aha-deployment"
    api: null
    note: "Only people with access to this data source (default) or Everyone. Updating access permissions after creation isn't currently supported."
  - governs: "Which users see the connection's results during staged rollout"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > Aha! > Rollout to limited audience"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/aha-deployment"
    api: null
    note: "Up to 100 users and 15 Microsoft 365 groups; applies to Search and Copilot experiences."
  - governs: "Which users and groups see the connection's results during staged rollout, after creation"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connector > Staged Rollout > Edit"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout"
    api: null
    note: "AI administrator role. End Staging shows results to all users in the organisation who have access."
  - governs: "Which access permission an existing connection applies"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connector > Permissions"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-access-permissions"
    api: null
    note: "View only. To change it, delete the connection and recreate it with Custom setup."
  - governs: "Deleting an Aha! connection"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connector > Delete"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-access-permissions"
    api:
      kind: "graph"
      call: "DELETE /v1.0/external/connections/{connectionsId}"
      docs: "https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-delete?view=graph-rest-1.0"
    note: "Graph guidance says an application can view and manage only the connections it created or was explicitly authorised to manage."
confidence: "high"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-02-11T00:15:04"
changes:
  - date: "2026-12-06"
    note: "New briefing: Aha! connector deployment, what it indexes, per-user default access, licensing by connector type and six admin centre controls."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 69 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 69 statements not yet confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 87 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 95 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 95
  confirmed: 94
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "ffc939969e167d516e82776fca1ef395"
---

## What's changing

Microsoft 365 Copilot gets an Aha! connector. It indexes features and ideas from Aha! (a product management service) so people can find them in Microsoft 365 Copilot and any Microsoft Search client, and developers can use it as a knowledge source in declarative agents built with Copilot Studio, Agent Builder in Microsoft 365 Copilot or the Microsoft 365 Agents Toolkit.

According to the [overview page](https://learn.microsoft.com/microsoft-365/copilot/connectors/aha-overview), the connector indexes features (assigned user, created date, description, epic name, status, tags and more) and ideas (assigned user, categories, created date, description, status, votes and more). It doesn't index comments or customised fields. The roadmap title speaks of managing product features and customer ideas; the Learn pages describe indexing and search, and describe no way to create or change Aha! records from Copilot.

An administrator adds the connector from the **Gallery** tab under **Copilot** > **Connectors** in the Microsoft 365 admin center, after an Aha! admin registers an OAuth application in Aha!. The connector starts indexing content right away once the connection is created, with an incremental crawl every 15 minutes and a full crawl every day by default. The default access permission is **Only people with access to this data source**, with identities mapped using Microsoft Entra IDs.

The roadmap item's status is **Launched**, with a target date of **December CY2025**, for General Availability on the Web in Worldwide (Standard Multi-Tenant).

## Why it matters

Aha! holds a product organisation's roadmap: planned features, release names, scores and customer ideas with vote counts. Once indexed, Copilot can summarise that across releases for anyone the connection lets see it. The per-user default limits results to people with access in Aha!, which depends on Aha! identities being mapped to the right Microsoft Entra ID accounts; the deployment page says only that identities are mapped using Microsoft Entra IDs, without describing how.

If nobody acts, nothing happens: the connection exists only once an administrator creates it. The decisions are made at set-up time, and access permissions cannot be updated after the connection is created without deleting and recreating it.

## Risk assessment

**Data exposure**
- Feature and idea descriptions, assignees with their email addresses, release names, scores and votes are indexed by default, so unreleased plans become searchable in Copilot for those who can see them.
- Choosing **Everyone** under **Access permissions** makes indexed data appear in search results for all users. Microsoft's access permissions page warns that granting access to **Everyone** can lead to oversharing, and says updating access permissions after creating the connection isn't currently supported.

**Security & identity**
- The connection authenticates with an Aha! OAuth application; the Aha! set-up page registers it under **Settings** > **Personal** > **Developer** > **OAuth applications** and asks for its client ID and client secret. Someone has to own that application and its secret after set-up.
- Where Aha! enforces IP address–based access control, the Aha! set-up page asks the Aha! admin to add Microsoft 365 Copilot connector IP addresses to the allow list.

**Autonomy & actions**
- No change documented: Microsoft describes the connector as indexing content for search, Copilot responses and agent knowledge.

**Change & support**
- Large Aha! accounts take time to index: the deployment page gives up to 1 hour for up to 10,000 items and 1–2 weeks for 2,000,000 or more.
- Permanent crawl failures mark the connection **Failed** and raise a notification in the service health dashboard under **Issues**.

## Cost and licensing

Microsoft's [connector prerequisites page](https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites) says indexing of synced connector data incurs no extra cost for tenants with Microsoft 365 licences. By licence:

- **Microsoft 365 (any plan)**: synced connector results in Microsoft Search.
- **Microsoft 365 Copilot add-on, or Microsoft 365 E7**: adds Copilot grounding and agents; connector grounding in Copilot is included and no extra charges apply.
- **Copilot Studio licence or Microsoft 365 Copilot pay-as-you-go**: agents only, without Copilot grounding.

Advanced features such as semantic search require at least one Microsoft 365 Copilot licence in the tenant. For agent usage billing the page points to Copilot Studio's billing rates.

On the Aha! side, the [set-up page](https://learn.microsoft.com/microsoft-365/copilot/connectors/aha-admin-setup) requires API access and an OAuth application; it names no Aha! plan. A price or meter specific to the Aha! connector is not yet published.

## Scope

- **Users**: people licensed for Microsoft Search or Copilot grounding as above; with staged rollout, up to 100 users and 15 Microsoft 365 groups.
- **Roles**: the prerequisites, manage and staged rollout pages require the AI administrator role; the Aha! deployment page lists "Microsoft 365 admin" for deployment, and an Aha! admin to configure the Aha! environment.
- **Aha! side**: the instance URL (`https://<company>.aha.io`), an OAuth application with client ID and client secret, and network and API access for Microsoft 365 Copilot IP addresses.
- **Clouds**: Worldwide (Standard Multi-Tenant), per the roadmap record.
- **Platforms**: Web, per the roadmap record.

## Governance guidance

### Before rollout
- Agree with the Aha! admin who owns the OAuth application and its client secret, since the connection depends on them.
- Identify Aha! workspaces whose features or ideas should not reach Copilot, and decide whether the connector belongs in this tenant at all.
- Choose a pilot group of up to 100 users and 15 Microsoft 365 groups for **Rollout to limited audience**.

### At rollout
- Select **Custom setup** and confirm **Access permissions** is **Only people with access to this data source** before choosing **Create**; it cannot be updated later without recreating the connection.
- Turn on **Rollout to limited audience** with the pilot group before exposing results to everyone.

### After rollout
- Check under **Permissions** on the connection that the applied permission is **Only people with access to this data source**.
- Test with pilot users that features and ideas they cannot see in Aha! do not appear for them in Copilot, then widen or end staging under **Staged Rollout**.
- Delete the connection if the applied permission does not match the intended visibility, and recreate it with **Custom setup**.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether an Aha! connection is created for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Needs the Aha! instance URL and an Aha! OAuth application client ID and secret. Indexing starts right away once the connection is created.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Aha! › Create <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/aha-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can see indexed Aha! content in search and Copilot</strong><br><small>App</small><br><small class="controls__note">Only people with access to this data source (default) or Everyone. Updating access permissions after creation isn't currently supported.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Aha! › Custom setup › Customize user settings › Access permissions <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/aha-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users see the connection's results during staged rollout</strong><br><small>User</small><br><small class="controls__note">Up to 100 users and 15 Microsoft 365 groups; applies to Search and Copilot experiences.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Aha! › Rollout to limited audience <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/aha-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users and groups see the connection's results during staged rollout, after creation</strong><br><small>User</small><br><small class="controls__note">AI administrator role. End Staging shows results to all users in the organisation who have access.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connector › Staged Rollout › Edit <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which access permission an existing connection applies</strong><br><small>App</small><br><small class="controls__note">View only. To change it, delete the connection and recreate it with Custom setup.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connector › Permissions <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-access-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Deleting an Aha! connection</strong><br><small>App</small><br><small class="controls__note">Graph guidance says an application can view and manage only the connections it created or was explicitly authorised to manage.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connector › Delete <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-access-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>DELETE /v1.0/external/connections/{connectionsId}</code> <a href="https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-delete?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

All admin-centre controls are in the Microsoft 365 admin center; the connector management, staged rollout and prerequisites pages require the AI administrator role. Access permissions are set only when the connection is created; to change them, delete the connection and recreate it with **Custom setup**. Ending staged rollout shows results to all users in the organisation who have access. The Copilot connectors API in Microsoft Graph is documented for connections an application created or was explicitly authorised to manage; Microsoft Learn documents no API for access permissions or staged rollout on an Aha! connection created in the admin centre at the time of writing (December 2026).

## Open questions

- How are Aha! identities matched to Microsoft Entra ID accounts, and does the per-user default enforce Aha! workspace or record-level permissions? Watch the Aha! connector pages on Learn.
- Which Aha! account's access does the crawl use, given that the OAuth application is registered under an individual's personal developer settings?
- Does the **Copilot Visibility** toggle, which the manage-connector page describes for partner connectors, apply to an Aha! connection?
- How does the roadmap's wording about managing features and ideas relate to the documented indexing-only connector: are write actions planned?

<!-- rationale
risk: Medium. Once an administrator creates the connection, Aha! feature and idea descriptions, owners, votes and statuses are indexed straight away; access is per-user by default, but an Everyone option exists and cannot be changed later without recreating the connection.
cost: Low. Microsoft's prerequisites page says indexing synced connector data costs nothing extra with Microsoft 365 licences, and connector grounding is included with Microsoft 365 Copilot licences; the cost is set-up time on both the Microsoft 365 and Aha! sides.
impact: Medium. Only tenants that create an Aha! connection see a change; there, product managers and engineering teams find Aha! features and ideas in Copilot and Microsoft Search.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: first paragraph / behaviour: Once indexed, Copilot can summarise Aha! content across releases. | Found: Searched: Aha Copilot summarize across releases write create update features ideas. Read aha-overview, aha-deployment and Copilot release-note excerpts; found search, retrieval and release properties, but no statement of cross-release summarisation. | Fix: Replace 'Once indexed, Copilot can summarise that across releases for anyone the connection lets see it.' with 'Once indexed, those features and ideas can be found in Copilot by users with appropriate permissions.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table; What's changing / admin-path: Create the connection at Microsoft 365 admin center > Copilot > Connectors > Gallery > Aha! > Create. | Found: choose Copilot > Connectors. Choose the Gallery tab. From the list of available connectors, choose Aha!. Roll out Choose Create to deploy the connection. | Fix: Set controls[0].ui.path and the corresponding rendered path to 'Copilot > Connectors > Gallery > Aha! > Roll out > Create'. Roll out is the omitted section heading, not an extra selection. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/aha-deployment
- [supported, minor] controls[2].ui; Governance controls table; Governance guidance / admin-path: Initial staged rollout is set at Microsoft 365 admin center > Copilot > Connectors > Gallery > Aha! > Rollout to limited audience. | Found: choose Copilot > Connectors. Choose the Gallery tab. choose Aha!. Roll out To roll out to a limited audience, choose the toggle next to Rollout to limited audience | Fix: Set controls[2].ui.path and the corresponding rendered path to 'Copilot > Connectors > Gallery > Aha! > Roll out > Rollout to limited audience', including the omitted section heading. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/aha-deployment
- [supported, minor] controls[5].note; Governance controls table and closing paragraph / applicability: The Graph overview says an application can manage only connections it created or was explicitly authorised to manage. | Found: You can only view and manage the connections that you created or were explicitly authorized to manage. | Fix: Replace controls[5].note, its rendered note and the closing paragraph's management restriction with 'The Graph overview limits management to connections the application created or was authorised to manage; the delete reference also lists ExternalConnection.ReadWrite.All, which the permissions reference says allows reading and writing all external connections.' Cite https://learn.microsoft.com/graph/permissions-reference#all-permissions alongside the existing delete reference. | Source: https://learn.microsoft.com/graph/connecting-external-content-manage-connections
-->
