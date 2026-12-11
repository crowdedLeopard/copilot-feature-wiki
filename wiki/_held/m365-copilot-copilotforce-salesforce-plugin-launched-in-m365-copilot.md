---
title: "Microsoft 365 Copilot: Salesforce connector (Copilotforce) brings live Salesforce data and actions into Copilot"
slug: "m365-copilot-copilotforce-salesforce-plugin-launched-in-m365-copilot"
roadmapId: 583107
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "An admin-published federated connector lets Copilot Chat and Cowork users read and change Salesforce data as themselves. Nothing reaches users until an admin creates the connector and picks its audience."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Users need Salesforce licences and Microsoft 365 Copilot access; the federated connectors overview lists a Microsoft 365 Copilot licence among the conditions for seeing any federated connector. No separate price or meter for the connector is published."
audiences: ["m365-admin","security","service-owner","change-adoption"]
tags: ["m365-copilot","copilot-chat","cowork","copilot-connectors","federated-connectors","salesforce","mcp","write-actions","third-party-apps","skills"]
sources:
  - title: "Microsoft 365 Roadmap 583107"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=583107"
    kind: "roadmap"
  - title: "Salesforce connector (preview) - Copilotforce"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/salesforce-admin-published-federated-connector"
    kind: "learn"
  - title: "Admin-published federated connectors"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/admin-published-federated-connectors"
    kind: "learn"
  - title: "Federated connectors overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/federated-connectors-overview"
    kind: "learn"
  - title: "Manage federated connector availability"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-federated-connectors"
    kind: "learn"
  - title: "Staged rollout for connectors"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout"
    kind: "learn"
  - title: "Agent settings in Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-settings"
    kind: "learn"
  - title: "Agent 365 Package Management API overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/overview"
    kind: "learn"
videos: []
related: ["copilot-connectors","m365-copilot-integrate-the-sales-development-agent-with-salesforce","mcp","m365-copilot-enable-semantic-model-in-sales-agent"]
controls:
  - governs: "Whether the Salesforce connector exists in the tenant, and its initial audience"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > connector gallery > Salesforce"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/salesforce-admin-published-federated-connector"
    api: null
    note: "The audience (selected users or groups, or the whole organisation) is chosen later in the same setup, before Create. Needs the client ID and secret of the Salesforce External Client App."
  - governs: "Whether the published Salesforce connection is on or paused"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your connections > connector > Enable / Disable"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-federated-connectors"
    api: null
    note: "Pauses the connector without removing its configuration."
  - governs: "Which users and groups get the Salesforce connection"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connector > Staged Rollout > Edit"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout"
    api: null
    note: "AI administrator. Up to 100 users and 15 Microsoft 365 groups. Cannot widen beyond User access."
  - governs: "Which users can use any agent or plugin, connectors included (tenant ceiling)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > Settings > User access"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-settings"
    api: null
    note: "All users is the default. Options: All users, Specific users or groups, No users."
  - governs: "Which publisher types of agents and plugins, connectors included, are allowed in bulk"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > Settings > Agent and plugin access"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-federated-connectors"
    api: null
    note: "A setting on an individual connector takes precedence. Learn does not state which publisher type the Salesforce connector is listed under."
confidence: "high"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-12-11T00:02:46"
changes:
  - date: "2026-12-11"
    note: "New briefing: the admin-published Salesforce federated connector (Copilotforce), its write actions and the Microsoft 365 admin center controls that decide who gets it."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 90 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-11"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 90
  confirmed: 88
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "5a45ee58efe594114dd68450eb3c1421"
---

## What's changing

A Salesforce connector, also called Copilotforce, brings live Salesforce CRM data and Salesforce-built skills into Microsoft 365 Copilot. It is an admin-published federated connector: an administrator creates it in the Microsoft 365 admin center from a Microsoft-provided template, supplies the client ID and secret of an External Client App that a Salesforce administrator creates, and chooses the audience. The Learn page says Microsoft and Salesforce jointly maintain the connector, and applies it to Microsoft 365 Copilot Chat and Copilot Cowork.

