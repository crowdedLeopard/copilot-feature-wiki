---
title: "Microsoft 365 Copilot connectors: index PostgreSQL database records for Copilot and Microsoft Search"
slug: "m365-copilot-query-structured-data-via-copilot-connectors-for-postgresql"
roadmapId: 515167
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "A Microsoft-built connector indexes rows from a PostgreSQL database, chosen by a SQL query, so licensed users can ask Copilot about them. Nothing changes until an AI administrator creates a connection."
status: "in-development"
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
  notes: "Copilot connectors' prerequisites page states that Copilot grounding on synced connector data is included with the Microsoft 365 Copilot add-on or Microsoft 365 E7 with no extra charges; any Microsoft 365 plan covers Microsoft Search results only."
audiences: ["m365-admin","security","service-owner"]
tags: ["m365-copilot","copilot-connectors","sql","semantic-index","licensing"]
sources:
  - title: "PostgreSQL connectors (Preview)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/postgresql-connector"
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
  - title: "Microsoft Graph connector agent"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/connector-agent"
    kind: "learn"
  - title: "externalConnection resource type"
    url: "https://learn.microsoft.com/graph/api/resources/externalconnectors-externalconnection?view=graph-rest-beta"
    kind: "learn"
  - title: "Work with the Copilot connectors API"
    url: "https://learn.microsoft.com/graph/connecting-external-content-connectors-api-overview"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 515167"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=515167"
    kind: "roadmap"
videos: []
related: ["copilot-connectors","oversharing","m365-copilot-support-permission-sync-missed-in-incremental-crawl","m365-admin-center-usage-reports-m365-copilot-connectors","licensing"]
controls:
  - governs: "Whether a PostgreSQL connection is created at all"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > connector"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout"
    api: null
    note: "AI administrator. Connector in preview; the admin account needs Targeted Release. The Copilot connectors REST API is documented for building custom connectors."
  - governs: "Whether database records are restricted by their access-control columns or visible to everyone"
    scope: "other"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Gallery > connector > Users > Access permissions"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/postgresql-connector"
    api: null
    note: "Set per connection during setup. ACL columns are optional in the full crawl query and accept UPN, Microsoft Entra ID or AD security ID values."
  - governs: "Which users and groups see a connection's results during staged rollout"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connection > Staged Rollout > Edit"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout"
    api: null
    note: "Up to 100 users and 15 Microsoft 365 groups. End Staging releases results to everyone in the organisation who has access."
  - governs: "Whether a synced connection's data appears in Copilot Search and Copilot Chat"
    scope: "other"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connection > Copilot Visibility"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector"
    api: null
    note: "Visible by default; does not affect declarative agents; crawls continue while off; up to 30 minutes to apply. Learn files it under partner data sources: confirm it shows on a PostgreSQL connection."
confidence: "medium"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2025-10-24T22:00:49"
changes:
  - date: "2026-12-02"
    note: "New briefing: PostgreSQL Copilot connector (preview on Learn), its licensing, access-control columns, staged rollout and Copilot Visibility controls."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 70 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-02"
    note: "Corrected the roles for installing and registering the connector agent, the column-indexing statement and the reach of Copilot Visibility (documented for partner connectors); Service health notices narrowed to permanent crawl failures."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 80 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 78 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 77 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-27"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 77
  confirmed: 76
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "4c249def3c0867ce5fd8050aa608088f"
---

## What's changing

Microsoft is adding a PostgreSQL connector to the Microsoft 365 Copilot connectors gallery. An administrator points it at a PostgreSQL database, writes a SQL query that selects the columns to index, and the connector copies those records into the Microsoft 365 index on a schedule. Users can then search for the records in Microsoft 365 Copilot and Microsoft Search and ask Copilot questions about them.

The Learn page for the connector is marked preview: an administrator gets access by enabling Targeted Release for their own admin account. Nothing is indexed until an AI administrator creates a connection. The connector reaches the database through the Microsoft Graph connector agent, a component installed on a server in your network (version 3.1.5.0 or later), and signs in with a service account that has read permissions, using password-based authentication, which is the only method the page lists. It supports PostgreSQL 14 or later and OLTP (transaction processing) workloads; queries that do not complete within the 40-second timeout are not supported, and rich content in columns (HTML, JSON, XML, blobs) is not indexed. By default an incremental crawl runs every 15 minutes, if configured, and a full crawl every day.

The roadmap item lists this as a General Availability release for the web, Worldwide (Standard Multi-Tenant) cloud, with a target of January CY2026 and a status of In development. That target has passed, and Learn still describes the connector as a preview.

## Why it matters

