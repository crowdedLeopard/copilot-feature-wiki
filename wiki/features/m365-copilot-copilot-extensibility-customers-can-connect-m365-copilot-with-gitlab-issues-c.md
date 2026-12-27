---
title: "Microsoft 365 Copilot: GitLab Issues connectors for GitLab.com and self-managed GitLab"
slug: "m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-gitlab-issues-c"
roadmapId: 515158
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Two Microsoft-built Copilot connectors index GitLab issues, from GitLab.com or a self-managed GitLab server, into Microsoft 365 Copilot and Microsoft Search. Nothing reaches users until an AI administrator creates a connection."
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
  notes: "Per Microsoft's connector prerequisites page: any Microsoft 365 plan gives synced connector results in Microsoft Search; Copilot grounding needs the Microsoft 365 Copilot add-on or Microsoft 365 E7; a Copilot Studio licence or Copilot pay-as-you-go gives agents only. No price specific to the GitLab Issues connectors is published."
audiences: ["m365-admin","security","service-owner"]
tags: ["copilot-connectors","m365-copilot","gitlab","oversharing","declarative-agents","third-party-apps"]
sources:
  - title: "Microsoft 365 Roadmap 515158"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=515158"
    kind: "roadmap"
  - title: "GitLab Issues Cloud connector overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-issues-cloud-overview"
    kind: "learn"
  - title: "Deploy the GitLab Issues Cloud connector"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-issues-cloud-deployment"
    kind: "learn"
  - title: "GitLab Issues Server connector overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-issues-server-overview"
    kind: "learn"
  - title: "Deploy the GitLab Issues Server connector"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-issues-server-deployment"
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
  - title: "Microsoft-built connectors gallery"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/connectors-gallery-microsoft"
    kind: "learn"
  - title: "Create, update, and delete connections in Microsoft Graph"
    url: "https://learn.microsoft.com/graph/connecting-external-content-manage-connections"
    kind: "learn"
videos: []
related: ["copilot-connectors","oversharing","m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-trello-to-organ","m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-zendesk-tickets","declarative-agents"]
controls:
  - governs: "Whether a GitLab Issues Cloud connection is created for the organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > GitLab Issues Cloud > Create"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-issues-cloud-deployment"
    api: null
    note: "AI administrator role. Needs a GitLab OAuth client ID and secret with read_api, read_repository and read_user scopes. Indexing starts as soon as the connection is created."
  - governs: "Whether a GitLab Issues Server connection is created for the organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > GitLab Issues Server > Create"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-issues-server-deployment"
    api: null
    note: "AI administrator role. Needs GitLab 17.7 or later and the Microsoft Graph connector agent 3.1.8.0 or later on a server with access to GitLab."
  - governs: "Who can see indexed GitLab issues in search and Copilot"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > GitLab Issues Cloud > Custom setup > Customize user settings > Access permissions"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-issues-cloud-deployment"
    api: null
    note: "Only people with access to this data source (default) or Everyone. The Server deployment page documents the same two options."
  - governs: "How GitLab users are matched to Microsoft Entra ID accounts"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > GitLab Issues Cloud > Custom setup > Customize user settings > Map identities"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-issues-cloud-deployment"
    api: null
    note: "Email, Login or Name, with an optional regular expression where direct mapping fails."
  - governs: "Which GitLab issues the Cloud connection indexes"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > GitLab Issues Cloud > Custom setup > Customize content settings > Query string"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-issues-cloud-deployment"
    api: null
    note: "Edits the default query string. The default content setting is a 365-day time-range filter."
  - governs: "Which users and groups see the connection's results during staged rollout"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connector > Staged Rollout > Edit"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout"
    api: null
    note: "AI administrator. Set first with the Rollout to limited audience toggle at creation. Up to 100 users and 15 Microsoft 365 groups; ending staging shows results to all users who have access."
