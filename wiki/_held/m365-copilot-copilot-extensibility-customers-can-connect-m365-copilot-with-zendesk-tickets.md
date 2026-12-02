---
title: "Microsoft 365 Copilot: Zendesk Ticket connector for searching and summarising support tickets"
slug: "m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-zendesk-tickets"
roadmapId: 515157
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "A Microsoft-built connector indexes Zendesk tickets so Copilot, Microsoft Search and agents can find and summarise them. Nothing happens until an AI administrator deploys it; who sees tickets depends on its permission settings."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "Any Microsoft 365 plan covers synced connector results in Microsoft Search; Copilot grounding needs the Microsoft 365 Copilot add-on or Microsoft 365 E7; Copilot Studio licences and Microsoft 365 Copilot pay-as-you-go cover agents only, with no Copilot grounding."
audiences: ["m365-admin","security","compliance","service-owner"]
tags: ["m365-copilot","copilot-connectors","m365-admin-center","oversharing","declarative-agents","copilot-search"]
sources:
  - title: "Microsoft 365 Roadmap 515157"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=515157"
    kind: "roadmap"
  - title: "Zendesk Ticket connector overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/zendesk-ticket-overview"
    kind: "learn"
  - title: "Deploy the Zendesk Ticket connector"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/zendesk-ticket-deployment"
    kind: "learn"
  - title: "Troubleshoot issues with the Zendesk Ticket Microsoft 365 Copilot connector"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/zendesk-ticket-troubleshooting"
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
  - title: "externalConnection resource type"
    url: "https://learn.microsoft.com/graph/api/resources/externalconnectors-externalconnection?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["copilot-connectors","oversharing","m365-copilot-ticket-status-updates-more-frequently-in-servicenow-tickets-copilot-connector","m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-pagerduty-to-ac","declarative-agents"]
controls:
  - governs: "Whether a Zendesk Ticket connection is created and starts indexing"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > Zendesk Ticket"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/zendesk-ticket-deployment"
    api: null
    note: "Requires the AI administrator role. Indexing starts when the connection is created."
  - governs: "Who sees indexed tickets: everyone or only people with access in Zendesk"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > Zendesk Ticket > Custom setup > Users > Access permissions"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/zendesk-ticket-deployment"
    api: null
    note: "Default is Only people with access to content in data source."
  - governs: "How Zendesk identities are matched to Microsoft Entra users"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > Zendesk Ticket > Custom setup > Users > Map identities"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/zendesk-ticket-deployment"
    api: null
    note: "Default matches Zendesk email to Entra UPN or email. Incorrect mapping can make data visible to everyone."
  - governs: "Which users and groups see the connection's results during staged rollout"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > connector > Rollout to limited audience"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout"
    api: null
    note: "Up to 100 users and 15 Microsoft 365 groups. Edit later from Your Connections, Staged Rollout column, Edit."
  - governs: "Whether the connection's data appears in Copilot Search and Copilot Chat"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connection > Copilot Visibility"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector"
    api: null
    note: "Visible by default. Crawling continues when off; declarative agents and their data are not affected."
confidence: "high"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2025-10-23T23:00:40"
changes:
  - date: "2026-12-02"
    note: "New briefing: the Zendesk Ticket connector, its permission and identity-mapping defaults, licensing by experience and admin centre controls."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 79 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-02"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 79
  confirmed: 74
  unconfirmed: 2
  contradicted: 3
  attempts: 1
  hash: "a068a55088e8230437b3c111157184cd"
---

## What's changing

Microsoft has a prebuilt Zendesk Ticket connector that indexes tickets from a Zendesk instance into Microsoft 365, so users can find them in Microsoft 365 Copilot and in any Microsoft Search client. The roadmap item describes it as connecting Microsoft 365 Copilot with Zendesk Tickets "to triage and resolve customer issues".

