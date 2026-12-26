---
title: "Microsoft Agent 365: registry sync from external AI platforms"
slug: "microsoft-agent-365-registry-sync"
roadmapId: 559615
topic: "copilot-studio"
products: ["Microsoft 365 admin center","Microsoft Agent 365"]
summary: "Agent 365 can connect to platforms such as Amazon Bedrock and Google Vertex AI and sync their agents into the Microsoft 365 agent registry. An administrator creates each connection; nothing syncs until someone does."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "July CY2026"
previewDate: "May CY2026"
risk: "low"
cost: "medium"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "The current service description lists Connected Platforms synchronization as a core capability included with a Microsoft cloud subscription and also available as a premium capability. The Agent 365 overview separately describes the product as licensed per user and requires at least one qualifying licensed user to enable Agent 365."
audiences: ["m365-admin","security","service-owner"]
tags: ["agent-365","agent-registry","agent-governance","m365-admin-center","control-plane","agents","telemetry"]
sources:
  - title: "Create and manage connected platform connections in Microsoft Agent 365 (preview)"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/manage-platform-connections"
    kind: "learn"
  - title: "Connected platforms in Microsoft Agent 365"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/connected-platforms"
    kind: "learn"
  - title: "How does Agent 365 connect agents from non-Microsoft platforms?"
    url: "https://learn.microsoft.com/microsoft-agent-365/guidance/connected-platforms"
    kind: "learn"
  - title: "Connect Google Vertex AI to Microsoft Agent 365"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/connected-platforms-google-vertex-ai"
    kind: "learn"
  - title: "Connect Databricks Genie to Microsoft Agent 365"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/connected-platforms-databricks-genie"
    kind: "learn"
  - title: "Choose an Agent 365 integration option"
    url: "https://learn.microsoft.com/microsoft-agent-365/developer/choose-integration-option"
    kind: "learn"
  - title: "Microsoft Agent 365 service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-agent-365/microsoft-agent-365"
    kind: "learn"
  - title: "Overview of Microsoft Agent 365"
    url: "https://learn.microsoft.com/microsoft-agent-365/overview"
    kind: "learn"
  - title: "Agent settings in Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-settings"
    kind: "learn"
  - title: "Graph API for agent registry and agent details"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/graph-api"
    kind: "learn"
  - title: "Microsoft Agent 365 network requirements - URLs, endpoints and IP address ranges"
    url: "https://learn.microsoft.com/microsoft-agent-365/network-requirements#network-requirements-for-connected-platforms"
    kind: "learn"
  - title: "Microsoft 365 Roadmap 559615"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=559615"
    kind: "roadmap"
  - title: "Whether observability data is collected for a connection's agents (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/manage-platform-connections#turn-observability-data-collection-on-or-off-preview"
    kind: "learn"
videos: []
related: ["m365-copilot-agent-lifecycle-management-rules","m365-copilot-agent-365-business-analytics-experience","agent-identity"]
controls:
  - governs: "Creating, editing and deleting connections to external AI platforms"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > All agents > Manage connected platforms > + Add connection"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/manage-platform-connections"
    api: null
    note: "Agent 365 AI administrator creates and manages connections; the platform administrator supplies credentials. The first synchronisation starts automatically when an administrator creates the connection."
  - governs: "Whether observability data is collected for a connection's agents"
    scope: "other"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > All agents > Manage connected platforms > connection > edit settings > Collect agent observability data"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/manage-platform-connections#turn-observability-data-collection-on-or-off-preview"
    api: null
    note: "Preview. On by default for new connections to platforms that support observability; clearing it stops new collection, and data already collected stays until its retention period ends. Provider query charges can apply."
  - governs: "Tenant-wide switch to turn registry sync off"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (November 2026); control is by whether a connection exists."