confidence: "high"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-03-12T23:15:41"
changes:
  - date: "2026-12-05"
    note: "New briefing: GitLab Issues Cloud and Server connectors, their default access setting, licensing by connector type and six admin centre controls."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 93 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 126 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 130 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 130
  confirmed: 130
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "43a2da1c7d74d9efb5be02b20535a9d1"
---

## What's changing

Microsoft 365 Copilot gets two Microsoft-built connectors for GitLab issues: **GitLab Issues Cloud**, for issue data on GitLab.com, and **GitLab Issues Server**, for self-managed GitLab instances. Each indexes GitLab issues so they appear in Microsoft 365 Copilot responses and Microsoft Search, and developers can use either as a knowledge source in declarative agents built with Copilot Studio, Agent Builder in Microsoft 365 Copilot or the Microsoft 365 Agents Toolkit.

An AI administrator adds a connector from the **Gallery** tab under **Copilot > Connectors** in the Microsoft 365 admin center, giving the GitLab instance URL and a GitLab OAuth 2.0 client ID and client secret. The connector starts indexing as soon as the connection is created. The Cloud deployment page lists the defaults: data visible to **Only people with access to this data source**, a 365-day time-range filter, an incremental crawl every 15 minutes and a full crawl daily. The Server page gives the same access default, time-range filter and crawl intervals. The Server connector also needs GitLab version 17.7 or later and the Microsoft Graph connector agent, version 3.1.8.0 or later, installed on a server with access to GitLab.

The Cloud pages differ on what is indexed. The overview lists issue titles, descriptions and comments, labels, milestones, priorities, timestamps, authors, assignees, issue state, related merge requests and associated repositories; the deployment page's table of properties indexed by default lists title, description, labels, author and the created and updated timestamps.

The roadmap item's status is **Launched**, with a target date of **December CY2025**, for General Availability on the Web in Worldwide (Standard Multi-Tenant).

## Why it matters

GitLab issues are where engineering teams record defects, incidents and feature work, and they can hold details of unfixed security bugs, customer names and production outages. These connectors put that content into Copilot answers and Microsoft Search for anyone the connection lets see it. The default access setting keeps results to people with access in GitLab, so the real exposure decisions are whether to switch that to **Everyone**, how GitLab accounts are matched to Microsoft Entra ID accounts, and which projects the authentication account can reach.

If nobody acts, nothing happens: a connection exists only once an AI administrator creates it. For the Server connector, the decision also involves the GitLab administrators, because Microsoft's prerequisites ask for an account with administrative privileges and recommend relaxing several GitLab rate limits.

## Risk assessment

**Data exposure**
- Choosing **Everyone** under **Access permissions** makes indexed issues appear for all users; the default, **Only people with access to this data source**, keeps GitLab permissions.
- Permission trimming relies on matching GitLab identities to Microsoft Entra ID by email, login or name, with an optional regular expression. The prerequisites say users who access indexed data must have Microsoft Entra ID identities for permissions mapping; test the mapping before ending a staged rollout.
- The Cloud overview says banning users isn't supported as a permission rule (remove users from groups instead) and restricting group access by IP address isn't supported (use private groups instead). A GitLab ban or IP restriction should not be relied on to keep issues out of Copilot.
- Indexed data stays searchable when a connection is paused or fails, per the manage page; to stop indexing specific items, Microsoft says to delete the connection and recreate it with an exclusion filter.

**Security & identity**
- The connection authenticates with a GitLab OAuth client ID and client secret with the `read_api`, `read_repository` and `read_user` scopes. For self-managed GitLab, the authentication account needs administrative privileges for access control list (ACL) crawling. Treat that secret and account as privileged credentials.

**Autonomy & actions**
- No change: the connectors index issues for search, Copilot responses and agent knowledge.

**Change & support**
- For the Server connector, Microsoft recommends unchecking GitLab's authenticated API and web request rate limits and setting several API limits to 0; agree this with the GitLab owners, since it changes protections on the GitLab instance.
- Permanent crawl failures mark the connection **Failed** and raise a service health notification under **Issues**.

