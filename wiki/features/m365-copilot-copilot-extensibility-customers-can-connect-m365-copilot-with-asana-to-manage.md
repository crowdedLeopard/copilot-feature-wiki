---
title: "Microsoft 365 Copilot: Asana connector for indexing Asana tasks and projects"
slug: "m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-asana-to-manage"
roadmapId: 515175
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "A Microsoft-built Copilot connector indexes Asana tasks, projects, comments and attachments for Microsoft 365 Copilot and Microsoft Search. Nothing reaches users until an administrator creates the connection."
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
tags: ["copilot-connectors","m365-copilot","copilot-search","oversharing","declarative-agents","third-party-apps"]
sources:
  - title: "Microsoft 365 Roadmap 515175"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=515175"
    kind: "roadmap"
  - title: "Asana connector overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/asana-overview"
    kind: "learn"
  - title: "Deploy the Asana connector"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/asana-deployment"
    kind: "learn"
  - title: "Microsoft-built connectors gallery"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/connectors-gallery-microsoft"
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
  - title: "Work with the Copilot connectors API"
    url: "https://learn.microsoft.com/graph/connecting-external-content-connectors-api-overview"
    kind: "learn"
  - title: "Create, update, and delete connections in Microsoft Graph"
    url: "https://learn.microsoft.com/graph/connecting-external-content-manage-connections"
    kind: "learn"
videos: []
related: ["copilot-connectors","oversharing","m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-trello-to-organ","declarative-agents","m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-egnyte-to-colla"]
controls:
  - governs: "Whether an Asana connection is created for the organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > Asana > Create"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/asana-deployment"
    api: null
    note: "Needs an Asana OAuth app client ID and secret. Indexing starts as soon as the connection is created."
  - governs: "Who can see indexed Asana content in search and Copilot"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > Asana > Custom setup > Customize user settings > Access permissions"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/asana-deployment"
    api: null
    note: "Only people with access to this data source (default) or Everyone. Identity mapping is set in the same user settings. Not changeable after creation."
  - governs: "Which users see the connection's results during staged rollout"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > Asana > Rollout to limited audience"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/asana-deployment"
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
confidence: "high"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-03-12T23:15:41"
changes:
  - date: "2026-12-05"
    note: "New briefing: Asana connector deployment, what it indexes, per-user default access, licensing by connector type and five admin centre controls."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 80 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 91 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 98 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 98
  confirmed: 96
  unconfirmed: 0
  contradicted: 2
  attempts: 0
  hash: "2e3fbde9e0a67a4fa67b59106bea45b7"
---

## What's changing

Microsoft 365 Copilot gets an Asana connector built by Microsoft. It indexes Asana content so people can find tasks in Microsoft 365 Copilot, Copilot Search and Microsoft Search, and developers can use it as a knowledge source in declarative agents built with Copilot Studio or the Microsoft 365 Agents Toolkit.

