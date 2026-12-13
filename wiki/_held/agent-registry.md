---
kind: "concept"
title: "Agent registry: which agents does your tenant have, and who can stop them?"
slug: "agent-registry"
summary: "The agent registry is the Microsoft 365 admin center inventory of agents in a tenant, with owners, risk signals and actions to block, install, delete or reassign them. It shows what exists and lets administrators act on it."
created: "2026-11-23"
updated: "2026-12-13"
version: 3
tags: ["agent-registry","agent-365","agent-governance","agents","admin-controls"]
covers: []
sources:
  - title: "Manage agent registry in Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-registry-overview"
    kind: "learn"
  - title: "Governance and lifecycle actions for agents available in Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions"
    kind: "learn"
  - title: "Overview of Microsoft Agent 365"
    url: "https://learn.microsoft.com/microsoft-agent-365/overview"
    kind: "learn"
  - title: "Agent management in Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-365-overview"
    kind: "learn"
  - title: "Connected platforms in Microsoft Agent 365"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/connected-platforms"
    kind: "learn"
  - title: "Agent settings in Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-settings"
    kind: "learn"
  - title: "Agent management roles and permissions in Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-roles-perms"
    kind: "learn"
  - title: "Agent Registry convergence with Microsoft Agent 365"
    url: "https://learn.microsoft.com/entra/agent-id/agent-registry-convergence"
    kind: "learn"
  - title: "Agent 365 Package Management API overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/overview"
    kind: "learn"
  - title: "copilotPackage: block"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    kind: "learn"
  - title: "copilotPackage: reassign"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-reassign"
    kind: "learn"
  - title: "List packages"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackages-list"
    kind: "learn"
  - title: "Audit log activities"
    url: "https://learn.microsoft.com/purview/audit-log-activities"
    kind: "learn"
  - title: "Supported Agent resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-agent-resources"
    kind: "learn"
  - title: "Supported resources for remediation and applyOnce (preview)"
    url: "https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources"
    kind: "learn"
  - title: "Create configurationMonitor"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta&preserve-view=true"
    kind: "learn"
  - title: "Manage Microsoft Foundry agent availability as an administrator"
    url: "https://learn.microsoft.com/azure/foundry/control-plane/govern-agent-infrastructure-entra-admin"
    kind: "learn"
related: ["m365-copilot-agent-lifecycle-management-rules","microsoft-agent-365-registry-sync","agent-identity","app-management","plugins","auditing"]
controls:
  - governs: "Blocking or unblocking an agent for the whole organisation"
    scope: "agent"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > All agents > agent > Block"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions"
    api:
      kind: "graph"
      call: "POST https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}/block"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    note: "Preview. Needs Agent 365 licence and delegated CopilotPackages.ReadWrite.All. Acts on the selected agent, not its plugin."
  - governs: "Which users or groups can access agents and plugins"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > Settings > User access"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-settings"
    api:
      kind: "graph"
      call: "POST https://graph.microsoft.com/beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta&preserve-view=true"
    note: "UI: All users (default), No users, Specific users or groups. API: mode applyOnce, baseline.resources resourceType microsoft.agent.useraccess, resourceVersion 1; properties.valueObject.userAssignmentCategory sets everyone or noOne."
  - governs: "Bulk lifecycle rules, such as blocking ownerless agents without usage"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > Settings > Agent management rules > Add rule"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-settings"
    api: null
    note: "Apply template is a one-time bulk operation, not a scheduled rule."
  - governs: "Connections that sync agents from external platforms into the registry"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > All Agents > Connected platforms > Manage > + Connect a platform"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/connected-platforms"
    api: null
    note: "Agent 365 AI administrator creates the connection; the platform administrator supplies key-based credentials."
  - governs: "Reassigning ownership of an agent"
    scope: "agent"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > All agents > agent > Assign new owner"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions"
    api:
      kind: "graph"
      call: "POST https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}/reassign"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-reassign"
    note: "Preview. The request body sets userId. UI reassigns only Agent Builder and Copilot Studio shared agents."
  - governs: "Reading the agent inventory"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > All agents > Registry"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-registry-overview"
    api:
      kind: "graph"
      call: "GET https://graph.microsoft.com/v1.0/copilot/admin/catalog/packages"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackages-list"
    note: "Read-only. The API needs an Agent 365 licence; least-privileged permission is CopilotPackages.Read.All."
