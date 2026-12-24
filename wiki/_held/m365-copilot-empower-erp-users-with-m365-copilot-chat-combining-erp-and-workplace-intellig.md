---
title: "Dynamics 365 finance and operations: Microsoft 365 Copilot Chat pane that reads and changes ERP data"
slug: "m365-copilot-empower-erp-users-with-m365-copilot-chat-combining-erp-and-workplace-intellig"
roadmapId: 582070
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)","Dynamics 365 Finance and Operations cross-app"]
summary: "Microsoft 365 Copilot Chat opens in a side pane in finance and operations apps and can look up, summarise and change ERP records as the user. It is off by default: admins activate the agent in Microsoft 365 and enable the feature per environment."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "July CY2027"
previewDate: "December CY2026"
risk: "low"
cost: "variable"
impact: "medium"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "Preview documentation: eligible Finance, Supply Chain Management, Commerce, Project Operations and Human Resources licences include the basic embedded experience; grounding in Microsoft 365 content needs an additional eligible Microsoft 365 Copilot entitlement."
audiences: ["service-owner","m365-admin","security","finops"]
tags: ["m365-copilot","copilot-chat","dynamics-365","finance-and-operations","agent-registry","mcp","security-roles","data-residency","copilot-credits"]
sources:
  - title: "Use Copilot in Dynamics 365 ERP apps (preview)"
    url: "https://learn.microsoft.com/dynamics365/fin-ops-core/fin-ops/copilot/copilot-erp-use"
    kind: "learn"
  - title: "Turn on Copilot in Dynamics 365 ERP apps (preview)"
    url: "https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/copilot/copilot-erp-enable"
    kind: "learn"
  - title: "Use Model Context Protocol for finance and operations apps"
    url: "https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/copilot/copilot-mcp"
    kind: "learn"
  - title: "Governance and lifecycle actions for agents available in Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 582070"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582070"
    kind: "roadmap"
  - title: "December 2026 announcements"
    url: "https://learn.microsoft.com/partner-center/announcements/2026-december#copilot-credit-billing-for-dynamics-365-agents-and-tools"
    kind: "learn"
  - title: "Data management package REST API"
    url: "https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/data-entities/data-management-api#importfrompackage"
    kind: "learn"
  - title: "Feature management overview"
    url: "https://learn.microsoft.com/dynamics365/fin-ops-core/fin-ops/get-started/feature-management/feature-management-overview#data-entities"
    kind: "learn"
  - title: "Import or export a customized security configuration by using Data management"
    url: "https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/sysadmin/import-export-customized-security"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/microsoft-365/copilot/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Overview of Copilot capabilities in finance and operations apps"
    url: "https://learn.microsoft.com/dynamics365/fin-ops-core/fin-ops/copilot/copilot-for-finance-operations#the-copilot-button"
    kind: "learn"
  - title: "Which users can use the Dynamics 365 ERP apps agent, in the Microsoft 365 Copilot app and in the pane (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackagedetail-update"
    kind: "learn"
  - title: "Blocking or unblocking the agent for the whole organisation (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    kind: "learn"
videos: []
related: ["dynamics-365-finance-and-operations-cross-app-boost-productivity-with-copilot-use-copilot","mcp","agent-registry","dynamics-365-finance-and-operations-cross-app-boost-productivity-with-copilot-boost-agent","copilot-credits"]
controls:
  - governs: "Which users can use the Dynamics 365 ERP apps agent, in the Microsoft 365 Copilot app and in the pane"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > All Agents > Dynamics 365 ERP apps > Activate"
      docs: "https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/copilot/copilot-erp-enable"
    api:
      kind: "graph"
      call: "PATCH https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackagedetail-update"
    note: "Sign in as an AI admin; deploy to all users or specific users and groups. The request body sets allowedUsersAndGroups and acquireUsersAndGroups. Beta; needs a Microsoft Agent 365 licence."
  - governs: "Whether the M365 Copilot pane is available in a finance and operations environment"
    scope: "environment"
    ui:
      surface: "Finance and operations apps"
      path: "System administration > Workspaces > Feature management > M365 Copilot Chat > Enable now"
      docs: "https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/copilot/copilot-erp-enable"
    api:
      kind: "rest"
      call: "POST /data/DataManagementDefinitionGroups/Microsoft.Dynamics.DataEntities.ImportFromPackage"
      docs: "https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/data-entities/data-management-api#importfrompackage"
    note: "On for the whole environment once enabled. Disabling removes the pane; the agent stays in the Microsoft 365 Copilot app. API is a bulk Feature management package import, not a toggle."
  - governs: "Blocking or unblocking the agent for the whole organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > All agents > agent > Block"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions"
    api:
      kind: "graph"
      call: "POST https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}/block"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    note: "Restricts access to the agent across the organisation. Graph call is beta and needs a Microsoft Agent 365 licence."
  - governs: "Which finance and operations users can open the M365 Copilot pane"
    scope: "user"
    ui:
      surface: "Finance and operations apps"
      path: "System administration > Security > Security configuration > Role > System user > Privileges > SysM365CopilotChatView > Remove"
      docs: "https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/copilot/copilot-erp-enable"
    api:
      kind: "rest"
      call: "POST /data/DataManagementDefinitionGroups/Microsoft.Dynamics.DataEntities.ImportFromPackage"
      docs: "https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/data-entities/data-management-api#importfrompackage"
    note: "Grant the privilege to a pilot role before publishing under Unpublished objects; publishing the removal first leaves nobody able to open the pane. API is a bulk security configuration import."
