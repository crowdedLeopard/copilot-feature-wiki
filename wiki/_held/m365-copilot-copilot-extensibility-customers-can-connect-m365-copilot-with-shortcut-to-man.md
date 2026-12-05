---
title: "Microsoft 365 Copilot: Shortcut Story connector for indexing Shortcut stories"
slug: "m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-shortcut-to-man"
roadmapId: 515178
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "A Microsoft 365 Copilot connector indexes Shortcut stories so they appear in Copilot and Microsoft Search. Nothing reaches users until an AI administrator creates the connection with a Shortcut API token."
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
  notes: "Per Microsoft's connector prerequisites page: any Microsoft 365 plan gives synced connector results in Microsoft Search; Copilot grounding and agents need the Microsoft 365 Copilot add-on or E7; a Copilot Studio licence or Copilot pay-as-you-go gives agents only."
audiences: ["m365-admin","security","service-owner"]
tags: ["copilot-connectors","m365-copilot","copilot-search","oversharing","declarative-agents","third-party-apps"]
sources:
  - title: "Microsoft 365 Roadmap 515178"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=515178"
    kind: "roadmap"
  - title: "Shortcut Story connector overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/shortcut-story-overview"
    kind: "learn"
  - title: "Deploy the Shortcut Story connector"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/shortcut-story-deployment"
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
  - title: "Use the Copilot connectors API"
    url: "https://learn.microsoft.com/graph/api/resources/connectors-api-overview?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["copilot-connectors","m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-trello-to-organ","m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-asana-to-manage","m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-gitlab-issues-c","oversharing"]
controls:
  - governs: "Whether a Shortcut Story connection is created for the organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > Shortcut Story > Create"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/shortcut-story-deployment"
    api: null
    note: "AI administrator role. Needs a Shortcut API token. Indexing starts as soon as the connection is created."
  - governs: "Who can see indexed Shortcut stories in search and Copilot"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > Shortcut Story > Custom setup > Customize user settings > Access permissions"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/shortcut-story-deployment"
    api: null
    note: "Only users with access to the data source (default) or Everyone. Identity mapping to Microsoft Entra IDs is set in the same user settings."
  - governs: "Which users see the connection's results when it is first deployed"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > Shortcut Story > Rollout to limited audience"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/shortcut-story-deployment"
    api: null
    note: "Up to 100 users and 15 Microsoft 365 groups; applies to Search and Copilot experiences."
  - governs: "Which users and groups see the connection's results during staged rollout"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connector > Staged Rollout > Edit"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout"
    api: null
    note: "AI administrator role. End Staging shows results to all users in the organisation who have access."
confidence: "high"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-02-11T00:15:04"
changes:
  - date: "2026-12-05"
    note: "New briefing: Shortcut Story connector deployment, default access setting, licensing by connector type and the admin centre controls."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 72 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-05"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 72
  confirmed: 71
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "309b673bfcd2e3f9cf0ed0d01a51184b"
---

## What's changing

Microsoft 365 Copilot gets a Shortcut Story connector that indexes stories from a Shortcut workspace so people can find them in Microsoft 365 Copilot and Microsoft Search. Developers can also use it as a knowledge source in declarative agents built with Copilot Studio, Agent Builder in Microsoft 365 Copilot or the Microsoft 365 Agents Toolkit.

An administrator adds it from the **Gallery** tab under **Copilot > Connectors** in the Microsoft 365 admin center, using an API token generated in Shortcut under **Settings > My Account > API Token**. The connector starts indexing as soon as the connection is created, with an incremental crawl every 15 minutes and a full crawl every day by default. It indexes 20 story properties, including name, description, owners, labels, epic, iteration, team, workspace, estimate, due date and URL. The overview page lists two limitations: only stories from the most recent two-year period are crawled, and comments and customised fields are not indexed.

By default, the access permission is **Only users with access to the data source**, with Shortcut identities mapped to Microsoft Entra IDs. An administrator can change it to **Everyone** under **Custom setup**.

