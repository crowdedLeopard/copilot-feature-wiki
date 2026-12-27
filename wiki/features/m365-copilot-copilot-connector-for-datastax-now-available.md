---
title: "Microsoft 365 Copilot: DataStax Astra DB connector for indexing database records"
slug: "m365-copilot-copilot-connector-for-datastax-now-available"
roadmapId: 515168
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "A Copilot connector, in preview on Learn, indexes DataStax Astra DB records for Microsoft 365 Copilot and Microsoft Search. Nothing reaches users until an admin creates the connection; decide who can see records first."
status: "in-development"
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
  notes: "Learn's connector prerequisites page says indexing of synced connector data incurs no extra cost for tenants with Microsoft 365 licences; Copilot grounding needs the Microsoft 365 Copilot add-on or Microsoft 365 E7. No price specific to the DataStax connector is published."
audiences: ["m365-admin","security","service-owner"]
tags: ["copilot-connectors","m365-copilot","copilot-search","m365-admin-center","oversharing","declarative-agents"]
sources:
  - title: "Microsoft 365 Roadmap 515168"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=515168"
    kind: "roadmap"
  - title: "DataStax connector overview (preview)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/datastax-overview"
    kind: "learn"
  - title: "Deploy the DataStax connector (preview)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/datastax-deployment"
    kind: "learn"
  - title: "Troubleshoot issues with the DataStax connector (preview)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/datastax-troubleshooting"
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
  - title: "externalConnection resource type"
    url: "https://learn.microsoft.com/graph/api/resources/externalconnectors-externalconnection?view=graph-rest-beta"
    kind: "learn"
  - title: "Whether the DataStax connection and its indexed data are kept (delete) (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-delete"
    kind: "learn"
videos: []
related: ["copilot-connectors","oversharing","declarative-agents","m365-copilot-copilot-extensibility-customers-can-connect-m365-copilot-with-egnyte-to-colla","m365-admin-center-usage-reports-m365-copilot-connectors"]
controls:
  - governs: "Who can see indexed DataStax records (set when the connection is created)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > DataStax > Custom setup > Customize user settings > Access permissions"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/datastax-deployment"
    api: null
    note: "Everyone, or Only people with access to this data source (default). Updating after creation isn't currently supported; delete and recreate."
  - governs: "Which users and groups see DataStax results during a staged rollout"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connection > Staged Rollout > Edit"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout"
    api: null
    note: "AI administrator. Up to 100 users and 15 Microsoft 365 groups. Applies to Search and Copilot experiences."
  - governs: "Whether the DataStax connection and its indexed data are kept (delete)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connection > Delete"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-access-permissions"
    api:
      kind: "graph"
      call: "DELETE /v1.0/external/connections/{connectionsId}"
      docs: "https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-delete"
    note: "Deletes an externalConnection object. Least-privileged permission: ExternalConnection.ReadWrite.OwnedBy."
confidence: "high"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2025-10-24T22:00:49"
changes:
  - date: "2026-12-02"
    note: "First briefing for this roadmap item: Learn documents the DataStax connector in preview, with its deployment defaults, licensing context and admin controls."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 84 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 93 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 91 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 91
  confirmed: 90
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "13ba447c259e03b63da0ac4e2ea2fbf1"
---

## What's changing

Microsoft plans a Copilot connector for DataStax: the roadmap item states that customers can connect Microsoft 365 Copilot to DataStax with Copilot connectors to query insights from distributed databases.

