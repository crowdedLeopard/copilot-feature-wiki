---
title: "Microsoft 365 Copilot: Zendesk Help Center connector for support articles and FAQs"
slug: "m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-zendesk-help-ce"
roadmapId: 513279
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "A Microsoft-built connector indexes published Zendesk Help Center articles so Copilot, Microsoft Search and agents can find them. Nothing is indexed until an AI administrator deploys it; who sees articles is set at creation."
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
  notes: "Any Microsoft 365 plan covers synced connector results in Microsoft Search; Copilot grounding and agents need the Microsoft 365 Copilot add-on or Microsoft 365 E7; Copilot Studio licences and Microsoft 365 Copilot pay-as-you-go cover agents only, with no Copilot grounding."
audiences: ["m365-admin","service-owner","security"]
tags: ["m365-copilot","copilot-connectors","m365-admin-center","oversharing","declarative-agents","copilot-search"]
sources:
  - title: "Microsoft 365 Roadmap 513279"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=513279"
    kind: "roadmap"
  - title: "Zendesk Help Center connector overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/zendesk-help-center-overview"
    kind: "learn"
  - title: "Deploy the Zendesk Help Center connector"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/zendesk-help-center-deployment"
    kind: "learn"
  - title: "Prerequisites for deploying connectors"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites"
    kind: "learn"
  - title: "Manage access permissions for connectors"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-access-permissions"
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
  - title: "externalConnection resource type"
    url: "https://learn.microsoft.com/graph/api/resources/externalconnectors-externalconnection?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["copilot-connectors","m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-zendesk-tickets","oversharing","declarative-agents"]
controls:
  - governs: "Whether a Zendesk Help Center connection is created and starts indexing"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > Zendesk Help Center > Create"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/zendesk-help-center-deployment"
    api: null
    note: "Requires the AI administrator role. Indexing starts as soon as the connection is created."
  - governs: "Who sees indexed articles: everyone or only people with access in Zendesk"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > Zendesk Help Center > Custom setup > Users > Access permissions"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/zendesk-help-center-deployment"
    api: null
    note: "Default is Only people with access to content in data source. Updating it after creation is not currently supported; delete and recreate."
  - governs: "How Zendesk identities are matched to Microsoft Entra users"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > Zendesk Help Center > Custom setup > Users > Mapping identities"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/zendesk-help-center-deployment"
    api: null
    note: "Default matches Zendesk user email to Entra UPN or email; a custom mapping formula is available."
  - governs: "Which Help Center properties are indexed and how they can be searched"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > Zendesk Help Center > Custom setup > Content > Manage properties"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/zendesk-help-center-deployment"
    api: null
    note: "Defaults include Authors and UserSegmentId."
  - governs: "Which users and groups see the connection's results during staged rollout"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connector > Staged Rollout > Edit"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout"
    api: null
    note: "Up to 100 users and 15 Microsoft 365 groups. Set at creation with Rollout to limited audience. AI administrator role required."
confidence: "high"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-03-12T23:15:41"
changes:
  - date: "2026-12-05"
    note: "New briefing: the Zendesk Help Center connector, its access and identity-mapping defaults, licensing by experience and admin centre controls."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 75 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-05"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 75
  confirmed: 71
  unconfirmed: 2
  contradicted: 2
  attempts: 1
  hash: "46cb175b2d8e91d8ac6bb04fc2fb8944"
---

## What's changing

Microsoft has a prebuilt Zendesk Help Center connector that indexes published articles from Zendesk Help Center (also known as Zendesk Guide) into Microsoft 365, so users can find them in Microsoft 365 Copilot and Microsoft Search. The roadmap item describes it as connecting Microsoft 365 Copilot with Zendesk Help Center "to retrieve support articles and FAQs".

According to Microsoft Learn, the connector indexes the article body, title, author, category, labels, dates and URLs. Community posts and topics are not indexed, and file attachments within articles are not supported. It runs an incremental crawl every 15 minutes and a full crawl every day by default. Makers can also use it as a knowledge source in declarative agents built with Copilot Studio, Agent Builder in Microsoft 365 Copilot or the Microsoft 365 Agents Toolkit. Each connection covers one Zendesk subdomain, so an account with several brands needs one connection per brand subdomain.

