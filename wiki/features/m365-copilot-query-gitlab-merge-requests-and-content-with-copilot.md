---
title: "Microsoft 365 Copilot connectors: index GitLab merge requests and GitLab knowledge content"
slug: "m365-copilot-query-gitlab-merge-requests-and-content-with-copilot"
roadmapId: 515162
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Four Copilot connectors index GitLab merge requests and GitLab wikis and documentation, from GitLab.com or self-managed GitLab, into Microsoft 365 Copilot and Microsoft Search. Nothing is indexed until an administrator creates a connection."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "Per Microsoft's connector prerequisites page: any Microsoft 365 plan gives synced connector results in Microsoft Search; Copilot grounding needs the Microsoft 365 Copilot add-on or Microsoft 365 E7; a Copilot Studio licence or Copilot pay-as-you-go gives agents only. No price specific to the GitLab connectors is published."
audiences: ["m365-admin","security","service-owner"]
tags: ["copilot-connectors","m365-copilot","gitlab","oversharing","declarative-agents","copilot-search","third-party-apps"]
sources:
  - title: "Microsoft 365 Roadmap 515162"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=515162"
    kind: "roadmap"
  - title: "GitLab Merge Requests Cloud connector overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-merge-requests-cloud-overview"
    kind: "learn"
  - title: "Deploy the GitLab Merge Requests Cloud connector"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-merge-requests-cloud-deployment"
    kind: "learn"
  - title: "Deploy the GitLab Merge Requests Server Microsoft 365 Copilot connector"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-merge-requests-server-deployment"
    kind: "learn"
  - title: "Troubleshoot issues with the GitLab Merge Requests Server Microsoft 365 Copilot connector"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-merge-requests-server-troubleshooting"
    kind: "learn"
  - title: "GitLab Knowledge Cloud connector overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-knowledge-cloud-overview"
    kind: "learn"
  - title: "Deploy the GitLab Knowledge Cloud connector"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-knowledge-cloud-deployment"
    kind: "learn"
  - title: "Deploy the GitLab Knowledge Server connector"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-knowledge-server-deployment"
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
  - title: "Microsoft 365 Copilot connectors: Terms of use"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/terms-of-use"
    kind: "learn"
  - title: "Microsoft Copilot Search frequently asked questions"
    url: "https://learn.microsoft.com/copilot/manage/copilot-search-faq"
    kind: "learn"
  - title: "Create, update, and delete connections in Microsoft Graph"
    url: "https://learn.microsoft.com/graph/connecting-external-content-manage-connections"
    kind: "learn"
videos: []
related: ["m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-gitlab-issues-c","copilot-connectors","oversharing","m365-copilot-m365-copilot-query-bitbucket-pull-requests-with-copilot-connectors","declarative-agents"]
controls:
  - governs: "Whether a GitLab Merge Requests Cloud connection is created for the organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > GitLab Merge Requests Cloud > Roll out > Create"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-merge-requests-cloud-deployment"
    api: null
    note: "Needs a GitLab OAuth client ID and secret with read_api, read_repository and read_user scopes. Indexing starts as soon as the connection is created."
  - governs: "Whether a GitLab Merge Requests Server connection is created for the organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Connectors > Gallery > GitLab Merge Requests Server"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-merge-requests-server-deployment"
    api: null
    note: "The page then sets instance URL, Graph connector agent, OAuth and Roll out. Needs GitLab 17.7 or later and connector agent 3.1.8.0 or later. Indexing begins on deployment."
  - governs: "Whether a GitLab Knowledge Cloud connection is created for the organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > GitLab Knowledge Cloud > Roll out > Create"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-knowledge-cloud-deployment"
    api: null
    note: "Indexes the last 365 days of content by default. Indexing starts as soon as the connection is created."
  - governs: "Whether a GitLab Knowledge Server connection is created for the organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > GitLab Knowledge Server > Choose Microsoft Graph connector agent > agent > Roll out > Create"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-knowledge-server-deployment"
    api: null
    note: "Default table lists Users as All eligible Microsoft 365 users; check Access permissions under Custom setup before creating."
  - governs: "Who can see indexed GitLab content in search and Copilot"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > GitLab Merge Requests Cloud > Custom setup > Customize user settings > Access permissions"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-merge-requests-cloud-deployment"
    api: null
    note: "Only people with access to this data source (default) or Everyone. The other three GitLab deployment pages document the same two options."
  - governs: "How GitLab users are matched to Microsoft Entra ID accounts"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > GitLab Merge Requests Cloud > Custom setup > Customize user settings > Map identities"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-merge-requests-cloud-deployment"
    api: null
    note: "Email, Sign in or Name, with a regular expression where direct mapping fails."
  - governs: "How far back the GitLab Knowledge Cloud connection indexes content"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > GitLab Knowledge Cloud > Custom setup > Customize content settings > Content filter"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-knowledge-cloud-deployment"
    api: null
    note: "Time-range filter; default 365 days. The Merge Requests Server page documents a time-range Query string with the same default."
  - governs: "Which users and groups see the connection's results during staged rollout"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connector > Staged Rollout > Edit"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout"
    api: null
    note: "AI administrator. Up to 100 users and 15 Microsoft 365 groups; ending staging shows results to all users in the organisation who have access."
