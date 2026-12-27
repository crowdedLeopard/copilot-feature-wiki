---
kind: "concept"
title: "Plugins: who can install a Copilot plugin, and how do you block one?"
slug: "plugins"
summary: "A plugin is an installable package of skills, MCP servers and connectors that extends Copilot and agents. Administrators decide which publishers, users and individual packages are allowed, installed or blocked."
created: "2026-11-23"
updated: "2026-12-15"
version: 5
tags: ["plugins","m365-copilot","cowork","agent-and-plugin-access","tools","skills","mcp","m365-admin-center","admin-controls","agent-365"]
covers: ["agent-and-plugin-access"]
sources:
  - title: "Overview of the Tools page in Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-tools-overview"
    kind: "learn"
  - title: "Manage plugins, skills, and MCP servers"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers"
    kind: "learn"
  - title: "Agent settings in Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-settings"
    kind: "learn"
  - title: "Make plugins and agents available and govern access"
    url: "https://learn.microsoft.com/plugins/govern-plugins"
    kind: "learn"
  - title: "Manage plugins for Copilot Cowork"
    url: "https://learn.microsoft.com/copilot/cowork/cowork-manage-plugins"
    kind: "learn"
  - title: "Manage Copilot Cowork for your organization"
    url: "https://learn.microsoft.com/copilot/cowork/cowork-admin-governance"
    kind: "learn"
  - title: "Plan licensing and cost"
    url: "https://learn.microsoft.com/plugins/cost-considerations"
    kind: "learn"
  - title: "Agent 365 Package Management API overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/overview"
    kind: "learn"
  - title: "List packages"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackages-list"
    kind: "learn"
  - title: "Update Copilot package"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackagedetail-update"
    kind: "learn"
  - title: "copilotPackage: block"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Manage Copilot for legal"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/manage-copilot-for-legal"
    kind: "learn"
  - title: "Supported Agent resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-agent-resources"
    kind: "learn"
  - title: "Supported resources for remediation and applyOnce (preview)"
    url: "https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources"
    kind: "learn"
  - title: "Create configurationMonitor"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    kind: "learn"
  - title: "Microsoft Agent 365"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-agent-365/microsoft-agent-365"
    kind: "learn"
related: ["mcp","app-management","declarative-agents","spending-policies","copilot-credits","cloud-policy","word-legal-plugins-in-copilot","microsoft-copilot-studio-discover-and-add-skills-from-the-skill-catalog"]
controls:
  - governs: "Which publisher categories of plugins users can discover and install"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > Settings > Agent and plugin access > installation settings > publisher category"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers"
    api:
      kind: "graph"
      call: "POST https://graph.microsoft.com/beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "Categories: Microsoft, your organization, certified external publishers. API is the TCM preview (applyOnce, resourceType microsoft.agent.allowedagenttypes); see notes below the table."
  - governs: "Whether users can access agents and plugins at all, or only selected users and groups"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > Settings > User access"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-settings"
    api:
      kind: "graph"
      call: "POST https://graph.microsoft.com/beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "UI options: All users (the default), No users, Specific users or groups. API is the TCM preview (applyOnce, resourceType microsoft.agent.useraccess): everyone or noOne only."
  - governs: "Which users and groups can use an individual plugin"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > Tools > Plugins > plugin > Users > availability option"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers"
    api:
      kind: "graph"
      call: "PATCH https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackagedetail-update"
    note: "Beta; needs Agent 365 licence. Request body sets availableTo and allowedUsersAndGroups."
  - governs: "Which users and groups have a plugin installed for them"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > Tools > plugin > Install"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers"
    api:
      kind: "graph"
      call: "PATCH https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackagedetail-update"
    note: "Beta. Request body sets deployedTo and acquireUsersAndGroups. In the installation pane, choose All users or Specific users or groups, then select Next and Install."
  - governs: "Whether a plugin package is blocked for all users and agents"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > Tools > Plugins > plugin > Block"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers"
    api:
      kind: "graph"
      call: "POST https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}/block"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    note: "Beta; needs Agent 365 licence. Unblocking the plugin package restores access to its associated agents only if any underlying MCP server it requires is also unblocked."
  - governs: "Whether the legal plugin is available in Copilot in Word desktop"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > Policy configurations > Create > Start with the basics > Choose the scope > Configure Settings > Legal Skills in M365 Copilot in Word"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/manage-copilot-for-legal"
    api: null
    note: "Setting name from the Manage Copilot for legal page; the Cowork legal plugin is governed on the Tools page."