An AI administrator deploys the connector from the connector gallery in the Microsoft 365 admin center, and it starts indexing as soon as the connection is created. The roadmap record lists the item as Launched (December CY2025), for General Availability on the web in the Worldwide cloud.

## Why it matters

This puts a support knowledge base inside the Microsoft 365 index, where Copilot can quote it to staff. Help Center content is often meant for customers, but it can include articles a Zendesk administrator has restricted to some users; the connector's access setting decides whether those restrictions carry over. The default shows articles only to people with access in Zendesk, matched to Microsoft Entra accounts by email address. Choosing **Everyone** puts every indexed article in every user's results, and Microsoft does not currently support changing that choice after the connection is created.

If nobody acts, nothing is indexed: the connector does nothing until an AI administrator creates a connection. When a support or service team asks for it, expect to need a Zendesk administrator to create an OAuth client and a Zendesk service account, which is a standing credential with read access to the Help Center.

## Risk assessment

**Data exposure**
- The **Access permissions** setting offers **Everyone** or **Only people with access to this data source**. Everyone shows indexed articles to all users; the default is the narrower option. Pick it deliberately, because updating access permissions after creation is not supported: the fix is to delete and recreate the connection.
- The default identity mapping matches Zendesk user email addresses to the UPN or email in Microsoft Entra ID. Where they differ, plan a custom mapping formula before creating the connection, or people may not see articles they are entitled to.
- Default indexed properties include **Authors** and **UserSegmentId**. Remove properties you do not want in the index under **Manage properties** before creating the connection.

**Security & identity**
- The crawl uses a Zendesk OAuth client and a Zendesk account credential. Microsoft asks for a service account with read permissions holding the Admin, Agent or Light agent role. Treat the client secret and account as owned credentials.
- Configuring connectors requires the AI administrator role in Microsoft 365.

**Autonomy & actions**
- No change: Learn lists indexing, natural language queries and semantic search as the connector's capabilities; none of them changes content in Zendesk.

**Change & support**
- Users may start asking Copilot product and policy questions that Zendesk articles answer. Expect questions about stale answers between crawls and about articles that are missing because they are community posts or attachments.

## Cost and licensing

The [connector prerequisites page](https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites) sets out which licence unlocks which experience for synced connectors such as this one:

- **Microsoft 365 (any plan):** results in Microsoft Search only.
- **Microsoft 365 plus the Microsoft 365 Copilot add-on, or Microsoft 365 E7:** Microsoft Search, Copilot grounding and agents.
- **Microsoft 365 plus a Copilot Studio licence, or Microsoft 365 Copilot pay-as-you-go:** Microsoft Search and agents only, with no Copilot grounding.

The same page says indexing of synced connector data incurs no extra cost for tenants with Microsoft 365 licences, that connector grounding is included with Microsoft 365 Copilot licences with no extra charges, and that semantic search requires at least one Microsoft 365 Copilot licence in the tenant. For agents billed by usage, it points to Copilot Studio's [billing rates and management](https://learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management) page.

Indirect costs are set-up time in both Microsoft 365 and Zendesk, and a Zendesk account with the Admin, Agent or Light agent role for the crawl. Microsoft publishes no charge specific to this connector.

## Scope

- **Who configures it:** an AI administrator in the Microsoft 365 admin center, with a Zendesk administrator creating the OAuth client.
- **Who sees results:** users with access in Zendesk by default, or everyone if the administrator chooses so; staged rollout can narrow this to up to 100 users and 15 Microsoft 365 groups.
- **Licences:** as in Cost and licensing; Copilot grounding needs the Microsoft 365 Copilot add-on or Microsoft 365 E7.
- **Content:** published Help Center articles from one subdomain per connection; not community posts, topics or attachments.
- **Clouds and platforms:** the roadmap record lists Worldwide (Standard Multi-Tenant) and Web.

## Governance guidance

### Before rollout
- Agree with the Zendesk owner which brand subdomain to connect; each connection supports one subdomain.
- Ask a Zendesk administrator to create the OAuth client and a service account with the Admin, Agent or Light agent role, and record who owns the client secret.
- Check that Zendesk user email addresses match users' UPN or email in Microsoft Entra ID, or prepare a custom mapping formula.
- Confirm which pilot users hold the Microsoft 365 Copilot add-on or Microsoft 365 E7, since other licences show results in Microsoft Search only.