This puts operational database rows, such as orders, tickets or customer records, within reach of Copilot answers. Who sees which row depends on what the administrator builds into the SQL query: optional access-control columns per record, or an override that makes the content visible to everyone. A connection built in a hurry with the override, or with access columns that do not match how the application itself restricts rows, gives every user in scope a conversational way to read data they could not open in the source system.

If nobody acts, nothing changes: the connector does nothing until an AI administrator creates a connection. The decision worth taking now is who may request one, and the standard each connection must meet before it is published.

## Risk assessment

**Data exposure**
- The SQL query selects the database columns to index for Copilot and Search; rich content inside columns is not supported. Review each query as you would a data export.
- Access-control columns (AllowedUsers, AllowedGroups, DeniedUsers, DeniedGroups) are optional, and the Access permissions step can override them to make content visible to everyone. Per-record access works only with UPNs, Microsoft Entra IDs or Active Directory security IDs, so applications that hold their own user IDs need a mapping before rows can be restricted.

**Security & identity**
- The connector authenticates to PostgreSQL with a password-based service account that holds read permissions. Scope that account to the tables the query needs.
- The Microsoft Graph connector agent runs on a server in your network. Installing the agent requires local administrator permissions on the Windows computer. Agent registration requires AI Administrator or Search Administrator; app configuration requires Application Administrator or Cloud Application Administrator, and Microsoft Graph application-permission consent requires Privileged Role Administrator.

**Autonomy & actions**
- No change: the PostgreSQL page describes indexing records for search and Copilot answers through a service account with read permissions.

**Change & support**
- Crawls run on a schedule against a production database; the page limits support to OLTP queries that complete within 40 seconds. Permanent crawl failures appear in Service health under Issues.

## Cost and licensing

**Licence.** The [Copilot connectors prerequisites page](https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites) gives a licensing table for synced connectors, the kind that indexes content on a schedule, as this one does. Any Microsoft 365 plan gets the records in Microsoft Search. Copilot grounding and agents need Microsoft 365 plus the Microsoft 365 Copilot add-on, or Microsoft 365 E7. A Copilot Studio licence or Microsoft 365 Copilot pay-as-you-go covers agents only, with no Copilot grounding. The page states that with Microsoft 365 Copilot licences, connector grounding in Copilot is included and no extra charges apply, and that semantic search needs at least one Microsoft 365 Copilot licence in the tenant.

**Meter.** The same page states that indexing synced connector data incurs no extra cost for tenants with Microsoft 365 licences. For agents used under pay-as-you-go it points to Copilot Studio's billing rates page.

**Indirect costs.** A server for the connector agent: Microsoft's recommended configuration is 8 cores at 3 GHz and 16 GB of RAM, and one agent handles up to three connections. Add database administrator time to create the service account and write the query.

## Scope

- **Users:** those included by the connection's access-control columns, or everyone if the override is chosen, narrowed further by any staged rollout. Copilot grounding on the records needs the Microsoft 365 Copilot add-on or Microsoft 365 E7.
- **Roles:** AI administrator to create and manage connections. Installing the agent requires local administrator permissions on the Windows computer. Agent registration requires AI Administrator or Search Administrator; app configuration requires Application Administrator or Cloud Application Administrator, and Microsoft Graph application-permission consent requires Privileged Role Administrator.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap item lists.
- **Platforms:** Web, per the roadmap item.
- **Prerequisites:** PostgreSQL 14 or later, the Microsoft Graph connector agent 3.1.5.0 or later, the server address, port and database name, and a read-only service account.
- **Preview access:** Targeted Release enabled for the configuring administrator's account.

## Governance guidance

### Before rollout
- Decide which databases may be indexed and who approves each connection's SQL query, before an AI administrator opens the PostgreSQL connector in the Gallery.
- Map the application's own row permissions to UPNs, Microsoft Entra object IDs or AD security IDs so they can populate the AllowedUsers, AllowedGroups, DeniedUsers and DeniedGroups columns.
- Create a dedicated PostgreSQL service account with read permissions limited to the tables in the query.
- Size and harden the server for the Microsoft Graph connector agent, and record which connections it hosts.

### At rollout
- Leave the Access permissions step on the ACLs from the query, and record a sign-off for any connection that overrides them to make content visible to everyone.
- Turn on Rollout to limited audience for the first connection and add a pilot group (up to 100 users and 15 Microsoft 365 groups).
- Check with the pilot that Copilot answers show only the rows each person should see.