According to Microsoft Learn, the connector indexes ticket metadata, status, assignee, requester, priority and other properties, but not attachments. It syncs Zendesk users, organisations and groups so that results respect Zendesk access permissions, and it runs incremental crawls every 15 minutes and full crawls daily by default. Users can ask Copilot to find or summarise tickets, and makers can use the connector as a knowledge source in declarative agents built with Copilot Studio, Agent Builder or the Microsoft 365 Agents Toolkit. The capabilities Learn lists are searching, retrieving and summarising; none of them changes a ticket in Zendesk.

The connector is set up by an AI administrator from the connector gallery in the Microsoft 365 admin center; users can search tickets after it is configured. The roadmap record lists the item as In development, targeted for December CY2025, for General Availability on the web in the Worldwide cloud. Microsoft Learn already documents how to deploy the connector, so the record and Learn differ on status.

## Why it matters

This puts customer support data, including requesters, CC'd email addresses and the channel each ticket came in on, inside the Microsoft 365 index where Copilot can quote it. The decision that matters is who can see it. The default is to show tickets only to people with access in Zendesk, matched to Microsoft Entra accounts by email address; if Zendesk emails do not match users' UPN or email, or an administrator picks Everyone, tickets can surface to the whole organisation.

If nobody acts, nothing changes: no ticket is indexed until an AI administrator creates a connection. When a team asks for it, expect to need a Zendesk administrator to create an OAuth client and a Zendesk service account with the Admin role, which is a standing credential worth owning deliberately.

## Risk assessment

**Data exposure**
- The **Access permissions** setting offers **Everyone** or **Only people with access to this data source**; Everyone puts indexed tickets in every user's results. The default is the narrower option.
- Microsoft's troubleshooting page warns that incorrect identity mapping "can make data visible to everyone". Check that Zendesk user emails match Entra UPNs before going live, or use the Non-Microsoft Entra ID mapping.
- Default indexed properties include requester, collaborators, email CCs and "via source" addresses and names, which are customer personal data. Remove properties you do not want indexed under **Manage properties** before creating the connection.

**Security & identity**
- The crawl uses an OAuth client created in Zendesk Admin Center and a Zendesk account credential; Microsoft asks for a service account with the Admin role so identity data (users, groups, organisations) can be read. Treat it as a privileged account in Zendesk.
- Configuring connectors requires the AI administrator role in Microsoft 365.

**Autonomy & actions**
- No change to what Copilot can do in Zendesk: the documented capabilities are search, retrieval and summarising of indexed tickets.

**Change & support**
- Indexing starts as soon as the connection is created. Expired OAuth tokens make incremental crawls fail, and permanent crawl failures raise a service health notification.
- Each connection covers one Zendesk subdomain, so multi-brand Zendesk accounts need one connection per brand.

## Cost and licensing

The connectors prerequisites page sets the licence by experience. Any Microsoft 365 plan covers synced connector results in Microsoft Search. Copilot grounding on connector content needs the Microsoft 365 Copilot add-on or Microsoft 365 E7; that page says that with Microsoft 365 Copilot licences "connector grounding in Copilot is included, and no extra charges apply". A Copilot Studio licence or Microsoft 365 Copilot pay-as-you-go covers agents only, with no Copilot grounding; for usage billing rates the page points to Copilot Studio's Billing rates and management page.

The same page states that indexing of synced connector data incurs no extra cost for tenants with Microsoft 365 licences. The Zendesk Ticket pages name no licence or charge specific to this connector. The indirect cost is administrator time in both Microsoft 365 and Zendesk, plus any Zendesk-side cost of the service account, which Microsoft does not cover.

## Scope

- **Users:** people who can see a ticket in Zendesk (default) or everyone, limited further by staged rollout if set; Copilot grounding only for users licensed as described under Cost and licensing.
- **Roles:** an AI administrator in Microsoft 365; a Zendesk administrator to create the OAuth client.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant). The deployment page also gives a redirect URL for Microsoft 365 Government.
- **Platforms:** web, per the record; results appear in Microsoft 365 Copilot and Microsoft Search clients.
- **Prerequisites:** the Zendesk instance URL, an OAuth client (Confidential) and a service account with read permissions and the Admin role.
- **Out of scope:** ticket attachments are not indexed.

## Governance guidance

