---
title: "Microsoft 365 Copilot: monday.com connector for project and task data"
slug: "m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-monday-com-to-t"
roadmapId: 515177
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "A Microsoft-built connector indexes monday.com boards and items so Copilot, Copilot Search and Microsoft Search can answer from them. Nothing is indexed until an AI administrator creates the connection."
status: "launched"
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
  model: "mixed"
  notes: "Microsoft 365 (any plan) covers connector results in Microsoft Search; Copilot grounding needs the Microsoft 365 Copilot add-on or Microsoft 365 E7. With a Copilot Studio licence or Microsoft 365 Copilot pay-as-you-go, synced connectors serve agents only."
audiences: ["m365-admin","service-owner","security"]
tags: ["copilot-connectors","m365-copilot","copilot-search","extensibility","third-party-apps","identity"]
sources:
  - title: "Microsoft 365 Roadmap 515177"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=515177"
    kind: "roadmap"
  - title: "Deploy the monday.com connector"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/monday-deployment"
    kind: "learn"
  - title: "monday.com connector overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/monday-overview"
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
videos: []
related: ["copilot-connectors","m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-trello-to-organ","m365-copilot-copilot-extensibility-improved-discovery-of-copilot-connector-sources-in-m365"]
controls:
  - governs: "Whether a monday.com connection is created and starts indexing"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Connectors > Gallery > monday.com > Create"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/monday-deployment"
    api: null
    note: "AI administrator role. Indexing starts as soon as the connection is created."
  - governs: "Who can see indexed monday.com items in search and Copilot"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Connectors > Gallery > monday.com > Custom setup > Users > Access permissions"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/monday-deployment"
    api: null
    note: "Only people with access to this data source (default) or Everyone. Identity mapping is set on the same tab."
  - governs: "Which monday.com workspaces are indexed"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Connectors > Gallery > monday.com > Custom setup > Content > Content ingestion filters"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/monday-deployment"
    api: null
    note: "Regular expression on workspace names. Default indexes all boards and items, excluding personal spaces."
  - governs: "How often the connector crawls monday.com"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Connectors > Gallery > monday.com > Custom setup > Crawl"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/monday-deployment"
    api: null
    note: "Incremental crawl every four hours and full crawl daily by default. Every call counts towards the monday.com daily API limit."
  - governs: "Which users and groups see the connection's results during staged rollout"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connector > Staged Rollout > Edit"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout"
    api: null
    note: "Up to 100 users and 15 Microsoft 365 groups; applies to Search and Copilot experiences."
  - governs: "Whether a connection's data appears in Copilot Search and Copilot Chat"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connection > Copilot Visibility"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector"
    api: null
    note: "Visible by default; crawling continues when off. The page describes this toggle for partner data sources, so its reach to this Microsoft-built connector is in doubt."
confidence: "high"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-03-12T23:15:41"
changes:
  - date: "2026-12-05"
    note: "New briefing: the monday.com connector, its licensing, default access and crawl settings, monday.com API limits and the admin centre controls."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 72 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-05"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 72
  confirmed: 71
  unconfirmed: 1
  contradicted: 0
  attempts: 1
  hash: "53d93f8bdb6836d43118874dac3bcac1"
---

## What's changing

Microsoft has added a monday.com connector to the Microsoft 365 Copilot connectors gallery. It indexes monday.com items (tasks or records) with their board, group and workspace details into Microsoft Graph, so that Microsoft 365 Copilot, Copilot Search and Microsoft Search can find and summarise them, including within Teams, Outlook and SharePoint. Developers can also use the connection as a knowledge source in declarative agents built with Copilot Studio, Agent Builder in Microsoft 365 Copilot or the Microsoft 365 Agents Toolkit.

An AI administrator adds the connector from the gallery in the Microsoft 365 admin center, enters the organisation's monday.com instance URL and authorises it with OAuth: either by installing Microsoft's "Microsoft 365 Copilot monday app" in the monday.com workspaces, or with an OAuth app the organisation builds in the monday.com Developer Center. Indexing starts as soon as the connection is created. By default it indexes all boards and items, excluding personal spaces, with an incremental crawl every four hours and a full crawl every day. Only active boards, groups and items are indexed, and content is crawled on behalf of the user who authorised the connection, so items that user cannot access in monday.com are not indexed.

The roadmap item's status is **Launched**, with a target date of **December CY2025**, for General Availability on the Web in Worldwide (Standard Multi-Tenant).

## Why it matters

This puts project status, assignees, due dates and board descriptions from monday.com into the same index Copilot answers from. The default access setting, **Only people with access to this data source**, keeps results to people who can see the item in monday.com, provided monday.com email addresses map to Microsoft Entra user principal names. Two choices made at set-up decide the exposure: switching access to **Everyone**, which shows every indexed item to all users, and which monday.com account authorises the crawl, since that account's reach sets the outer edge of what is indexed.