confidence: "high"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-02-11T00:15:04"
changes:
  - date: "2026-12-05"
    note: "New briefing: GitLab Merge Requests and GitLab Knowledge connectors (Cloud and Server), their access defaults, licensing by surface and eight admin centre controls."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 95 statements not yet confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 103 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-11"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 103
  confirmed: 100
  unconfirmed: 0
  contradicted: 3
  attempts: 0
  hash: "5acabf6d5993be70abb26e22c4ee9e38"
---

## What's changing

Microsoft 365 Copilot can now answer from GitLab merge requests and GitLab documentation, through four connectors an administrator adds in the Microsoft 365 admin center under **Copilot > Connectors**:

- **GitLab Merge Requests Cloud** (GitLab.com) and **GitLab Merge Requests Server** (GitLab Self-Managed) index merge requests. The Cloud overview lists titles, descriptions, reviewers, approvals, CI pipeline status and comment threads; the Server deployment page lists titles, descriptions, labels, statuses, timestamps, authors, assignees, reviewers, milestones and project context. Microsoft's Server troubleshooting page says that connector does not index code diffs, file-level changes, inline comments, commit messages or commit-level metadata.
- **GitLab Knowledge Cloud** and **GitLab Knowledge Server** index Markdown knowledge held in GitLab: wiki pages, README files, design documents, onboarding guides and runbooks.

Each connector authenticates to GitLab with an OAuth 2.0 client ID and secret carrying the `read_api`, `read_repository` and `read_user` scopes, and starts indexing as soon as the connection is created. By default it runs an incremental crawl every 15 minutes and a full crawl daily. The deployment pages set access to **Only people with access to this data source** by default, with **Everyone** as the alternative. The Knowledge Cloud connector indexes the last 365 days of content by default. Developers can also use these connectors as knowledge sources in declarative agents built with Copilot Studio, Agent Builder or the Microsoft 365 Agents Toolkit.

The roadmap item is Launched, with a target of January CY2026, for General Availability on the web in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

Merge request threads and runbooks often hold things nobody expected to see in a chat answer: internal hostnames, incident notes, security fixes under review. Once indexed, they are retrievable in plain language by anyone the connection lets through, so the decisive settings are the access option and the identity mapping chosen at creation. The default shows indexed data only to users who have access in GitLab, which relies on GitLab identities being mapped to Microsoft Entra ID; choosing **Everyone** shows it to all users.

Nothing happens until an administrator creates a connection. The work falls on the AI administrator and the GitLab owner, who must issue an OAuth application and, for self-managed GitLab, run the Microsoft Graph connector agent and relax GitLab API rate limits as Microsoft recommends.

## Risk assessment

**Data exposure**
- Indexed GitLab content is held in your Microsoft 365 tenant and Microsoft's connector terms treat it as Customer Data. Delete the connection to remove it.
- **Everyone** in Access permissions shows indexed content to all users, regardless of GitLab permissions. The Knowledge Server page's default table lists Users as "All eligible Microsoft 365 users" while its Access permissions section marks **Only people with access to this data source** as the default; check the setting before creating that connection.
- On self-managed GitLab, Microsoft says merge requests in public projects with member-restricted visibility are limited to users with the Reporter role or higher, so some users may not see what they see in GitLab.

**Security & identity**
- Permission trimming depends on mapping GitLab identities to Microsoft Entra ID by email, login (sign in) or name, with regular expressions where direct mapping fails. Users without a matching Entra ID identity cannot be matched.
- The OAuth authentication account must reach the content to be indexed; for GitLab Merge Requests Server it must have administrative privileges to enable access control list (ACL) crawling. Treat its client secret as a privileged credential.

**Autonomy & actions**
- The connectors index GitLab content for search results and Copilot answers; agents that use them as a knowledge source answer from the same index.