The connector uses the Salesforce beta Model Context Protocol (MCP) server, part of Salesforce Headless 360. Copilot discovers Salesforce operations at runtime through four tools (Discover, Describe, Dispatch and Dispatch (Read-Only)), and the Learn page says the available actions can change as Salesforce adds capabilities. Depending on the user's Salesforce permissions, users can work with records, create, deactivate or freeze Salesforce users and assign permission sets, read, write and deploy Apex triggers, configure named credentials and manage Commerce Cloud orders. Salesforce skills add guided sales workflows such as account planning, pipeline reviews and outreach drafts, and some of them also draw on the user's email, calendar, Teams chats and files.

Each user signs in with their own Salesforce credentials the first time they ask a Salesforce question, and every action runs as that signed-in user. Data is retrieved at query time and is not indexed or stored permanently. This connector does not replace the Salesforce CRM synced connector, which indexes content for search.

The roadmap item is **In development** with a target of January CY2027 for General Availability on the web, in the Worldwide cloud. Its description, and the Learn page, say the connector is already in public preview; the Learn page says Microsoft will announce general availability later. The preview uses Salesforce's beta MCP server, so the behaviour described here is the preview's.

## Why it matters

The connector lets Copilot change data in Salesforce as well as read it, and the operations go well beyond sales records: user administration, permission sets and Apex deployment are in scope for anyone whose Salesforce profile allows them. The Microsoft-side controls decide who sees the connector; what each user can do is decided in Salesforce. A Salesforce administrator who is in the audience can therefore run administrative changes from a chat prompt, subject to the approval prompt.

Nothing reaches users until an admin creates the connector, so a tenant that does nothing is not exposed through this connector. The decisions sit with whoever creates it: which audience, which Salesforce users and permission sets, and whether the Salesforce Beta Services Agreement that governs the preview is acceptable. Expect support requests to be split between Microsoft and Salesforce.

## Risk assessment

**Data exposure**
- Salesforce data is fetched at query time and not stored permanently in Microsoft 365; Salesforce enforces object, field, record-sharing, role and territory access at query time.
- Write actions export Customer Data to Salesforce. Some skills combine Salesforce records with Outlook email, calendar, Teams chats and SharePoint or OneDrive files, so content from Microsoft 365 can end up in Salesforce tasks, events or account plans.
- The agent settings page warns that data processed by non-Microsoft services is not subject to Microsoft agreements, and the preview is subject to the Salesforce Beta Services Agreement.

**Security & identity**
- Every action runs as the signed-in Salesforce user and Salesforce records it in its own audit trail under that user. The External Client App grants the `mcp_api` scope and **Perform requests at any time (refresh_token, offline_access)**; confirm with the Salesforce administrator how those tokens are revoked.
- The Microsoft 365 admin center decides who gets the connector; what each user can do through it is limited by that user's Salesforce permissions.

**Autonomy & actions**
- Write, update and delete tools default to **Needs approval**, but a user can choose **Always allow** per tool, after which Copilot stops asking until the user changes it or the publisher changes the tool. Write tools are part of the connector and are not enabled separately.
- The Salesforce operation library grows independently of the connector, so the set of actions can widen without a change in the Microsoft 365 admin center.

**Change & support**
- An older Salesforce MCP listing may also be enabled, giving users two Salesforce entries; the Learn page suggests disabling the older listing.
- Support is split: Salesforce handles its organisation, the MCP server, the External Client App and skill content; Microsoft handles setup, deployment and display in Copilot.

## Cost and licensing

**Licence.** The Salesforce connector page lists "Salesforce licenses and Microsoft 365 Copilot access for the users who use the connector" as a prerequisite, along with a Salesforce organisation on a supported edition with the Salesforce MCP server enabled. The federated connectors overview lists a Microsoft 365 Copilot licence among the conditions for a user to see any federated connector.

**Meter.** The connector page publishes no price or meter of its own for the connector.

**Indirect costs.** Admin time in two systems: a Salesforce administrator creates and maintains the External Client App and permission sets, and a Microsoft 365 administrator creates the connector and manages its audience. The list of Salesforce editions that support the MCP server is not given on the Learn page.

## Scope

