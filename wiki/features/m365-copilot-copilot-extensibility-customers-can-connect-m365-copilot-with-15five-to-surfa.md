---
title: "Microsoft 365 Copilot: 15Five Priorities and High Fives connectors for team priorities and recognition"
slug: "m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-15five-to-surfa"
roadmapId: 515160
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Two Microsoft-built Copilot connectors index 15Five priorities and public high fives into Microsoft 365 Copilot and Microsoft Search. Nothing is indexed until an administrator creates a connection; High Fives data is then visible to every user."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "April CY2026"
previewDate: "June CY2025"
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "Per Microsoft's connector prerequisites page: any Microsoft 365 plan gives synced connector results in Microsoft Search; Copilot grounding needs the Microsoft 365 Copilot add-on or Microsoft 365 E7; a Copilot Studio licence or Copilot pay-as-you-go gives agents only."
audiences: ["m365-admin","security","service-owner"]
tags: ["copilot-connectors","m365-copilot","copilot-search","oversharing","third-party-apps","declarative-agents"]
sources:
  - title: "Microsoft 365 Roadmap 515160"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=515160"
    kind: "roadmap"
  - title: "15Five Priorities connector overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/15five-priorities-overview"
    kind: "learn"
  - title: "Deploy the 15Five Priorities connector"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/15five-priorities-deployment"
    kind: "learn"
  - title: "15Five High Fives connector overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/15five-high-fives-overview"
    kind: "learn"
  - title: "Deploy the 15Five High Fives connector"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/15five-high-fives-deployment"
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
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
videos: []
related: ["copilot-connectors","oversharing","m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-trello-to-organ","m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-pagerduty-to-ac","declarative-agents"]
controls:
  - governs: "Whether a 15Five Priorities connection is created and indexed"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > 15Five Priorities"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/15five-priorities-deployment"
    api: null
    note: "Needs a 15Five instance URL and an access token from a 15Five company API key. Indexing starts as soon as the connection is created."
  - governs: "Whether a 15Five High Fives connection is created and indexed"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > 15Five High Fives"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/15five-high-fives-deployment"
    api: null
    note: "Indexed High Fives data is visible to all Microsoft 365 users in the tenant; only public high fives are indexed."
  - governs: "Who can see indexed 15Five priorities in Copilot and Search"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > 15Five Priorities > Custom setup > Customize user settings > Access permissions"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/15five-priorities-deployment"
    api: null
    note: "Everyone in the organisation, or only users who have access to the data source. The default follows 15Five's permissions."
  - governs: "Which users and groups see the connection's results during staged rollout"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connector > Staged Rollout > Edit"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout"
    api: null
    note: "Up to 100 users and 15 Microsoft 365 groups; applies to Search and Copilot experiences. End Staging shows results to all users who have access."
  - governs: "Whether a connection's data appears in Copilot Search and Copilot Chat"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connection > Copilot Visibility"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector"
    api: null
    note: "Documented for partner connectors; the page does not say whether it covers Microsoft-built connectors such as 15Five. Crawling continues when off."
confidence: "high"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-05-27T23:15:50"
changes:
  - date: "2026-12-04"
    note: "New briefing: the 15Five Priorities and High Fives connectors, their differing access defaults, licensing by connector type and the admin centre controls."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 80 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 83 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-20"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 83
  confirmed: 82
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "1da32e776313dc22032dfdac6fd81169"
---

## What's changing

Microsoft 365 Copilot can now index data from 15Five through two Microsoft-built synced connectors: **15Five Priorities** and **15Five High Fives**. Indexed items appear in Microsoft 365 Copilot responses and Microsoft Search, and developers can use either connector as a knowledge source in declarative agents built with Copilot Studio, Agent Builder in Microsoft 365 Copilot or the Microsoft 365 Agents Toolkit.

An administrator adds each connector from the **Gallery** tab under **Copilot > Connectors** in the Microsoft 365 admin center, entering the 15Five instance URL (default `https://my.15five.com`) and an access token from a 15Five company API key. Indexing starts as soon as the connection is created, with an incremental crawl every 15 minutes and a full crawl every day by default.

- **Priorities** indexes the priority description, status, submitter email, manager email and created and modified times. Its default access follows the permissions defined in 15Five, and the overview page says only the employee and their direct manager can access the priority data through Copilot and Search. Custom setup still offers a choice of visible to everyone in the organisation.
- **High Fives** indexes only public high fives: the text, the giver's name and email, the receivers and timestamps. The deployment page says all indexed High Fives data is visible to all Microsoft 365 users in the tenant.

The roadmap item is **Launched**, for General Availability on the Web in Worldwide (Standard Multi-Tenant), with a target of **April CY2026** and a preview date of June CY2025. Microsoft's Microsoft 365 Copilot release notes list the 15Five connector under 16 June 2026.

## Why it matters