confidence: "medium"
created: "2026-11-18"
updated: "2026-12-14"
roadmapModified: "2026-04-23T23:15:05"
changes:
  - date: "2026-11-18"
    note: "New briefing: documents Agent 365 registry sync (Connected platforms), its manual sync and read-only model, and the gaps in licensing and API coverage."
  - date: "2026-11-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 70 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-18"
    note: "Corrected after verification: replaced the plan-availability gap with the service description's table, added the Edit step to the observability path, rated risk low, and noted the Databricks sync and permission differences and the preview label."
  - date: "2026-11-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 76 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-18"
    note: "Corrected after verification: the Graph registry APIs sentence now says what the Graph guide documents, and checklist steps with no controls-table row were removed."
  - date: "2026-11-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 77 statements confirmed"
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 79 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-21"
    note: "Corrected licensing: the service description lists Connected Platforms synchronization as a core capability included with a Microsoft cloud subscription and also as premium; removed the named-plan and E7/G7 column claims."
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 81 statements not yet confirmed"
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 85 statements not yet confirmed"
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 82 statements not yet confirmed"
  - date: "2026-12-14"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 13 of 79 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-14"
    note: "Corrected after verification: new connection and observability paths, automatic first sync with optional schedule, secretless sign-in, lifecycle-action exceptions, observability preview status and rollout wording; removed the Sync agents label and Frontier claim."
  - date: "2026-12-14"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 81 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 84 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 81 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 83 statements not yet confirmed"
version: 5
verification:
  status: "verified-with-gaps"
  date: "2026-12-26"
  version: 5
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 83
  confirmed: 82
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "2391cbf5f9e9a250967f76aa91e7c432"
---

## What's changing

Registry sync lets an administrator connect Microsoft Agent 365 to an external AI platform so that agents built there are discovered and added to the Microsoft 365 agent registry. The roadmap item describes it as connecting to external AI platforms to discover agents created outside Microsoft and automatically sync them into the registry for more complete visibility and governance.

Microsoft Learn already documents the feature as **Connected platforms** in the Microsoft 365 admin center. Supported platforms with agent synchronisation include: Amazon Bedrock (Agents Classic and AgentCore), Google Vertex AI, Salesforce Agentforce, Databricks Genie, Anthropic Claude Managed Agents, Oracle Generative AI Agents and Snowflake Cortex. Setting up a connection is shared: the Agent 365 AI administrator creates and manages it in the Microsoft 365 admin center, and the platform administrator creates the credentials and grants the permissions on the source platform.

The first synchronisation starts automatically when an administrator creates the connection. After the automatic first sync, administrators can choose on-demand synchronisation or a configured schedule. Removal of an agent from the source platform is not guaranteed to remove it from the registry. Registry sync gives visibility and governance for agents you do not build or host yourself, and does not add code-level capabilities.

The roadmap record gives status In development, a preview target of May CY2026 and a general availability target of July CY2026, for Worldwide (Standard Multi-Tenant) on the web. Learn describes the feature as available, so the two differ. Microsoft's integration-options page labels registry sync as preview. Treat the record's dates as Microsoft's targets and check the Learn page for the current position.

## Why it matters

An agent registry is only as useful as its coverage. Registry sync brings supported agents from Bedrock, Vertex AI and Agentforce into the Microsoft 365 agent registry, and Learn states that coverage depends on the platform and the agents it exposes, so an entry is not a guarantee that every agent on the platform is included. It is the documented route to bring supported ones into the same inventory as Microsoft and in-house agents.

The default state is that nothing syncs until an administrator creates a connection, so existing tenants see no change without action. The decisions are who becomes the connection owner, which platform credentials you are willing to store in Microsoft 365, and whether to leave observability collection on, since that setting is on by default for new connections to platforms that support observability.

## Risk assessment

**Data exposure**

- Supported platforms can use workload identity federation; where offered, it is the recommended default. Stored-credential connections keep their credentials encrypted in Microsoft 365. Scope the source-platform permissions to what the platform guide lists.
- **Collect agent observability data** is enabled by default for new connections to platforms that support observability and retrieves agent activity telemetry from the source platform. Learn notes this can query the provider's own logging or data services and incur charges billed by the provider.