- **Users:** people in the audience the admin chooses (selected users or groups, or the whole organisation) who also hold Salesforce licences and Microsoft 365 Copilot access, and who sign in to Salesforce through the connector.
- **Experiences:** the Salesforce page applies to Microsoft 365 Copilot Chat and Copilot Cowork. The Researcher agent keeps federated connectors read-only.
- **Admin roles:** the federated connector management page names Global Administrator or Search Administrator; the staged rollout page says an AI administrator is needed for staged rollout. A Salesforce administrator creates the External Client App.
- **Clouds and platforms:** the roadmap item lists Worldwide (Standard Multi-Tenant) and Web.
- **Rollout:** after creation the connector is typically ready to test within 30 minutes; changes to availability settings can take up to 10 minutes to take effect.

## Governance guidance

### Before rollout
- Decide with the Salesforce administrator which Salesforce profiles and permission sets the pilot users hold, since user administration and Apex deployment are available to anyone Salesforce allows.
- Review the Salesforce Beta Services Agreement with legal or procurement before creating the connector during preview.
- Check **Agents > Settings > User access** and **Agent and plugin access** so you know the ceiling the connector's audience will sit under.
- Have the Salesforce administrator create the External Client App with the callback URL, scopes, PKCE and JWT settings the Learn page lists, and test in a Salesforce sandbox or developer organisation first.

### At rollout
- Create the connector from **Copilot > Connectors** with a pilot group as the audience rather than the whole organisation.
- Give the connection a distinct name, and disable the older Salesforce MCP listing if it is enabled.
- Tell pilot users that write actions ask for approval, and what **Always allow** does before they choose it.

### After rollout
- Widen or narrow the audience through the connection's **Staged Rollout** setting as the pilot findings come in.
- Review Salesforce's audit trail for actions made through the connector, and Copilot activity in Microsoft Purview.
- Re-check the connector page when Microsoft announces general availability, as preview behaviour may change.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Salesforce connector exists in the tenant, and its initial audience</strong><br><small>Tenant</small><br><small class="controls__note">The audience (selected users or groups, or the whole organisation) is chosen later in the same setup, before Create. Needs the client ID and secret of the Salesforce External Client App.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › connector gallery › Salesforce <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/salesforce-admin-published-federated-connector" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the published Salesforce connection is on or paused</strong><br><small>App</small><br><small class="controls__note">Pauses the connector without removing its configuration.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your connections › connector › Enable / Disable <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-federated-connectors" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users and groups get the Salesforce connection</strong><br><small>Group</small><br><small class="controls__note">AI administrator. Up to 100 users and 15 Microsoft 365 groups. Cannot widen beyond User access.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connector › Staged Rollout › Edit <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/staged-rollout" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users can use any agent or plugin, connectors included (tenant ceiling)</strong><br><small>Tenant</small><br><small class="controls__note">All users is the default. Options: All users, Specific users or groups, No users.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Settings › User access <a href="https://learn.microsoft.com/microsoft-agent-365/admin/agent-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which publisher types of agents and plugins, connectors included, are allowed in bulk</strong><br><small>Tenant</small><br><small class="controls__note">A setting on an individual connector takes precedence. Learn does not state which publisher type the Salesforce connector is listed under.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Settings › Agent and plugin access <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-federated-connectors" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

**How the controls combine.** **User access** is the tenant-wide ceiling: a connector's own audience or staged rollout can narrow it but not widen it. A setting made on an individual connector takes precedence over the bulk **Agent and plugin access** setting, and **User access** always applies. The same management page also lists **Tools block / unblock** under **Agents > Tools** for tool-level and connector-level blocking, and **Delete** under **Your connections**.

**Roles.** The federated connector management page names Global Administrator or Search Administrator; the staged rollout page requires an AI administrator. Both statements are Microsoft's; confirm which role your admins hold before rollout.

**What these controls do not reach.** The settings in the table decide who gets the connector. What a user can do once connected is limited by that user's Salesforce permissions, and users review or reset write-tool approvals themselves in Copilot **Settings > Sources**.

