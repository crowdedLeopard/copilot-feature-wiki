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
risk: "medium"
cost: "medium"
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
    api: null
    note: "On for the whole environment once enabled. Disabling removes the pane; the agent stays in the Microsoft 365 Copilot app."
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
      path: "System administration > Security > Security configuration > Role > System user > Privileges > SysM365CopilotChatView"
      docs: "https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/copilot/copilot-erp-enable"
    api: null
    note: "Remove the privilege from System user, add it to a pilot role, then publish under Unpublished objects. Publishing the removal first leaves nobody able to open the pane."
confidence: "high"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-12-11T00:03:54"
changes:
  - date: "2026-12-11"
    note: "New briefing: preview Learn pages document the default (off), licensing, agent activation, Feature management and the security privilege for a phased rollout."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 7 of 71 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-11"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 71
  confirmed: 64
  unconfirmed: 0
  contradicted: 7
  attempts: 1
  hash: "68f1c792fa3461e0087fd8b8b71a5fff"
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
- Users with a Microsoft 365 Copilot entitlement can ground answers in email, chats and files alongside ERP data, so answers can mix the two. Existing Microsoft 365 permissions and labels govern what Copilot reads on that side.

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

**Meter.** Copilot reaches the environment through the Dynamics 365 ERP MCP server. The [MCP page](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/copilot/copilot-mcp) bills tool calls from agents built on clients other than Copilot Studio at 0.1 Copilot Credits per tool call, with Finance Premium and Supply Chain Management Premium users exempt. Microsoft has not said whether that rate applies to the Dynamics 365 ERP apps agent in this pane. See [Copilot Credits](/concepts/copilot-credits/).

**Indirect costs.** Admin time to stage roles and the agent deployment, and user training on approving changes.

**Not yet published.** The roadmap says licensing will be documented at release; licensing for general availability (target July CY2027) may differ from the preview page.

## Scope

- **Users:** finance and operations users with an eligible Dynamics 365 licence and Microsoft 365 Copilot Chat access; Microsoft 365 grounding for those with a Microsoft 365 Copilot entitlement (preview documentation).
- **Roles:** an AI admin activates the agent in the Microsoft 365 admin center. Access to the pane is governed by the **SysM365CopilotChatView** privilege, which by default sits on the **System user** role.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** Web.
- **Rollout:** Feature management turns it on for the whole environment; a pilot is staged with security roles and the agent's user and group deployment.
- **Out of scope:** the Dynamics 365 ERP apps plugin for Copilot Cowork, which Learn describes as a different experience.

## Governance guidance

### Before rollout
- Read the **M365 Copilot Chat** disclosure in Feature management with legal and data protection owners, because enabling brings ERP data under Microsoft 365 terms and data residency commitments.
- Decide the pilot group and whether it needs Microsoft 365 grounding, which needs a Microsoft 365 Copilot entitlement.
- Review the finance and operations security roles of pilot users, since Copilot can make any change those roles allow.
- Confirm with Microsoft or your partner whether the 0.1 Copilot Credits per tool call MCP rate applies to this agent before a wide rollout.

### At rollout
- Activate the **Dynamics 365 ERP apps** agent in the Microsoft 365 admin center for the pilot users and groups only, not all users.
- Remove **SysM365CopilotChatView** from **System user**, add it to a pilot role, then publish; publishing the removal before granting the privilege elsewhere leaves nobody able to open the pane.
- Enable **M365 Copilot Chat** in Feature management and ask users to refresh their browser.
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
<tr><td data-label="Control"><strong>Whether the M365 Copilot pane is available in a finance and operations environment</strong><br><small>Environment</small><br><small class="controls__note">On for the whole environment once enabled. Disabling removes the pane; the agent stays in the Microsoft 365 Copilot app.</small></td><td data-label="Admin UI"><strong>Finance and operations apps</strong><br>System administration › Workspaces › Feature management › M365 Copilot Chat › Enable now <a href="https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/copilot/copilot-erp-enable" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Blocking or unblocking the agent for the whole organisation</strong><br><small>Tenant</small><br><small class="controls__note">Restricts access to the agent across the organisation. Graph call is beta and needs a Microsoft Agent 365 licence.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › All agents › agent › Block <a href="https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}/block</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which finance and operations users can open the M365 Copilot pane</strong><br><small>User</small><br><small class="controls__note">Remove the privilege from System user, add it to a pilot role, then publish under Unpublished objects. Publishing the removal first leaves nobody able to open the pane.</small></td><td data-label="Admin UI"><strong>Finance and operations apps</strong><br>System administration › Security › Security configuration › Role › System user › Privileges › SysM365CopilotChatView <a href="https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/copilot/copilot-erp-enable" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Three layers decide access, and a user needs all of them: the agent deployed to them in the Microsoft 365 admin center, the feature enabled in the environment, and a role carrying **SysM365CopilotChatView**. Disabling the feature or removing the role hides the pane but leaves the agent in the Microsoft 365 Copilot app unless its deployment changes. Microsoft's page states that the data flow cannot be turned off while keeping the agent: removing the agent is the way to stop it. The Microsoft 365 admin center steps are done as an AI admin. The Graph package operations are beta and need a Microsoft Agent 365 licence. Customised security can be moved between environments through Data management entities, which is not a per-privilege API.