**Security & identity**

- Learn describes connections as read-only by design: Agent 365 does not invoke or interact with the source agents and does not write to the source platform, except supported lifecycle actions, such as delete or suspend, explicitly taken by an administrator, each of which needs a separate optional permission you can choose not to grant. The Google Vertex AI guide lists a delete permission (`aiplatform.reasoningEngines.delete`) among the permissions to grant, so check which permissions you give the service account. For Databricks Genie, **Can Manage** is required for activity collection.
- Agent 365 calls source-platform APIs from a fixed set of outbound IP addresses. Where the source platform restricts network access, the connection can fail with an authentication error even when the credentials are correct.

**Autonomy & actions**

- The first sync starts automatically when an administrator creates the connection; after the automatic first sync, administrators can choose on-demand synchronisation or a configured schedule. Documented behaviour after a source agent is removed is that reconciliation is not guaranteed, so a registry entry can outlive the agent.

**Change & support**

- After the automatic first sync, administrators can choose on-demand synchronisation or a configured schedule, so the registry reflects the last sync, not the current state of the platform.
- Observability is in preview: Oracle Generative AI Agents observability is supported in preview, Snowflake Cortex observability is supported in preview, and Learn documents Databricks Genie observability in preview.

## Cost and licensing

**Licence.** Microsoft's Agent 365 overview says the product is licensed per user, that at least one user must be licensed with a qualifying Agent 365 licence to enable Agent 365, and that it works best with Microsoft E5 as a prerequisite. It points to Microsoft's Agent 365 plans and pricing page and service description for plan details. The Connected platforms page names no separate licence or price for registry sync, and the roadmap item states none.

