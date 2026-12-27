---
title: "Microsoft 365 Copilot: Guru connector for indexing Guru Cards"
slug: "m365-copilot-connect-m365-copilot-to-guru-for-internal-knowledge-and-insights"
roadmapId: 513281
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "A Copilot connector indexes Guru Cards so they appear in Microsoft 365 Copilot, Copilot Search and Microsoft Search. Nothing reaches users until an AI administrator creates the connection; by default only people with access in Guru see the content."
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
  notes: "Per Microsoft's connector prerequisites page: any Microsoft 365 plan gives synced connector results in Microsoft Search; Copilot grounding needs the Microsoft 365 Copilot add-on or Microsoft 365 E7; a Copilot Studio licence or Copilot pay-as-you-go gives agents only. Any Guru plan requirement is not published by Microsoft."
audiences: ["m365-admin","security","service-owner"]
tags: ["copilot-connectors","m365-copilot","copilot-search","oversharing","declarative-agents","third-party-apps"]
sources:
  - title: "Microsoft 365 Roadmap 513281"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=513281"
    kind: "roadmap"
  - title: "Guru connector overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/guru-overview"
    kind: "learn"
  - title: "Deploy the Guru connector"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/guru-deployment"
    kind: "learn"
  - title: "Troubleshoot issues with the Guru connector"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/guru-troubleshooting"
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
  - title: "Create, update, and delete connections in Microsoft Graph"
    url: "https://learn.microsoft.com/graph/connecting-external-content-manage-connections"
    kind: "learn"
videos: []
related: ["copilot-connectors","oversharing","m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-trello-to-organ","m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-zendesk-tickets","declarative-agents"]
controls:
  - governs: "Whether a Guru connection is created for the organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > Guru > Create"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/guru-deployment"
    api: null
    note: "AI administrator role. Needs the Guru instance URL and a Guru user token. Indexing starts as soon as the connection is created."
  - governs: "Who can see indexed Guru Cards in search and Copilot"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > Guru > Custom setup > Customize user settings > Access permissions"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/guru-deployment"
    api: null
    note: "Everyone, or Only people with access to this data source (default). The Microsoft Entra ID or non-Entra ID identity option is chosen here."
  - governs: "Which Guru Cards are indexed"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > Guru > Custom setup > Customize content settings > Content ingestion filters"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/guru-deployment"
    api: null
    note: "Filter written in Guru Query Language (GQL). Default is all cards except those in personal spaces."
  - governs: "Which users see the connection's results during staged rollout"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > Guru > Rollout to limited audience"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/guru-deployment"
    api: null
    note: "Up to 100 users and 15 Microsoft 365 groups; applies to Search and Copilot experiences. Ending staging shows results to all users who have access."
  - governs: "Whether a synced connection's data appears in Copilot Search and Copilot Chat"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connection > Copilot Visibility"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector"
    api: null
    note: "Visible by default; crawling continues when off. The page describes this toggle for partner connectors and does not name the Guru connector."
confidence: "high"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-03-12T23:15:41"
changes:
  - date: "2026-12-05"
    note: "New briefing: Guru connector deployment, default access and crawl settings, licensing by connector type and the admin centre controls."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 75 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected: Copilot Visibility is now described as documented for partner connectors and not established for Guru; removed checklist steps on Copilot Visibility, preview results and recreating the connection."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 82 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 88 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 89 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-27"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 89
  confirmed: 88
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "49f4f9515d495e34ecd0ab96d9b8da52"
---

## What's changing

Microsoft 365 Copilot gets a Copilot connector for Guru, a third-party knowledge base. It indexes Guru Cards so that people can find them in Microsoft 365 Copilot, Copilot Search and Microsoft Search, in apps such as Teams, Outlook and SharePoint, with reference links back to the card. Developers can also use it as a knowledge source in declarative agents built with Copilot Studio, Microsoft 365 Copilot or the Microsoft 365 Agents Toolkit.

An AI administrator adds it from the connector gallery in the Microsoft 365 admin center, giving the Guru instance URL and a Guru user token (Basic Authentication). Microsoft recommends generating the token from a Guru admin account. Indexing starts as soon as the connection is created. The defaults are: visible only to people with access to the data source, identities mapped using Microsoft Entra IDs, all cards except those in personal spaces, an incremental crawl every 15 minutes and a full crawl every day.

The connector follows Guru's access control: visibility is the union of the permissions set at collection, folder and card level. An administrator can instead choose **Everyone**, in which case all indexed Guru data is searchable by any user in the tenant.