confidence: "medium"
dependents: 31
changes:
  - date: "2026-11-23"
    note: "New concept page: what the agent registry lists, which licences and roles apply, and where to block, reassign and sync agents."
  - date: "2026-11-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 106 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-11-23"
    note: "Corrected after the independent check: User access now lists its preview Graph automation, draft-agent visibility and two overstated claims are narrowed, Foundry block and delete behaviour added, and two checklist items without a table row removed."
  - date: "2026-11-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 114 statements not yet confirmed"
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 111 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Corrected after the independent check: the User access row now gives the preview API request settings, and a checklist step to remove registry entries, which had no control row, is taken out."
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 109 statements contradicted, 3 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-13"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 109
  confirmed: 102
  unconfirmed: 3
  contradicted: 4
  attempts: 1
  hash: "e8f665dd332ea1bb3c79672559d9f754"
---

## What it is

The agent registry is the tenant's inventory of agents in the Microsoft 365 admin center, under **Agents** > **All agents** > **Registry**. Administrators use it to see which agents exist, who owns them and what risk signals they carry, and to act on them: block, install, delete or reassign.

It is a part of Microsoft Agent 365, which Microsoft describes as an observability platform that gives one view of the agents in an organisation, including agents from Microsoft and from other companies. The registry lists agents from Microsoft, from partners and from your own teams.

### Agent types

| Type | What Microsoft says it is |
| --- | --- |
| Microsoft agents | Built and maintained by Microsoft |
| External partner-built agents | Built by trusted non-Microsoft developers and published for broader or public availability |
| Published by your org | Custom agents approved and published by your organisation (also called line-of-business agents) |
| Shared by creator | Created and shared by individual users or developers (also called shared agents) |

### How agents get in

- **Built or published inside Microsoft 365.** The same Copilot Studio agent can appear more than once, for example as **Shared by creator** and as **Published by your org**. Microsoft says this is by design, and removing one entry does not remove the other.
- **Uploaded by an administrator.** **Add agent** takes an agent packaged as a ZIP file.
- **Synced from another platform.** An administrator creates a connection on the **Connected platforms** page, and Agent 365 then adds that platform's supported agents to the registry. Amazon Bedrock and Google Vertex AI are among the supported platforms.

The registry also summarises total agents, agents without owners and unmanaged agents (created or managed outside Agent 365). Microsoft Entra holds a narrower view: agents with a Microsoft Entra Agent ID. See [Agent identity](/concepts/agent-identity/) for what that identity grants.

## Why it matters

The registry is where an administrator can see an agent that nobody announced, and a central place to review its block, delete and ownership actions. Checking it helps identify ownerless agents, duplicate entries and unmanaged agents: Microsoft notes that shared agents become ownerless when their creator is deleted from the organisation.

It also decides how far an action reaches. A block applies to the selected agent across the organisation, and user access settings decide who may use agents at all. Read the limits below before treating a block as a full shutdown, and see [Agent and app management](/concepts/app-management/) and [Plugins](/concepts/plugins/) for the neighbouring controls.

## Cost and licensing

Microsoft's pages state different licence conditions for different parts of the registry, so check the one you need.

- **Viewing the inventory.** Microsoft states that viewing all agents in the Microsoft 365 admin center does not require a specific licence. The administrator needs a role such as AI Reader or AI Administrator.
- **Risk signals.** Viewing them requires an E7 or A365 licence in the tenant.
- **Package Management API.** Access requires a Microsoft Agent 365 licence.
- **Agent 365 itself.** It is licensed per user, at least one user must hold a qualifying licence to enable it, and Microsoft 365 E7 includes it. Plans and prices are on Microsoft's Agent 365 pages, which this page does not restate.
- **Connected platforms.** Collecting observability data can incur data access or query charges that the source platform's provider bills.