The current [Agent 365 service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-agent-365/microsoft-agent-365#feature-availability) lists Connected Platforms synchronization as a core capability included with a Microsoft cloud subscription and also marks it Yes as a premium capability.

**Meter and indirect cost.** Learn documents no Microsoft meter for registry sync. Where observability collection is on, retrieving telemetry from the source platform might query the provider's own services (Learn gives Google BigQuery and Amazon S3 as examples) and can incur data access or query charges billed by that provider. Admin time is the other cost: creating credentials with the platform administrator, validating the connection and syncing the connection on demand.

## Scope

Users and licences: the registry and its connections are managed by administrators. The Agent 365 AI administrator creates and manages connections; the platform administrator owns the source account and permissions, and the credentials when using stored credentials.

Clouds, platforms and rollout: the roadmap record lists Worldwide (Standard Multi-Tenant) and the web, with release phases General Availability and Preview. Status is In development, with a preview target of May CY2026 and a general availability target of July CY2026. Learn documents the feature as available, Microsoft's integration-options page labels registry sync as preview, and Learn says preview features are rolling out gradually and might not yet be available in your region.

Prerequisites: a supported source platform, permissions created by its administrator (and credentials, when using stored credentials), and allowed access from Agent 365's outbound IP addresses where the platform restricts the network. Learn says registry sync does not require code changes to the agents.

## Governance guidance

### Before rollout

- Agree which team holds the Agent 365 AI administrator role for connections, and which platform administrator owns credentials for each source platform.
- Choose the platform, account, project, workspace or region to connect, and create a credential limited to the permissions that platform's guide lists. Decide whether to grant the optional delete permission.
- Check the provider's pricing for telemetry queries before deciding whether to leave **Collect agent observability data** on.

### At rollout

- Create the connection under Microsoft 365 admin center > Agents > All agents > Manage connected platforms > + Add connection, validate the credentials and save it.
- Set **Collect agent observability data** deliberately on each connection rather than accepting the default.

### After rollout

- Delete connections that are no longer needed.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Creating, editing and deleting connections to external AI platforms</strong><br><small>Tenant</small><br><small class="controls__note">Agent 365 AI administrator creates and manages connections; the platform administrator supplies credentials. The first synchronisation starts automatically when an administrator creates the connection.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › All agents › Manage connected platforms › + Add connection <a href="https://learn.microsoft.com/microsoft-agent-365/admin/manage-platform-connections" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether observability data is collected for a connection's agents</strong><br><small class="controls__note">Preview. On by default for new connections to platforms that support observability; clearing it stops new collection, and data already collected stays until its retention period ends. Provider query charges can apply.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › All agents › Manage connected platforms › connection › edit settings › Collect agent observability data <a href="https://learn.microsoft.com/microsoft-agent-365/admin/manage-platform-connections#turn-observability-data-collection-on-or-off-preview" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch to turn registry sync off</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (November 2026); control is by whether a connection exists.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Connections are created and managed by the Agent 365 AI administrator; the platform administrator owns the credentials and permissions on the source side. Credential rotation, changing the source scope and revoking access follow the provider guide for each platform.

Learn's Agent settings page lists agent management rules, agent and plugin access, security templates, sharing, user access, feedback sharing and tags. It lists no setting that switches registry sync on or off for the tenant, hence the row above. Whether the existing agent and plugin access or user access settings apply to synced agents is not stated.

Microsoft Learn documents no API for creating connections or running synchronisation at the time of writing (November 2026). The Graph agent registry APIs Microsoft documents list agents in the tenant inventory; those references do not document connection management or synchronisation operations.

## Open questions

- Is there any charge for registry sync separate from the published subscription entitlements? Watch the Agent 365 service description and Microsoft Agent 365 pricing page.
- The roadmap item is In development with a July CY2026 target, yet Learn documents the feature and the integration-options page labels it preview. Which parts are generally available and which remain in preview? Watch the roadmap record and the Connected platforms page.
- Will removal of an agent from a source platform be reconciled automatically in the registry? Watch the Connected platforms page.
- Do the Agent settings (agent and plugin access, user access, agent management rules) apply to synced agents? Watch the Agent settings page.
- Will Microsoft document an administrative API or PowerShell route for connections and synchronisation?

<!-- rationale
risk: Low. Nothing syncs until an administrator creates a connection. After opt-in, connections that use stored credentials keep them in Microsoft 365, and observability collection is enabled by default for new connections to platforms that support observability.
cost: Medium. Agent 365 is licensed per user, and the Connected platforms page names no separate licence for registry sync. Observability collection can incur query charges billed by the source platform.
impact: Low. Administrators create the connections and see the synced agents in the registry; the documentation describes no change for end users.
-->

<!-- verifier-findings (2026-12-26, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Governance controls / behaviour: The Agent settings article lists security templates. | Found: Searched: Agent settings security templates Microsoft 365 admin center. Read the entire Agent settings article and Policy templates search excerpts. The settings article lists six options without security templates; a separate Policy templates article documents Agents > Settings > Templates. | Fix: Remove 'security templates,' from the sentence beginning 'Learn's Agent settings page lists'. No replacement is needed; https://learn.microsoft.com/microsoft-agent-365/admin/agent-settings documents the remaining six options.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance guidance: At rollout; rendered controls table / admin-path: Microsoft 365 admin center > Agents > All agents > Manage connected platforms > + Add connection opens connection setup. | Found: In the navigation pane, select **Agents** > **All agents**, and then select **Manage connected platforms**. ... Select **+ Add connection**. The **Add a connection** pane opens. | Fix: The route reaches the setup pane but stops early. Extend controls[0].ui.path, the rendered route and the rollout route to 'Agents > All agents > Manage connected platforms > + Add connection > Connect > Platform > Platform > source platform > Access > Configuration > Review > Connect'. Complete the platform-specific access fields and choose a product where the selected platform offers more than one, as described at https://learn.microsoft.com/microsoft-agent-365/admin/manage-platform-connections#create-a-platform-connection. | Source: https://learn.microsoft.com/microsoft-agent-365/admin/manage-platform-connections
-->
