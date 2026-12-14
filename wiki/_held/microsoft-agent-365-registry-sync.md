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
  - title: "Microsoft 365 Roadmap 559615"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=559615"
    kind: "roadmap"
videos: []
related: ["m365-copilot-agent-lifecycle-management-rules","m365-copilot-agent-365-business-analytics-experience","agent-identity"]
controls:
  - governs: "Creating, editing and deleting connections to external AI platforms"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > All Agents > Connected platforms > Manage > + Connect a platform"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/connected-platforms"
    api: null
    note: "Agent 365 AI administrator creates and manages connections; the platform administrator supplies credentials. General guide: select Sync agents after saving. Databricks guide: saving starts the first sync."
  - governs: "Whether observability data is collected for a connection's agents"
    scope: "other"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > All Agents > Connected platforms > Manage > connection > Edit > Collect agent observability data"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/connected-platforms"
    api: null
    note: "Frontier preview. On by default for new connections; clearing it stops new collection, and earlier telemetry is retained per existing behaviour. Provider query charges can apply."
  - governs: "Tenant-wide switch to turn registry sync off"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (November 2026); control is by whether a connection exists."
confidence: "medium"
created: "2026-11-18"
updated: "2026-11-21"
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
version: 4
verification:
  status: "held"
  date: "2026-12-14"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 79
  confirmed: 64
  unconfirmed: 2
  contradicted: 13
  attempts: 1
  hash: "6a7c243708ff114cae3ac1b23cf43191"
---

## What's changing

Registry sync lets an administrator connect Microsoft Agent 365 to an external AI platform so that agents built there are discovered and added to the Microsoft 365 agent registry. The roadmap item describes it as connecting to external AI platforms to discover agents created outside Microsoft and automatically sync them into the registry for more complete visibility and governance.

Microsoft Learn already documents the feature as **Connected platforms** in the Microsoft 365 admin center. It lists seven supported platforms with agent synchronisation: Amazon Bedrock (Agents Classic and AgentCore), Google Vertex AI, Salesforce Agentforce, Databricks Genie, Anthropic Claude Managed Agents, Oracle Generative AI Agents and Snowflake Cortex. Setting up a connection is shared: the Agent 365 AI administrator creates and manages it in the Microsoft 365 admin center, and the platform administrator creates the credentials and grants the permissions on the source platform.

The documented behaviour has limits. Synchronisation is manual (an administrator selects **Sync agents**; it does not run on a schedule), and removal of an agent from the source platform is not guaranteed to remove it from the registry. The general Connected platforms guide says to select **Sync agents** after saving a connection; the Databricks Genie guide says saving starts the first synchronisation automatically, with later runs using **Sync agents**. Registry sync gives visibility and governance for agents you do not build or host yourself, and does not add code-level capabilities.

The roadmap record gives status In development, a preview target of May CY2026 and a general availability target of July CY2026, for Worldwide (Standard Multi-Tenant) on the web. Learn describes the feature as available, so the two differ. Microsoft's integration-options page labels registry sync as preview. Treat the record's dates as Microsoft's targets and check the Learn page for the current position.

## Why it matters

An agent registry is only as useful as its coverage. Registry sync brings supported agents from Bedrock, Vertex AI and Agentforce into the Microsoft 365 agent registry, and Learn states that coverage depends on the platform and the agents it exposes, so an entry is not a guarantee that every agent on the platform is included. It is the documented route to bring supported ones into the same inventory as Microsoft and in-house agents.

The default state is that nothing syncs until an administrator creates a connection and starts synchronisation, so existing tenants see no change without action. The decisions are who becomes the connection owner, which platform credentials you are willing to store in Microsoft 365, and whether to leave observability collection on, since that setting is on by default for new connections.

## Risk assessment

**Data exposure**

