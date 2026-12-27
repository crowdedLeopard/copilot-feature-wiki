---
title: "Microsoft 365 Copilot connectors: index Bitbucket pull requests and repository documentation"
slug: "m365-copilot-m365-copilot-query-bitbucket-pull-requests-with-copilot-connectors"
roadmapId: 515163
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Two Microsoft 365 Copilot connectors index Bitbucket Cloud pull requests and .md/.txt documentation for Copilot and Microsoft Search. Nothing is indexed until an admin creates a connection; review fit and access settings first."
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
  model: "included"
  notes: "Microsoft Search over synced connector data comes with any Microsoft 365 plan; Copilot grounding needs the Microsoft 365 Copilot add-on (or Microsoft 365 E7). Copilot Studio licences and Copilot pay-as-you-go give agents only. Source: Prerequisites for deploying connectors."
audiences: ["m365-admin","service-owner","security"]
tags: ["m365-copilot","copilot-connectors","copilot-search","declarative-agents","oversharing","bitbucket"]
sources:
  - title: "Microsoft 365 Roadmap item 515163"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=515163"
    kind: "roadmap"
  - title: "Bitbucket Pull Request connector overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/bitbucket-pull-request-overview"
    kind: "learn"
  - title: "Deploy the Bitbucket Pull Request connector"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/bitbucket-pull-request-deployment"
    kind: "learn"
  - title: "Bitbucket Knowledge connector overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/bitbucket-knowledge-overview"
    kind: "learn"
  - title: "Deploy the Bitbucket Knowledge connector"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/bitbucket-knowledge-deployment"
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
  - title: "externalConnection resource type"
    url: "https://learn.microsoft.com/graph/api/resources/externalconnectors-externalconnection?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["copilot-connectors","m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-gitlab-issues-c","oversharing","declarative-agents","m365-admin-center-usage-reports-m365-copilot-connectors"]
controls:
  - governs: "Whether indexed pull requests show only to people with Bitbucket access or to everyone"
    scope: "other"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > Bitbucket Pull Request > Custom setup > Access permissions"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/bitbucket-pull-request-deployment"
    api: null
    note: "Set per connection. Default is Only people with access to this data source; Everyone shows indexed data to all users."
  - governs: "Whether indexed Bitbucket documentation files show only to people with Bitbucket access or to everyone"
    scope: "other"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > Bitbucket Knowledge > Custom setup > Access permissions"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/bitbucket-knowledge-deployment"
    api: null
    note: "Set per connection. Default is Only people with access to this data source."
  - governs: "Which repositories or folders the Bitbucket Knowledge connector indexes"
    scope: "other"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > Bitbucket Knowledge > Custom setup > Query string"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/bitbucket-knowledge-deployment"
    api: null
    note: "Documented for the Bitbucket Knowledge connector; the Pull Request deployment page lists no query string."
  - governs: "Which users and groups see the connection's results during staged rollout"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connector > Staged Rollout > Edit"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout"
    api: null
    note: "Up to 100 users and 15 Microsoft 365 groups. AI administrator role."
  - governs: "Whether a connection's data appears in Copilot Search and Copilot Chat"
    scope: "other"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connection > Copilot Visibility"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector"
    api: null
    note: "Crawling continues while off; declarative agents not affected. Documented under partner data sources. Up to 30 minutes to propagate."
confidence: "high"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-02-11T00:15:04"
changes:
  - date: "2026-12-05"
    note: "New briefing: the Bitbucket Pull Request and Bitbucket Knowledge connectors, their licensing, access options and admin centre controls."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 90 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 106 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 104 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 104
  confirmed: 103
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "52f803e6b5ff4d582c7033ec8f556243"
---

## What's changing

Microsoft 365 Copilot can now answer from Bitbucket Cloud content through two Microsoft 365 Copilot connectors that an administrator adds from the connector gallery in the Microsoft 365 admin center.

- **Bitbucket Pull Request** indexes pull request titles, descriptions, discussions and metadata, so Copilot, Copilot Search and Microsoft Search can find pull requests and summarise them with links back to the source. Learn states it indexes pull requests only, not source code files, wikis or documentation files, and indexes CI/CD pipelines no further than their status.
- **Bitbucket Knowledge** indexes Markdown (.md) and text (.txt) files from repositories, such as runbooks, onboarding guides and architecture notes. A query string can narrow it to particular repositories or folders.