The roadmap item's status is **Launched**, with a target date of **December CY2025**, for General Availability on the Web in Worldwide (Standard Multi-Tenant). Microsoft Learn documents the connector's deployment and settings.

## Why it matters

Guru typically holds runbooks, policies and internal procedures, and some collections are restricted to particular teams. This connector moves that content into Copilot's answers. The default access setting keeps Guru's own permissions, which is the safer starting point, but its accuracy depends on Guru email addresses matching Entra user principal names (UPNs) and on the daily full crawl picking up permission changes.

If nobody acts, nothing happens: the connection exists only once an AI administrator creates it. The decisions sit at set-up time: the access permission, identity mapping, which cards to index and a limited first audience.

## Risk assessment

**Data exposure**
- Choosing **Everyone** under Access permissions makes all indexed Guru data searchable by any user in the tenant. Keep the default **Only people with access to this data source** unless every indexed collection is meant for everyone.
- Changes to user or group access in Guru reach the Copilot index only during a full crawl (once every 24 hours by default), not during the 15-minute incremental syncs. Someone removed from a collection can still see its cards in Copilot until then. Microsoft's troubleshooting page says to wait for the next full crawl or trigger one manually.
- To stop indexing particular items, Microsoft's guidance is to delete the connection and create a new one with an exclusion filter; a Guru Query Language (GQL) filter set at creation decides what is indexed.

**Security & identity**
- The connection authenticates with a Guru user token, recommended from a Guru admin account. Treat that token as a privileged credential and record who owns it.
- Where Guru email addresses differ from Entra UPNs, an administrator must choose the non-Entra ID option and supply a regular expression; without it, permission checks may not match the right people.

**Autonomy & actions**
- No change: the connector indexes cards for search, Copilot answers and agent knowledge.

**Change & support**
- A permanent crawl failure marks the connection **Failed** and raises a service health notification; data indexed before the error stays searchable.
- Users may report missing cards: cards in personal spaces are not indexed by default.

## Cost and licensing

Microsoft's [connector prerequisites page](https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites) sets the entitlement for synced connectors such as this one, which indexes on a recurring crawl:

- **Microsoft 365 (any plan):** results in Microsoft Search only.
- **Microsoft 365 Copilot add-on or Microsoft 365 E7:** Copilot grounding and agents. The page says connector grounding in Copilot is included with Microsoft 365 Copilot licences and no extra charges apply.
- **Copilot Studio licence or Microsoft 365 Copilot pay-as-you-go:** agents only, no Copilot grounding. The same page points to Microsoft's billing rates and management page for usage billing rates.

The page states that indexing synced connector data incurs no extra cost for tenants with Microsoft 365 licences. The indirect costs are a Guru admin account able to create a user token, and administrator time for identity mapping and filters. Microsoft does not publish any Guru plan requirement.

## Scope

- **Who configures it:** the AI administrator for the Microsoft 365 tenant, plus a Guru instance admin account with permission to create a user token.
- **Who sees results:** by default, users with access to the card in Guru, matched to their Microsoft Entra ID account, and licensed as in Cost and licensing.
- **Content:** Guru Cards from all collections except personal spaces, with properties such as title, content, authors, collection name, status (verified or unverified) and link.
- **Clouds and platforms:** Worldwide (Standard Multi-Tenant), Web, per the roadmap record.
- **Staged rollout:** up to 100 users and 15 Microsoft 365 groups; it applies to Search and Copilot experiences.

## Governance guidance

### Before rollout
- Check whether Guru user email addresses match Entra UPNs, and prepare a regular expression for the non-Entra ID option under Access permissions if they do not.
- Decide which Guru collections belong in Copilot and write a Guru Query Language filter for Content ingestion filters that excludes the rest.
- Arrange a Guru admin account to issue the user token, and name the AI administrator who will create and own the connection.

### At rollout
- Leave Access permissions at **Only people with access to this data source** in Custom setup.
- Turn on **Rollout to limited audience** and add a pilot group that includes owners of restricted Guru collections.

### After rollout
- Widen or end staging from the Staged Rollout column; ending it shows results to all users who have access.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a Guru connection is created for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">AI administrator role. Needs the Guru instance URL and a Guru user token. Indexing starts as soon as the connection is created.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Guru › Create <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/guru-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can see indexed Guru Cards in search and Copilot</strong><br><small>App</small><br><small class="controls__note">Everyone, or Only people with access to this data source (default). The Microsoft Entra ID or non-Entra ID identity option is chosen here.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Guru › Custom setup › Customize user settings › Access permissions <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/guru-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which Guru Cards are indexed</strong><br><small>App</small><br><small class="controls__note">Filter written in Guru Query Language (GQL). Default is all cards except those in personal spaces.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Guru › Custom setup › Customize content settings › Content ingestion filters <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/guru-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users see the connection's results during staged rollout</strong><br><small>User</small><br><small class="controls__note">Up to 100 users and 15 Microsoft 365 groups; applies to Search and Copilot experiences. Ending staging shows results to all users who have access.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Guru › Rollout to limited audience <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/guru-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a synced connection's data appears in Copilot Search and Copilot Chat</strong><br><small>App</small><br><small class="controls__note">Visible by default; crawling continues when off. The page describes this toggle for partner connectors and does not name the Guru connector.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connection › Copilot Visibility <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