The roadmap item's status is **Launched**, with a target date of **December CY2025**, for General Availability on the Web in Worldwide (Standard Multi-Tenant). Microsoft Learn documents the connector's deployment and settings.

## Why it matters

This brings sprint and backlog content from a third-party service into Copilot answers. Shortcut stories often carry unreleased product plans, defect details and owner names. The default access setting keeps results to people with access in Shortcut, so the exposure turns on two choices made at set-up: whether anyone switches access to **Everyone**, and whether Shortcut identities map correctly to Microsoft Entra IDs.

If nobody acts, nothing reaches users: a Shortcut connection exists only when an administrator creates it in the admin centre. The decision is made once, at set-up, so plan the token owner, access setting and pilot audience before choosing **Create**.

## Risk assessment

**Data exposure**
- Indexed story descriptions, owners, labels and URLs become searchable in Copilot and Microsoft Search. The default access permission is **Only users with access to the data source**; changing it to **Everyone** shows results from the data source to everyone in the organisation.
- Access checks rely on mapping Shortcut identities to Microsoft Entra IDs. Test with a pilot group, using **Rollout to limited audience**, that stories do not appear for people outside the Shortcut workspace.
- Data indexed before a failure stays searchable; Microsoft's manage page says that to stop indexing items, delete the connection and create a new one with a data source exclusion filter.

**Security & identity**
- The connection authenticates with a Shortcut API token generated under **My Account** in Shortcut. Treat it as a credential and decide who owns it; Microsoft has not described whose Shortcut access the crawl reflects.

**Autonomy & actions**
- Nothing new to report: the Learn pages describe indexing for search, Copilot responses and agent knowledge, not actions in Shortcut.

**Change & support**
- A permanent crawl failure marks the connection **Failed** and sends a notification to the service health dashboard under **Issues**; this needs administrator intervention.

## Cost and licensing

Microsoft's [connector prerequisites page](https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites) says indexing synced connector data incurs no extra cost for tenants with Microsoft 365 licences. By licence: any Microsoft 365 plan gives synced connector results in Microsoft Search; the Microsoft 365 Copilot add-on or Microsoft 365 E7 adds Copilot grounding and agents; a Copilot Studio licence or Microsoft 365 Copilot pay-as-you-go gives agents only, with no Copilot grounding. Where the organisation has Microsoft 365 Copilot licences, connector grounding in Copilot is included with no extra charges, and semantic search needs at least one Microsoft 365 Copilot licence in the tenant. For agent usage billing, the page points to Copilot Studio's billing rates.