Controls that apply to agents through Microsoft Entra, such as Conditional Access, need Microsoft Entra Agent ID licensing. Credit meters for the agents themselves are covered in [Copilot Credits](/concepts/copilot-credits/).

## Risks and limits

- **A block is per agent, not per plugin.** If an agent is in a plugin, Microsoft says not to assume the action applies to the plugin package, its skills, shared MCP servers or connections, and that blocking does not necessarily revoke connected-service permissions or credentials. Manage those under **Agents** > **Tools**.
- **A block does not reach every host.** Blocking an agent created with SharePoint only affects its availability in Microsoft Copilot Chat. For Foundry, the agent-actions page says a block affects only Copilot Chat, but Foundry guidance says Block disables the agent for agents created on or after October 23, 2026 at 16:00 UTC; older agents bypass that enforcement through a legacy exception.
- **Duplicate-looking rows are separate records.** Blocking or removing one entry for a Copilot Studio agent does not remove the other.
- **Connected platforms sync by hand.** Agent 365 does not sync on a schedule, and an agent removed from the source platform is not guaranteed to disappear from the registry. Stale entries may remain and need manual removal.
- **Observability collection starts on.** New connections have **Collect agent observability data** enabled by default, which can generate charges at the source platform. The feature is part of the Frontier preview.
- **Delete is recoverable for 30 days; permanent delete is not.** A deleted agent is kept for 30 days and can be restored in that window. Permanently deleting removes the agent and its resources and cannot be undone. For Foundry, separate guidance says governance deletion does not automatically delete Azure resources; infrastructure deletion is a separate action.
- **Reassigning ownership removes the old owner's access.** The previous owner loses all access, including read rights.
- **The inventory lags and has gaps.** Risk counts can be up to an hour behind the security portals, and draft-agent visibility is currently limited to Copilot Studio; drafts from Agent Builder, Foundry and SharePoint are not currently visible.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Blocking or unblocking an agent for the whole organisation</strong><br><small>Agent</small><br><small class="controls__note">Preview. Needs Agent 365 licence and delegated CopilotPackages.ReadWrite.All. Acts on the selected agent, not its plugin.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › All agents › agent › Block <a href="https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}/block</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users or groups can access agents and plugins</strong><br><small>Tenant</small><br><small class="controls__note">UI: All users (default), No users, Specific users or groups. API: mode applyOnce, baseline.resources resourceType microsoft.agent.useraccess, resourceVersion 1; properties.valueObject.userAssignmentCategory sets everyone or noOne.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Settings › User access <a href="https://learn.microsoft.com/microsoft-agent-365/admin/agent-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST https://graph.microsoft.com/beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta&amp;preserve-view=true" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Bulk lifecycle rules, such as blocking ownerless agents without usage</strong><br><small>Tenant</small><br><small class="controls__note">Apply template is a one-time bulk operation, not a scheduled rule.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Settings › Agent management rules › Add rule <a href="https://learn.microsoft.com/microsoft-agent-365/admin/agent-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Connections that sync agents from external platforms into the registry</strong><br><small>Tenant</small><br><small class="controls__note">Agent 365 AI administrator creates the connection; the platform administrator supplies key-based credentials.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › All Agents › Connected platforms › Manage › + Connect a platform <a href="https://learn.microsoft.com/microsoft-agent-365/admin/connected-platforms" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Reassigning ownership of an agent</strong><br><small>Agent</small><br><small class="controls__note">Preview. The request body sets userId. UI reassigns only Agent Builder and Copilot Studio shared agents.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › All agents › agent › Assign new owner <a href="https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}/reassign</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-reassign" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Reading the agent inventory</strong><br><small>Tenant</small><br><small class="controls__note">Read-only. The API needs an Agent 365 licence; least-privileged permission is CopilotPackages.Read.All.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › All agents › Registry <a href="https://learn.microsoft.com/microsoft-agent-365/admin/agent-registry-overview" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>GET https://graph.microsoft.com/v1.0/copilot/admin/catalog/packages</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackages-list" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

