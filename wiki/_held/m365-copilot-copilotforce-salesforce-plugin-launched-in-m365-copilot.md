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
  - title: "Supported Agent resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-agent-resources"
    kind: "learn"
  - title: "Supported resources for remediation and applyOnce (preview)"
    url: "https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources"
    kind: "learn"
  - title: "Create configurationMonitor"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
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
    api:
      kind: "graph"
      call: "POST /beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "All users is the default. Options: All users, Specific users or groups, No users. Graph (preview): mode applyOnce, microsoft.agent.useraccess, userAssignmentCategory everyone or noOne only."
  - governs: "Which publisher types of agents and plugins, connectors included, are allowed in bulk"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > Settings > Agent and plugin access"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-federated-connectors"
    api:
      kind: "graph"
      call: "POST /beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "A setting on an individual connector takes precedence. Learn does not state which publisher type the Salesforce connector is listed under. Graph (preview): mode applyOnce, microsoft.agent.allowedagenttypes."
confidence: "high"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-12-11T00:02:46"
changes:
  - date: "2026-12-11"
    note: "New briefing: the admin-published Salesforce federated connector (Copilotforce), its write actions and the Microsoft 365 admin center controls that decide who gets it."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 90 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-11"
    note: "Corrected the Automation note and the User access and Agent and plugin access rows: both settings can be applied through the Microsoft Graph beta Tenant Configuration Management applyOnce monitor (preview)."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 103 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 105 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-16"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 105
  confirmed: 98
  unconfirmed: 3
  contradicted: 4
  attempts: 1
  hash: "11388c34e339b827e9559af8fd578d47"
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
<tr><td data-label="Control"><strong>Which users can use any agent or plugin, connectors included (tenant ceiling)</strong><br><small>Tenant</small><br><small class="controls__note">All users is the default. Options: All users, Specific users or groups, No users. Graph (preview): mode applyOnce, microsoft.agent.useraccess, userAssignmentCategory everyone or noOne only.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Settings › User access <a href="https://learn.microsoft.com/microsoft-agent-365/admin/agent-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which publisher types of agents and plugins, connectors included, are allowed in bulk</strong><br><small>Tenant</small><br><small class="controls__note">A setting on an individual connector takes precedence. Learn does not state which publisher type the Salesforce connector is listed under. Graph (preview): mode applyOnce, microsoft.agent.allowedagenttypes.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Settings › Agent and plugin access <a href="https://learn.microsoft.com/microsoft-365/copilot/connectors/manage-federated-connectors" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

**How the controls combine.** **User access** is the tenant-wide ceiling: a connector's own audience or staged rollout can narrow it but not widen it. A setting made on an individual connector takes precedence over the bulk **Agent and plugin access** setting, and **User access** always applies. The same management page also lists **Tools block / unblock** under **Agents > Tools** for tool-level and connector-level blocking, and **Delete** under **Your connections**.

**Roles.** The federated connector management page names Global Administrator or Search Administrator; the staged rollout page requires an AI administrator. Both statements are Microsoft's; confirm which role your admins hold before rollout.

**What these controls do not reach.** The settings in the table decide who gets the connector. What a user can do once connected is limited by that user's Salesforce permissions, and users review or reset write-tool approvals themselves in Copilot **Settings > Sources**.

**Automation.** Microsoft Learn documents no Microsoft Graph or PowerShell operation for creating this connector, enabling it or its staged rollout at the time of writing (December 2026). Microsoft Graph beta TCM (Tenant Configuration Management) applyOnce supports the everyone and noOne **User access** values, and the publisher-category settings through microsoft.agent.allowedagenttypes (areMicrosoftAppsAllowed, areTenantScopedAppsAllowed, areISVAppsAllowed). The call creates a configurationMonitor with mode `applyOnce` whose baseline holds the resource, with resourceVersion 1. The useraccess schema documents only the everyone and noOne values, not specific users or groups. TCM remediation and applyOnce are in preview through Microsoft Graph beta, and TCM is available only in the global service, not in national clouds. The calling app needs the delegated ConfigurationMonitoring.ReadWrite.All permission, the TCM service principal the delegated CopilotPolicySettings.ReadWrite permission, and the signed-in user the AI Administrator role. The Agent 365 Package Management API (Microsoft Graph beta, Agent 365 licence required) blocks and unblocks packages, which it describes as agents or tools such as plugins, MCP servers and skills.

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