- Agent 365 stores the credentials you enter for a connection as encrypted connection data within Microsoft 365. Every supported platform needs a key-based credential such as an API key, secret or private key; keyless options such as workload identity federation or role assumption are not supported at the time of writing (November 2026). Scope the source-platform permissions to what the platform guide lists.
- **Collect agent observability data** is enabled by default for new connections and retrieves agent activity telemetry from the source platform with the stored credentials. Learn notes this can query the provider's own logging or data services and incur charges billed by the provider.

**Security & identity**

- Learn describes connections as read-only by design: Agent 365 does not invoke or interact with the source agents and does not write to the source platform, except an explicit administrator action to remove a synchronised agent, which needs a separate optional delete permission you can choose not to grant. The Google Vertex AI guide lists a delete permission (`aiplatform.reasoningEngines.delete`) among the permissions to grant, so check which permissions you give the service account. For Databricks Genie, **Can Manage** is required for activity collection and also permits moving an agent to the trash when an administrator removes it in Agent 365.
- Agent 365 calls source-platform APIs from a fixed set of outbound IP addresses. Where the source platform restricts network access, the connection can fail with an authentication error even when the credentials are correct.

**Autonomy & actions**

- The documentation describes no autonomous behaviour: synchronisation is started by an administrator. Documented behaviour after a source agent is removed is that reconciliation is not guaranteed, so a registry entry can outlive the agent.

**Change & support**

- Synchronisation is manual and there is no documented schedule, so the registry reflects the last sync, not the current state of the platform.
- Observability coverage varies: Oracle Generative AI Agents and Snowflake Cortex are marked Coming soon, and Learn marks Databricks Genie observability as available through the Frontier program. Frontier previews are subject to the existing preview terms of your customer agreements.

## Cost and licensing

**Licence.** Microsoft's Agent 365 overview says the product is licensed per user, that at least one user must be licensed with a qualifying Agent 365 licence to enable Agent 365, and that it works best with Microsoft E5 as a prerequisite. It points to Microsoft's Agent 365 plans and pricing page and service description for plan details. The Connected platforms page names no separate licence or price for registry sync, and the roadmap item states none.