### After rollout
- End staging only after the pilot confirms the access columns behave as intended.
- Confirm whether Copilot Visibility is available for the PostgreSQL connection before relying on it for containment.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a PostgreSQL connection is created at all</strong><br><small>Tenant</small><br><small class="controls__note">AI administrator. Connector in preview; the admin account needs Targeted Release. The Copilot connectors REST API is documented for building custom connectors.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › connector <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether database records are restricted by their access-control columns or visible to everyone</strong><br><small class="controls__note">Set per connection during setup. ACL columns are optional in the full crawl query and accept UPN, Microsoft Entra ID or AD security ID values.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Gallery › connector › Users › Access permissions <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/postgresql-connector" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users and groups see a connection's results during staged rollout</strong><br><small>User</small><br><small class="controls__note">Up to 100 users and 15 Microsoft 365 groups. End Staging releases results to everyone in the organisation who has access.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connection › Staged Rollout › Edit <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a synced connection's data appears in Copilot Search and Copilot Chat</strong><br><small class="controls__note">Visible by default; does not affect declarative agents; crawls continue while off; up to 30 minutes to apply. Learn files it under partner data sources: confirm it shows on a PostgreSQL connection.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connection › Copilot Visibility <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

All four controls need the AI administrator role. They work in layers: the access-control columns decide which records each user may see; staged rollout narrows that to listed users and groups, across Search and Copilot experiences; for partner connectors, Copilot Visibility removes the connection from Copilot Search and Copilot Chat, and Microsoft Learn does not state whether it is available for the PostgreSQL connector at the time of writing (December 2026). Microsoft states that turning visibility off does not affect declarative agents and their data, and that crawls continue while it is off. Pausing a connection with the Pause button stops crawls but leaves indexed data searchable; deleting the connection is listed as a supported operation on the [manage connections page](https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-connector). Microsoft Learn documents no Microsoft Graph setting for staged rollout or Copilot Visibility at the time of writing (December 2026).

## Open questions

- When will the PostgreSQL connector leave preview, given the roadmap's January CY2026 target has passed? Watch the roadmap item and the connector's Learn page.
- Will authentication methods other than passwords (for example certificates or Microsoft Entra authentication for Azure-hosted PostgreSQL) be supported? Watch the connector's Learn page.
- Does the roadmap's "query structured data" mean anything beyond the indexed search and question answering the Learn page describes, such as live queries against the database?
- Can Copilot answer aggregate questions (totals, counts) across indexed rows, or only about individual records?

<!-- rationale
risk: Medium. Nothing is indexed until an AI administrator sets up a connection, but the administrator's SQL query and access-permission choice decide which database rows Copilot can show to whom, including an option to make them visible to everyone.
cost: Low. Microsoft states that connector grounding is included with Microsoft 365 Copilot licences with no extra charges; the known cost is a server for the Microsoft Graph connector agent and administrator time.
impact: Medium. The records reach the users the connection’s access columns and staged rollout admit, typically the teams who use that database, not the whole organisation by default.
-->

<!-- verifier-findings (2026-12-27, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].ui; Governance controls: second row / admin-path: Copilot > Connectors > Gallery > connector > Users > Access permissions is the route to configure record access. | Found: On the connector page in the admin center, select Custom setup. This option includes three tabs: Users ... On the Users tab, under Access Permissions, choose whether indexed data is visible to: Only users with access to the content; Everyone in the organization. | Fix: Replace controls[1].ui.path and its rendered path with 'Copilot > Connectors > Gallery > connector > Custom setup > Users > Access permissions'. Add https://learn.microsoft.com/microsoft-365/copilot/connectors/deployment-overview to sources for the route into Custom setup; retain the PostgreSQL docs link for its Access permissions step. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/deployment-overview
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Cost and licensing: Indirect costs / behaviour: One connector agent handles up to three connections. | Found: When you use the recommended configuration, the connector agent instance can handle up to three connections. Any connections beyond that might degrade the performance of all connections on the agent. | Fix: Replace 'and one agent handles up to three connections' with 'and an agent using the recommended configuration can handle up to three connections; adding more might degrade performance for all connections on that agent'. This is sizing guidance, not an absolute connection limit. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/connector-agent
- [supported, minor] controls[0].ui; Governance controls: first row; Governance guidance: Before rollout / admin-path: Microsoft 365 admin center > Copilot > Connectors > Gallery > connector reaches connection setup. | Found: In the Microsoft 365 admin center, go to Copilot > Connectors. ... On the Gallery tab, choose the connector that you want to deploy. ... Choose Create to create the connection. | Fix: Change controls[0].ui.path and its rendered row to 'Copilot > Connectors > Gallery > connector > Create'. The current path reaches setup but stops before the button that creates the connection. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout
-->
