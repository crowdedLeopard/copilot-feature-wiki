---
title: "Microsoft 365 Copilot: Trello connector for indexing Trello cards"
slug: "m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-trello-to-organ"
roadmapId: 515176
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "A Microsoft-built Copilot connector indexes Trello cards so they appear in Microsoft 365 Copilot and Microsoft Search. Nothing reaches users until an AI administrator creates the connection; its default access setting is visible to everyone."
status: "in-development"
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
  notes: "Per Microsoft's connector prerequisites page: any Microsoft 365 plan gives synced connector results in Microsoft Search; Copilot grounding needs the Microsoft 365 Copilot add-on or E7; Copilot Studio or Copilot pay-as-you-go gives agents only. The Trello side needs the Trello Enterprise plan."
audiences: ["m365-admin","security","service-owner"]
tags: ["copilot-connectors","m365-copilot","copilot-search","oversharing","declarative-agents","third-party-apps"]
sources:
  - title: "Microsoft 365 Roadmap 515176"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=515176"
    kind: "roadmap"
  - title: "Trello connector overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/trello-overview"
    kind: "learn"
  - title: "Deploy the Trello connector"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/trello-deployment"
    kind: "learn"
  - title: "Troubleshoot issues with the Trello connector"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/trello-troubleshooting"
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
  - title: "Work with the Copilot connectors API"
    url: "https://learn.microsoft.com/graph/connecting-external-content-connectors-api-overview"
    kind: "learn"
  - title: "Prebuilt connectors"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/prebuilt-connectors-overview"
    kind: "learn"
videos: []
related: ["copilot-connectors","oversharing","m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-egnyte-to-colla","m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-pagerduty-to-ac","declarative-agents"]
controls:
  - governs: "Whether a Trello connection is created for the organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > Trello"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/trello-deployment"
    api: null
    note: "AI administrator role. Needs the Trello Enterprise plan and a Trello app key and secret. Indexing starts as soon as the connection is created."
  - governs: "Who can see indexed Trello cards in search and Copilot"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > Trello > Custom setup > Customize user settings > Access permissions"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/trello-deployment"
    api: null
    note: "Everyone (default) or Only people with access to this data source. Identity mapping, with an optional custom formula, is set in the same user settings."
  - governs: "Which users see the connection's results during staged rollout"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > Trello > Rollout to limited audience"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/trello-deployment"
    api: null
    note: "Up to 100 users and 15 Microsoft 365 groups; applies to Search and Copilot experiences. Ending staging shows results to all users who have access."
  - governs: "Whether a partner connector appears in Copilot Search and Copilot Chat"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connection > Copilot Visibility"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector"
    api: null
    note: "Visible by default; crawling continues when off. The cited page documents this for partner connectors, not specifically the Microsoft-built Trello connector."
confidence: "high"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2025-10-23T23:00:40"
changes:
  - date: "2026-12-02"
    note: "New briefing: Trello connector deployment, default access setting, licensing by connector type and the four admin centre controls."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 70 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-02"
    note: "Corrected: Copilot Visibility is now described as documented for partner connectors, not established for the Trello connector; crawl failure behaviour narrowed to permanent failures; Access permissions path completed; two checklist steps without control rows removed."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 84 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-02"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 84
  confirmed: 83
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "1e9b5d6b7ed093467901838cfd3ca2c5"
---

## What's changing

Microsoft 365 Copilot gets a Trello connector built by Microsoft. It indexes Trello cards so people can find them in Microsoft 365 Copilot responses and Microsoft Search, and developers can use it as a knowledge source in declarative agents built with Copilot Studio, Agent Builder in Microsoft 365 Copilot or the Microsoft 365 Agents Toolkit.