confidence: "medium"
dependents: 26
changes:
  - date: "2026-11-23"
    note: "First version of the page: how plugin packages are scoped, installed and blocked in the Microsoft 365 admin center, and what Microsoft documents about their cost."
  - date: "2026-11-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 83 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-23"
    note: "Corrected after verification: added the Tenant Configuration Management preview call for publisher categories and User access, pointed the Word legal setting to its documenting page, and aligned the checklist and notes with the controls."
  - date: "2026-11-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 113 statements not yet confirmed"
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 123 statements not yet confirmed"
  - date: "2026-12-14"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 121 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Corrected after verification: extended the publisher-category and per-plugin availability paths to the final choice, and limited the Purview audit statements to worldwide tenants, since Purview features are not yet supported for Cowork in GCC."
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 118 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-15"
    note: "Corrected after verification: unblocking a plugin restores its agents only once any MCP server it needs is unblocked; open question on Tools Registry licensing narrowed using the Agent 365 service description."
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 121 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-15"
    note: "Corrected after verification: Dynamics 365 Customer Service and Sales integrations, not their Cowork plugins, are enabled by default, and installed Cowork plugins start turned off; TCM cloud availability now notes the two Learn pages differ."
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 125 statements confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 131 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 130 statements not yet confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 122 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 130 statements not yet confirmed"
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 5
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 130
  confirmed: 130
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "ad4adbc3d1b3d4c49731cc396a04869b"
---

## What it is

A plugin is an installable package that bundles capabilities an agent can use, such as skills, MCP servers and connectors. Administrators govern a plugin as one package in the Microsoft 365 admin center, on the **Tools** page under **Agents**.

**What a package can hold**

- **Skills**: reusable instructions or workflows that teach an agent how to do a task consistently.
- **MCP servers**: servers that expose tools and resources an agent can discover and use. See [MCP](/concepts/mcp/).
- **Connectors**: connections to external systems and data sources.

For Copilot Cowork, Microsoft describes a plugin as a package distributed through the Microsoft 365 App Store, in the same M365 app package format as Teams apps, Copilot agents and Office add-ins. When a plugin declares an MCP server, Cowork calls `initialize` and `tools/list` at runtime to discover its tools. Plugins are primarily available to users in the Copilot channel, and the catalogue can include third-party plugins as well as Microsoft's own.

**Publishing is not access.** Publishing a plugin doesn't install it or give users access to its data and services. Approval, availability, installation, consent and connection are separate steps, and availability alone isn't an installation.

The Tools registry is separate from the Agent Registry, which inventories agents. See [Agent and app management](/concepts/app-management/) and [Declarative agents](/concepts/declarative-agents/).

## Why it matters

A plugin is where an agent's reach is decided: it can connect an agent to services outside Microsoft 365, and Microsoft notes that data processed by non-Microsoft services isn't subject to Microsoft agreements. Which publisher categories you allow, and which plugins you scope to which users, decide how much of that users can bring into Copilot.

The controls are layers that don't replace each other: publisher category, organisation-wide user access, per-plugin availability, administrator installation and blocking. Microsoft documents the **User access** setting as defaulting to All users, subject to existing app policies and user assignments, so at that default it does not narrow who can use plugins. The narrowing happens in the other layers.

## Cost and licensing

Users of Cowork plugins must have a Microsoft 365 Copilot licence assigned. Plugin activity in Cowork is metered: Microsoft says tool and skill calls count towards the organisation's consumption. For worldwide administration, Microsoft says access to Cowork is granted only through a spending policy that selects it. See [Copilot Credits](/concepts/copilot-credits/) and [Spending policies](/concepts/spending-policies/) for rates and caps.