All connector settings need the AI administrator role. Access permissions, identity mapping and content filters are chosen in Custom setup when the connection is created; editing a connection might trigger a full crawl. Permission changes in Guru take effect at the next full crawl; an on-demand full or incremental crawl can be started from the connection pane. Staged rollout can be edited later from Copilot > Connectors > Your Connections, under the Staged Rollout column. For partner connectors, Copilot Visibility excludes data from Copilot Search and Copilot Chat while crawling continues, without affecting declarative agents; allow up to 30 minutes for changes to propagate. Microsoft does not establish that this toggle applies to the Guru connection. Microsoft Graph's Copilot connectors API manages connections that the caller created or was authorised to manage; Microsoft Learn documents no API for the Guru connection's admin centre settings at the time of writing (December 2026).

## Open questions

- Does Copilot Visibility, which the Manage connector connections page describes for partner connectors, apply to the Guru connection? Watch that Learn page.
- Which Guru plans allow the user token and API access the connector needs? Microsoft points to Guru's API documentation rather than stating it.
- Can the Guru connection's settings be scripted, or only set in the Microsoft 365 admin center? Watch the Copilot connectors API reference.
- Will permission changes ever sync on incremental crawls, closing the up-to-a-day gap? Watch the Guru deployment page.

<!-- rationale
risk: Medium. Guru Cards become answers in Copilot, and permission changes made in Guru reach the index only at the next full crawl (daily by default), so removed access lingers for up to a day.
cost: Low. Microsoft's connector prerequisites page says indexing synced connector data incurs no extra cost for tenants with Microsoft 365 licences; Copilot grounding needs the Microsoft 365 Copilot add-on or E7, so the direct cost is admin time.
impact: Medium. Once an administrator creates the connection, Guru users in the tenant start seeing Guru Cards in Copilot answers and search results; nobody notices before then.
-->

<!-- verifier-findings (2026-12-27, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: cost; rationale: cost / consistency: The cost is low, meaning indirect cost only, because the direct cost is admin time despite the stated Copilot add-on or E7 requirement. | Found: Microsoft 365 Copilot is an add-on to Microsoft 365. If your organization has Microsoft 365 Copilot licenses, connector grounding in Copilot is included, and no extra charges apply. | Fix: Set cost to 'medium'. Replace the cost rationale with 'Medium. Indexing synced connector data incurs no extra cost for tenants with Microsoft 365 licences, but Copilot grounding requires the Microsoft 365 Copilot add-on or Microsoft 365 E7. Budget for the add-on where users do not already have the required entitlement, as well as administrator time.' Keep the existing licensing descriptions and the conditional no-extra-charge statement. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Scope; controls[0].note; Governance controls / role: An AI administrator configures, deploys and manages the Guru connector in the Microsoft 365 admin center. | Found: You must be the AI administrator for your organization's Microsoft 365 tenant. | Fix: Keep the Guru-specific AI administrator requirement. Append to the Graph background sentence: 'The Graph connection-management page instead refers to a search admin managing tenant connections via Copilot > Agents and connectors.' The already-cited https://learn.microsoft.com/graph/connecting-external-content-manage-connections states that differing role and route. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/guru-deployment
- [supported, minor] Governance controls; Governance guidance: After rollout / admin-path: Existing staged rollout can be widened or ended under the Staged Rollout column at Copilot > Connectors > Your Connections. | Found: go to Copilot > Connectors > Your Connections. ... In the Staged Rollout column, next to Staged, choose Edit. ... Choose End Staging | Fix: Replace the After rollout bullet with 'Widen staging from Microsoft 365 admin center > Copilot > Connectors > Your Connections > connection > Staged Rollout > Edit; end it there with End Staging. Ending staging shows results to all users who have access.' Replace the existing-connection route sentence in Governance controls with 'Staged rollout can be edited later from Microsoft 365 admin center > Copilot > Connectors > Your Connections > connection > Staged Rollout > Edit.' | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout
-->