The current [Agent 365 service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-agent-365/microsoft-agent-365#feature-availability) lists Connected Platforms synchronization as a core capability included with a Microsoft cloud subscription and also marks it Yes as a premium capability.

**Meter and indirect cost.** Learn documents no Microsoft meter for registry sync. Where observability collection is on, retrieving telemetry from the source platform might query the provider's own services (Learn gives Google BigQuery and Amazon S3 as examples) and can incur data access or query charges billed by that provider. Admin time is the other cost: creating credentials with the platform administrator, validating the connection and re-running **Sync agents**.

## Scope

Users and licences: the registry and its connections are managed by administrators. The Agent 365 AI administrator creates and manages connections; the platform administrator owns the source account, credentials and permissions.

Clouds, platforms and rollout: the roadmap record lists Worldwide (Standard Multi-Tenant) and the web, with release phases General Availability and Preview. Status is In development, with a preview target of May CY2026 and a general availability target of July CY2026. Learn documents the feature as available, Microsoft's integration-options page labels registry sync as preview, and the rollout mechanics are not stated.

Prerequisites: a supported source platform, credentials and permissions created by its administrator, and allowed access from Agent 365's outbound IP addresses where the platform restricts the network. Learn says registry sync does not require code changes to the agents.

## Governance guidance

### Before rollout

- Agree which team holds the Agent 365 AI administrator role for connections, and which platform administrator owns credentials for each source platform.
- Choose the platform, account, project, workspace or region to connect, and create a credential limited to the permissions that platform's guide lists. Decide whether to grant the optional delete permission.
- Check the provider's pricing for telemetry queries before deciding whether to leave **Collect agent observability data** on.

### At rollout

- Create the connection under Agents > All Agents > Connected platforms, validate the credentials and save it.
- Start synchronisation (the general guide says to select **Sync agents** after saving; the Databricks Genie guide says saving starts the first run) and confirm the expected agents appear in the registry, with the platform administrator.
- Set **Collect agent observability data** deliberately on each connection rather than accepting the default.

### After rollout

- Re-run **Sync agents** on a cadence you choose and after known changes on the source platform.
- Delete connections that are no longer needed.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Creating, editing and deleting connections to external AI platforms</strong><br><small>Tenant</small><br><small class="controls__note">Agent 365 AI administrator creates and manages connections; the platform administrator supplies credentials. General guide: select Sync agents after saving. Databricks guide: saving starts the first sync.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › All Agents › Connected platforms › Manage › + Connect a platform <a href="https://learn.microsoft.com/microsoft-agent-365/admin/connected-platforms" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether observability data is collected for a connection's agents</strong><br><small class="controls__note">Frontier preview. On by default for new connections; clearing it stops new collection, and earlier telemetry is retained per existing behaviour. Provider query charges can apply.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › All Agents › Connected platforms › Manage › connection › Edit › Collect agent observability data <a href="https://learn.microsoft.com/microsoft-agent-365/admin/connected-platforms" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch to turn registry sync off</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (November 2026); control is by whether a connection exists.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Connections are created and managed by the Agent 365 AI administrator; the platform administrator owns the credentials and permissions on the source side. Credential rotation, changing the source scope and revoking access follow the provider guide for each platform.

Learn's Agent settings page lists agent management rules, agent and plugin access, security templates, sharing, user access, feedback sharing and tags. It lists no setting that switches registry sync on or off for the tenant, hence the row above. Whether the existing agent and plugin access or user access settings apply to synced agents is not stated.

Microsoft Learn documents no API for creating connections or running **Sync agents** at the time of writing (November 2026). The Graph agent registry APIs Microsoft documents list agents in the tenant inventory; those references do not document connection management or synchronisation operations.

## Open questions

- Is there any charge for registry sync separate from the published subscription entitlements? Watch the Agent 365 service description and Microsoft Agent 365 pricing page.
- The roadmap item is In development with a July CY2026 target, yet Learn documents the feature and the integration-options page labels it preview. Which parts are generally available and which remain in preview? Watch the roadmap record and the Connected platforms page.
- Will synchronisation be scheduled, and will removal from a source platform be reconciled automatically? Learn lists both as current limitations.
- Do the Agent settings (agent and plugin access, user access, agent management rules) apply to synced agents? Watch the Agent settings page.
- Will Microsoft document an administrative API or PowerShell route for connections and synchronisation?

<!-- rationale
risk: Low. Nothing syncs until an administrator creates a connection. After opt-in, credentials are stored in Microsoft 365 and observability collection is enabled by default for new connections.
cost: Medium. Agent 365 is licensed per user, and the Connected platforms page names no separate licence for registry sync. Observability collection can incur query charges billed by the source platform.
impact: Low. Administrators create the connections and see the synced agents in the registry; the documentation describes no change for end users.
-->

<!-- verifier-findings (2026-12-14, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0].ui; Governance controls; Governance guidance: At rollout / admin-path: Connection creation is at Microsoft 365 admin center > Agents > All Agents > Connected platforms > Manage > + Connect a platform. | Found: In the navigation pane, select Agents > All agents, and then select Manage connected platforms. ... Select + Add connection. The Add a connection pane opens. | Fix: Replace controls[0].ui.path and the corresponding table path with 'Agents > All agents > Manage connected platforms > + Add connection' and its docs URL with https://learn.microsoft.com/microsoft-agent-365/admin/manage-platform-connections. Replace the checklist route with the same route, prefixed 'Microsoft 365 admin center >'. Cite that page. The old Connected platforms docs URL no longer contains the creation steps. | Source: https://learn.microsoft.com/microsoft-agent-365/admin/manage-platform-connections
- [contradicted, blocker] controls[1].ui; Governance controls / admin-path: The observability setting is reached through Agents > All Agents > Connected platforms > Manage > connection > Edit > Collect agent observability data. | Found: select Agents > All agents, and then select Manage connected platforms. ... Select the connection, and then edit its settings. ... Select or clear Collect agent observability data. | Fix: Replace controls[1].ui.path and the corresponding table path with 'Agents > All agents > Manage connected platforms > connection > edit settings > Collect agent observability data'. Set its docs URL to https://learn.microsoft.com/microsoft-agent-365/admin/manage-platform-connections#turn-observability-data-collection-on-or-off-preview and cite that page. The current Connected platforms page delegates the setting's steps to this page. | Source: https://learn.microsoft.com/microsoft-agent-365/admin/manage-platform-connections
- [contradicted, blocker] controls[0].note; What's changing; Why it matters; Governance guidance; Governance controls / behaviour: The general Connected platforms guide requires selecting Sync agents after saving a connection to start the first sync. | Found: The first sync starts automatically when you create the connection. | Fix: Replace the general-guide versus Databricks first-sync distinction wherever repeated with 'The first synchronization starts automatically when an administrator creates the connection.' Remove 'and starts synchronisation' from the sentence defining what must happen before anything syncs. | Source: https://learn.microsoft.com/microsoft-agent-365/admin/connected-platforms
- [contradicted, blocker] What's changing; Risk assessment: Autonomy and Change; Open questions / absence: Synchronization is manual only, with no scheduled or autonomous synchronization documented. | Found: After that, Agent 365 syncs on the schedule that you choose, and you can start a sync at any time. | Fix: Replace the manual-only and no-schedule statements with 'After the automatic first sync, administrators can choose on-demand synchronization or a configured schedule.' In Open questions, remove the scheduling question and the statement that Learn lists scheduling as a current limitation; retain the deletion-reconciliation question. | Source: https://learn.microsoft.com/microsoft-agent-365/admin/connected-platforms
- [unsupported, blocker] What's changing; Cost and licensing; Governance guidance / admin-path: The current action for later Databricks Genie synchronization is labelled Sync agents. | Found: Searched: "Agent 365" "Databricks Genie" "Sync agents". Read the current Databricks Genie guide and Manage platform connections; they describe syncing on demand but do not document a control named Sync agents. | Fix: Replace instructions to select or re-run 'Sync agents' with 'sync the connection on demand', without asserting a button label. The current Databricks guide documents that wording at https://learn.microsoft.com/microsoft-agent-365/admin/connected-platforms-databricks-genie#step-5-verify-the-connection.
- [contradicted, blocker] What's changing / availability: Learn lists seven supported platforms with agent synchronization. | Found: ServiceNow (preview) | AI agents built in ServiceNow AI Agent Studio ... UiPath (preview) | Agents deployed as processes in UiPath Automation Cloud Orchestrator ... OpenAI (preview) | Saved agents in an OpenAI API Platform project | Fix: Change 'It lists seven supported platforms with agent synchronisation:' to 'Supported platforms with agent synchronisation include:'. Keep the existing supported examples, without presenting them as an exhaustive list. | Source: https://learn.microsoft.com/microsoft-agent-365/admin/connected-platforms
- [contradicted, blocker] Risk assessment: Data exposure; Scope: Prerequisites; rationale: risk / availability: Every supported platform requires a key-based credential because keyless authentication, including workload identity federation or role assumption, is unsupported. | Found: In the Add a connection pane, secretless authentication appears as the Workload identity federation (recommended) sign-in method, which is selected by default. | Fix: Replace the universal key requirement and unsupported-keyless sentence with 'Supported platforms can use workload identity federation; where offered, it is the recommended default. Stored-credential connections keep their credentials encrypted in Microsoft 365.' In Scope and the risk rationale, qualify credential creation and storage with 'when using stored credentials'. | Source: https://learn.microsoft.com/microsoft-agent-365/admin/connected-platforms
- [contradicted, blocker] Risk assessment: Data exposure / behaviour: Observability retrieval uses stored credentials for connected platforms. | Found: Connections that use secretless authentication don't store a secret, so there's nothing to rotate. | Fix: Remove 'with the stored credentials' from the observability-retrieval sentence; the connection can use secretless authentication. | Source: https://learn.microsoft.com/microsoft-agent-365/admin/connected-platforms
- [unsupported, blocker] controls[1].note; Risk assessment: Change & support; Governance controls / availability: Connected-platform observability, specifically Databricks Genie observability, is a Frontier preview. | Found: Searched: "Agent 365" "Frontier" "observability" preview terms. Read Connected platforms, Databricks Genie, Monitor third-party agent activity and Frontier enrollment; current feature documentation says preview but does not state a Frontier requirement for this collection setting. | Fix: Replace 'Frontier preview' in the row note with 'Preview'. Replace 'Learn marks Databricks Genie observability as available through the Frontier program' with 'Learn documents Databricks Genie observability in preview', citing https://learn.microsoft.com/microsoft-agent-365/admin/connected-platforms-databricks-genie.
- [contradicted, blocker] Risk assessment: Security & identity / behaviour: Administrator removal of an agent is the only exception to not writing to the source platform. | Found: The only exceptions are lifecycle actions, such as delete or suspend, that an administrator takes on a synchronized agent in Agent 365. | Fix: Replace 'except an explicit administrator action to remove a synchronised agent' with 'except supported lifecycle actions, such as delete or suspend, explicitly taken by an administrator'. | Source: https://learn.microsoft.com/microsoft-agent-365/admin/connected-platforms
- [contradicted, blocker] Risk assessment: Security & identity / behaviour: Databricks Genie Can Manage allows Agent 365 to move an agent to the trash when an administrator removes it. | Found: Agent 365 doesn't ask Genie agents questions, run SQL queries, or change Genie agents. | Fix: Remove 'and also permits moving an agent to the trash when an administrator removes it in Agent 365'. Retain the verified Can Manage requirement for activity collection. | Source: https://learn.microsoft.com/microsoft-agent-365/admin/connected-platforms-databricks-genie
- [contradicted, blocker] Risk assessment: Change & support / availability: Oracle Generative AI Agents observability is marked Coming soon. | Found: Platform | Agent ID | Observability | Organizational-level support | Secretless authentication ... Oracle Generative AI Agents (preview) | Yes | Yes | Coming soon | Yes | Fix: Replace the Oracle observability Coming soon statement with 'Oracle Generative AI Agents observability is supported in preview.' The Coming soon entry now concerns organizational-level support, not observability. | Source: https://learn.microsoft.com/microsoft-agent-365/admin/connected-platforms
- [contradicted, blocker] Risk assessment: Change & support / availability: Snowflake Cortex observability is marked Coming soon. | Found: Platform | Agent ID | Observability | Organizational-level support | Secretless authentication ... Snowflake Cortex (preview) | Yes | Yes | Yes | Yes | Fix: Replace the Snowflake observability Coming soon statement with 'Snowflake Cortex observability is supported in preview.' | Source: https://learn.microsoft.com/microsoft-agent-365/admin/connected-platforms
- [contradicted, blocker] Scope: Clouds, platforms and rollout / absence: Microsoft does not state the rollout mechanics. | Found: Preview features are rolling out gradually and might not yet be available in your region. | Fix: Replace 'the rollout mechanics are not stated' with 'Learn says preview features are rolling out gradually and might not yet be available in your region'. | Source: https://learn.microsoft.com/microsoft-agent-365/admin/connected-platforms
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].note; Why it matters; Risk assessment; Governance controls; rationale: risk / default: Observability collection is enabled by default for new connections to platforms supporting observability. | Found: New connections collect observability data by default: when you create a connection to a platform that supports observability, Agent 365 turns on collection. | Fix: Cite https://learn.microsoft.com/microsoft-agent-365/admin/manage-platform-connections#turn-observability-data-collection-on-or-off-preview for the default and qualify 'new connections' with 'to platforms that support observability'. | Source: https://learn.microsoft.com/microsoft-agent-365/admin/manage-platform-connections
- [supported, minor] controls[1].note; Governance controls / behaviour: Turning collection off stops new observability collection for that connection's agents. | Found: When you turn off collection, Agent 365 stops collecting new observability data for the connection's agents. | Fix: Cite https://learn.microsoft.com/microsoft-agent-365/admin/manage-platform-connections#turn-observability-data-collection-on-or-off-preview for this statement. | Source: https://learn.microsoft.com/microsoft-agent-365/admin/manage-platform-connections
- [supported, minor] controls[1].note; Governance controls / behaviour: Turning collection off does not immediately remove previously collected telemetry. | Found: Data that was already collected stays until its retention period ends. | Fix: Cite https://learn.microsoft.com/microsoft-agent-365/admin/manage-platform-connections#turn-observability-data-collection-on-or-off-preview for the existing-data qualification. | Source: https://learn.microsoft.com/microsoft-agent-365/admin/manage-platform-connections
- [supported, minor] Cost and licensing: Meter and indirect cost / cost: Learn gives Google BigQuery and Amazon S3 as examples of services Agent 365 might query for telemetry. | Found: To get telemetry, Agent 365 might query the provider's logging or data services, such as Google BigQuery or Amazon S3. | Fix: Cite https://learn.microsoft.com/microsoft-agent-365/admin/manage-platform-connections#turn-observability-data-collection-on-or-off-preview for these examples. | Source: https://learn.microsoft.com/microsoft-agent-365/admin/manage-platform-connections
- [supported, minor] Risk assessment: Security & identity; Scope: Prerequisites / applicability: Agent 365 uses a fixed set of outbound IP addresses that must be allowed when the source platform restricts network access. | Found: Agent 365 calls source platform APIs from a fixed set of outbound IP addresses. If your organization restricts network access to a source platform, allow traffic from these addresses before you create the connection. | Fix: Add https://learn.microsoft.com/microsoft-agent-365/network-requirements#network-requirements-for-connected-platforms to sources for the network requirement, which has moved out of the cited Connected platforms article. | Source: https://learn.microsoft.com/microsoft-agent-365/network-requirements
- [supported, minor] Risk assessment: Security & identity / behaviour: Source-platform network restrictions can produce an authentication failure even with correct credentials. | Found: When a network restriction blocks Agent 365, the connection can fail with the message Authentication failed. Please check your credentials and try again., even when the credentials are correct. | Fix: Cite https://learn.microsoft.com/microsoft-agent-365/network-requirements#network-requirements-for-connected-platforms for this troubleshooting statement. | Source: https://learn.microsoft.com/microsoft-agent-365/network-requirements
- [supported, minor] Risk assessment: Change & support / availability: Frontier previews are subject to the preview terms in customer agreements. | Found: Only a global admin for the tenant can enable Agent 365 Frontier, and the preview disclaimers in your customer agreements apply. | Fix: Remove the Frontier-terms sentence when removing the unsupported Frontier characterization of this feature; alternatively, if retaining it as a general Frontier statement, cite https://learn.microsoft.com/microsoft-agent-365/frontier. | Source: https://learn.microsoft.com/microsoft-agent-365/frontier
- [contradicted, minor] Governance guidance: At rollout and After rollout; Governance controls / consistency: The checklist directs administrators to start and re-run synchronization, but the controls table has no synchronization row. | Found: Start synchronisation ... Re-run Sync agents on a cadence you choose ... Controls: Creating, editing and deleting connections; Whether observability data is collected; Tenant-wide switch to turn registry sync off. | Fix: Remove the 'Start synchronisation' and 'Re-run Sync agents' checklist bullets because the controls table contains no synchronization row. Retain the synchronization explanation, corrected for automatic first sync and optional scheduling, in What's changing; do not add a control row.
-->