**Automation.** Microsoft Learn documents no Microsoft Graph or PowerShell operation for creating this connector, enabling it, its staged rollout or the **User access** and **Agent and plugin access** settings at the time of writing (December 2026). The Agent 365 Package Management API (Microsoft Graph beta, Agent 365 licence required) blocks and unblocks packages, which it describes as agents or tools such as plugins, MCP servers and skills.

## Open questions

- Which publisher type (Microsoft, your organisation or external publisher) does the Salesforce connector fall under in **Agent and plugin access**? Watch the manage federated connectors page.
- Can admins keep the connector's write tools at **Needs approval** for everyone, or block the Dispatch tool, so that users cannot choose **Always allow**? Watch the federated connectors overview and the Agents > Tools documentation.
- Which Salesforce editions support the MCP server, and will general availability still depend on Salesforce's beta MCP server and the Beta Services Agreement? Watch the Salesforce connector page and Message center.
- Will the older Salesforce MCP listing be retired when this connector reaches general availability? Watch Message center.
- Which Microsoft Purview audit events record actions made through this connector?

<!-- rationale
risk: Medium. Nothing happens until an admin creates the connector, but once published it can create, update and delete Salesforce records, users and Apex triggers as the signed-in user, gated by per-user approval prompts and Salesforce permissions.
cost: Low. Users need Salesforce licences and Microsoft 365 Copilot access; the connector page publishes no separate price or meter, so the known cost is admin time in Microsoft 365 and Salesforce.
impact: Medium. Only users an admin places in the connector's audience see it, typically sales and account teams who already hold Salesforce and Microsoft 365 Copilot licences.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[3].api; Governance controls: Automation / absence: Microsoft Learn documents no Graph or PowerShell operation for the User access setting. | Found: These resources also support remediation and applyOnce. userAssignmentCategory | Write | String | Specifies whether all users or no users can access agents and plugins. | everyone, noOne | Fix: Replace controls[3].api null with kind graph, call 'POST /beta/admin/configurationManagement/configurationMonitors', docs 'https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta'. Add to its note: 'Preview, global service only. Set mode to applyOnce and status to active; baseline.resources contains resourceType microsoft.agent.useraccess, resourceVersion 1, and properties.valueObject.userAssignmentCategory set to everyone or noOne. This schema does not document specific-user/group assignment. Requires delegated ConfigurationMonitoring.ReadWrite.All for the caller, delegated CopilotPolicySettings.ReadWrite for the TCM service principal, and AI Administrator for the signed-in user.' Cite https://learn.microsoft.com/graph/utcm-agent-resources and https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources. Remove User access from the Automation paragraph's list of undocumented operations and replace that part with 'Microsoft Graph beta TCM applyOnce supports the everyone and noOne User access values.' | Source: https://learn.microsoft.com/graph/utcm-agent-resources#useraccess-resource-type
- [contradicted, blocker] controls[4].api; Governance controls: Automation / absence: Microsoft Learn documents no Graph or PowerShell operation for Agent and plugin access. | Found: These resources also support remediation and applyOnce. Controls which types of apps, agents, and plugins users can see in their store and install. The author of an app, agent, or plugin determines its type. | Fix: Replace controls[4].api null with kind graph, call 'POST /beta/admin/configurationManagement/configurationMonitors', docs 'https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta'. Add to its note: 'Preview, global service only. Set mode to applyOnce and status to active; baseline.resources contains resourceType microsoft.agent.allowedagenttypes, resourceVersion 1, and properties.valueObject.areMicrosoftAppsAllowed, areTenantScopedAppsAllowed and areISVAppsAllowed for the publisher categories. Requires delegated ConfigurationMonitoring.ReadWrite.All for the caller, delegated CopilotPolicySettings.ReadWrite for the TCM service principal, and AI Administrator for the signed-in user.' Cite https://learn.microsoft.com/graph/utcm-agent-resources and https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources. Remove Agent and plugin access from the Automation paragraph's list of undocumented operations and replace that part with 'Microsoft Graph beta TCM applyOnce supports the publisher-category settings through microsoft.agent.allowedagenttypes.' | Source: https://learn.microsoft.com/graph/utcm-agent-resources#allowedagenttypes-resource-type
-->