## Cost and licensing

Microsoft's [connector prerequisites page](https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites) says indexing of synced connector data incurs no extra cost for tenants with Microsoft 365 licences. By licence: any Microsoft 365 plan gives synced connector results in Microsoft Search; the Microsoft 365 Copilot add-on or Microsoft 365 E7 adds Copilot grounding and agents; a Copilot Studio licence or Microsoft 365 Copilot pay-as-you-go gives agents only, without Copilot grounding. With Microsoft 365 Copilot licences, connector grounding is included and no extra charges apply. For agent usage billing the page points to Copilot Studio's billing rates.

Indirect costs: the [GitLab Issues Server deployment page](https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-issues-server-deployment) needs a server running the Microsoft Graph connector agent, and time from GitLab administrators for the OAuth app and rate-limit changes. A price or meter specific to the GitLab Issues connectors is not yet published.

## Scope

- **Users**: people licensed for Microsoft Search or Copilot grounding as above; with staged rollout, up to 100 users and 15 Microsoft 365 groups.
- **Roles**: AI administrator in the Microsoft 365 admin center, per the prerequisites page. For self-managed GitLab, the authentication account needs administrative privileges for ACL crawling.
- **GitLab side**: GitLab.com (Cloud connector) or a self-managed instance at GitLab version 17.7 or later with the Microsoft Graph connector agent 3.1.8.0 or later (Server connector). The Cloud overview says access is limited to Reporter roles and higher, as Planner role support is deprecated.
- **Clouds**: Worldwide (Standard Multi-Tenant), per the roadmap record. The deployment pages also list a redirect URL for Microsoft 365 Government.
- **Platforms**: Web, per the roadmap record.

## Governance guidance

### Before rollout
- Decide with the GitLab owners which groups and projects the OAuth authentication account may read, since its access bounds what is indexed.
- Check that GitLab email, login or name values match Microsoft Entra ID user properties, and plan a regular expression where they do not.

### At rollout
- Keep **Access permissions** at **Only people with access to this data source** unless every user should see every indexed issue.
- Set **Map identities** under **Custom setup** to the attribute that matches your directory.
- Review the **Query string** for GitLab Issues Cloud to limit which issues are indexed.
- Turn on **Rollout to limited audience** with a pilot group before exposing results more widely.

### After rollout
- Test with pilot users that issues from private projects do not appear for people outside them before choosing **End Staging**.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a GitLab Issues Cloud connection is created for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">AI administrator role. Needs a GitLab OAuth client ID and secret with read_api, read_repository and read_user scopes. Indexing starts as soon as the connection is created.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › GitLab Issues Cloud › Create <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-issues-cloud-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a GitLab Issues Server connection is created for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">AI administrator role. Needs GitLab 17.7 or later and the Microsoft Graph connector agent 3.1.8.0 or later on a server with access to GitLab.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › GitLab Issues Server › Create <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-issues-server-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can see indexed GitLab issues in search and Copilot</strong><br><small>App</small><br><small class="controls__note">Only people with access to this data source (default) or Everyone. The Server deployment page documents the same two options.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › GitLab Issues Cloud › Custom setup › Customize user settings › Access permissions <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-issues-cloud-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>How GitLab users are matched to Microsoft Entra ID accounts</strong><br><small>App</small><br><small class="controls__note">Email, Login or Name, with an optional regular expression where direct mapping fails.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › GitLab Issues Cloud › Custom setup › Customize user settings › Map identities <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-issues-cloud-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which GitLab issues the Cloud connection indexes</strong><br><small>App</small><br><small class="controls__note">Edits the default query string. The default content setting is a 365-day time-range filter.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › GitLab Issues Cloud › Custom setup › Customize content settings › Query string <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-issues-cloud-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users and groups see the connection's results during staged rollout</strong><br><small>User</small><br><small class="controls__note">AI administrator. Set first with the Rollout to limited audience toggle at creation. Up to 100 users and 15 Microsoft 365 groups; ending staging shows results to all users who have access.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connector › Staged Rollout › Edit <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