An AI administrator adds it from the connector gallery in the Microsoft 365 admin center, using an API key and secret from a Trello app registration. The overview page says it indexes public cards from Trello workspaces: card titles, descriptions, due dates, assigned members, board names, labels, creation and last modified dates, and card URLs. It does not index comments, and Copilot returns only card URLs, not workspace or board URLs. Indexing starts as soon as the connection is created, with an incremental crawl every 15 minutes and a full crawl every day by default.

The two Learn pages differ on who sees the cards. The overview says the connector preserves Trello's permission model, so only users with access to a card see it. The deployment page sets the default access permission to visible to everyone and offers **Only people with access to this data source** under Custom setup.

The roadmap item is **In development**, targeted for **December CY2025**, for General Availability on the Web in Worldwide (Standard Multi-Tenant). Microsoft Learn already documents how to deploy the connector, so the documentation is ahead of the roadmap status.

## Why it matters

This puts project-planning content from a third-party service into Copilot's answers. Trello cards often hold action items, owners and dates that were only meant for a board's members. With the default access setting of visible to everyone, an administrator who accepts the defaults may make every indexed card searchable by every user in the tenant, which is the oversharing pattern Copilot makes easy to hit.

If nobody acts, nothing happens: the connection exists only when an administrator creates it. The decision is at set-up time, where the access permission, identity mapping and a limited first audience are all chosen.

## Risk assessment

**Data exposure**
- The deployment page's default access permission is visible to everyone. Choose **Only people with access to this data source** under Custom setup, or test with **Rollout to limited audience** first.
- Identity mapping matches Trello email addresses to Microsoft Entra user principal names (UPNs) or email; where they differ, a custom mapping formula is needed or access checks may not match the right people.
- Indexed cards stay searchable after a crawl failure; to stop indexing specific items, Microsoft says to delete the connection and recreate it with an exclusion filter.

**Security & identity**
- The connection authenticates with a consumer key and private secret from a Trello app registration made under a Trello developer account. Store it as a credential; the troubleshooting page says expired credentials are fixed by copying the latest app key and app secret from the Trello app console.

**Autonomy & actions**
- Nothing new to report: the connector indexes cards for search, Copilot responses and agent knowledge.

**Change & support**
- Permanent crawl failures mark the connection **Failed** and raise a service health notification under Issues, requiring administrator intervention; temporary failures can resume automatically.

## Cost and licensing

Microsoft's [connector prerequisites page](https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites) says indexing synced connector data incurs no extra cost for tenants with Microsoft 365 licences. By licence: any Microsoft 365 plan gives synced connector results in Microsoft Search; the Microsoft 365 Copilot add-on or Microsoft 365 E7 adds Copilot grounding and agents; a Copilot Studio licence or Microsoft 365 Copilot pay-as-you-go gives agents only, without Copilot grounding. With Copilot licences, connector grounding is included with no extra charges, and semantic search needs at least one Microsoft 365 Copilot licence in the tenant. For agent usage billing the page points to Copilot Studio's billing rates.