These connectors put people data from 15Five (what employees are working on, and who recognised whom) into Copilot's answers. Priorities follows 15Five's permissions by default, but an administrator who picks the everyone option in Custom setup may make indexed priorities searchable across the tenant. The High Fives deployment page offers no access setting: public high fives in 15Five become answerable by any user's Copilot prompt.

If nobody acts, nothing is indexed: a connection exists only when an administrator creates it from the gallery. The decisions sit at set-up time: which connector, the access permission for Priorities, and whether to start with a limited audience.

## Risk assessment

**Data exposure**
- High Fives data indexed by the connector is visible to all Microsoft 365 users in the tenant in Microsoft Search and Microsoft 365 Copilot. Expect recognition that was public inside 15Five to reach every Microsoft 365 user, including people without a 15Five account. Use **Rollout to limited audience** to test first.
- Priorities defaults to the access permissions defined in 15Five, but the **Access permissions** option in Custom setup can make indexed data visible to everyone in the organisation. Keep it on users who have access to the data source.

**Security & identity**
- Each connection authenticates with an access token from a 15Five company API key, created by a 15Five user with HR administrator permission. Treat the token as a credential and agree with the 15Five owner who holds it.

**Autonomy & actions**
- No change: the connectors index data for search, Copilot answers and agent knowledge; Microsoft documents no write-back to 15Five.

**Change & support**
- A permanent crawl failure marks the connection **Failed** and raises a service health notification under **Issues**; data indexed before the failure stays searchable.

## Cost and licensing

Microsoft's [connector prerequisites page](https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites) says indexing synced connector data incurs no extra cost for tenants with Microsoft 365 licences. By licence, per its table: any Microsoft 365 plan gives synced connector results in Microsoft Search; Microsoft 365 plus the Microsoft 365 Copilot add-on, or Microsoft 365 E7, adds Copilot grounding and agents; a Copilot Studio licence or Microsoft 365 Copilot pay-as-you-go gives agents only, with no Copilot grounding. With Microsoft 365 Copilot licences, connector grounding is included and no extra charges apply; semantic search needs at least one Microsoft 365 Copilot licence in the tenant. For agent usage, the page points to Copilot Studio's billing rates.

The 15Five deployment pages name no Microsoft licence beyond these; they require a 15Five account with HR administrator permission. Indirect cost is the administrator time to set up each connection and its token.

## Scope

- **Who configures it:** the prerequisites page says an AI administrator configures and deploys Copilot connectors. The Priorities deployment page lists "You must be a Microsoft 365 admin" as a prerequisite. A 15Five HR administrator creates the company API key.
- **Who sees it:** for Priorities, by default, users with access in 15Five, which the overview says means the employee and their direct manager; for High Fives, all Microsoft 365 users in the tenant. Staged rollout narrows either to up to 100 users and 15 Microsoft 365 groups.
- **Clouds and platforms:** Worldwide (Standard Multi-Tenant), Web, as the roadmap record lists them.
- **Prerequisites:** a 15Five instance URL and an access token from a 15Five company API key.

## Governance guidance

### Before rollout
- Decide with the HR owner of 15Five whether public high fives may be visible to every Microsoft 365 user, since the High Fives deployment page offers no narrower access setting.
- Agree who in 15Five creates and holds the company API key used for the access token.
- Confirm which administrator holds the AI administrator role needed for **Copilot > Connectors** in the Microsoft 365 admin center.

### At rollout
- Create each connection from **Copilot > Connectors > Gallery** with **Rollout to limited audience** turned on for a pilot group.
- Set **Access permissions** for 15Five Priorities under **Custom setup** to users who have access to the data source, not everyone.
- Test with the overview's example prompts, such as asking for direct reports' priorities, from both a manager's and a peer's account.

### After rollout
- Widen or end the staged rollout under **Your Connections > Staged Rollout > Edit** once the pilot answers look right.
- Check the **Connection state** column on **Your Connections** for connections marked **Failed**.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a 15Five Priorities connection is created and indexed</strong><br><small>Tenant</small><br><small class="controls__note">Needs a 15Five instance URL and an access token from a 15Five company API key. Indexing starts as soon as the connection is created.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › 15Five Priorities <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/15five-priorities-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a 15Five High Fives connection is created and indexed</strong><br><small>Tenant</small><br><small class="controls__note">Indexed High Fives data is visible to all Microsoft 365 users in the tenant; only public high fives are indexed.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › 15Five High Fives <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/15five-high-fives-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can see indexed 15Five priorities in Copilot and Search</strong><br><small>App</small><br><small class="controls__note">Everyone in the organisation, or only users who have access to the data source. The default follows 15Five's permissions.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › 15Five Priorities › Custom setup › Customize user settings › Access permissions <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/15five-priorities-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users and groups see the connection's results during staged rollout</strong><br><small>User</small><br><small class="controls__note">Up to 100 users and 15 Microsoft 365 groups; applies to Search and Copilot experiences. End Staging shows results to all users who have access.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connector › Staged Rollout › Edit <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a connection's data appears in Copilot Search and Copilot Chat</strong><br><small>App</small><br><small class="controls__note">Documented for partner connectors; the page does not say whether it covers Microsoft-built connectors such as 15Five. Crawling continues when off.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connection › Copilot Visibility <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