confidence: "high"
created: "2026-12-11"
updated: "2026-12-16"
roadmapModified: "2026-12-11T00:03:54"
changes:
  - date: "2026-12-11"
    note: "New briefing: preview Learn pages document the default (off), licensing, agent activation, Feature management and the security privilege for a phased rollout."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 7 of 71 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-11"
    note: "Corrected: the MCP meter now reflects Microsoft's January 2027 move of ERP MCP tools to usage-based billing (cost now variable, risk now low); added the Data management ImportFromPackage API for both finance and operations controls."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 84 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 92 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-16"
    note: "Corrected: rollout guidance and scope now say Microsoft limits the preview to sandbox environments, not production; removed the security-role review step that had no matching control row."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 92 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 91 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 94 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 100 statements not yet confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 100 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 3
verification:
  status: "held"
  date: "2026-12-24"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 100
  confirmed: 98
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "9fb35c2c568612ce15dbb21a6c3b1b0b"
---

## What's changing

Microsoft 365 Copilot Chat opens in a pane inside Dynamics 365 finance and operations apps, where users ask questions about ERP data in plain language and can ask Copilot to add, update or remove records. Microsoft Learn documents it in preview as **Copilot in Dynamics 365 ERP apps**. The pane runs the **Dynamics 365 ERP apps** agent, which is also available in the Microsoft 365 Copilot app; inside finance and operations apps it knows which page and record the user has open.

Users open it by selecting **Copilot** and then **M365 Copilot** in a switcher. The existing Copilot sidecar stays, renamed **App Chat** in that switcher. Copilot shows only data the user already has permission to see, asks the user to allow each change before it makes it, and makes the change as that user, with the app's business logic, validations and workflows applied. Copilot connects to the environment through the Dynamics 365 ERP MCP server. The roadmap item adds that users can connect financial tasks with emails, meetings, documents and Teams conversations; the Learn page ties that grounding to a Microsoft 365 Copilot entitlement.

The feature is off by default. An administrator activates the agent in the Microsoft 365 admin center and turns on **M365 Copilot Chat** in Feature management for each environment. The Learn pages are marked prerelease, and say the preview and Frontier labels refer to the same prerelease experience; Microsoft tuned and measured the preview first on procure-to-pay processes.

The roadmap item is **In development**, with preview targeted for December CY2026 and general availability for July CY2027, on the web in Worldwide (Standard Multi-Tenant). The roadmap says enablement and licensing details will be documented on Microsoft Learn at release; the preview Learn pages already state both, so expect them to change by general availability.

## Why it matters

This puts a write-capable agent over the ERP system of record. Its reach is bounded by each user's finance and operations security roles, so loosely scoped roles now matter twice: a user who can technically change a credit limit or delete a requisition can now do it by asking. Microsoft's own page warns that Copilot can choose the wrong record or value, and a delete made from Copilot cannot be undone. Nothing changes until an administrator activates the agent and enables the feature, so there is time to decide who pilots it.

The controls sit in two places, and they are not equivalent. Turning the feature off in Feature management removes the pane but leaves the agent in the Microsoft 365 Copilot app; only removing the agent stops data flowing between Microsoft 365 and finance and operations apps. Enabling the feature also brings ERP data under the Microsoft 365 terms and data residency commitments, which legal and data protection owners will want to read before anyone selects **Enable now**.