**Roles.** Microsoft Entra admin roles control access. AI Administrator and Global Administrator can install, modify and approve; Global Reader and AI Reader can view the registry but are not authorised to manage configurations.

**Limits of those roles.** AI Administrators are not authorised to configure Conditional Access or Microsoft Entra access package policies. Managing agent identities needs the Agent ID Administrator role.

**User access API (preview).** The Tenant Configuration Management (TCM) preview supports everyone or noOne, not specific users or groups. The request sets mode to applyOnce and baseline.resources to resourceType microsoft.agent.useraccess, resourceVersion 1, with properties.valueObject.userAssignmentCategory. It needs delegated ConfigurationMonitoring.ReadWrite.All for the calling app, delegated CopilotPolicySettings.ReadWrite for the TCM service principal and AI Administrator for the signed-in user. TCM is available only in the global service.

**Other settings.** The **Agent and plugin access** setting on the Agent settings page controls which types of agents and plugins users can view and install; Microsoft says users still see Microsoft-built agents when it is off but cannot install them. See [Plugins](/concepts/plugins/).

**Preview.** The block and reassign calls are documented under `/beta`, and Microsoft's page says beta APIs are not supported in production applications.

**Audit.** The Microsoft 365 audit log records BlockedAgent, UnblockedAgent, DeletedAgent and UpdatedTenantSettings events. See [Microsoft Purview Audit](/concepts/auditing/).

## What to check

- Open **Agents** > **All agents** > **Registry** and read the totals for agents without owners and unmanaged agents.
- Filter for duplicate-looking entries before blocking, so you act on the right record.
- Review the **User access** setting and confirm whether it is still on its default of all users.
- Review any agent management rules for what they block, reject or reassign before running them.
- List your connected platforms, re-run **Sync agents** before any review.

## Open questions

- An API for selecting specific users or groups in User access was not found at the time of writing (November 2026); TCM preview documents everyone and noOne.
- Does Microsoft document an API for the agent management rules settings? None was found at the time of writing (November 2026).
- Does Microsoft document an API for creating or syncing connected platform connections?
- When will the block, unblock and reassign calls move from `/beta` to a supported version?
- How will the Microsoft Entra and Microsoft 365 admin center views of an agent be reconciled when an agent has no Entra Agent ID?