<!-- verifier-findings (2026-12-16, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] What's changing: second paragraph / behaviour: The Salesforce beta MCP server is part of Salesforce Headless 360. | Found: Searched: 'Salesforce connector Headless 360'; read Salesforce connector and admin-published federated connectors. The latter prints a headless-360 endpoint, but neither states this product relationship; the current name is Salesforce Hosted MCP Servers (Beta). | Fix: Replace 'The connector uses the Salesforce beta Model Context Protocol (MCP) server, part of Salesforce Headless 360' with 'The connector uses Salesforce Hosted MCP Servers (Beta), using Model Context Protocol (MCP)'.
- [contradicted, blocker] front matter: licensing.notes; Cost and licensing: Licence; Scope: Users / licensing: The quoted user prerequisites identify Salesforce licences and Microsoft 365 Copilot access without the required named Salesforce permission set. | Found: Salesforce licenses, the **Salesforce in Microsoft Copilot User** permission set, and Microsoft 365 Copilot licenses for the users who use the connector. Salesforce doesn't provide Microsoft 365 Copilot licenses. | Fix: Replace the obsolete prerequisite quotation with 'Salesforce licenses, the Salesforce in Microsoft Copilot User permission set, and Microsoft 365 Copilot licenses for the users who use the connector.' Mirror these three prerequisites in licensing.notes and Scope: Users; retain the audience and sign-in conditions. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/salesforce-admin-published-federated-connector
- [contradicted, blocker] Governance guidance: Before rollout; What's changing; Cost and licensing: Indirect costs / behaviour: Salesforce app setup is presented as manually creating an External Client App with callback, scopes, PKCE and JWT settings, without the Salesforce Go fallback condition. | Found: Salesforce Go creates the External Client App that Copilot uses for OAuth 2.0 sign-in, so you don't need to configure it manually. | Fix: Replace 'an External Client App that a Salesforce administrator creates' with 'an External Client App created through Salesforce Go, or manually if Salesforce Go is unavailable'. Qualify the manual-creation reference in Indirect costs the same way. Remove the Before rollout bullet directing manual app creation: that is now a conditional fallback and has no Salesforce-side control row. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/salesforce-admin-published-federated-connector
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[4].api; controls[4].note; Governance controls table; Automation / command: POST /beta/admin/configurationManagement/configurationMonitors with applyOnce can apply microsoft.agent.allowedagenttypes publisher-category settings. | Found: These resources also support remediation and applyOnce. ... "resourceType": "microsoft.agent.allowedagenttypes" ... "areMicrosoftAppsAllowed": true, "areTenantScopedAppsAllowed": true, "areISVAppsAllowed": false | Fix: Keep the call unchanged. Append to controls[4].note and the rendered row: 'The baseline resource sets properties.valueObject.areMicrosoftAppsAllowed, properties.valueObject.areTenantScopedAppsAllowed and properties.valueObject.areISVAppsAllowed.' These deciding properties are documented in the allowedagenttypes sample baseline. | Source: https://learn.microsoft.com/graph/utcm-agent-resources
- [supported, minor] Governance controls: What these controls do not reach / admin-path: Users review or reset write-tool approvals through Copilot Settings > Sources. | Found: Users can review or reset tool permissions in Copilot by going to **Settings** > **Sources** and selecting the connector. The **Tools** section groups the connector's **Write/Delete tools** separately from its **Read tools**. | Fix: Complete the route as 'Copilot Chat > Settings > Sources > connector > Tools > Write/Delete tools'; users expand Write/Delete tools to review individual tool approval settings. | Source: https://learn.microsoft.com/microsoft-365/copilot/connectors/federated-connectors-overview
- [supported, minor] Governance controls: Automation / availability: TCM is available only in the global service, not in national clouds. | Found: TCM is available only in the global service, not in national clouds. | Fix: Replace the blanket sentence with 'The remediation/applyOnce guidance says TCM is global-only; the Create configurationMonitor reference separately lists Global, US Government L4 and US Government L5 availability.' Both pages are already cited. | Source: https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources
- [contradicted, minor] Governance guidance: Before rollout; Governance controls table / consistency: The checklist tells admins to review Salesforce profiles and permission sets, but the controls table does not cover Salesforce permissions. | Found: Decide with the Salesforce administrator which Salesforce profiles and permission sets the pilot users hold. The five rows cover connector setup, enablement, staging, User access and publisher access, not Salesforce permissions. | Fix: Remove the Before rollout checklist bullet about Salesforce profiles and permission sets because it has no corresponding control row. Retain the verified Salesforce-permissions explanation in the body; do not add a row during correction.
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The checklist tells admins to review Salesforce and Purview audit activity, but the controls table has no audit row. | Found: Review Salesforce's audit trail for actions made through the connector, and Copilot activity in Microsoft Purview. The controls table has no audit row. | Fix: Remove the After rollout audit-review checklist bullet because it has no corresponding control row. Keep the supported audit statements and the open question about connector-specific Purview events.
- [unsupported, minor] rationale: risk / behaviour: The connector can delete Salesforce users. | Found: Searched: 'Salesforce Copilotforce connector delete users delete triggers'; read Salesforce connector What users can do and returned excerpts. The connector page states create, deactivate or freeze users, not delete users; other results concern the separate Sales agent integration. | Fix: Replace the rationale's operation list with 'it can create, update and delete Salesforce records, create, deactivate or freeze users, and read, write and deploy Apex triggers'.
- [unsupported, minor] rationale: risk / behaviour: The connector can delete Apex triggers. | Found: Searched: 'Salesforce Copilotforce connector delete users delete triggers'; read Salesforce connector What users can do and returned excerpts. The connector page documents reading, writing and deploying Apex triggers, but does not state trigger deletion. | Fix: Use the same corrected rationale operation list: 'it can create, update and delete Salesforce records, create, deactivate or freeze users, and read, write and deploy Apex triggers'.
-->