## Open questions

- Does the 0.1 Copilot Credits per tool call Dynamics 365 ERP MCP rate apply to the Dynamics 365 ERP apps agent's calls for users without Finance Premium or Supply Chain Management Premium? Watch the MCP licensing section on Learn.
- What does the "basic embedded experience" include, and which capabilities need the Microsoft 365 Copilot entitlement beyond grounding in email, chats and files?
- Does the pane need the **Dynamics 365 ERP Model Context Protocol server** feature and an **Allowed MCP Clients** entry in each environment?
- How can administrators tell changes made through Copilot from changes a user made directly, in finance and operations logs or in Microsoft Purview audit?
- Will licensing and enablement at general availability (target July CY2027) match the preview page, as the roadmap says details will be documented at release?

<!-- rationale
risk: Medium. The agent can create, update and delete ERP records as the signed-in user, and can combine ERP data with email, chats and files, but it is off by default and each change needs the user's approval.
cost: Medium. Eligible full Dynamics 365 user licences include the basic embedded experience, but grounding in Microsoft 365 content needs an additional Microsoft 365 Copilot entitlement for each user who wants it (preview documentation).
impact: Medium. Finance and operations users who are given access notice a new Copilot switcher and pane; other Microsoft 365 users are not affected unless the agent is deployed to them.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Cost and licensing: Meter; Governance guidance; Open questions / absence: Microsoft has not said whether the MCP tool-call rate applies to the agent in this pane. | Found: Business Central, Dynamics 365 ERP, and Commerce MCP tools move to usage-based billing. This change includes MCP tool usage that was previously included with Dynamics 365 Premium or other qualifying licenses. Each MCP tool call uses 0.1 Copilot Credits. | Fix: Replace the broad absence and its repetitions with: 'The current MCP page distinguishes Copilot Studio from other clients. Microsoft's December 10, 2026 announcement says ERP MCP tools move to usage-based billing during January 4 through January 31, 2027, at 0.1 Copilot Credits per call, including usage previously included with Dynamics 365 Premium or other qualifying licenses. Confirm the transition's treatment of this embedded agent before deployment.' Cite https://learn.microsoft.com/partner-center/announcements/2026-december#copilot-credit-billing-for-dynamics-365-agents-and-tools. | Source: https://learn.microsoft.com/partner-center/announcements/2026-december#copilot-credit-billing-for-dynamics-365-agents-and-tools
- [contradicted, blocker] controls[1].api; Governance controls table / absence: Microsoft documents no API or automation for changing the environment's Feature management setting. | Found: A data entity with the name Feature management lets you export the Feature management settings from one environment and then import them into another environment. ... If you change the value of the Enabled field to Yes, the feature is enabled | Fix: Replace the null side with kind 'rest', call 'POST /data/DataManagementDefinitionGroups/Microsoft.Dynamics.DataEntities.ImportFromPackage', and docs https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/data-entities/data-management-api#importfrompackage. Add to the note: 'Bulk configuration import, not a feature-specific toggle: packageUrl identifies a prepared Feature management data package; Enabled=Yes enables an existing feature, subject to the same Feature management rules. Set execute=true to run the target step.' Cite the Feature management overview as well. | Source: https://learn.microsoft.com/dynamics365/fin-ops-core/fin-ops/get-started/feature-management/feature-management-overview#data-entities
- [contradicted, blocker] controls[3].api; Governance controls table / absence: Microsoft documents no API or automation for changing the security configuration controlling pane access. | Found: Use the ImportFromPackage API to start an import from the data package you upload to the Blob storage associated with your implementation. ... POST /data/DataManagementDefinitionGroups/Microsoft.Dynamics.DataEntities.ImportFromPackage | Fix: Replace the null side with kind 'rest', call 'POST /data/DataManagementDefinitionGroups/Microsoft.Dynamics.DataEntities.ImportFromPackage', and docs https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/data-entities/data-management-api#importfrompackage. Add to the note: 'Bulk security configuration import, not a direct per-privilege setter: packageUrl identifies a prepared package containing Security role metadata customization and any required duty or privilege customization entities. Set execute=true to run the target step.' Cite https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/sysadmin/import-export-customized-security for the security entities. | Source: https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/data-entities/data-management-api#importfrompackage
- [contradicted, blocker] front matter: cost; rationale: cost / consistency: A medium cost rating based only on optional grounding entitlement captures the documented costs. | Found: Business Central, Dynamics 365 ERP, and Commerce MCP tools move to usage-based billing. ... Each MCP tool call uses 0.1 Copilot Credits. | Fix: Set cost to 'variable'. Replace the cost rationale with: 'Variable. The December 10, 2026 announcement says ERP MCP calls move to usage-based billing during January 4 through January 31, 2027, at 0.1 Copilot Credits per call, including previously included premium-license usage; confirm the embedded agent's transition treatment before rollout. Microsoft 365 content grounding also needs an eligible Microsoft 365 Copilot entitlement.' Cite https://learn.microsoft.com/partner-center/announcements/2026-december#copilot-credit-billing-for-dynamics-365-agents-and-tools. | Source: https://learn.microsoft.com/partner-center/announcements/2026-december#copilot-credit-billing-for-dynamics-365-agents-and-tools
- [contradicted, blocker] Governance guidance: Before rollout / behaviour: Copilot can make any change the pilot users' security roles allow. | Found: Copilot can't set values in some controls, such as calendar, radio button, time, HTML editor, image, and custom controls. Make these changes in the app. | Fix: Replace 'since Copilot can make any change those roles allow' with 'since Copilot can create, update and delete supported records and fields within those roles' permissions'. The existing administration-page and preview-limit qualifications must remain. | Source: https://learn.microsoft.com/dynamics365/fin-ops-core/fin-ops/copilot/copilot-erp-use
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Data exposure / applicability: Existing Microsoft 365 permissions and labels govern the Microsoft 365 content Copilot reads. | Found: Microsoft Copilot presents only data that each individual can access using the same underlying controls for data access used in other Microsoft 365 services. ... Microsoft Copilot honors the usage rights granted to the user. | Fix: Cite https://learn.microsoft.com/microsoft-365/copilot/microsoft-365-copilot-privacy and narrow the sentence to: 'Microsoft 365 Copilot respects existing content permissions and the usage rights on content encrypted by Microsoft Purview Information Protection, including encryption applied through sensitivity labels.' | Source: https://learn.microsoft.com/microsoft-365/copilot/microsoft-365-copilot-privacy
- [supported, minor] Cost and licensing: Meter; Open questions / licensing: The cited MCP page exempts Finance Premium and Supply Chain Management Premium users from tool execution billing outside Copilot Studio. | Found: The following premium licenses are exempt from the tool execution billing for agents built on clients other than Copilot Studio. ... Dynamics 365 Finance Premium ... Dynamics 365 Supply Chain Management Premium | Fix: Retain this as what the MCP page currently says, but append: 'Microsoft's December 10, 2026 announcement says ERP MCP tools move to usage-based billing during January 4 through January 31, 2027, including usage previously included with Dynamics 365 Premium or other qualifying licenses.' Cite https://learn.microsoft.com/partner-center/announcements/2026-december#copilot-credit-billing-for-dynamics-365-agents-and-tools. | Source: https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/copilot/copilot-mcp
- [supported, minor] controls[3].ui; Governance controls table / admin-path: The privilege control is reached through System administration > Security > Security configuration > Role > System user > Privileges > SysM365CopilotChatView. | Found: Go to System administration > Security > Security configuration. ... On the Role tab, select System user. ... Select Privileges, select SysM365CopilotChatView, and then select Remove. | Fix: Finish the removal route at its control: 'System administration > Security > Security configuration > Role > System user > Privileges > SysM365CopilotChatView > Remove'. Retain the note explaining that the privilege must be granted to a pilot role before publishing. | Source: https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/copilot/copilot-erp-enable
- [supported, minor] Governance controls: final sentence / behaviour: Customized security can be moved between environments through Data management entities rather than a per-privilege setter. | Found: This article explains how to export and import a customized security configuration across environments by using the Data management framework. | Fix: Cite https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/sysadmin/import-export-customized-security for this sentence. Replace 'which is not a per-privilege API' with 'through bulk configuration imports' so it does not imply that the documented import mechanism lacks an API. | Source: https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/sysadmin/import-export-customized-security
- [contradicted, minor] front matter: risk; rationale: risk / consistency: Medium risk fits the scale for a tenant where no administrator has opted in. | Found: risk: "medium"; defaultState: "admin-opt-in"; 'The feature is off by default.' The standard defines low risk to include 'nothing happens until an admin opts in.' | Fix: Set risk to 'low' and the rationale to: 'Low. Nothing changes until an administrator activates the agent and enables the feature. After opt-in, the agent can change ERP records within the user's permissions and asks for approval before each change.'
- [contradicted, minor] Governance guidance: Before rollout; Governance controls table / consistency: Every governance checklist control has a corresponding controls-table row. | Found: 'Review the finance and operations security roles of pilot users'; the table covers agent deployment, pane enablement, blocking and the pane-opening privilege, not ERP data/action permissions. | Fix: The checklist's review of pilot users' ERP data and action permissions has no corresponding row; the SysM365CopilotChatView row governs opening the pane, not those underlying permissions. Do not add a row as part of this correction.
-->