Both are synced connectors: they copy content into the Microsoft 365 index on a schedule (incremental crawl every 15 minutes and full crawl daily by default) and start indexing as soon as the admin chooses **Create**. Learn states that on-premises Bitbucket instances are not supported by either. Developers can also add either connector as a knowledge source in declarative agents built with Copilot Studio, Agent Builder or the Microsoft 365 Agents Toolkit.

The roadmap item (515163) is **Launched**, General Availability, with a target of January CY2026, for Worldwide (Standard Multi-Tenant) on the web. The roadmap describes "knowledge base content and pull requests"; Learn documents these as the two separate connectors above.

## Why it matters

Pull request discussions often carry design decisions and incident context that were written for the engineering team. These connectors put that text into Copilot answers for anyone the connection allows. By default results are limited to people with access in Bitbucket, but that depends on mapping Bitbucket identities to Microsoft Entra ID by full name, public name or a regex, because of Bitbucket API limitations. Learn warns that people miss results when identities do not align, and the **Everyone** option makes indexed content visible to all users.

Nothing is indexed until an admin creates a connection, supplies a Bitbucket OAuth consumer and authorises it. The decision is whether to offer it, which workspace and account to index under, and who sees the results first.

## Risk assessment

**Data exposure**
- The connectors copy pull request text and .md/.txt files into the Microsoft 365 index; the **Everyone** access option shows indexed content to all users. Keep the default **Only people with access to this data source** unless the content is meant for the whole organisation.
- The Bitbucket account used for OAuth must have access to the repositories and pull requests to be indexed, so plan its access as the outer limit of what you intend to index. For Bitbucket Knowledge, the query string narrows repositories and folders.
- The **Copilot Visibility** toggle removes a connection from Copilot Search and Copilot Chat results while it keeps crawling, but Learn says the change is made without affecting declarative agents and their data.

**Security & identity**
- Permission trimming relies on mapping Bitbucket users to Microsoft Entra ID by full name, public name or regex. Learn states that if identities do not align, users might not see expected results; check that each tester's results match their Bitbucket access during staged rollout.
- The connection authenticates with a Bitbucket OAuth consumer key and secret given Account, Repositories and Pull requests permissions. Learn recommends separate user accounts per connection because Bitbucket rate limits are calculated per user.

**Autonomy & actions**
- The Learn pages describe indexing and retrieval only; they document no action that writes back to Bitbucket.

**Change & support**
- Expect questions about missing results: the **LastModifiedBy** field can be blank until Git changes are mapped to a Bitbucket account, and identity mismatches hide results. Permanent crawl failures mark the connection **Failed** and post to the service health dashboard.

## Cost and licensing

**Licence.** The Prerequisites for deploying connectors page sets out which licence unlocks which surface for synced connectors: any Microsoft 365 plan gives Microsoft Search; Copilot grounding and agents need the Microsoft 365 Copilot add-on or Microsoft 365 E7; a Copilot Studio licence or Microsoft 365 Copilot pay-as-you-go gives agents only, with no Copilot grounding. The same page states that indexing synced connector data incurs no extra cost for tenants with Microsoft 365 licences, and that with Microsoft 365 Copilot licences connector grounding in Copilot is included and no extra charges apply. The Bitbucket pages publish nothing further on licensing.

**Meter.** For usage billing rates the prerequisites page points to Copilot Studio's Billing rates and management page; a rate specific to these connectors is not published.

**Indirect costs.** Admin time to create the Bitbucket OAuth consumer and map identities, and possibly separate Bitbucket user accounts per connection, which Learn recommends because of rate limits.

## Scope

- **Who configures it:** the Prerequisites for deploying connectors page requires the AI administrator role to configure and deploy Copilot connectors, and staged rollout also needs it; the Bitbucket deployment pages list "You're a Microsoft 365 admin". On the Bitbucket side, someone must create an OAuth consumer from the workspace's **Workspace settings**.
- **Who sees results:** users with Microsoft Entra ID identities mapped to Bitbucket users, subject to the access permissions option and any staged rollout; Copilot grounding needs the Microsoft 365 Copilot add-on or Microsoft 365 E7.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant). The deployment pages also give a redirect URL for Microsoft 365 Government; the record does not list Government clouds.
- **Platforms:** web, per the record.
- **Out of scope:** on-premises or self-hosted Bitbucket; source code files and wikis (Pull Request connector); file types other than .md and .txt (Knowledge connector).

## Governance guidance