<!-- verifier-findings (2026-12-13, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risks and limits: Connected platforms sync by hand / behaviour: Connected platforms synchronize only manually and Agent 365 does not sync on a schedule. | Found: The first sync starts automatically when you create the connection. After that, Agent 365 syncs on the schedule that you choose, and you can start a sync at any time. | Fix: Replace the heading and first clause with: 'Connected platforms support scheduled and on-demand sync. The first sync starts automatically; subsequent syncs follow the chosen schedule or can be started on demand.' Keep the separately supported warning about deletion reconciliation. | Source: https://learn.microsoft.com/microsoft-agent-365/admin/connected-platforms
- [unsupported, blocker] Risks and limits: Observability collection starts on / availability: Connected-platform observability collection is part of the Frontier preview. | Found: Searched: 'connected platforms Frontier' and 'connected platforms observability Frontier'; opened connected-platforms, manage-platform-connections and microsoft-agent-365/frontier. Current platform guidance says public preview, without stating Frontier enrollment. | Fix: Replace 'The feature is part of the Frontier preview' with 'The feature is in preview.' The current preview banner is at https://learn.microsoft.com/microsoft-agent-365/admin/manage-platform-connections.
- [unsupported, blocker] Risks and limits: The inventory lags and has gaps / behaviour: Risk counts can lag the security portals by up to one hour. | Found: Searched: 'agent registry hour' and 'agent registry risk counts delay security portals one hour'; read agent-registry-overview risk section, agent-365-overview and agent-details. No passage states the one-hour bound. | Fix: Remove 'Risk counts can be up to an hour behind the security portals, and'. No current passage checked establishes that numerical delay limit.
- [contradicted, blocker] controls[3].ui / admin-path: Connections are created through Agents > All Agents > Connected platforms > Manage > + Connect a platform. | Found: In the navigation pane, select Agents > All agents, and then select Manage connected platforms. ... Select + Add connection. The Add a connection pane opens. | Fix: Replace the path in front matter and the rendered table with 'Agents > All agents > Manage connected platforms > + Add connection'. Set this side's docs to https://learn.microsoft.com/microsoft-agent-365/admin/manage-platform-connections; the currently cited overview no longer gives the connection-creation steps. | Source: https://learn.microsoft.com/microsoft-agent-365/admin/manage-platform-connections
- [contradicted, blocker] controls[3].note / behaviour: The source-platform administrator must supply key-based credentials for a connection. | Found: A platform administrator prepares access in the source platform. They set up secretless authentication or create a credential, grant the required permissions, and turn on telemetry when needed. | Fix: Replace the note's second clause in front matter and the table with 'the platform administrator configures secretless authentication or supplies a credential, depending on the platform and chosen sign-in method.' See https://learn.microsoft.com/microsoft-agent-365/admin/connected-platforms. | Source: https://learn.microsoft.com/microsoft-agent-365/admin/connected-platforms
- [unsupported, blocker] What to check, final bullet / admin-path: The connected-platform manual synchronization action is labeled Sync agents. | Found: Searched: 'connected platforms Sync agents'; read connected-platforms and manage-platform-connections. Current instructions describe syncing on demand from a connection's details but do not give the printed Sync agents label. | Fix: Replace the final checklist bullet with 'List your connected platforms and sync on demand from each connection's details before any review.' This is documented at https://learn.microsoft.com/microsoft-agent-365/admin/manage-platform-connections#synchronize-agents.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What it is, final paragraph / behaviour: Microsoft Entra has the narrower inventory of agents with a Microsoft Entra Agent ID. | Found: Identity administrators can see agents that have a Microsoft Entra Agent ID for viewing and managing them. The comprehensive agent inventory, including agents without a Microsoft Entra agent identity, is available in Agent 365. | Fix: Replace the Entra sentence with: 'Microsoft's convergence guidance directs administrators to Entra for Agent ID identities and to Agent 365 for the comprehensive inventory; its separate registry-only-agent guidance still describes viewing agents without identities in Entra.' Cite https://learn.microsoft.com/entra/agent-id/manage-agents-without-identity alongside the convergence page. | Source: https://learn.microsoft.com/entra/agent-id/agent-registry-convergence
- [supported, minor] Risks and limits: The inventory lags and has gaps / availability: Draft visibility is limited to Copilot Studio, excluding Agent Builder, Foundry and SharePoint drafts. | Found: Currently, you can only view draft agents from Copilot Studio. Support for draft agents from other platforms, such as Agent Builder, Foundry, and SharePoint, isn't currently available. | Fix: Add immediately after the draft-visibility sentence: 'Microsoft's total-agent-count guidance instead lists drafts from Copilot Studio or Agent Builder among included agents, so the two pages differ on Agent Builder drafts.' Cite https://learn.microsoft.com/microsoft-agent-365/admin/total-agent-count. | Source: https://learn.microsoft.com/microsoft-agent-365/admin/agent-365-overview
- [supported, minor] Governance controls: User access API / availability: TCM is available only in the global service. | Found: TCM is available only in the global service, not in national clouds. | Fix: Replace the final sentence with: 'TCM remediation and applyOnce guidance says global service only, while the create-monitor API availability table also lists US Government L4 and L5.' Both pages are already cited: https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources and https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta&preserve-view=true. | Source: https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources
- [contradicted, minor] sources / consistency: Supporting or qualifying Microsoft pages used for connection behavior and inventory differences are missing from the sources list. | Found: Sources cite connected-platforms, agent-365-overview and agent-registry-convergence, but omit manage-platform-connections, total-agent-count and manage-agents-without-identity. | Fix: Add these sources together: https://learn.microsoft.com/microsoft-agent-365/admin/manage-platform-connections ; https://learn.microsoft.com/microsoft-agent-365/admin/total-agent-count ; https://learn.microsoft.com/entra/agent-id/manage-agents-without-identity .
-->