### Before rollout
- Agree with the support team's data owner whether ticket data may enter the Microsoft 365 index and which properties may be indexed.
- Check that Zendesk user email addresses match Microsoft Entra UPNs or email addresses, and choose Microsoft Entra ID or Non-Microsoft Entra ID mapping accordingly.
- Arrange with the Zendesk administrator a dedicated service account with the Admin role and a Confidential OAuth client, and record who owns the secret.
- Confirm which pilot users hold a Microsoft 365 Copilot licence if Copilot answers, not just search results, are the goal.

### At rollout
- Keep **Access permissions** at **Only people with access to this data source** unless every ticket is meant for every user.
- Remove default properties you do not want searchable, such as email CCs and via-source addresses, under **Custom setup > Content > Manage properties**.
- Turn on **Rollout to limited audience** and start with the support team's users or groups.

### After rollout
- Test with a user who lacks Zendesk access that restricted tickets do not appear in Copilot or search.
- Watch the connection state on **Your Connections** and subscribe to service health email for Copilot connector failures.
- Use the **Copilot Visibility** toggle to withdraw ticket data from Copilot Search and Copilot Chat quickly if exposure is found.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a Zendesk Ticket connection is created and starts indexing</strong><br><small>Tenant</small><br><small class="controls__note">Requires the AI administrator role. Indexing starts when the connection is created.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Zendesk Ticket <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/zendesk-ticket-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who sees indexed tickets: everyone or only people with access in Zendesk</strong><br><small>App</small><br><small class="controls__note">Default is Only people with access to content in data source.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Zendesk Ticket › Custom setup › Users › Access permissions <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/zendesk-ticket-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>How Zendesk identities are matched to Microsoft Entra users</strong><br><small>App</small><br><small class="controls__note">Default matches Zendesk email to Entra UPN or email. Incorrect mapping can make data visible to everyone.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Zendesk Ticket › Custom setup › Users › Map identities <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/zendesk-ticket-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users and groups see the connection's results during staged rollout</strong><br><small>Group</small><br><small class="controls__note">Up to 100 users and 15 Microsoft 365 groups. Edit later from Your Connections, Staged Rollout column, Edit.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › connector › Rollout to limited audience <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the connection's data appears in Copilot Search and Copilot Chat</strong><br><small>App</small><br><small class="controls__note">Visible by default. Crawling continues when off; declarative agents and their data are not affected.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connection › Copilot Visibility <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

All controls sit in the Microsoft 365 admin center and need the AI administrator role. Staged rollout accepts up to 100 users and 15 Microsoft 365 groups; ending it shows results to everyone in the organisation who has access. Turning **Copilot Visibility** off stops the connection's data being used in Copilot Search and Copilot Chat results, but crawling continues and, per the page, declarative agents and their data are not affected; changes take up to 30 minutes. The admin centre can also pause crawls and delete the connection. Learn describes the visibility toggle under "Manage visibility of partner data sources in Copilot". The Microsoft Graph connection API manages only connections an app created or was explicitly authorised to manage, and its connection resource has no property for access permissions, staged rollout or Copilot visibility at the time of writing (December 2026).

## Open questions

- Will the roadmap's "triage and resolve" wording bring actions that change Zendesk tickets, or does it describe today's search and summarising? Watch the Zendesk Ticket overview page.
- When will the roadmap item move from In development, given that Learn already documents deployment? Watch the roadmap entry and Message center.
- Is there a way to exclude specific Zendesk groups, brands or ticket types from indexing other than removing properties or using a separate connection per subdomain? Watch the deployment page.
- Does the Copilot Visibility toggle, which Learn describes for partner data sources, apply to this Microsoft-built connection in every tenant? Check the connection pane after deployment.

<!-- rationale
risk: Medium. Nothing is indexed until an AI administrator deploys the connector, but a deployed connection copies customer ticket data into Microsoft 365, and an Everyone setting or wrong identity mapping shows it to all users.
cost: Low. Microsoft says synced connector indexing costs nothing extra for tenants with Microsoft 365 licences and Copilot grounding is included with Microsoft 365 Copilot licences; the known cost is set-up time in both admin centres.
impact: Low. Only administrators are involved until a connection is deployed; after that, support staff and others granted access see Zendesk tickets in Copilot and search results.
-->