All rows need the AI administrator role, which the prerequisites, staged rollout and manage-connector pages each name. Ending a staged rollout shows results to all users in the organisation who have access, which for High Fives is everyone. The Microsoft 365 admin center also supports deleting a connection built by Microsoft, per the [manage-connector page](https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector). The Copilot connectors REST API in Microsoft Graph is documented for building custom connectors; Microsoft Learn documents no API for creating or configuring the 15Five gallery connections at the time of writing (December 2026).

## Open questions

- Does choosing visible to everyone for 15Five Priorities override the overview's statement that only the employee and their direct manager can access priority data? Watch the 15Five Priorities Learn pages.
- Will the 15Five High Fives connector gain an access permission option, so recognition can be limited to 15Five users?
- Does the **Copilot Visibility** toggle, documented for partner connectors, apply to these Microsoft-built connectors?
- Which role does Microsoft require for the Priorities connector: AI administrator, as the prerequisites page says, or any Microsoft 365 admin, as its deployment page says?

<!-- rationale
risk: Medium. Nothing is indexed until an administrator creates a connection, but indexed High Fives data is visible to all Microsoft 365 users in the tenant, and Priorities can be set to visible to everyone.
cost: Low. Microsoft says indexing synced connector data incurs no extra cost for tenants with Microsoft 365 licences; Copilot grounding needs Microsoft 365 Copilot licences the tenant may already hold. Admin time is the main cost.
impact: Medium. Once a connection is created, employees and managers see 15Five priorities and recognition in Copilot and Search answers; nobody notices until an administrator deploys it.
-->

<!-- verifier-findings (2026-12-20, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: releasePhase; What's changing / record: The roadmap lists General Availability. | Found: "releasePhase": ["General Availability"] | Fix: Keep General Availability. Add to What's changing: 'An older Learn search result still labels High Fives preview, although the roadmap lists Launched and General Availability and the current deployment page has no preview label.' Cite https://learn.microsoft.com/microsoft-365/copilot/connectors/15five-high-fives-connector; its search excerpt is titled '15Five High Fives Microsoft 365 Copilot connector (preview)', while opening it now returns 'Deploy the 15Five High Fives connector'.
- [supported, minor] summary; What's changing / behaviour: 15Five Priorities and High Fives are Microsoft-built synced connectors. | Found: The articles in this section provide information about how to deploy connectors published by Microsoft in the Microsoft 365 admin center. | Fix: Add https://learn.microsoft.com/microsoft-365/copilot/connectors/prebuilt-connectors-overview to sources for the Microsoft-built classification. The cited deployment pages already document recurring indexing. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/prebuilt-connectors-overview
- [supported, minor] controls[0].ui; What's changing; Governance controls table / admin-path: The Priorities creation path is Microsoft 365 admin center > Copilot > Connectors > Gallery > 15Five Priorities. | Found: In the Microsoft 365 admin center, in the left pane, choose Copilot > Connectors. Choose the Gallery tab. From the list of available connectors, choose 15Five Priorities. | Fix: Set controls[0].ui.path and its rendered counterpart to 'Copilot > Connectors > Gallery > 15Five Priorities > Create'. The existing path reaches the setup page but stops before its creation control; the cited page says 'Choose Create to deploy the connection.' | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/15five-priorities-deployment
- [supported, minor] controls[1].ui; What's changing; Governance controls table / admin-path: The High Fives creation path is Microsoft 365 admin center > Copilot > Connectors > Gallery > 15Five High Fives. | Found: In the Microsoft 365 admin center, in the left pane, choose Copilot > Connectors. Choose the Gallery tab. From the list of available connectors, choose 15Five High Fives. | Fix: Set controls[1].ui.path and its rendered counterpart to 'Copilot > Connectors > Gallery > 15Five High Fives > Create'. The existing path reaches the setup page but stops before its creation control; the cited page says 'Select Create to deploy the connection.' | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/15five-high-fives-deployment
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: Every control the governance checklist asks readers to check has a controls-table row. | Found: Checklist: 'Check the Connection state column on Your Connections for connections marked Failed.' The five table rows cover connection creation, Priorities access, staged rollout and Copilot Visibility, not connection-state monitoring. | Fix: Remove the final After rollout bullet, 'Check the Connection state column on Your Connections for connections marked Failed.' Keep the supported crawl-failure explanation in Risk assessment; do not add a control row.
-->