Outside Microsoft, the [deployment page](https://learn.microsoft.com/microsoft-365/copilot/connectors/trello-deployment) lists the Trello Enterprise plan and a Trello developer account as prerequisites. A price or meter specific to the Trello connector is not yet published.

## Scope

- **Users**: people licensed for Microsoft Search or Copilot grounding as above; with staged rollout, up to 100 users and 15 Microsoft 365 groups.
- **Roles**: the prerequisites and manage pages require the AI administrator role; the Trello deployment page lists "a Microsoft 365 administrator".
- **Trello side**: Trello Enterprise plan and a Trello developer account to register the app.
- **Clouds**: Worldwide (Standard Multi-Tenant), per the roadmap record.
- **Platforms**: Web, per the roadmap record.

## Governance guidance

### Before rollout
- Confirm the organisation holds the Trello Enterprise plan and decide who owns the Trello app registration and its key and secret.
- Decide which boards hold content that should not reach Copilot, since the overview says public cards from Trello workspaces are indexed.

### At rollout
- Select **Custom setup** and set **Access permissions** to **Only people with access to this data source** rather than the default.
- Turn on **Rollout to limited audience** with a pilot group before exposing results to everyone.

### After rollout
- Watch **Your Connections** and service health Issues for a **Failed** connection state.
- Test with pilot users that private cards do not appear for people outside the board before ending staging.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a Trello connection is created for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">AI administrator role. Needs the Trello Enterprise plan and a Trello app key and secret. Indexing starts as soon as the connection is created.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Trello <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/trello-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can see indexed Trello cards in search and Copilot</strong><br><small>App</small><br><small class="controls__note">Everyone (default) or Only people with access to this data source. Identity mapping, with an optional custom formula, is set in the same user settings.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Trello › Custom setup › Customize user settings › Access permissions <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/trello-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users see the connection's results during staged rollout</strong><br><small>User</small><br><small class="controls__note">Up to 100 users and 15 Microsoft 365 groups; applies to Search and Copilot experiences. Ending staging shows results to all users who have access.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Trello › Rollout to limited audience <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/trello-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a partner connector appears in Copilot Search and Copilot Chat</strong><br><small>App</small><br><small class="controls__note">Visible by default; crawling continues when off. The cited page documents this for partner connectors, not specifically the Microsoft-built Trello connector.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connection › Copilot Visibility <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

All four controls are in the Microsoft 365 admin center and need the AI administrator role. Access permissions and staged rollout are set when the connection is created; staged rollout can be edited or ended later from the **Staged Rollout** column on **Your Connections**. Microsoft documents Copilot Visibility for partner connectors; Microsoft Learn does not establish its applicability to the Microsoft-built Trello connector at the time of writing (December 2026). Deleting the connection, which the manage page lists as supported for connectors by Microsoft, is the way to stop indexing. The Copilot connectors REST API in Microsoft Graph is documented for building custom connectors; Microsoft Learn documents no API for these settings on a Microsoft-built connection at the time of writing (December 2026).

## Open questions

- Which applies by default: the overview's statement that the connector preserves Trello's permission model, or the deployment page's default access permission of visible to everyone? Watch the Trello connector pages on Learn.
- Does "public cards" mean cards on public boards only, or also cards on boards visible to the Trello workspace?
- Which Trello account's access decides what the connector can crawl, and does it need a Trello administrative role? The troubleshooting page refers to a required administrative role without naming it.
- When will the roadmap item move from In development, given that Learn already documents deployment? Watch the roadmap and Message center.

<!-- rationale
risk: Medium. Once an administrator creates the connection, card content is indexed straight away, and the deployment page sets the default access permission to visible to everyone unless Custom setup changes it.
cost: Low. Microsoft's prerequisites page says indexing synced connector data costs nothing extra with Microsoft 365 licences and Copilot grounding is included with Copilot licences; the connector also needs the Trello Enterprise plan.
impact: Medium. Only tenants that create a Trello connection see a change; there, Trello users find cards in Copilot and Microsoft Search, and the AI administrator owns the connection.
-->

<!-- verifier-findings (2026-12-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table / admin-path: Microsoft 365 admin center > Copilot > Connectors > Gallery > Trello reaches Trello connection creation. | Found: choose Copilot > Connectors. ... Choose the Gallery tab. ... choose Trello. ... Select Create to deploy the connection. | Fix: Complete controls[0].ui.path and its rendered table path as 'Copilot > Connectors > Gallery > Trello > Create'. The existing route reaches the correct setup page but stops before its creation control. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/trello-deployment
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The checklist tells administrators to watch connection states and service health, but the controls table has no corresponding monitoring row. | Found: Watch Your Connections and service health Issues for a Failed connection state. The table covers connection creation, access permissions, staged rollout and partner Copilot Visibility, not monitoring. | Fix: Remove the checklist bullet 'Watch **Your Connections** and service health Issues for a **Failed** connection state.' Keep the verified failure and notification information in Risk assessment; do not add a control row.
-->