Microsoft's plugin cost page says costs vary by product and distribution route, and lists licences, usage-based consumption and hosting for remote MCP servers as separate categories. It states no plugin price. The Package Management API requires a Microsoft Agent 365 licence. For worldwide tenants, Audit Standard provides the Copilot activities logs for Cowork and its plugins at no extra cost.

## Risks and limits

- **Blocking is package-level.** Blocking a plugin blocks its included agents, but associated MCP servers and connectors remain available to other plugins. Blocking an MCP server is a separate action, so a blocked plugin can leave its server reachable by another plugin.
- **Approval is not consent.** Package approval or blocking doesn't grant or revoke connected-service permissions. Administrators can't sign in on users' behalf, so each user still completes the connector's own sign-in or consent.
- **Cowork sharing has no tenant off switch.** Microsoft states there is no single tenant setting that turns off plugin sharing for every user. Organisation-wide publication needs administrator approval, but a user can still share an uploaded plugin with specific people.
- **Blocking applies to new conversations.** Conversations already using the plugin continue until they end.
- **Other controls stay separate.** Copilot Studio and Power Platform can have separate controls for their components, such as data policies; see [Data policies](/concepts/data-policies/).
- **Scoping limits.** Country or region scoping isn't supported for plugin availability: use security groups. Purview Information Barriers aren't currently supported for plugin or skill management and sharing. In tenants where Information Barriers is enabled, embedded knowledge file uploads are blocked at tenant level, preventing affected plugins and skills from being uploaded or published.
- **API limits.** The Graph block and update calls are beta, support delegated permissions only and are not available in the US Government clouds or China-operated cloud.
- **Some plugins sit outside the Tools page.** The Word desktop legal plugin is governed by Cloud Policy. Dynamics 365 Customer Service and Sales integrations are enabled by default; installed Cowork plugins are initially turned off, and each user enables them.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which publisher categories of plugins users can discover and install</strong><br><small>Tenant</small><br><small class="controls__note">Categories: Microsoft, your organization, certified external publishers. API is the TCM preview (applyOnce, resourceType microsoft.agent.allowedagenttypes); see notes below the table.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Settings › Agent and plugin access › installation settings › publisher category <a href="https://learn.microsoft.com/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST https://graph.microsoft.com/beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can access agents and plugins at all, or only selected users and groups</strong><br><small>Tenant</small><br><small class="controls__note">UI options: All users (the default), No users, Specific users or groups. API is the TCM preview (applyOnce, resourceType microsoft.agent.useraccess): everyone or noOne only.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Settings › User access <a href="https://learn.microsoft.com/microsoft-agent-365/admin/agent-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST https://graph.microsoft.com/beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users and groups can use an individual plugin</strong><br><small>App</small><br><small class="controls__note">Beta; needs Agent 365 licence. Request body sets availableTo and allowedUsersAndGroups.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Tools › Plugins › plugin › Users › availability option <a href="https://learn.microsoft.com/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackagedetail-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users and groups have a plugin installed for them</strong><br><small>App</small><br><small class="controls__note">Beta. Request body sets deployedTo and acquireUsersAndGroups. In the installation pane, choose All users or Specific users or groups, then select Next and Install.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Tools › plugin › Install <a href="https://learn.microsoft.com/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackagedetail-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a plugin package is blocked for all users and agents</strong><br><small>App</small><br><small class="controls__note">Beta; needs Agent 365 licence. Unblocking the plugin package restores access to its associated agents only if any underlying MCP server it requires is also unblocked.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Tools › Plugins › plugin › Block <a href="https://learn.microsoft.com/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}/block</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the legal plugin is available in Copilot in Word desktop</strong><br><small>Group</small><br><small class="controls__note">Setting name from the Manage Copilot for legal page; the Cowork legal plugin is governed on the Tools page.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Policy configurations › Create › Start with the basics › Choose the scope › Configure Settings › Legal Skills in M365 Copilot in Word <a href="https://learn.microsoft.com/microsoft-365/admin/manage/manage-copilot-for-legal" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Cowork plugin management needs a tenant administrator or the Copilot administrator role. Reviewing MCP server requests needs the Tools page and the ability to grant tenant-wide consent; Learn names AI Administrator and Global Administrator as meeting both.