On the Shortcut side, the [deployment page](https://learn.microsoft.com/microsoft-365/copilot/connectors/shortcut-story-deployment) asks for a valid Shortcut API token and names no Shortcut plan. A price or meter specific to the Shortcut Story connector is not yet published.

## Scope

- **Users**: people licensed for Microsoft Search or Copilot grounding as set out above; during staged rollout, up to 100 users and 15 Microsoft 365 groups.
- **Roles**: the prerequisites, staged rollout and manage pages require the AI administrator role; the Shortcut deployment page lists "Microsoft 365 admin permissions".
- **Shortcut side**: a valid API token from the Shortcut workspace; the instance URL is always `https://api.app.shortcut.com`.
- **Content**: stories from the most recent two-year period; no comments or customised fields.
- **Clouds**: Worldwide (Standard Multi-Tenant), per the roadmap record.
- **Platforms**: Web, per the roadmap record.

## Governance guidance

### Before rollout
- Decide which Shortcut account generates the API token and who in IT holds it, since the token is created under **My Account** in Shortcut.
- Identify Shortcut stories that should not reach Copilot before creating the connection, since indexing starts as soon as it is created.
- Pick a pilot group of Shortcut users for **Rollout to limited audience**.

### At rollout
- Leave **Access permissions** at **Only users with access to the data source** under **Custom setup** unless there is a decision to show every story to everyone.
- Turn on **Rollout to limited audience** with the pilot group before choosing **Create**.

### After rollout
- Test with pilot users and non-users that stories appear only for people with access in Shortcut, then end staging under **Your Connections**.
- Adjust the staged rollout list under **Staged Rollout > Edit** as the pilot grows.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a Shortcut Story connection is created for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">AI administrator role. Needs a Shortcut API token. Indexing starts as soon as the connection is created.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Shortcut Story › Create <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/shortcut-story-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can see indexed Shortcut stories in search and Copilot</strong><br><small>App</small><br><small class="controls__note">Only users with access to the data source (default) or Everyone. Identity mapping to Microsoft Entra IDs is set in the same user settings.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Shortcut Story › Custom setup › Customize user settings › Access permissions <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/shortcut-story-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users see the connection's results when it is first deployed</strong><br><small>User</small><br><small class="controls__note">Up to 100 users and 15 Microsoft 365 groups; applies to Search and Copilot experiences.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Shortcut Story › Rollout to limited audience <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/shortcut-story-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users and groups see the connection's results during staged rollout</strong><br><small>User</small><br><small class="controls__note">AI administrator role. End Staging shows results to all users in the organisation who have access.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connector › Staged Rollout › Edit <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Creating, configuring and staging connections requires the AI administrator role. The access permission and staged rollout work at different layers: staged rollout decides which users see the connection's results at all, and the access permission decides which of those users can retrieve each story. Ending staging shows results to all users in the organisation who have access. An administrator can also pause crawls with the **Pause** button on the connector page; data already indexed stays searchable while paused. Microsoft Learn documents no Microsoft Graph or PowerShell operation for these settings on a Microsoft-built connector at the time of writing (December 2026); the Copilot connectors API on Microsoft Graph is documented for building custom connectors.

## Open questions

- Whose Shortcut permissions does the crawl use: the account that generated the API token, or each workspace member's own access? Watch the Shortcut Story deployment page.
- Does the token's Shortcut account need administrator rights in Shortcut, as the general prerequisites page says for prebuilt synced connectors?
- Does identity mapping need a custom formula where Shortcut email addresses differ from Microsoft Entra user names?
- Does the **Copilot Visibility** toggle, documented for partner connectors, apply to the Microsoft-built Shortcut Story connection?

<!-- rationale
risk: Medium. Engineering stories from a third-party service enter Copilot answers once a connection exists; the default access setting limits results to users with access in Shortcut, but that depends on identity mapping working.
cost: Low. Microsoft's connector prerequisites page says indexing synced connector data incurs no extra cost for tenants with Microsoft 365 licences; Copilot grounding needs the Microsoft 365 Copilot add-on or E7. The cost is admin time.
impact: Medium. Once a connection is created, people who use Shortcut, mainly engineering and project teams, see stories in Copilot and Microsoft Search results.
-->

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].ui; Governance controls table / admin-path: Access permissions is reached through Copilot > Connectors > Gallery > Shortcut Story > Custom setup > Customize user settings > Access permissions. | Found: On the connector page in the admin center, select Custom setup. This option includes three tabs: Users Content Sync. ... On the Users tab, under Access Permissions, choose whether indexed data is visible to: | Fix: Replace controls[1].ui.path and the rendered route with 'Copilot > Connectors > Gallery > Shortcut Story > Custom setup > Users > Access Permissions'. 'Customize user settings' is the Shortcut article's section heading, not the Users tab. Set this side's docs to https://learn.microsoft.com/microsoft-365/copilot/connectors/deployment-overview and cite that page. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/deployment-overview
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Data exposure / behaviour: Data indexed before a connection failure stays searchable. | Found: Data that was indexed until the error occurred is searchable. ... If connection failures prevent delete detection from running reliably, items that aren't rediscovered during crawls for 28 days are automatically removed from the Microsoft 365 index to maintain compliance. | Fix: Add this qualification to the failure sentence: 'If connection failures prevent reliable delete detection, items not rediscovered during crawls for 28 days are automatically removed from the Microsoft 365 index.' The manage page documents this qualification. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector
-->