Microsoft Learn documents the connector as a preview. Per the [overview](https://learn.microsoft.com/microsoft-365/copilot/connectors/datastax-overview), it "integrates DataStax Astra DB collections into Microsoft 365, enabling Copilot, Copilot Search, and Microsoft Search to surface database records". It indexes collection metadata, records and record metadata. The overview lists its limits: it supports Astra DB only and not on-premises DataStax instances, runs full crawls only, does not index Langflow workflows or components, and does not support search verticals. Developers can also use it as a knowledge source in declarative agents built with Copilot Studio, Agent Builder in Microsoft 365 Copilot or the Microsoft 365 Agents Toolkit.

An admin adds the connection from the **Gallery** tab under **Copilot** > **Connectors** in the Microsoft 365 admin center, authenticating with a DataStax application token. Per the [deployment guide](https://learn.microsoft.com/microsoft-365/copilot/connectors/datastax-deployment), "The DataStax connector starts indexing content right away" after **Create**. The defaults are: users, only people with access to the content in the data source; content, all database collections and records; sync, a full crawl every day. While the connector is in preview, Learn says to enable the Targeted release option for the admin account to access it.

The roadmap record lists the status as In development, a target of January CY2026, the Worldwide (Standard Multi-Tenant) cloud, the Web platform and General Availability as the release phase. Learn's pages mark the connector as preview at the time of writing (December 2026), so the record and Learn differ on its stage.

## Why it matters

The connector copies records from an Astra DB database into the Microsoft 365 index, where Copilot and Microsoft Search can return them. The service owner's decision is which collections go in and who can see them, and the access choice is made once: Learn says updating access permissions after a connection is created isn't currently supported, so a wrong choice means deleting and recreating the connection.

Nothing reaches users until an administrator creates the connection in the Gallery, so a tenant that does not use DataStax has nothing to do. For one that does, the default content setting is all database collections and records, and the deployment guide asks for a token role that reaches every collection to be indexed. Treat the token's role in Astra DB as the content boundary and settle it before the first crawl.

## Risk assessment

**Data exposure**

- The default content setting is all database collections and records, and record content is indexed into Microsoft 365. Choosing **Everyone** makes indexed data appear in search results for all users; the manage-access page warns that granting access to **Everyone** can lead to oversharing of sensitive content. The access permission is set at creation (first row of the table).
- With **Only people with access to this data source**, visibility rests on identity mapping: Learn says it is automatic where DataStax user emails match Microsoft Entra ID user principal names (UPNs), and otherwise admins provide a mapping rule. A wrong rule changes who sees records.
- Synced connectors index content into the Microsoft 365 substrate on a recurring schedule, so records are held in Microsoft 365 as well as in Astra DB.

**Security & identity**

- The connector authenticates with a **DataStax Application Token**. Learn recommends the **Read Only User** role, says the token is shown only once and must be stored securely, and the troubleshooting page says to generate a new token if the current one has expired. Decide who creates, holds and replaces it.

**Autonomy & actions**

- Learn describes indexing and retrieval of records, with a token that needs read permissions for the database. Declarative agents that use the connector as a knowledge source extend where records surface; the staged rollout and access settings are the controls described for the connection itself.

**Change & support**

- The connector is in preview on Learn, and preview features are subject to change.
- Full crawl only, every day by default. If connection failures stop delete detection, items not rediscovered during crawls for 28 days are removed from the Microsoft 365 index.
- Permanent crawl failures mark the connection **Failed** and raise a notice in the service health dashboard.

## Cost and licensing

Licensing follows the general Copilot connector rules on Learn's [prerequisites page](https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites): "Indexing of synced connector data incurs no extra cost for tenants with Microsoft 365 licenses." Its licensing table shows synced connector content in Microsoft Search with Microsoft 365 (any plan). Copilot grounding and agents need Microsoft 365 plus the Microsoft 365 Copilot add-on, or Microsoft 365 E7. With a Copilot Studio licence or Microsoft 365 Copilot pay-as-you-go, the table shows agents only, with no Copilot grounding. The DataStax connector indexes records, which makes it a synced connector in that page's terms.

The same page says that where an organisation has Microsoft 365 Copilot licences, connector grounding in Copilot is included and no extra charges apply, and that advanced features such as semantic search require at least one Microsoft 365 Copilot licence in the tenant. The DataStax overview lists semantic search among the connector's capabilities. For usage billing rates, the prerequisites page points to Copilot Studio's billing rates page.

No price or meter specific to the DataStax connector is published on the DataStax or prerequisites pages at the time of writing (December 2026). The indirect cost is admin time: token handling, identity mapping and the access decision.

## Scope

- **Users:** those the connection's access permission and any staged rollout admit. Which surfaces they get (Microsoft Search, Copilot grounding, agents) depends on their licence, per the prerequisites table.
- **Roles:** Learn's prerequisites page says configuring and deploying Copilot connectors requires the AI administrator role; the DataStax deployment guide says you must be an admin for your organisation's Microsoft 365 tenant. Staged rollout also requires the AI administrator role.
- **DataStax prerequisites:** access to an Astra DB database, an application token with read permissions for it, and the database's API Endpoint and database ID.
- **Preview access:** enable the Targeted release option for the admin account.
- **Clouds and platforms:** the roadmap record lists Worldwide (Standard Multi-Tenant) and Web.
- **Out of scope, per the overview:** on-premises DataStax instances, Langflow workflows and components, incremental crawl and search verticals.

## Governance guidance

### Before rollout

- Decide which Astra DB collections belong in the Microsoft 365 index, and have the database owner create the application token with the **Read Only User** role reaching only those collections.
- Choose the access permission in **Custom setup** (first row of the table); prefer **Only people with access to this data source** unless the data is meant for everyone.
- Check whether DataStax user emails match Microsoft Entra ID UPNs, and prepare a mapping rule if they do not.
- Agree who stores the token and who replaces it when it expires.

### At rollout

- Create the connection with **Rollout to limited audience** on (second row), naming up to 100 users and 15 Microsoft 365 groups.
- Select **Preview results** during setup to confirm the connector indexes the expected records.

### After rollout

- Check the connection's **Permissions** in its details pane under **Your Connections**, and delete and recreate it (third row) if they do not match the intended model.
- Subscribe an admin mailbox to service health email for **Issues in your environment that require action**, with Microsoft 365 suite selected, to receive crawl failure notices.
- End staging only after the pilot group's results show the right records to the right people.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can see indexed DataStax records (set when the connection is created)</strong><br><small>Tenant</small><br><small class="controls__note">Everyone, or Only people with access to this data source (default). Updating after creation isn't currently supported; delete and recreate.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › DataStax › Custom setup › Customize user settings › Access permissions <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/datastax-deployment" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users and groups see DataStax results during a staged rollout</strong><br><small>Group</small><br><small class="controls__note">AI administrator. Up to 100 users and 15 Microsoft 365 groups. Applies to Search and Copilot experiences.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connection › Staged Rollout › Edit <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the DataStax connection and its indexed data are kept (delete)</strong><br><small>Tenant</small><br><small class="controls__note">Deletes an externalConnection object. Least-privileged permission: ExternalConnection.ReadWrite.OwnedBy.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connection › Delete <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-access-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>DELETE /v1.0/external/connections/{connectionsId}</code> <a href="https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-delete" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- Learn's connector pages say an AI administrator manages Copilot connectors and staged rollout.
- The access permission cannot be changed on an existing connection: the manage-access page says updating it after creation isn't currently supported, and the route is to delete the connection and recreate it with **Custom setup**.
- Staged rollout narrows who sees results; within that group, results still depend on each user's permissions. Learn says staged rollout settings apply to Search and Copilot experiences.
- The connection page has a **Pause** button that stops crawls; Learn says data from a paused connection continues to be searchable.
- Learn's **Copilot Visibility** toggle hides a connection from Copilot Search and Copilot Chat, but the manage-connector page describes it under partner data sources and does not name DataStax, so it is not in the table.
- The Graph delete call's least-privileged permission is ExternalConnection.ReadWrite.OwnedBy; ExternalConnection.ReadWrite.All is the higher-privileged option.

## Open questions

- When will the DataStax connector leave preview, given the roadmap's General Availability phase and January CY2026 target? Watch the DataStax overview page and Message center.
- Does the **Copilot Visibility** toggle, which Learn describes for partner data sources, apply to a DataStax connection? Watch the manage-connector page.
- Will access permissions become editable on an existing connection, so that a wrong choice no longer needs a delete and full re-crawl? Watch the manage-access permissions page.
- Will DataStax connections gain incremental crawl, which the overview lists as not available? Watch the DataStax overview page.

<!-- rationale
risk: Medium. The default content setting indexes all database collections and records into Microsoft 365, and the access choice made at creation cannot be updated afterwards.
cost: Low. Learn says indexing synced connector data incurs no extra cost for tenants with Microsoft 365 licences; Copilot grounding needs the Microsoft 365 Copilot add-on or Microsoft 365 E7. The cost shown is admin time.
impact: Low. Only tenants that use DataStax Astra DB and whose AI administrator creates a connection see a change, and it can be staged to a limited audience.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].note; Why it matters; Governance controls; Open questions; rationale: risk / behaviour: Updating access permissions after connection creation is not currently supported, so the documented remedy is deletion and recreation. | Found: Updating access permissions after you create the connection isn't currently supported. ... Recreate the connection using the Custom setup flow and explicitly configure access permissions. | Fix: After the restriction, add: 'The DataStax troubleshooting page instead says to change the access permissions setting in the connector configuration; this conflicts with the manage-access page's delete-and-recreate guidance.' Cite https://learn.microsoft.com/microsoft-365/copilot/connectors/datastax-troubleshooting. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-access-permissions
- [supported, minor] controls[2].governs; Governance controls table / behaviour: Deleting the connection removes its indexed items. | Found: To remove all items that were indexed via a connection, you can delete a connection. | Fix: Add https://learn.microsoft.com/graph/connecting-external-content-manage-connections to sources for the existing statement that deleting the connection removes its indexed data. | Source: https://learn.microsoft.com/graph/connecting-external-content-manage-connections
- [contradicted, minor] Governance guidance; Governance controls table / consistency: Every control the governance checklist asks administrators to configure or check is represented in the controls table. | Found: Checklist: 'Read Only User' token role, 'prepare a mapping rule', 'Preview results', 'Check the connection's Permissions', and service health email subscription. Table: access permissions at creation, staged rollout and deletion only. | Fix: The token-role scoping, identity-mapping, Preview results, existing Permissions review and service-health email subscription checklist steps have no corresponding control rows. Move those steps to contextual prose outside the governance checklist; retain the existing three rows.
-->
