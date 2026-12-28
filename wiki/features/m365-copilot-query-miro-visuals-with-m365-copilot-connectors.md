---
title: "Microsoft 365 Copilot connectors: index Miro boards for Copilot and Microsoft Search"
slug: "m365-copilot-query-miro-visuals-with-m365-copilot-connectors"
roadmapId: 515166
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Admins can index Miro board text into Microsoft 365 Copilot and Microsoft Search with a Copilot connector. Nothing is indexed until an admin creates the connection, and its access setting cannot be changed afterwards."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "The connector prerequisites page lists Microsoft Search results from synced connectors under any Microsoft 365 plan, and Copilot grounding under Microsoft 365 plus the Microsoft 365 Copilot add-on, or Microsoft 365 E7. No price specific to the Miro connector is published."
audiences: ["m365-admin","service-owner","security"]
tags: ["copilot-connectors","m365-copilot","copilot-search","extensibility","oversharing","m365-admin-center","third-party-apps"]
sources:
  - title: "Microsoft 365 Roadmap 515166"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=515166"
    kind: "roadmap"
  - title: "Miro connector overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/miro-overview"
    kind: "learn"
  - title: "Deploy the Miro connector"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/miro-deployment"
    kind: "learn"
  - title: "Set up the Miro service for Miro connector ingestion"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/miro-admin-setup"
    kind: "learn"
  - title: "Prerequisites for deploying connectors"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites"
    kind: "learn"
  - title: "Manage connector connections"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector"
    kind: "learn"
  - title: "Manage access permissions for connectors"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-access-permissions"
    kind: "learn"
  - title: "Staged rollout for connectors"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout"
    kind: "learn"
  - title: "Delete externalConnection"
    url: "https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-delete"
    kind: "learn"
  - title: "externalConnection resource type"
    url: "https://learn.microsoft.com/graph/api/resources/externalconnectors-externalconnection?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["copilot-connectors","m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-pagerduty-to-ac","oversharing","m365-admin-center-usage-reports-m365-copilot-connectors"]
controls:
  - governs: "Who can see indexed Miro boards (set once, when the connection is created)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > Miro > Custom setup > Customize user settings > Access permissions"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/miro-deployment"
    api: null
    note: "Options are Everyone or Only people with access to this data source (default). Updating after creation isn't supported; delete and recreate."
  - governs: "How Miro users are matched to Microsoft Entra identities for permission trimming"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > Miro > Custom setup > Customize user settings > Map identities"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/miro-deployment"
    api: null
    note: "Default matches the Miro user's email to the Microsoft Entra UPN or email; choose Non-Microsoft Entra ID for a custom mapping formula."
  - governs: "Which users and groups see Miro connector results during a staged rollout"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connector > Staged Rollout > Edit"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout"
    api: null
    note: "AI administrator role. Up to 100 users and 15 Microsoft 365 groups. Applies to Search and Copilot experiences."
  - governs: "Whether the Miro connection exists and its indexed data is kept (delete)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connector > Delete"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-access-permissions"
    api:
      kind: "graph"
      call: "DELETE /v1.0/external/connections/{connectionsId}"
      docs: "https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-delete"
    note: "Learn's documented route to change access permissions is to delete and recreate the connection."
confidence: "high"
created: "2026-12-05"
updated: "2026-12-06"
roadmapModified: "2026-02-11T00:15:04"
changes:
  - date: "2026-12-05"
    note: "First briefing for this roadmap item: Learn documents the Miro connector's deployment, Miro-side setup, default access permissions and licensing."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 71 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Corrected the After rollout step on crawl-failure emails: Microsoft 365 suite must also be selected under Include these services in service health's email settings."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 76 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 77 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 88 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 88
  confirmed: 86
  unconfirmed: 0
  contradicted: 2
  attempts: 0
  hash: "61c06326eabb00c6503ecc71b7fdb045"
---

## What's changing