**Tenant Configuration Management (TCM) preview.** The calls for the first two rows create a configurationMonitor with mode applyOnce. Its baseline uses resourceType microsoft.agent.allowedagenttypes (properties.valueObject sets areMicrosoftAppsAllowed, areTenantScopedAppsAllowed, areISVAppsAllowed and areMicrosoftCertifiedThirdPartyAppsAllowed) or microsoft.agent.useraccess (userAssignmentCategory set to everyone or noOne), both with resourceVersion 1. The TCM remediation and applyOnce preview resource page says TCM is global-service only; the Create configurationMonitor reference instead lists Global service, US Government L4 and US Government L5 as available. applyOnce supports delegated access only, and it needs a signed-in AI Administrator and the TCM workload permissions. The useraccess schema does not document specific-user or group assignment.

An allowed publisher category doesn't replace a plugin's own user scope. The Agent 365 management page says restricted plugins remain discoverable and eligible users can request access; approve or reject requests under **Agents** > **Tools** > **Requests**. The Cowork management page instead says only the specified users or security groups can view a plugin scoped to specific users or groups. Approval doesn't replace permissions or connection setup for connected services. Users see Microsoft-built plugins even where that category is disabled, but can't install them.

Administrator-installed plugins can't be removed by target users, who can only turn them off for their own conversations. To inventory plugins and skills through Graph, call `GET /v1.0/copilot/admin/catalog/packages` with an `elementTypes` filter. For worldwide tenants, plugin activity appears in Microsoft Purview audit logs under Copilot activities.

## What to check

- Open **Agent and plugin access** and confirm which publisher categories are allowed, especially external publishers.
- Review **User access** and confirm it is not still All users where plugins should be limited.
- Check the **Users** tab of each plugin in use, and note which are available to all users and which to specific groups.
- Compare installed plugins with those you meant to install, since availability is not installation.
- Block any plugin you do not want users or agents to reach.
- Look at the Cloud Policy setting for the Word legal plugin if you use Copilot in Word.

## Open questions

- Microsoft's Agent 365 service description lists viewing plugins, skills and MCP servers in Tools Registry as a core capability included with a Microsoft cloud subscription. The Package Management API separately requires Microsoft Agent 365.
- What is the default for **Agent and plugin access**? Its page doesn't state one.
- TCM preview documents automation for publisher categories and all-users/no-users access; its useraccess schema does not document specific-user or group assignment.
- The Cowork page words availability as available to all users, specific users or groups, or Block, while the Agent 365 page words it as All users, No users or Specific users and groups. Which labels does the current portal show?
- When will the Package Management block and update calls leave beta and gain application permissions?

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui / admin-path: Tenant user access is managed in Microsoft 365 admin center > Agents > Settings > User access. | Found: Select Agents > Settings > User access to manage your organization's agents and plugins. Select who can access agents and plugins within your organization. | Fix: Extend controls[1].ui.path and the rendered table path to 'Agents > Settings > User access > access option'. Retain the note listing All users, No users and Specific users or groups. | Source: https://learn.microsoft.com/microsoft-agent-365/admin/agent-settings
- [supported, minor] Governance controls: layered availability / behaviour: An allowed publisher category does not replace the plugin's individual user scope. | Found: An allowed publisher category doesn't replace the individual plugin's user scope. | Fix: Add https://learn.microsoft.com/plugins/deploy-plugin to sources; it explicitly supports the statement that publisher-category allowance does not replace individual user scope. | Source: https://learn.microsoft.com/plugins/deploy-plugin#choose-the-distribution-method
- [supported, minor] Governance controls: restricted-plugin discovery / behaviour: The Agent 365 management page says restricted plugins remain discoverable. | Found: If a plugin is restricted by organization-level availability settings or by its user availability configuration, users can still discover the plugin in the Copilot channel. | Fix: After this statement add: 'The Agent settings page instead says disabling a non-Microsoft publisher category hides those plugins from the Agent store; the plugin management page's FAQ also says clearing certified external publishers prevents discovery.' Cite https://learn.microsoft.com/microsoft-agent-365/admin/agent-settings#agent-and-plugin-access and https://learn.microsoft.com/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers#frequently-asked-questions. | Source: https://learn.microsoft.com/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers
-->