**Change & support**
- Indexing starts on creation and a large instance can take days to weeks to complete, per the ingestion tables on the deployment pages. Expect questions while results are incomplete.
- Failed crawls raise a service health notification that someone must act on.

## Cost and licensing

Microsoft's [connector prerequisites page](https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites) sets the licence by surface for synced connectors such as these: any Microsoft 365 plan gives results in Microsoft Search only; the Microsoft 365 Copilot add-on or Microsoft 365 E7 adds Copilot grounding and agents; a Copilot Studio licence or Microsoft 365 Copilot pay-as-you-go gives agents only, without Copilot grounding. The same page says indexing synced connector data incurs no extra cost for tenants with Microsoft 365 licences, and that connector grounding is included with Microsoft 365 Copilot licences with no extra charges.

Microsoft's sources disagree here: the [Copilot Search FAQ](https://learn.microsoft.com/copilot/manage/copilot-search-faq) says Copilot connectors are licensed separately and may require Microsoft 365 E5, Microsoft Viva or additional capacity units depending on the volume and type of data indexed.

Indirect costs: a GitLab OAuth application, and for the Server connectors a machine running the Microsoft Graph connector agent 3.1.8.0 or later. No price specific to the GitLab connectors is published.

## Scope

- **Who sees results:** users the connection lets through (see Access permissions), on the surfaces their licence allows (see Cost and licensing).
- **Who configures it:** Microsoft's connector prerequisites and manage pages require the AI administrator role; the GitLab Merge Requests Cloud and Knowledge Cloud pages say you must be a Microsoft 365 admin. A GitLab owner must create the OAuth application.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant) only. The deployment pages also give a redirect URL for Microsoft 365 Government.
- **Platforms:** Web, per the roadmap record.
- **Server prerequisites:** GitLab 17.7 or later, and the Microsoft Graph connector agent 3.1.8.0 or later on a server that can reach the GitLab instance.

## Governance guidance

### Before rollout
- Decide which GitLab groups and projects should be searchable in Copilot, and ask the GitLab owner to create an OAuth application with only the `read_api`, `read_repository` and `read_user` scopes.
- Confirm that GitLab user emails, logins or names match Microsoft Entra ID user properties, and prepare a regular expression where they do not.
- Install or update the Microsoft Graph connector agent to 3.1.8.0 or later for a self-managed GitLab instance.

### At rollout
- Create each connection through **Custom setup** and keep **Access permissions** at **Only people with access to this data source**; check this explicitly for GitLab Knowledge Server.
- Turn on **Rollout to limited audience** and start with a pilot group of up to 100 users and 15 Microsoft 365 groups.
- Narrow the time-range filter (Knowledge Cloud **Content filter**, Merge Requests Server **Query string**) if older content should stay out.

### After rollout
- Check **Connection state** on **Your Connections** and subscribe to service health email for issues that require action, which carry crawl failure notifications.
- Test results with pilot users who lack access to a sample GitLab project before ending staged rollout.
- End staging only when results match GitLab permissions; delete the connection to remove indexed content.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a GitLab Merge Requests Cloud connection is created for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Needs a GitLab OAuth client ID and secret with read_api, read_repository and read_user scopes. Indexing starts as soon as the connection is created.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › GitLab Merge Requests Cloud › Roll out › Create <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-merge-requests-cloud-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a GitLab Merge Requests Server connection is created for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">The page then sets instance URL, Graph connector agent, OAuth and Roll out. Needs GitLab 17.7 or later and connector agent 3.1.8.0 or later. Indexing begins on deployment.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Connectors › Gallery › GitLab Merge Requests Server <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-merge-requests-server-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a GitLab Knowledge Cloud connection is created for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Indexes the last 365 days of content by default. Indexing starts as soon as the connection is created.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › GitLab Knowledge Cloud › Roll out › Create <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-knowledge-cloud-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a GitLab Knowledge Server connection is created for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Default table lists Users as All eligible Microsoft 365 users; check Access permissions under Custom setup before creating.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › GitLab Knowledge Server › Choose Microsoft Graph connector agent › agent › Roll out › Create <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-knowledge-server-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can see indexed GitLab content in search and Copilot</strong><br><small>App</small><br><small class="controls__note">Only people with access to this data source (default) or Everyone. The other three GitLab deployment pages document the same two options.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › GitLab Merge Requests Cloud › Custom setup › Customize user settings › Access permissions <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-merge-requests-cloud-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>How GitLab users are matched to Microsoft Entra ID accounts</strong><br><small>App</small><br><small class="controls__note">Email, Sign in or Name, with a regular expression where direct mapping fails.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › GitLab Merge Requests Cloud › Custom setup › Customize user settings › Map identities <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-merge-requests-cloud-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>How far back the GitLab Knowledge Cloud connection indexes content</strong><br><small>App</small><br><small class="controls__note">Time-range filter; default 365 days. The Merge Requests Server page documents a time-range Query string with the same default.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › GitLab Knowledge Cloud › Custom setup › Customize content settings › Content filter <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-knowledge-cloud-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users and groups see the connection's results during staged rollout</strong><br><small>User</small><br><small class="controls__note">AI administrator. Up to 100 users and 15 Microsoft 365 groups; ending staging shows results to all users in the organisation who have access.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connector › Staged Rollout › Edit <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