If nobody acts, nothing is indexed: the connection exists only once an AI administrator creates it. The practical cost of a deployment sits on the monday.com side, where every connector API call counts towards the plan's daily limit and a crawl schedule set too tight can cause crawl failures.

## Risk assessment

**Data exposure**
- Indexed items carry a **Content** property that merges all of an item's columns and values (assignee, status, dates, labels), so whatever teams keep in monday.com columns becomes searchable and quotable by Copilot.
- Choosing **Everyone** under access permissions makes indexed data appear in search results for all users, regardless of monday.com board privacy. The default, **Only people with access to this data source**, respects monday.com access control lists, including private boards and viewer and editor roles.
- Content ingestion filters (regular expressions on workspace names) limit which workspaces are indexed before anything reaches the index.

**Security & identity**
- The connector maps monday.com email addresses to Microsoft Entra user principal names by default. Where they differ, a non-Entra ID mapping with a regular expression is needed, or permission trimming will not match the right users.
- Changes to the users or groups that govern access are synced in full crawls only; incremental crawls do not process permission updates. Someone removed from a private board can keep seeing its items in results until the next daily full crawl.
- The OAuth app needs read permissions; with the custom app option, Microsoft's steps enable all read scopes and record a client secret, which the organisation then has to look after.

**Autonomy & actions**
- No change: Microsoft documents the connector as indexing and retrieving content, and the scopes it asks for are read permissions.

**Change & support**
- monday.com daily API call limits apply to every call the connector makes: 1,000 a day on Standard/Basic plans and 200 on Free/Trial, per the deployment page. Overrunning them can cause crawl failures, which the help desk will see as stale or missing Copilot answers.

## Cost and licensing

**Licence.** The connectors prerequisites page states that the tenant must have Microsoft 365 licences and that the Copilot surfaces available depend on licensing. Its licensing table lists synced connectors in Microsoft Search for Microsoft 365 (any plan); Copilot grounding and agents for Microsoft 365 with the Microsoft 365 Copilot add-on, or Microsoft 365 E7; and agents only, without Copilot grounding, for a Copilot Studio licence or Microsoft 365 Copilot pay-as-you-go. The page says connector grounding in Copilot is included with Microsoft 365 Copilot licences and no extra charges apply, and that indexing of synced connector data incurs no extra cost for tenants with Microsoft 365 licences.

**Meter.** For agent usage on pay-as-you-go or Copilot Studio, the prerequisites page points to Copilot Studio's billing rates page; nothing specific to the monday.com connector is published there.

**Indirect costs.** monday.com plan limits: the deployment page gives 1,000 API calls a day for Standard/Basic, 200 for Free/Trial, and says Pro and Enterprise plans support higher limits. Admin time goes on identity mapping, filters and crawl tuning.

## Scope

- **Who configures it:** an AI administrator, who also needs permission in monday.com to create or manage OAuth applications and the organisation's monday.com instance URL.
- **Who sees results:** users with access to the item in monday.com (default), or all users if **Everyone** is chosen; during staged rollout, only the users and groups named, up to 100 users and 15 Microsoft 365 groups.
- **Where results appear:** Microsoft 365 Copilot, Copilot Search and Microsoft Search, and declarative agents that use the connection as a knowledge source.
- **What is indexed:** active boards, groups, items and workspace metadata; personal spaces are excluded by default.
- **Clouds:** the roadmap item lists Worldwide (Standard Multi-Tenant). The deployment page also gives a redirect URL for Microsoft 365 Government for the custom OAuth app option.
- **Platforms:** Web, per the roadmap item.

## Governance guidance

### Before rollout
- Decide which monday.com account will authorise the connection, knowing that only items that account can access are indexed.
- Check that monday.com email addresses match Microsoft Entra user principal names, and prepare a non-Entra ID mapping expression if they do not.
- List the monday.com workspaces that may be indexed and write the content ingestion filter expression for them.
- Confirm the organisation's monday.com plan and its daily API call limit before choosing a crawl schedule.

### At rollout
- Create the connection with **Rollout to limited audience** turned on and a pilot group named.
- Keep access permissions at **Only people with access to this data source** unless every indexed item is meant for all staff.
- Set the content ingestion filter under **Custom setup** and use **Preview results** to check it.
- Set crawl intervals that stay within the monday.com plan's daily API limit.