Microsoft 365 Copilot can now answer questions from Miro boards once an administrator connects Miro with a Microsoft 365 Copilot connector. The Learn overview says the connector "allows your organization to index Miro boards so users can discover, access, and use Miro content directly within Microsoft 365 experiences", in Microsoft 365 Copilot responses and Microsoft Search results ([Miro connector overview](https://learn.microsoft.com/microsoft-365/copilot/connectors/miro-overview)). Developers can also use it as a knowledge source in declarative agents built with Copilot Studio, Agent Builder in Microsoft 365 Copilot or the Microsoft 365 Agents Toolkit.

The roadmap item speaks of querying "visual boards and diagrams". Learn is narrower about what is read: only content within sticky notes, shapes, frames, text and embedded documents on a board is indexed, and comments and replies are not. The connector indexes on a schedule rather than querying Miro live: it supports full crawls only, with a default of every day ([deployment guide](https://learn.microsoft.com/microsoft-365/copilot/connectors/miro-deployment)).

An administrator adds the connector from the Gallery tab under **Copilot > Connectors** in the Microsoft 365 admin center, after a Miro admin has created an app in Miro and installed it at company level. When the administrator chooses **Create**, the connector "starts indexing content right away". By default, results are shown only to people with access to the content in Miro, with Miro identities mapped to Microsoft Entra ID by email address.

The roadmap record lists the item as Launched, with a January CY2026 target, General Availability, the Web platform and the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

Miro boards often hold planning notes, retrospectives and workshop output that were written for a small team. Indexing them puts that text into Copilot answers and search results for whoever the connection's access setting allows. Left at the default, the connector follows Miro's own board permissions; the **Everyone** option makes indexed data appear for all users. Because Learn states that access permissions cannot be updated once a connection exists, the choice is made once, at creation, and a wrong choice means deleting and recreating the connection.

Nothing reaches users until an administrator deploys the connector. The work is split across two admin teams: a Miro company admin has to create the app, grant scopes and install it for all teams before the Microsoft 365 side can be set up. Plan the change with the Miro owner, not only the Copilot team.

## Risk assessment

**Data exposure**
- Choosing **Everyone** under access permissions shows indexed board content to all users in search results, whatever the board's sharing in Miro. The default, **Only people with access to this data source**, keeps Miro's permission model. Learn states the setting cannot be changed after creation (controls table, first row).
- Permission trimming depends on identity mapping: the default matches a Miro user's email to their Microsoft Entra UPN or email. Where the two differ, Learn says to choose the **Non-Microsoft Entra ID** option and provide a custom mapping formula (controls table, second row).
- Changes in Miro reach the index through crawls; the connector supports full crawls only, daily by default.

**Security & identity**
- The Microsoft 365 side authenticates to Miro with OAuth 2.0 using a Miro app's client ID and client secret. The Miro app is granted read scopes including boards:read, team:read and organizations:read, and is installed for **All teams** by a Miro company admin with the Content admin role. Treat the Miro app and its client secret as privileged: the app holds read scopes across the teams it is installed for.

**Autonomy & actions**
- No change: Learn describes the connector as reading and indexing board content and metadata. It documents no write actions back to Miro.

**Change & support**
- Users may expect Copilot to interpret board drawings, as the roadmap wording suggests; Learn lists only text-bearing items, and comments are excluded. Set expectations before launch.
- One connection maps to one Miro Company ID; a Miro estate with several Company IDs needs a connection for each.

## Cost and licensing

The [connector prerequisites page](https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites) sets out which licence unlocks which surface for synced connectors such as Miro:

- **Microsoft 365 (any plan):** Microsoft Search results only; no Copilot grounding.
- **Microsoft 365 plus the Microsoft 365 Copilot add-on, or Microsoft 365 E7:** Microsoft Search, Copilot grounding and agents.
- **Microsoft 365 plus a Copilot Studio licence, or Microsoft 365 Copilot pay-as-you-go:** Microsoft Search, and agents only (no Copilot grounding).

The same page states that indexing of synced connector data incurs no extra cost for tenants with Microsoft 365 licences, that connector grounding in Copilot is included with Microsoft 365 Copilot licences with no extra charges, and that semantic search requires at least one Microsoft 365 Copilot licence in the tenant.

Indirect costs are admin time in two places: Microsoft 365 setup by an administrator, and Miro-side app creation, scopes and installation by Miro admins. A price or meter specific to the Miro connector is not yet published.

## Scope

- **Users:** people in the connection's audience, filtered by Miro permissions unless **Everyone** is chosen. During a staged rollout, up to 100 users and 15 Microsoft 365 groups.
- **Microsoft 365 roles:** the Miro deployment guide lists "You're a Microsoft 365 admin" as a prerequisite; the general connector prerequisites and the staged rollout page require the AI administrator role.
- **Miro roles:** a Miro admin creates a Developer team and the app; a Miro company admin with Content admin privileges grants the role and installs the app at company level. Miro Enterprise plan customers use Enterprise Developer teams.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant). The Miro setup page also gives an OAuth redirect URL for Microsoft 365 Government, which the record does not list.
- **Platforms:** Web, per the record.
- **Out of scope:** comments and replies, and objects outside the supported item types.

## Governance guidance

### Before rollout
- Agree with the Miro company admin which boards should be searchable, and confirm the Miro app's scopes and its company-level installation for **All teams**.
- Decide the access permissions before creating the connection, keeping **Only people with access to this data source** unless every board is meant for the whole organisation; this cannot be changed later.
- Check whether Miro users' email addresses match their Microsoft Entra UPN or email, and prepare a custom identity mapping under **Map identities** if they do not.
- Store the Miro app's client ID and client secret with the Microsoft 365 administrator who will create the connection, and record who owns the Miro app.

### At rollout
- Create the connection through **Custom setup** so access permissions and identity mapping are set deliberately rather than by default.
- Turn on **Rollout to limited audience** and add a pilot group of users or groups before releasing to everyone.
- Tell pilot users that Copilot reads board text, sticky notes, shapes and frames, but not comments.

### After rollout
- Check the connection state on **Your Connections**. For crawl-failure emails, open the email tab in service health's customize section, check **Issues in your environment that require action**, select **Microsoft 365 suite** under **Include these services**, and save.
- Review the staged rollout group before choosing **End Staging**, after which results appear to all users who have access.
- Delete the connection and recreate it if the access permissions turn out to be wrong.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can see indexed Miro boards (set once, when the connection is created)</strong><br><small>Tenant</small><br><small class="controls__note">Options are Everyone or Only people with access to this data source (default). Updating after creation isn't supported; delete and recreate.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Miro › Custom setup › Customize user settings › Access permissions <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/miro-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>How Miro users are matched to Microsoft Entra identities for permission trimming</strong><br><small>Tenant</small><br><small class="controls__note">Default matches the Miro user's email to the Microsoft Entra UPN or email; choose Non-Microsoft Entra ID for a custom mapping formula.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Miro › Custom setup › Customize user settings › Map identities <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/miro-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users and groups see Miro connector results during a staged rollout</strong><br><small>Group</small><br><small class="controls__note">AI administrator role. Up to 100 users and 15 Microsoft 365 groups. Applies to Search and Copilot experiences.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connector › Staged Rollout › Edit <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the Miro connection exists and its indexed data is kept (delete)</strong><br><small>Tenant</small><br><small class="controls__note">Learn's documented route to change access permissions is to delete and recreate the connection.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connector › Delete <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-access-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>DELETE /v1.0/external/connections/{connectionsId}</code> <a href="https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-delete" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- Learn states that updating access permissions after a connection is created isn't currently supported; the documented fix is to delete the connection and recreate it with **Custom setup**.
- Staged rollout settings apply to all Search and Copilot experiences and require the AI administrator role. Ending staging opens results to everyone in the organisation who has access.
- Pausing a connection stops crawls, but Learn states that data from a paused connection continues to be searchable. Deleting the connection is the documented way to remove it.
- The Graph delete call requires ExternalConnection.ReadWrite.OwnedBy (least privileged) or ExternalConnection.ReadWrite.All.
- What the Microsoft 365 connection can read is also bounded on the Miro side, by the app's scopes and the teams it is installed for, in the Miro admin console.

## Open questions

- Does the **Copilot Visibility** toggle, which Learn documents for partner data sources, appear for a Miro connection so it can be hidden from Copilot without deleting it? Watch the Manage connector connections page.
- Does Copilot read anything from Miro diagrams beyond the text in sticky notes, shapes, frames and embedded documents, as the roadmap's "visual boards and diagrams" wording suggests? Watch the Miro connector overview.
- Since the connector supports full crawls only, how quickly does removing someone's access to a board in Miro take effect in Copilot results? Watch the deployment guide.
- Is the connector supported in US Government clouds, given that the Miro setup page lists a Government redirect URL while the roadmap record lists only Worldwide? Watch the roadmap item and Message center.

<!-- rationale
risk: Medium. The connection can be set to show indexed Miro boards to everyone in the organisation, and Learn states the access setting cannot be updated after the connection is created.
cost: Low. Learn states that indexing synced connector data incurs no extra cost for tenants with Microsoft 365 licences; Copilot grounding needs the Microsoft 365 Copilot add-on or Microsoft 365 E7. The known cost is admin time on both the Microsoft and Miro sides.
impact: Low. Only tenants whose admins create a Miro connection are affected, and a staged rollout can limit results to a named group of users first.
-->

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[3].governs; Governance controls: deleting / behaviour: Deleting a connection removes all items indexed through it. | Found: To remove all items that were indexed via a connection, you can delete a connection. | Fix: Add https://learn.microsoft.com/graph/connecting-external-content-manage-connections to sources and cite it for the statement that deleting a connection removes its indexed items. | Source: https://learn.microsoft.com/graph/connecting-external-content-manage-connections
- [contradicted, minor] Governance guidance: Before rollout; Governance controls / consistency: The checklist asks readers to confirm Miro app scopes and All teams installation, but neither Miro-side control appears in the controls table. | Found: Before rollout: confirm the Miro app's scopes and its company-level installation for All teams. The table covers access permissions, identity mapping, staged rollout and deletion, but no Miro app configuration. | Fix: The Before rollout instruction to check Miro app scopes and company-level All teams installation has no corresponding controls-table row. Narrow that bullet to 'Agree with the Miro company admin which boards should be searchable.'
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: The checklist instructs readers to configure crawl-failure emails, but the controls table has no notification-settings row. | Found: After rollout: For crawl-failure emails ... check Issues in your environment that require action ... select Microsoft 365 suite under Include these services. The four controls rows contain no notification setting. | Fix: The After rollout instruction to configure crawl-failure email subscriptions has no corresponding controls-table row. Remove its sentence beginning 'For crawl-failure emails', retaining 'Check the connection state on Your Connections.'
-->