All controls are in the Microsoft 365 admin center. Access permissions, identity mapping and the time-range filter are set under **Custom setup** on the connector page; the four GitLab deployment pages document the same **Access permissions** and **Map identities** choices, so the rows for the Cloud connectors stand for all four. The manage page lists deleting a connection as supported for connectors by Microsoft and by partners. The **Copilot Visibility** toggle on the manage page, which excludes a connection from Copilot Search and Copilot Chat while it keeps crawling, sits under a heading about partner data sources. The Microsoft Graph connectors API (externalConnection) is documented for building custom connections, and Microsoft's page on it says you can only view and manage connections you created or were explicitly authorised to manage; Microsoft Learn documents no API for creating or configuring a GitLab connection at the time of writing (December 2026).

## Open questions

- Does GitLab Knowledge Server show indexed content to all eligible users or only to people with GitLab access when created with defaults? Its deployment page gives both as the default. Watch the GitLab Knowledge Server deployment page.
- Does the **Copilot Visibility** toggle, documented under partner data sources, apply to the GitLab connections?
- Which GitLab role does the authentication account need on GitLab.com for permissions to be read correctly? Only the Merge Requests Server page asks for administrative privileges.
- Are the GitLab connectors available in Microsoft 365 Government clouds? The deployment pages give a Government redirect URL, while the roadmap record lists Worldwide only.

<!-- rationale
risk: Medium. Once a connection is created, merge request discussions or wiki and runbook content are indexed straight away; results are limited to people with GitLab access by default, but that rests on identity mapping and an Everyone option exists.
cost: Low. Microsoft's connector prerequisites page says indexing synced connector data costs nothing extra with Microsoft 365 licences and Copilot grounding is included with Copilot licences; the Server connectors also need a server running the Microsoft Graph connector agent.
impact: Medium. Only tenants that create a GitLab connection see a change; there, engineering, support and project staff with GitLab access find merge requests and documentation in Copilot and Microsoft Search.
-->