### After rollout
- Widen or end the staged rollout from the **Staged Rollout** column once pilot users confirm that results respect board permissions.
- Use the **Copilot Visibility** toggle to take the connection out of Copilot Search and Copilot Chat results if content needs to be withheld while it is reviewed.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a monday.com connection is created and starts indexing</strong><br><small>Tenant</small><br><small class="controls__note">AI administrator role. Indexing starts as soon as the connection is created.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Connectors › Gallery › monday.com › Create <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/monday-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can see indexed monday.com items in search and Copilot</strong><br><small>App</small><br><small class="controls__note">Only people with access to this data source (default) or Everyone. Identity mapping is set on the same tab.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Connectors › Gallery › monday.com › Custom setup › Users › Access permissions <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/monday-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which monday.com workspaces are indexed</strong><br><small>App</small><br><small class="controls__note">Regular expression on workspace names. Default indexes all boards and items, excluding personal spaces.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Connectors › Gallery › monday.com › Custom setup › Content › Content ingestion filters <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/monday-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>How often the connector crawls monday.com</strong><br><small>App</small><br><small class="controls__note">Incremental crawl every four hours and full crawl daily by default. Every call counts towards the monday.com daily API limit.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Connectors › Gallery › monday.com › Custom setup › Crawl <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/monday-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users and groups see the connection's results during staged rollout</strong><br><small>User</small><br><small class="controls__note">Up to 100 users and 15 Microsoft 365 groups; applies to Search and Copilot experiences.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connector › Staged Rollout › Edit <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a connection's data appears in Copilot Search and Copilot Chat</strong><br><small>App</small><br><small class="controls__note">Visible by default; crawling continues when off. The page describes this toggle for partner data sources, so its reach to this Microsoft-built connector is in doubt.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connection › Copilot Visibility <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

All rows are in the Microsoft 365 admin center and need the AI administrator role. Access permissions, identity mapping, content filters and crawl intervals are set at creation through **Custom setup**; the deployment page describes them as defaults that can be customised. Staged rollout can be edited or ended later from **Your Connections**, and ending it shows results to all users who have access. Copilot Visibility hides results without stopping crawls. The manage page lists deleting a connection as supported for connectors by Microsoft. The Copilot connectors API in Microsoft Graph is documented for building custom connectors; Microsoft Learn documents no API for these settings on a monday.com connection at the time of writing (December 2026).

## Open questions

- Does the **Copilot Visibility** toggle, which the manage page describes for partner data sources, apply to the Microsoft-built monday.com connection? Watch the manage connector page on Microsoft Learn.
- What happens to the connection and its index if the monday.com user who authorised it loses access or leaves? Watch the monday.com deployment page.
- Will Microsoft document a Microsoft Graph or PowerShell way to create or configure a monday.com connection for scripted deployment?
- What daily API call limits do monday.com Pro and Enterprise plans give, and how many calls does a typical full crawl use? The deployment page says only that these plans support higher limits.

<!-- rationale
risk: Low. Nothing reaches the index until an AI administrator creates a connection; once created, results follow monday.com permissions by default, but the Everyone option shows indexed items to all users.
cost: Low. Microsoft states synced connector indexing has no extra cost with Microsoft 365 licences and Copilot grounding is included with Microsoft 365 Copilot licences; the cost is admin time and monday.com API call limits.
impact: Low. Only administrators are involved until a connection is created; afterwards, users with access to the monday.com items see them in Copilot and search results.
-->

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Governance guidance: After rollout; Governance controls / applicability: Administrators can use Copilot Visibility to withhold this monday.com connection's content from Copilot Search and Copilot Chat while reviewing it. | Found: Searched: 'monday.com connector Copilot Visibility Microsoft built connectors hide Copilot Search Chat'; read manage-connector, monday-deployment and monday-overview. Only partner-connector visibility is documented; no text establishes this action for monday.com. | Fix: Replace the After rollout visibility bullet with 'Confirm whether Copilot Visibility is available for the monday.com connection before relying on it to withhold content: Microsoft documents the toggle for partner connectors, not this Microsoft-built connector.' Replace 'Copilot Visibility hides results without stopping crawls' in Governance controls with 'For partner connectors, Copilot Visibility hides Copilot Search and Copilot Chat results without stopping crawls; its applicability to monday.com is not confirmed.' Keep the existing qualified control row and open question.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.notes; Cost and licensing / licensing: With Copilot Studio or Microsoft 365 Copilot pay-as-you-go, synced connectors serve agents only. | Found: Microsoft 365 + Copilot Studio license | ✅ | Agents only (no Copilot grounding) | ❌. Microsoft 365 Copilot pay-as-you-go | ✅ | Agents only (no Copilot grounding) | ❌ | Fix: Replace the last sentence of licensing.notes with 'With Microsoft 365 plus a Copilot Studio licence, or Microsoft 365 Copilot pay-as-you-go, synced connectors support Microsoft Search and agents, but not Copilot grounding.' The table at https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites limits 'agents only' to its Copilot grounding and agents column. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites
-->