### Before rollout
- Decide whether pull requests, repository documentation or both should reach Copilot, and which Bitbucket workspace each connection indexes.
- Create a separate Bitbucket account per connection with access only to the repositories you intend to index, and have the Bitbucket workspace admin create the OAuth consumer with Account, Repositories and Pull requests permissions.
- Choose the identity mapping (full name, public name or regex) and confirm it resolves your Bitbucket users to the right Microsoft Entra ID accounts.
- Set the Bitbucket Knowledge query string to the documentation folders you want indexed, such as /docs or /runbooks.

### At rollout
- Create each connection with **Custom setup** and keep **Access permissions** at **Only people with access to this data source**.
- Turn on **Rollout to limited audience** for a pilot group (up to 100 users and 15 Microsoft 365 groups) of engineers with known Bitbucket access.
- Ask pilot users to compare results against their Bitbucket access before you end staging.

### After rollout
- Monitor the connection state on **Your Connections** and subscribe to service health email for **Issues in your environment that require action**.
- Use **Copilot Visibility** to take a connection out of Copilot Search and Copilot Chat if unexpected content surfaces, remembering declarative agents are not affected.
- Tell agent builders which Bitbucket connections exist before they add them as knowledge sources.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether indexed pull requests show only to people with Bitbucket access or to everyone</strong><br><small class="controls__note">Set per connection. Default is Only people with access to this data source; Everyone shows indexed data to all users.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Bitbucket Pull Request › Custom setup › Access permissions <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/bitbucket-pull-request-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether indexed Bitbucket documentation files show only to people with Bitbucket access or to everyone</strong><br><small class="controls__note">Set per connection. Default is Only people with access to this data source.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Bitbucket Knowledge › Custom setup › Access permissions <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/bitbucket-knowledge-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which repositories or folders the Bitbucket Knowledge connector indexes</strong><br><small class="controls__note">Documented for the Bitbucket Knowledge connector; the Pull Request deployment page lists no query string.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Bitbucket Knowledge › Custom setup › Query string <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/bitbucket-knowledge-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users and groups see the connection's results during staged rollout</strong><br><small>Group</small><br><small class="controls__note">Up to 100 users and 15 Microsoft 365 groups. AI administrator role.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connector › Staged Rollout › Edit <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a connection's data appears in Copilot Search and Copilot Chat</strong><br><small class="controls__note">Crawling continues while off; declarative agents not affected. Documented under partner data sources. Up to 30 minutes to propagate.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connection › Copilot Visibility <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The connector pages require the AI administrator role to manage connections and use staged rollout. The access permissions option and identity mapping are set per connection; staged rollout limits who sees results in Search and Copilot experiences, and when staging ends the results appear to all users in the organisation who have access. Copilot Visibility stops results appearing in Copilot Search and Copilot Chat while the connection keeps crawling, without affecting declarative agents; allow up to 30 minutes for a change to propagate. Learn documents that toggle under "Manage visibility of partner data sources in Copilot", and the Bitbucket pages do not mention it, so confirm it appears on your Bitbucket connections. To stop indexing items you no longer want, Learn says to delete the connection and create a new one that excludes them. Microsoft Learn documents no Microsoft Graph property for staged rollout, Copilot visibility, the access permissions option or the Knowledge query string at the time of writing (December 2026).

## Open questions

- Does the **Copilot Visibility** toggle, documented for partner data sources, appear on Bitbucket Pull Request and Bitbucket Knowledge connections? Watch the Manage connector connections page.
- How can an organisation whose Bitbucket public names are not email-like confirm that a regex mapping resolves every user to the right Microsoft Entra ID account? Watch the Bitbucket deployment and troubleshooting pages.
- Will either connector support self-hosted Bitbucket? Watch the roadmap and the connector overview pages.
- Will Government clouds be listed for these connectors, given the deployment pages already give a Government redirect URL? Watch the roadmap record and Message center.