## Risk assessment

**Data exposure**
- ERP data shared through the pane is subject to the Microsoft 365 terms and data residency commitments in the Product Terms and the Data Protection Addendum, per the Feature management disclosure. Have data protection owners read that disclosure before enabling.
- Users with a Microsoft 365 Copilot entitlement can ground answers in email, chats and files alongside ERP data, so answers can mix the two. [Microsoft 365 Copilot](https://learn.microsoft.com/microsoft-365/copilot/microsoft-365-copilot-privacy) respects existing content permissions and the usage rights on content encrypted by Microsoft Purview Information Protection, including encryption applied through sensitivity labels.

**Security & identity**
- Copilot acts as the signed-in user and cannot make a change the user cannot make in the app; over-broad finance and operations roles are the exposure. Review roles for pilot users before granting the **SysM365CopilotChatView** privilege.
- Copilot cannot use Feature management, Users, User groups or security configuration pages, which keeps it away from those administration tasks.

**Autonomy & actions**
- Copilot can create, update and delete records after the user allows each change. A wrong record or value is possible even when roles allow the change, and deletes cannot be undone from Copilot. Train pilot users to check the record ID, legal entity and each value in the confirmation.
- Records with lines are created header first and lines in separate steps; a failed step can leave a partial record that users must check before retrying.

**Change & support**
- Users meet a new switcher: the old sidecar becomes **App Chat**. Expect questions about which option to use.
- Preview limits include shortened list answers, slow responses on large analyses and no search of the organisation's SharePoint documentation in this preview.

## Cost and licensing

**Licence.** The Learn page [Turn on Copilot in Dynamics 365 ERP apps](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/copilot/copilot-erp-enable) (preview) says users need an eligible Dynamics 365 licence and an eligible Microsoft 365 subscription that provides access to Microsoft 365 Copilot Chat. Eligible Finance, Supply Chain Management, Commerce, Project Operations and Human Resources licences, including Finance Premium and Supply Chain Management Premium, include the basic embedded experience without an additional Microsoft 365 Copilot licence. Grounding in Microsoft 365 content such as email, chats and files needs an additional eligible Microsoft 365 Copilot entitlement. Licensing does not grant extra access to ERP data or actions.

**Meter.** Copilot reaches the environment through the Dynamics 365 ERP MCP server. The current [MCP page](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/copilot/copilot-mcp) distinguishes Copilot Studio from other clients: it bills tool calls from agents built on clients other than Copilot Studio at 0.1 Copilot Credits per tool call, with Finance Premium and Supply Chain Management Premium users exempt. Microsoft's [10 December 2026 announcement](https://learn.microsoft.com/partner-center/announcements/2026-december#copilot-credit-billing-for-dynamics-365-agents-and-tools) says ERP MCP tools move to usage-based billing from 4 to 31 January 2027, at 0.1 Copilot Credits per call, including MCP tool usage previously included with Dynamics 365 Premium or other qualifying licences. Confirm the transition's treatment of this embedded agent before deployment. See [Copilot Credits](/concepts/copilot-credits/).

**Indirect costs.** Admin time to stage roles and the agent deployment, and user training on approving changes.

**Not yet published.** The roadmap says licensing will be documented at release; licensing for general availability (target July CY2027) may differ from the preview page.

## Scope

- **Users:** finance and operations users with an eligible Dynamics 365 licence and Microsoft 365 Copilot Chat access; Microsoft 365 grounding for those with a Microsoft 365 Copilot entitlement (preview documentation).
- **Roles:** an AI admin activates the agent in the Microsoft 365 admin center. Access to the pane is governed by the **SysM365CopilotChatView** privilege, which by default sits on the **System user** role.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** Web.
- **Rollout:** while it is in preview, Microsoft says to use it only in sandbox environments, not in production environments. Feature management turns it on for the whole environment; a pilot is staged with security roles and the agent's user and group deployment.
- **Out of scope:** the Dynamics 365 ERP apps plugin for Copilot Cowork, which Learn describes as a different experience.

## Governance guidance

### Before rollout
- Read the **M365 Copilot Chat** disclosure in Feature management with legal and data protection owners, because enabling brings ERP data under Microsoft 365 terms and data residency commitments.
- Decide the pilot group and whether it needs Microsoft 365 grounding, which needs a Microsoft 365 Copilot entitlement.
- Confirm with Microsoft or your partner how the January 2027 move of ERP MCP tools to usage-based billing, at 0.1 Copilot Credits per call, treats this embedded agent before a wide rollout.

### At rollout
- Activate the **Dynamics 365 ERP apps** agent in the Microsoft 365 admin center for the pilot users and groups only, not all users.
- Remove **SysM365CopilotChatView** from **System user**, add it to a pilot role, then publish; publishing the removal before granting the privilege elsewhere leaves nobody able to open the pane.
- Enable **M365 Copilot Chat** in Feature management only in a sandbox environment, not production, and ask users to refresh their browser.
- Brief users to check the record ID, legal entity and values before allowing a change, and that deletes cannot be undone.

### After rollout
- Check that the agent's deployment in the Microsoft 365 admin center matches the finance and operations pilot role, because the agent also appears in the Microsoft 365 Copilot app.
- Block or remove the agent if data must stop flowing; disabling the feature removes only the pane.
- Recheck licensing and the Learn pages at general availability (target July CY2027).

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users can use the Dynamics 365 ERP apps agent, in the Microsoft 365 Copilot app and in the pane</strong><br><small>User</small><br><small class="controls__note">Sign in as an AI admin; deploy to all users or specific users and groups. The request body sets allowedUsersAndGroups and acquireUsersAndGroups. Beta; needs a Microsoft Agent 365 licence.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › All Agents › Dynamics 365 ERP apps › Activate <a href="https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/copilot/copilot-erp-enable" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackagedetail-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the M365 Copilot pane is available in a finance and operations environment</strong><br><small>Environment</small><br><small class="controls__note">On for the whole environment once enabled. Disabling removes the pane; the agent stays in the Microsoft 365 Copilot app. API is a bulk Feature management package import, not a toggle.</small></td><td data-label="Admin UI"><strong>Finance and operations apps</strong><br>System administration › Workspaces › Feature management › M365 Copilot Chat › Enable now <a href="https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/copilot/copilot-erp-enable" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>POST /data/DataManagementDefinitionGroups/Microsoft.Dynamics.DataEntities.ImportFromPackage</code> <a href="https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/data-entities/data-management-api#importfrompackage" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Blocking or unblocking the agent for the whole organisation</strong><br><small>Tenant</small><br><small class="controls__note">Restricts access to the agent across the organisation. Graph call is beta and needs a Microsoft Agent 365 licence.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › All agents › agent › Block <a href="https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}/block</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which finance and operations users can open the M365 Copilot pane</strong><br><small>User</small><br><small class="controls__note">Grant the privilege to a pilot role before publishing under Unpublished objects; publishing the removal first leaves nobody able to open the pane. API is a bulk security configuration import.</small></td><td data-label="Admin UI"><strong>Finance and operations apps</strong><br>System administration › Security › Security configuration › Role › System user › Privileges › SysM365CopilotChatView › Remove <a href="https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/copilot/copilot-erp-enable" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>POST /data/DataManagementDefinitionGroups/Microsoft.Dynamics.DataEntities.ImportFromPackage</code> <a href="https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/data-entities/data-management-api#importfrompackage" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Three layers decide access, and a user needs all of them: the agent deployed to them in the Microsoft 365 admin center, the feature enabled in the environment, and a role carrying **SysM365CopilotChatView**. Disabling the feature or removing the role hides the pane but leaves the agent in the Microsoft 365 Copilot app unless its deployment changes. Microsoft's page states that the data flow cannot be turned off while keeping the agent: removing the agent is the way to stop it. The Microsoft 365 admin center steps are done as an AI admin. The Graph package operations are beta and need a Microsoft Agent 365 licence. Customised security can be moved between environments through Data management entities, through [bulk configuration imports](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/sysadmin/import-export-customized-security).

The two finance and operations rows are automated through the Data management package API's **ImportFromPackage** operation, which is a bulk configuration import, not a feature-specific toggle or a per-privilege setter: **packageUrl** identifies a prepared data package, and setting **execute** to True runs the target step. For the pane setting, the package holds the [Feature management entity](https://learn.microsoft.com/dynamics365/fin-ops-core/fin-ops/get-started/feature-management/feature-management-overview#data-entities), which updates only existing features under the same rules as the workspace; **Enabled** set to Yes enables the feature. For pane access, the package holds the Security role metadata customization entity and any required duty or privilege customization entities.

## Open questions

- How does the January 2027 move of ERP MCP tools to usage-based billing, at 0.1 Copilot Credits per call, apply to the Dynamics 365 ERP apps agent's calls from this pane, including for Finance Premium and Supply Chain Management Premium users? Watch the MCP licensing section on Learn.
- What does the "basic embedded experience" include, and which capabilities need the Microsoft 365 Copilot entitlement beyond grounding in email, chats and files?
- Does the pane need the **Dynamics 365 ERP Model Context Protocol server** feature and an **Allowed MCP Clients** entry in each environment?
- How can administrators tell changes made through Copilot from changes a user made directly, in finance and operations logs or in Microsoft Purview audit?
- Will licensing and enablement at general availability (target July CY2027) match the preview page, as the roadmap says details will be documented at release?

<!-- rationale
risk: Low. Nothing changes until an administrator activates the agent and enables the feature. After opt-in, the agent can change ERP records within the user's permissions and asks for approval before each change.
cost: Variable. The 10 December 2026 announcement says ERP MCP calls move to usage-based billing from 4 to 31 January 2027, at 0.1 Copilot Credits per call, including previously included premium-licence usage; confirm the embedded agent's transition treatment before rollout. Microsoft 365 content grounding also needs an eligible Microsoft 365 Copilot entitlement.
impact: Medium. Finance and operations users who are given access notice a new Copilot switcher and pane; other Microsoft 365 users are not affected unless the agent is deployed to them.
-->

<!-- verifier-findings (2026-12-24, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Open questions: MCP prerequisites / absence: Whether this pane needs an Allowed MCP Clients entry is still an open question. | Found: Copilot in Dynamics 365 ERP apps connects to your environment through the **Finance Agent (Sydney)** client. When you set **Allowed** to `true` for this client, Copilot in Dynamics 365 ERP apps can connect to the Dynamics 365 ERP MCP server on behalf of signed-in users. | Fix: Replace the MCP-prerequisites question with: 'The pane uses the Dynamics 365 ERP MCP server. Its prerequisites require the Dynamics 365 ERP Model Context Protocol server feature to be enabled (it is enabled by default), and the pane connects through the Finance Agent (Sydney) client, which must have Allowed set to true in Allowed MCP clients.' Cite https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/copilot/copilot-mcp and https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/copilot/copilot-erp-enable. | Source: https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/copilot/copilot-erp-enable
- [contradicted, blocker] Open questions: MCP prerequisites / absence: Whether the pane needs the Dynamics 365 ERP Model Context Protocol server feature is still an open question. | Found: Enable the **Dynamics 365 ERP Model Context Protocol server** feature in [Feature Management](../../fin-ops/get-started/feature-management/feature-management-overview) if not already enabled. The MCP server is enabled by default. | Fix: Replace the same MCP-prerequisites question once with: 'The pane uses the Dynamics 365 ERP MCP server. Its prerequisites require the Dynamics 365 ERP Model Context Protocol server feature to be enabled (it is enabled by default), and the pane connects through the Finance Agent (Sydney) client, which must have Allowed set to true in Allowed MCP clients.' Cite https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/copilot/copilot-mcp and https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/copilot/copilot-erp-enable. | Source: https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/copilot/copilot-mcp
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].api; controls[1].note; Governance controls / command: POST /data/DataManagementDefinitionGroups/Microsoft.Dynamics.DataEntities.ImportFromPackage imports a prepared Feature management package to configure pane availability. | Found: POST /data/DataManagementDefinitionGroups/Microsoft.Dynamics.DataEntities.ImportFromPackage | Fix: Append to controls[1].note: 'The request body sets packageUrl to the prepared Feature management data package URL and execute to True; the package sets Enabled to Yes for M365 Copilot Chat.' The entity is documented at https://learn.microsoft.com/dynamics365/fin-ops-core/fin-ops/get-started/feature-management/feature-management-overview#data-entities. | Source: https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/data-entities/data-management-api#importfrompackage
- [supported, minor] controls[3].api; controls[3].note; Governance controls / command: POST /data/DataManagementDefinitionGroups/Microsoft.Dynamics.DataEntities.ImportFromPackage imports a prepared security customization package for pane access. | Found: Use the **ImportFromPackage** API to start an import from the data package you upload to the Blob storage associated with your implementation. | Fix: Append to controls[3].note: 'The request body sets packageUrl to the prepared security configuration data package URL and execute to True; the package contains the role customization and any required duty or privilege customizations.' The entities are documented at https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/sysadmin/import-export-customized-security. | Source: https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/data-entities/data-management-api#importfrompackage
-->