<!-- verifier-findings (2026-12-02, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Scope: Prerequisites / behaviour: A Confidential OAuth client is a prerequisite. | Found: Client kind | Choose between Confidential and Public OAuth client | Confidential | Fix: Change 'an OAuth client (Confidential)' to 'an OAuth client (Microsoft recommends Confidential)' in Scope. Confidential is the Recommended value, not the only permitted client kind; the governance recommendation to choose it can remain. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/zendesk-ticket-deployment
- [unsupported, blocker] controls[4].governs/note; Governance guidance: After rollout; Governance controls / applicability: Copilot Visibility is an available control for withdrawing this Microsoft-built Zendesk connection's data from Copilot Search and Chat. | Found: Searched: Copilot Visibility toggle Microsoft built Zendesk connector API; "Copilot Visibility" "API". Opened manage-connector and Zendesk deployment; the visibility section says partner connectors, without confirming Microsoft-built Zendesk applicability. | Fix: Remove controls[4] and its rendered row, and remove the After rollout instruction to use Copilot Visibility to withdraw Zendesk data. Replace the unqualified visibility instructions in Governance controls with: 'Microsoft documents Copilot Visibility for partner connectors; whether it applies to this Microsoft-built Zendesk Ticket connection is not confirmed.' Keep the existing Open question. The source is https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector.
- [unsupported, blocker] Cost and licensing: final sentence / cost: Microsoft does not cover any Zendesk-side service-account cost. | Found: Searched: Zendesk Ticket connector licensing cost service account charge actions update tickets; "Zendesk Ticket" "license" "cost". Read Zendesk deployment, overview, troubleshooting and connector prerequisites; none states who covers Zendesk account costs. | Fix: Remove ', which Microsoft does not cover'. Keep Zendesk-side account cost only as a budget consideration, not a documented Microsoft billing obligation.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] summary; What's changing; Open questions / behaviour: Microsoft provides a prebuilt Zendesk Ticket connector with documented deployment steps. | Found: The articles in this section provide information about how to deploy connectors published by Microsoft in the Microsoft 365 admin center. | Fix: Add https://learn.microsoft.com/microsoft-365/copilot/connectors/prebuilt-connectors-overview to sources for the Microsoft-built prebuilt-connector classification; the cited Zendesk deployment page supplies the connector-specific setup. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/prebuilt-connectors-overview
- [supported, minor] controls[0].ui; What's changing; Governance controls table / admin-path: Setup is reached in Microsoft 365 admin center through Copilot > Connectors > Gallery > Zendesk Ticket. | Found: choose Copilot > Connectors. ... Choose the Gallery tab. ... choose Zendesk Ticket. ... Choose Create to deploy the connection. | Fix: Complete controls[0].ui.path and the matching table path as 'Copilot > Connectors > Gallery > Zendesk Ticket > Create'. The existing path reaches setup but stops before the creation control. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/zendesk-ticket-deployment
- [contradicted, minor] Governance guidance: At rollout; Governance controls table / consistency: The checklist instructs readers to remove indexed properties, but the controls table has no Manage properties row. | Found: Remove default properties you do not want searchable ... under Custom setup > Content > Manage properties. The five rows cover creation, access permissions, identity mapping, staged rollout and visibility. | Fix: No controls-table row corresponds to the At rollout instruction to remove indexed properties. Remove that instruction from the checklist; the supported explanation under Risk assessment can remain. Do not add a row as part of this correction.
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The checklist instructs readers to subscribe to service-health email, but no controls-table row covers that subscription. | Found: Watch the connection state on Your Connections and subscribe to service health email for Copilot connector failures. None of the five controls rows covers the email subscription. | Fix: No controls-table row corresponds to the After rollout instruction to subscribe to service-health email. Remove 'and subscribe to service health email for Copilot connector failures' from that checklist bullet. Do not add a row as part of this correction.
-->