All controls are in the Microsoft 365 admin center and need the AI administrator role. Access permissions, identity mapping and the query string are set under **Custom setup** when the connection is created; the GitLab Issues Server deployment page documents the same **Access permissions** and **Map identities** choices and a time-range **Content filter**. The manage page lists editing connection settings and deleting a connection as supported for connectors by Microsoft; deleting is the way to remove indexed issues. The **Copilot Visibility** toggle is documented for partner connectors. The Microsoft Graph connectors API (externalConnection) is documented for building custom connections, and Microsoft's page on it says you can only view and manage connections you created or were explicitly authorised to manage; Microsoft Learn documents no API for creating or configuring a GitLab Issues connection at the time of writing (December 2026).

## Open questions

- Does GitLab Issues Cloud index issue comments by default? The overview lists comments; the deployment page's default property table does not. Watch the GitLab Issues Cloud pages on Learn.
- Which GitLab role does the GitLab Issues Cloud authentication account need for permissions to be read correctly? The Server page asks for administrative privileges for ACL crawling on self-managed instances; the Cloud page asks only for access to the issues.
- Does the **Copilot Visibility** toggle, documented for partner connectors, apply to these Microsoft-built connections?
- Are the GitLab Issues connectors available in Microsoft 365 Government clouds? The deployment pages list a Government redirect URL, while the roadmap record lists Worldwide only.

<!-- rationale
risk: Medium. Once a connection is created, issue content is indexed straight away; the default limits results to people with access in GitLab, but that depends on identity mapping, and Microsoft lists GitLab permission rules the connector does not support.
cost: Low. Microsoft's prerequisites page says indexing synced connector data costs nothing extra with Microsoft 365 licences and Copilot grounding is included with Copilot licences; the Server connector also needs a server running the Microsoft Graph connector agent.
impact: Medium. Only tenants that create a GitLab Issues connection see a change; there, people with access to the issues find them in Copilot and Microsoft Search, and the AI administrator owns the connection.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table; What's changing / admin-path: Cloud creation is reached through Microsoft 365 admin center > Copilot > Connectors > Gallery > GitLab Issues Cloud > Create. | Found: choose Copilot > Connectors. Choose the Gallery tab. ... choose GitLab Issues Cloud. ... Roll out ... Choose Create to deploy the connection. | Fix: Set controls[0].ui.path and the matching table path to 'Copilot > Connectors > Gallery > GitLab Issues Cloud > Roll out > Create', including the documented Roll out heading at https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-issues-cloud-deployment. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-issues-cloud-deployment
- [supported, minor] controls[1].ui; Governance controls table; What's changing / admin-path: Server creation is reached through Microsoft 365 admin center > Copilot > Connectors > Gallery > GitLab Issues Server > Create. | Found: choose Copilot > Connectors. Choose the Gallery tab. ... choose GitLab Issues Server. ... Choose Graph Connector Agent: Select the Microsoft Graph connector agent ... Roll out ... Choose Create | Fix: Set controls[1].ui.path and the matching table path to 'Copilot > Connectors > Gallery > GitLab Issues Server > Choose Graph Connector Agent > agent > Roll out > Create'. The selected agent is the target resource, not a different wizard branch; the route is documented at https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-issues-server-deployment. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-issues-server-deployment
- [supported, minor] Open questions: Cloud authentication role; Why it matters; Governance guidance: Before rollout / role: The Cloud deployment page requires access to issues and their projects without naming a specific GitLab administrative role. | Found: Make sure that the authentication account has access to the issues (and their associated projects or repositories) that you want to index. | Fix: Append to the Cloud authentication-role open question: 'The general connector prerequisites require admin access to the external service for prebuilt synced connectors, while the GitLab Issues Cloud deployment page names access to issues and their associated projects or repositories without a specific GitLab role.' Both sources are already cited; the general requirement is at https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/gitlab-issues-cloud-deployment
-->