<!-- verifier-findings (2026-12-11, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls: row 1 / admin-path: Merge Requests Cloud creation follows Copilot > Connectors > Gallery > GitLab Merge Requests Cloud > Roll out > Create. | Found: choose Copilot > Connectors. ... Choose the Gallery tab. ... choose GitLab Merge Requests Cloud. ... Set display name ... Choose authentication type ... Select Authorize ... Roll out ... Choose Create to deploy the connection. | Fix: Complete the route as 'Copilot > Connectors > Gallery > GitLab Merge Requests Cloud > Set display name > Choose authentication type > Authorize > Roll out > Create'. Its printed steps are correct; the omitted setup headings and authorization are on the same connector page. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-merge-requests-cloud-deployment
- [supported, minor] controls[1].ui; Governance controls: row 2 / admin-path: Merge Requests Server setup is reached through Copilot > Connectors > Connectors > Gallery > GitLab Merge Requests Server. | Found: choose Copilot > Connectors. ... Go to the Connectors tab and select Gallery. ... select GitLab Merge Requests Server. ... Set instance URL ... Choose Graph Connector Agent ... Choose authentication type ... Roll out | Fix: Extend the route on the correct connector page to 'Copilot > Connectors > Connectors > Gallery > GitLab Merge Requests Server > Set display name > Set instance URL > Choose Graph Connector Agent > agent > Choose authentication type > Authorize > Roll out'. The source does not name a final Create button. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-merge-requests-server-deployment
- [supported, minor] controls[2].ui; Governance controls: row 3 / admin-path: Knowledge Cloud creation follows Copilot > Connectors > Gallery > GitLab Knowledge Cloud > Roll out > Create. | Found: choose Copilot > Connectors. ... Choose the Gallery tab. ... choose GitLab Knowledge Cloud. ... Choose OAuth 2.0, enter your client ID and client secret, and choose Authorize. ... Roll out ... Choose Create | Fix: Complete the same-page setup route as 'Copilot > Connectors > Gallery > GitLab Knowledge Cloud > Set display name > Choose authentication type > OAuth 2.0 > Authorize > Roll out > Create'. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-knowledge-cloud-deployment
- [supported, minor] controls[3].ui; Governance controls: row 4 / admin-path: Knowledge Server creation is reached through the Gallery, connector-agent selection and Roll out > Create. | Found: Choose the Gallery tab. ... choose GitLab Knowledge Server. ... Set instance URL ... Choose Microsoft Graph connector agent ... Choose authentication type ... Roll out ... Choose Create to deploy the connection. | Fix: Complete the same-page setup route as 'Copilot > Connectors > Gallery > GitLab Knowledge Server > Set display name > Set instance URL > Choose Microsoft Graph connector agent > agent > Choose authentication type > Authorize > Roll out > Create'. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-knowledge-server-deployment
- [supported, minor] summary; What's changing: Knowledge Server / behaviour: Knowledge Server indexes Markdown knowledge, wikis and repository documentation in self-managed GitLab. | Found: The connector indexes the following GitLab content types: ... Markdown files (.md) ... GitLab wiki pages ... Text-based documentation stored in repositories | Fix: Add https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-knowledge-server-overview to sources; it supports the Server knowledge content examples. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-knowledge-server-overview
- [supported, minor] What's changing; Risk assessment: Autonomy & actions / behaviour: Merge Requests Server can ground declarative agents built with the same three tools. | Found: Developers can use this connector as a knowledge source in declarative agents built with: ... Copilot Studio ... Agent Builder in Microsoft 365 Copilot ... Microsoft 365 Agents Toolkit | Fix: Add https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-merge-requests-server-overview to sources; its Build agents section supports Server declarative-agent use. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-merge-requests-server-overview
- [supported, minor] What's changing; Risk assessment: Autonomy & actions / behaviour: Knowledge Server can ground declarative agents built with the same three tools. | Found: Developers can use this connector as a knowledge source in declarative agents they build with Copilot Studio, Agent Builder in Microsoft 365 Copilot, or the Microsoft 365 Agents Toolkit. | Fix: Add https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-knowledge-server-overview to sources; its Build agents section supports Server declarative-agent use. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-knowledge-server-overview
- [supported, minor] Risk assessment: Data exposure / behaviour: Indexed GitLab content is held in the Microsoft 365 tenant. | Found: External content is stored securely in your tenant, and users only see what they're allowed to access. | Fix: Add https://learn.microsoft.com/microsoft-365/copilot/connectors/overview to sources for tenant storage; the revised terms retain Customer Data treatment but no longer use the old tenant-storage sentence. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/overview
- [supported, minor] Risk assessment: Change & support; Governance guidance: After rollout / behaviour: Failed crawls raise service health notifications requiring administrator action. | Found: If a permanent failure occurs, the connection is marked as Failed, and notifications are sent to the service health dashboard under the Issues section for your organization to act on. | Fix: Replace 'Failed crawls raise a service health notification that someone must act on' with 'Permanent crawl failures mark the connection Failed and raise a service health notification requiring administrator action; temporary failures can recover automatically.' | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector
- [supported, minor] Governance guidance: After rollout / admin-path: Service health email subscriptions for issues requiring action can deliver connector failure notifications. | Found: Go to the customize section on service health and open the email tab. ... Check the box for Issues in your environment that require action. ... In Include these services, select Microsoft 365 suite. | Fix: If this instruction is retained outside the checklist, use 'In service health, open Customize > Email, select Issues in your environment that require action, and select Microsoft 365 suite in Include these services.' The checklist instruction itself should be removed because it has no controls-table row. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: The checklist's Connection state monitoring instruction has a corresponding controls-table row. | Found: Check Connection state on Your Connections ... The eight rows cover connection creation, access permissions, identity mapping, a content filter and staged rollout, not connection-state monitoring. | Fix: Remove 'Check Connection state on Your Connections' from the governance checklist because no controls-table row covers it; do not add a row.
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: The checklist's service health email subscription instruction has a corresponding controls-table row. | Found: subscribe to service health email for issues that require action ... No controls-table row covers service health email subscriptions. | Fix: Remove the service health email subscription instruction from the governance checklist because no controls-table row covers it; do not add a row.
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: The checklist's connection-deletion instruction has a corresponding controls-table row. | Found: delete the connection to remove indexed content ... No controls-table row covers connection deletion. | Fix: Remove 'delete the connection to remove indexed content' from the governance checklist. Retain the supported deletion explanation in Risk assessment and Governance controls prose; do not add a row.
-->