### At rollout
- Choose **Custom setup** and keep **Access permissions** at **Only people with access to this data source** unless every article is meant for all staff.
- Remove properties you do not want indexed under **Manage properties** before choosing **Create**.
- Turn on **Rollout to limited audience** and name a pilot group.

### After rollout
- Open the connection on **Your Connections** and check that **Permissions** shows the choice you intended; if not, delete and recreate the connection.
- Test with a pilot user who should not see a restricted article that results leave it out before ending staged rollout.
- Watch the **Connection state** column for **Failed**; permanent crawl failures also appear on the service health dashboard under **Issues**.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a Zendesk Help Center connection is created and starts indexing</strong><br><small>Tenant</small><br><small class="controls__note">Requires the AI administrator role. Indexing starts as soon as the connection is created.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Zendesk Help Center › Create <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/zendesk-help-center-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who sees indexed articles: everyone or only people with access in Zendesk</strong><br><small>App</small><br><small class="controls__note">Default is Only people with access to content in data source. Updating it after creation is not currently supported; delete and recreate.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Zendesk Help Center › Custom setup › Users › Access permissions <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/zendesk-help-center-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>How Zendesk identities are matched to Microsoft Entra users</strong><br><small>App</small><br><small class="controls__note">Default matches Zendesk user email to Entra UPN or email; a custom mapping formula is available.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Zendesk Help Center › Custom setup › Users › Mapping identities <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/zendesk-help-center-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which Help Center properties are indexed and how they can be searched</strong><br><small>App</small><br><small class="controls__note">Defaults include Authors and UserSegmentId.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › Zendesk Help Center › Custom setup › Content › Manage properties <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/zendesk-help-center-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users and groups see the connection's results during staged rollout</strong><br><small>Group</small><br><small class="controls__note">Up to 100 users and 15 Microsoft 365 groups. Set at creation with Rollout to limited audience. AI administrator role required.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connector › Staged Rollout › Edit <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

All these settings sit in the Microsoft 365 admin center and need the AI administrator role. Access permissions, identity mapping and properties are chosen when the connection is created; Microsoft does not support updating access permissions afterwards, and the [access permissions page](https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-access-permissions) says to delete the connection from its pane and recreate it through **Custom setup**. Ending staged rollout shows results to everyone in the organisation who has access.

Microsoft documents a **Copilot Visibility** toggle on **Your Connections** for partner connectors; whether it applies to this Microsoft-built connection is not stated. The Copilot connectors API in Microsoft Graph is documented for building custom connectors; Microsoft Learn documents no API for deploying or configuring this Microsoft-built connector at the time of writing (December 2026).

## Open questions

- How do Zendesk user segments and articles restricted to signed-in users or agents translate into who can see an article in Copilot? Learn lists **UserSegmentId** as an indexed property without describing its effect; watch the connector's Learn pages.
- Does the **Copilot Visibility** toggle, which Learn describes for partner connectors, apply to this Microsoft-built connection? Check the connection pane after deployment.
- Will Microsoft document a way to change a connection's access permissions without deleting it, or to script the connector's deployment? Watch the manage access permissions page.