<!-- rationale
risk: Medium. Pull request discussions and repository documentation are copied into the Microsoft 365 index; permissions follow Bitbucket by default, but an Everyone option and name-based identity mapping need deliberate configuration.
cost: Low. Microsoft states indexing synced connector data incurs no extra cost for tenants with Microsoft 365 licences, and Copilot grounding is included with Microsoft 365 Copilot licences; the cost is set-up and Bitbucket account time.
impact: Medium. Once an admin creates a connection, engineering, release, product and security staff with Bitbucket access see pull requests and documentation in Copilot and search results.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance controls: management role / role: The connection-management documentation requires an AI administrator to manage connectors. | Found: To access and manage your Microsoft 365 Copilot connectors, you must be an AI administrator for your organization. | Fix: Replace the management-role sentence with 'Manage connector connections requires the AI administrator role; Create, update, and delete connections in Microsoft Graph also says a search admin can view and manage all tenant connections.' Add https://learn.microsoft.com/graph/connecting-external-content-manage-connections to sources. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector
- [supported, minor] Scope: Workspace settings; Governance guidance: Before rollout / admin-path: A Bitbucket OAuth consumer is created through the workspace's Workspace settings. | Found: Go to your workspace page on Bitbucket. 2. Choose the gear icon on the top right and select **Workspace settings**. 3. Under **Workflows**, select **OAuth consumers**. 4. Choose **Add consumer** | Fix: Replace the Scope sentence with 'On the Bitbucket side, create an OAuth consumer through the workspace page > Workspace settings > Workflows > OAuth consumers > Add consumer.' Retain https://learn.microsoft.com/microsoft-365/copilot/connectors/bitbucket-knowledge-deployment. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/bitbucket-knowledge-deployment
- [supported, minor] controls[0].ui; Governance controls table; Governance guidance: At rollout / admin-path: Pull Request access permissions are at Microsoft 365 admin center > Copilot > Connectors > Gallery > Bitbucket Pull Request > Custom setup > Access permissions. | Found: choose **Copilot** > **Connectors**. ... Choose the **Gallery** tab. ... choose **Bitbucket Pull Request**. ... choose **Custom setup**. ... Customize user settings ... Access permissions | Fix: Set controls[0].ui.path and its rendered path to 'Copilot > Connectors > Gallery > Bitbucket Pull Request > Custom setup > Customize user settings > Access permissions'. Retain the existing docs URL; the omitted element is a section heading. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/bitbucket-pull-request-deployment
- [supported, minor] controls[1].ui; Governance controls table; Governance guidance: At rollout / admin-path: Knowledge access permissions are at Microsoft 365 admin center > Copilot > Connectors > Gallery > Bitbucket Knowledge > Custom setup > Access permissions. | Found: choose **Copilot** > **Connectors**. ... Choose the **Gallery** tab. ... choose **Bitbucket Knowledge**. ... choose **Custom setup**. ... Customize user settings ... Access permissions | Fix: Set controls[1].ui.path and its rendered path to 'Copilot > Connectors > Gallery > Bitbucket Knowledge > Custom setup > Customize user settings > Access permissions'. Retain the existing docs URL; the omitted element is a section heading. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/bitbucket-knowledge-deployment
- [supported, minor] controls[2].ui; Governance controls table; Governance guidance: Before rollout / admin-path: Knowledge repository and folder scoping is at Microsoft 365 admin center > Copilot > Connectors > Gallery > Bitbucket Knowledge > Custom setup > Query string. | Found: choose **Copilot** > **Connectors**. ... Choose the **Gallery** tab. ... choose **Bitbucket Knowledge**. ... choose **Custom setup**. ... Customize content settings ... Query string | Fix: Set controls[2].ui.path and its rendered path to 'Copilot > Connectors > Gallery > Bitbucket Knowledge > Custom setup > Customize content settings > Query string'. Retain the existing docs URL; the omitted element is a section heading. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/bitbucket-knowledge-deployment
- [supported, minor] Governance guidance: After rollout / admin-path: Connector service health email subscriptions use Issues in your environment that require action. | Found: Go to the customize section on service health and open the email tab. 2. Check the box for **Issues in your environment that require action**. 3. In **Include these services**, select Microsoft 365 suite. | Fix: Remove the service-health subscription directive as specified by the checklist consistency finding. If retained, replace it with 'Subscribe to service health email through the service health customize section > email tab > Issues in your environment that require action, and select Microsoft 365 suite under Include these services.' | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector
- [contradicted, minor] Governance guidance versus Governance controls table / consistency: The checklist directs administrators to configure or check identity mapping, OAuth permissions, connection state and service health subscriptions without corresponding control rows. | Found: Choose the identity mapping ... create the OAuth consumer with Account, Repositories and Pull requests permissions ... Monitor the connection state ... subscribe to service health email. The table covers access permissions, query string, staged rollout and Copilot Visibility. | Fix: Remove the checklist directives to configure or check identity mapping and OAuth consumer permissions, and remove its connection-state monitoring and service-health subscription directive. Keep verified explanatory statements elsewhere; do not add control rows.
-->