According to the [overview page](https://learn.microsoft.com/microsoft-365/copilot/connectors/asana-overview), the connector indexes task details (name, description, due date, assignee, associated projects), project names and sections, comment text, and attachment names and content. By default it crawls all Asana tasks in the workspace. It does not index custom fields, or Goals, Portfolios and other entities under Insights. The roadmap title speaks of managing projects and tasks; the Learn pages describe indexing and natural-language queries over task information, and list no capability to create or update Asana tasks from Copilot.

An administrator adds the connector from the gallery in the Microsoft 365 admin center, after an Asana admin registers an OAuth app in the Asana developer console. Indexing starts as soon as the connection is created, with an incremental crawl every 15 minutes and a full crawl every day by default. The default access permission is **Only people with access to this data source**.

The roadmap item's status is **Launched**, with a target date of **December CY2025**, for General Availability on the Web in Worldwide (Standard Multi-Tenant).

## Why it matters

Asana tasks often carry owners, deadlines, blockers and attached files that were meant for a project team. Once indexed, Copilot can summarise them across projects for anyone the connection lets see them. The per-user default limits that to people with access in Asana, which relies on identity mapping matching Asana users to Microsoft Entra ID accounts (by default, Asana email address to user principal name, or UPN), and permission changes in Asana reach Copilot only at the next scheduled crawl.

If nobody acts, nothing happens: the connection exists only when an administrator creates it. The decisions are made at set-up time, and access permissions cannot be changed afterwards without deleting and recreating the connection.

## Risk assessment

**Data exposure**
- Attachment content and comments are indexed as well as task fields, so files attached to Asana tasks become searchable in Copilot for those who can see the task.
- Choosing **Everyone** under Access permissions makes indexed data appear in search results for all users. Microsoft's access permissions page warns that granting access to **Everyone** can lead to oversharing, and says updating access permissions after creating the connection isn't currently supported.
- Permission updates in Asana might take time to reflect, because they are applied during scheduled crawls.

**Security & identity**
- The connection authenticates through an Asana OAuth app; the deployment page recommends **Full permissions** as its permission scope and **Any workspace** or specific workspaces for distribution, and authorises the crawl with an Asana admin account. Restrict distribution to the workspaces you intend to index.
- Where Asana email addresses differ from Microsoft Entra UPNs, identity mapping must be configured, or access checks may not match the right people.

**Autonomy & actions**
- No change: Microsoft documents the connector as indexing content for search, Copilot responses and agent knowledge.

**Change & support**
- Permanent crawl failures mark the connection **Failed** and raise a notification in the service health dashboard under **Issues**, so someone has to own the Asana OAuth app and its client secret after set-up.

## Cost and licensing

Microsoft's [connector prerequisites page](https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites) says indexing of synced connector data incurs no extra cost for tenants with Microsoft 365 licences. By licence:

- **Microsoft 365 (any plan)**: synced connector results in Microsoft Search.
- **Microsoft 365 Copilot add-on, or Microsoft 365 E7**: adds Copilot grounding and agents; connector grounding is included and no extra charges apply.
- **Copilot Studio licence or Microsoft 365 Copilot pay-as-you-go**: agents only, without Copilot grounding.

Advanced features such as semantic search require at least one Microsoft 365 Copilot licence in the tenant. For agent usage billing the page points to Copilot Studio's billing rates.

On the Asana side, the [deployment page](https://learn.microsoft.com/microsoft-365/copilot/connectors/asana-deployment) requires the Asana environment to allow API access and an Asana admin to create the OAuth app; it names no Asana plan. A price or meter specific to the Asana connector is not yet published.

## Scope

- **Users**: people licensed for Microsoft Search or Copilot grounding as above; with staged rollout, up to 100 users and 15 Microsoft 365 groups.
- **Roles**: the prerequisites, manage and staged rollout pages require the AI administrator role; the Asana deployment page lists "a Microsoft 365 admin" and access to the Asana workspace.
- **Asana side**: API access allowed, an OAuth app in the Asana developer console, and an Asana admin account to authorise the crawl.
- **Clouds**: Worldwide (Standard Multi-Tenant), per the roadmap record.
- **Platforms**: Web, per the roadmap record.

## Governance guidance

### Before rollout
- Decide with the Asana admin which workspaces the connector should reach, since the deployment page offers specific workspaces or **Any workspace** for the OAuth app's distribution.
- Check whether Asana email addresses match Microsoft Entra UPNs, and prepare a custom mapping formula where they do not.
- Identify projects whose attachments or comments should not reach Copilot, since the connector indexes attachment content and comments.

### At rollout
- Select **Custom setup** and confirm **Access permissions** is **Only people with access to this data source** before choosing **Create**; it cannot be changed later without recreating the connection.
- Turn on **Rollout to limited audience** with a pilot group before exposing results to everyone.

### After rollout
- Check under **Permissions** on the connection that the applied permission is **Only people with access to this data source**.
- Test with pilot users that tasks in private projects do not appear for people outside them, then widen or end staging under **Staged Rollout**.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether an Asana connection is created for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Needs an Asana OAuth app client ID and secret. Indexing starts as soon as the connection is created.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Asana › Create <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/asana-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can see indexed Asana content in search and Copilot</strong><br><small>App</small><br><small class="controls__note">Only people with access to this data source (default) or Everyone. Identity mapping is set in the same user settings. Not changeable after creation.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Asana › Custom setup › Customize user settings › Access permissions <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/asana-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users see the connection's results during staged rollout</strong><br><small>User</small><br><small class="controls__note">Up to 100 users and 15 Microsoft 365 groups; applies to Search and Copilot experiences.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Asana › Rollout to limited audience <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/asana-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users and groups see the connection's results during staged rollout, after creation</strong><br><small>User</small><br><small class="controls__note">AI administrator role. End Staging shows results to all users in the organisation who have access.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connector › Staged Rollout › Edit <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which access permission an existing connection applies</strong><br><small>App</small><br><small class="controls__note">View only. To change it, delete the connection and recreate it with Custom setup.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connector › Permissions <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-access-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

All controls are in the Microsoft 365 admin center; the connector management, staged rollout and prerequisites pages require the AI administrator role. Access permissions and identity mapping are set only when the connection is created; to change them, delete the connection and recreate it with **Custom setup**. Ending staged rollout shows results to all users in the organisation who have access. The Copilot connectors API in Microsoft Graph is documented for building custom connectors, and an application can view and manage only the connections it created or was explicitly authorised to manage; Microsoft Learn documents no API for these settings on a Microsoft-built Asana connection at the time of writing (December 2026).

## Open questions

- Which Asana permissions does the connector enforce: workspace access, as the overview says, or project and task-level schemes, as the deployment page describes? Watch the Asana connector pages on Learn.
- Does the connector need a particular Asana plan, and does it read only through the Full permissions scope it recommends, or is a narrower scope supported?
- How does the roadmap's wording about managing projects and tasks relate to the documented indexing-only connector: are write actions planned?

<!-- rationale
risk: Medium. Once an administrator creates the connection, task content and attachment content are indexed straight away under an Asana OAuth app for which the deployment page recommends Full permissions; access is per-user by default.
cost: Low. Microsoft's prerequisites page says indexing synced connector data costs nothing extra with Microsoft 365 licences, and connector grounding is included with Microsoft 365 Copilot licences; the cost is set-up and identity-mapping time.
impact: Medium. Only tenants that create an Asana connection see a change; there, Asana users find tasks in Copilot and Microsoft Search, and an administrator owns the connection.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance controls: identity mapping / behaviour: Identity mapping cannot be changed after the connection is published. | Found: You can't change your mapping after the connection is published. | Fix: Add https://learn.microsoft.com/microsoft-365/copilot/connectors/map-non-entra-id to sources and cite it for the identity-mapping immutability statement in Governance controls. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/map-non-entra-id
- [supported, minor] Governance controls: application access to connections / behaviour: An application can view and manage only connections it created or was explicitly authorised to manage. | Found: You can only view and manage the connections that you created or were explicitly authorized to manage. | Fix: Replace the application-access clause with: 'The connection-management guide says applications can manage only connections they created or were authorised to manage; the Microsoft Graph permissions reference also describes ExternalConnection.ReadWrite.All as allowing apps to read and write all external connections.' Cite https://learn.microsoft.com/graph/permissions-reference#externalconnectionreadwriteall alongside the existing guide. Neither source documents the Asana setup or staged-rollout settings. | Source: https://learn.microsoft.com/graph/connecting-external-content-manage-connections
- [contradicted, minor] Governance guidance: Before rollout, workspace distribution / consistency: The checklist's OAuth app workspace-distribution decision has a corresponding controls-table row. | Found: Checklist: 'Decide with the Asana admin which workspaces the connector should reach'. Table: connection creation, access permissions, initial staging, existing staging and permission review; no workspace-distribution row. | Fix: Remove the Before rollout bullet beginning 'Decide with the Asana admin which workspaces the connector should reach'; retain the documented distribution options and advice in Risk assessment. Do not add a control row.
- [contradicted, minor] Governance guidance: Before rollout, identity mapping / consistency: The checklist's custom identity-mapping decision has a corresponding controls-table row. | Found: Checklist: 'Check whether Asana email addresses match Microsoft Entra UPNs, and prepare a custom mapping formula where they do not.' The table mentions identity mapping only in the access-permissions row's note. | Fix: Remove the Before rollout bullet beginning 'Check whether Asana email addresses match Microsoft Entra UPNs'; retain the identity-mapping prerequisite in Risk assessment and the explanation in Why it matters. Do not add a control row.
-->