<!-- rationale
risk: Low. Nothing is indexed until an AI administrator creates a connection, and the default shows articles only to people with access in Zendesk. Choosing Everyone, or a wrong identity mapping, is what would widen access.
cost: Low. Microsoft says indexing synced connector data incurs no extra cost for tenants with Microsoft 365 licences; Copilot grounding needs the Microsoft 365 Copilot add-on or Microsoft 365 E7. The real cost is admin and Zendesk set-up time.
impact: Low. Only tenants that deploy the connector see a change, and staged rollout can limit it to a pilot group; users then find help articles in Copilot and Microsoft Search.
-->

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: None of the connector's capabilities changes content in Zendesk. | Found: Searched: "Zendesk Help Center" connector "write" read only; Zendesk Help Center connector UserSegmentId signed in users agents permissions write update articles. Opened Zendesk overview, deployment and troubleshooting; indexing/search is described, but no explicit no-write guarantee. | Fix: Replace the autonomy bullet with: "Learn lists indexing, natural language queries and semantic search as the connector's capabilities." Remove the unsupported "No change" framing and the clause claiming none changes Zendesk content.
- [contradicted, blocker] Governance guidance: Before rollout / licensing: Licences other than the Microsoft 365 Copilot add-on or Microsoft 365 E7 show results in Microsoft Search only. | Found: Microsoft 365 + Copilot Studio license | ✅ | Agents only (no Copilot grounding) | ❌; Microsoft 365 Copilot pay-as-you-go | ✅ | Agents only (no Copilot grounding) | ❌ | Fix: Replace the final Before rollout bullet with: "Confirm which pilot users hold the Microsoft 365 Copilot add-on or Microsoft 365 E7 if the pilot needs Copilot grounding." This agrees with the licensing matrix at https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites without excluding the documented agent-only alternatives. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] summary; What's changing / behaviour: Zendesk Help Center is a prebuilt Microsoft-published connector deployed through the Microsoft 365 admin center. | Found: The articles in this section provide information about how to deploy connectors published by Microsoft in the Microsoft 365 admin center. | Fix: Add https://learn.microsoft.com/microsoft-365/copilot/connectors/prebuilt-connectors-overview to sources for the Microsoft-built prebuilt-connector classification; the prerequisites page links to this Microsoft-built deployment section. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/prebuilt-connectors-overview
- [supported, minor] controls[1].ui / admin-path: Access permissions is at Copilot > Connectors > Gallery > Zendesk Help Center > Custom setup > Users > Access permissions. | Found: On the connector page in the admin center, select Custom setup. This option includes three tabs: Users, Content, Sync. On the Users tab, under Access Permissions, choose whether indexed data is visible to: | Fix: Add https://learn.microsoft.com/microsoft-365/copilot/connectors/deployment-overview to sources: it explicitly documents the Users tab that completes the path given by the cited Zendesk deployment page. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/deployment-overview
- [supported, minor] controls[2].ui / admin-path: Mapping identities is at Copilot > Connectors > Gallery > Zendesk Help Center > Custom setup > Users > Mapping identities. | Found: To customize settings, on the connector page in the admin center, choose Custom setup. Customize user settings. Mapping identities. | Fix: Add https://learn.microsoft.com/microsoft-365/copilot/connectors/deployment-overview to sources for the Users tab. Keep the connector-specific Mapping identities label, which the cited Zendesk deployment page gives. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/zendesk-help-center-deployment
- [supported, minor] controls[3].ui / admin-path: Manage properties is at Copilot > Connectors > Gallery > Zendesk Help Center > Custom setup > Content > Manage properties. | Found: On the connector page in the admin center, select Custom setup. This option includes three tabs: Users, Content, Sync. On the Content tab, under Manage properties, you can: | Fix: Add https://learn.microsoft.com/microsoft-365/copilot/connectors/deployment-overview to sources: it explicitly documents the Content tab that completes the path given by the cited Zendesk deployment page. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/deployment-overview
- [unsupported, minor] rationale: risk / behaviour: A wrong identity mapping widens access to Zendesk Help Center content. | Found: Searched: "Zendesk Help Center" "identity mapping" permissions incorrect. Opened Zendesk overview, deployment and troubleshooting; they document email matching but not this outcome. The search's oversharing warning concerns the separate Zendesk Ticket connector. | Fix: Replace the last sentence of the risk rationale with: "Choosing Everyone is what would widen access." Do not carry the Zendesk Ticket connector's incorrect-mapping warning over to Help Center.
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The checklist asks readers to inspect Permissions and monitor Connection state, but those monitoring controls have no table rows. | Found: After rollout: "check that Permissions shows the choice you intended" and "Watch the Connection state column for Failed". The five table rows cover creation, access setup, identity mapping, indexed properties and staged rollout, not these monitoring controls. | Fix: The After rollout Permissions inspection and Connection state monitoring steps have no corresponding monitoring rows in the controls table. Do not add rows as part of this correction; the documented checklist instructions themselves can remain.
-->
