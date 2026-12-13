---
title: "Power Apps: model-driven apps as Business Applications in Work IQ"
slug: "power-apps-model-driven-applications-in-business-apps-in-work-iq"
roadmapId: 571888
topic: "power-platform"
products: ["Power Apps"]
summary: "Users can list, read, create, update and delete model-driven app records by chat through Work IQ, with confirmation before changes. Admins decide per tenant, environment and app; billing follows the experience used."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "November CY2026"
previewDate: "September CY2026"
risk: "medium"
cost: "variable"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "mixed"
  notes: "Charges follow the experience used: Copilot Studio uses Copilot Credits; Cowork and direct Work IQ API calls are attributed to their own consumption. For Microsoft 365 Copilot Chat, the applicable entitlement includes business-data grounding in the licensed chat scenario; it is not charged extra as a Work IQ API interaction."
audiences: ["power-platform-admin","m365-admin","security","finops"]
tags: ["model-driven-apps","power-apps","work-iq","mcp","copilot-studio","write-actions","user-confirmation","dataverse","usage-based-billing","copilot-credits","power-platform-admin-center"]
sources:
  - title: "Microsoft 365 Roadmap 571888"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=571888"
    kind: "roadmap"
  - title: "Use Business Applications in Work IQ"
    url: "https://learn.microsoft.com/power-apps/user/use-business-apps-work-iq"
    kind: "learn"
  - title: "Business Applications in Work IQ default settings"
    url: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/default-settings"
    kind: "learn"
  - title: "Manage participation in Business Applications in Work IQ"
    url: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/manage-participation"
    kind: "learn"
  - title: "Manage AI experience access to Business Applications in Work IQ"
    url: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/manage-ai-experience-access"
    kind: "learn"
  - title: "Understand costs for Business Applications in Work IQ"
    url: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/understand-costs"
    kind: "learn"
  - title: "Work IQ in Copilot Studio (Microsoft Copilot)"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/add-work-iq"
    kind: "learn"
  - title: "Work IQ overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/"
    kind: "learn"
  - title: "Policy governance for Work IQ MCP"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/policy-governance-mcp"
    kind: "learn"
  - title: "Understand MCP server options in Agent 365"
    url: "https://learn.microsoft.com/microsoft-agent-365/tooling-servers-overview"
    kind: "learn"
  - title: "Control which apps are allowed in your environment"
    url: "https://learn.microsoft.com/power-platform/admin/control-app-access-environment"
    kind: "learn"
  - title: "Add Microsoft Copilot for app users in model-driven apps"
    url: "https://learn.microsoft.com/power-apps/maker/model-driven-apps/add-microsoft-365-copilot"
    kind: "learn"
  - title: "Manage feature settings"
    url: "https://learn.microsoft.com/power-platform/admin/settings-features"
    kind: "learn"
  - title: "Manage plugins, skills, and MCP servers"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers"
    kind: "learn"
  - title: "Whether a model-driven app shares its data with Work IQ (REST API)"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/savesettingvalue"
    kind: "learn"
  - title: "application EntityType"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/application"
    kind: "learn"
  - title: "Update and delete table rows by using the Web API"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/webapi/update-delete-table-rows"
    kind: "learn"
  - title: "Use Web API actions"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/webapi/use-web-api-actions"
    kind: "learn"
videos: []
related: ["work-iq","copilot-credits"]
controls:
  - governs: "Whether Work IQ features are on in an environment"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > environment > Settings > Product > Features > Work IQ"
      docs: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/manage-participation"
    api: null
    note: "Environment administrator. Separate from allowing Work IQ to reason over the environment's data."
  - governs: "Who in the tenant can use Business Applications data through Copilot"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Settings > View all > Business Applications data in Work IQ available to Copilot"
      docs: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/default-settings"
    api: null
    note: "Options: All users (default), Specific groups, No users. Tenant administrator. Learn describes it for Microsoft 365 Copilot; whether it governs the Copilot Studio tool is not stated."
  - governs: "Availability of the Work IQ MCP server"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > Tools > Work IQ MCP > Block"
      docs: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/manage-ai-experience-access"
    api: null
    note: "AI Administrator. Applies to the whole server. The Copilot Studio Work IQ page says allowing or disallowing MCP servers might not yet be available in your region."
  - governs: "Which applications can access an environment's data"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Security > Identity & access > App Access Control > environment > Enable > Save"
      docs: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/manage-ai-experience-access"
    api:
      kind: "rest"
      call: "PATCH <organization-url>/api/data/v9.2/applications(<application-id>)"
      docs: "https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/application"
    note: "Power Platform Administrator. The request body sets access to 1 (Blocked), or 0 (Allowed). After Save, return to the environment and select the applications you want to block from accessing the environment."
  - governs: "Whether a model-driven app shares its data with Work IQ"
    scope: "app"
    ui:
      surface: "Power Apps (maker)"
      path: "Apps > app > Edit > Settings > Features > Enable Microsoft 365 Copilot in model-driven apps"
      docs: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/default-settings"
    api:
      kind: "rest"
      call: "POST <organization-url>/api/data/v9.2/SaveSettingValue"
      docs: "https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/savesettingvalue"
    note: "Maker setting; save and publish after changing. User page requires Default or On. Maker article labels it Microsoft Copilot in model-driven apps. Request body sets AppUniqueName, SettingName (m365copilotmodelappenabled), Value."
  - governs: "Whether a Copilot Studio agent can use the Business apps (preview) workload"
    scope: "agent"
    ui:
      surface: "Copilot Studio (maker)"
      path: "agent > ellipsis (...) > Settings > Work IQ > Preview workloads > Enable preview workloads"
      docs: "https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/add-work-iq"
    api: null
    note: "Per-agent maker setting; also clear Business apps (preview) under Sources on the Work IQ tool to drop the workload."
confidence: "high"
created: "2026-11-18"
updated: "2026-11-26"
roadmapModified: "2026-11-26T00:16:54"
changes:
  - date: "2026-11-18"
    note: "First briefing for this item: Learn documents behaviour, defaults and admin controls, while the roadmap item is still In development."
  - date: "2026-11-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 85 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-18"
    note: "Correction: the forms that block create and update are limited to JavaScript event handlers, the App Access and preview workload steps are completed, and the unsupported MCP definition is removed."
  - date: "2026-11-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 90 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-18"
    note: "Correction: the app participation row now lists the Dataverse SaveSettingValue action, the claim that no setting can be scripted is removed, and the Agent 365 preview note and App Access managed-environment note are added."
  - date: "2026-11-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 96 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-18"
    note: "Correction: the App Access row now lists the Dataverse applications table call, the closing automation sentence is updated, the general settings page's Off default is noted, and the two role-review checklist bullets are removed."
  - date: "2026-11-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 103 statements confirmed"
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 101 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-19"
    note: "Correction: the unsupported Agent 365 preview sentence and the unpublished-credit-rate statements are removed or narrowed to the cost page's wording, and the two REST calls are shortened to method and path."
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 100 statements confirmed"
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 107 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-21"
    note: "Correction: licensing model changed from consumption to mixed, and the note now says Microsoft 365 Copilot Chat's entitlement includes business-data grounding at no extra Work IQ API charge."
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 110 statements not yet confirmed"
  - date: "2026-11-26"
    note: "Correction: the App Access row's note now says to return to the environment and select the applications to block after saving, two Dataverse Web API pages back the REST call syntax, and the status now reads Launched, as on the roadmap."
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 102 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 132 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 7
verification:
  status: "held"
  date: "2026-12-13"
  version: 7
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 132
  confirmed: 128
  unconfirmed: 2
  contradicted: 2
  attempts: 1
  hash: "5da909896f90fc2f9dde91649de68f42"
---

## What's changing

Power Apps model-driven apps become Business Applications in Work IQ, so users can list and read records, or create, update and delete them, by typing natural-language prompts instead of opening the app. The roadmap item names two entry points: the Work IQ (Preview) tool in Copilot Studio, and a chat experience powered by Work IQ MCP (Model Context Protocol). For create and update, Work IQ maps the values in the prompt to the app's fields, and the proposed values need explicit user confirmation before they are submitted.

The Learn page for users describes the behaviour in more detail. The user selects an environment and a model-driven app, and Work IQ uses the app's views, forms and tables. Records come from the table's default system view unless the prompt names another; create and update use the default main form, and the fields on its first tab. Learn says form-scoped and table-scoped business rules are enforced, delete operations also need explicit confirmation, and table security decides what the user can read or change. Create and update are not available where the form has JavaScript `OnLoad`, `OnChange` or `OnSave` event handlers, and custom controls and subgrids are not supported.

The sources differ on release phase. The roadmap item's status is Launched, with a preview date of September CY2026 and a target date of November CY2026, release phases General Availability and Preview, worldwide cloud and web only. Learn says access through Work IQ MCP and Copilot Studio is generally available and access through Cowork is in public preview, while the Copilot Studio page still labels the workload **Business apps (preview)** and asks you to turn on preview workloads in the agent's settings.

On defaults, Learn says Business Applications in Work IQ is on by default for new public production environments, except European Union and EFTA environments, government-related environments and nonproduction environments (trial, sandbox, developer). Learn also says the plan to turn it on for existing environments has been deferred from the previously documented November 2026 schedule. No replacement date is given. The general Manage feature settings page still lists Turn on Dataverse intelligence (Work IQ) for agents and AI experiences as Off; this briefing follows the feature-specific default-settings page.

## Why it matters

This moves record changes out of the model-driven app's own forms and into chat. Learn says Work IQ respects existing Power Platform security permissions, so the Dataverse security roles you already grant become the effective limit on what a prompt can read or change. Over-broad roles, harmless when users had to find the right form, deserve a review before this reaches them.

If nobody acts, new qualifying production environments get Business Applications in Work IQ on by default, and Learn says the switch-on for existing environments is deferred with no new date stated. Decide now which environments should take part, and who will pay for the consumption, rather than finding out from the first bill or the first helpdesk question.

## Risk assessment

**Data exposure**

- Learn says Work IQ applies Copilot reasoning to data and app components the user already has permission to access, and does not grant additional access to business data. Reads therefore follow Dataverse security roles and record access; audit those roles, not the chat tool.
- Where an environment is on a FedRAMP-accredited service, Learn says enabling Work IQ might cause data to flow to Microsoft 365, outside the FedRAMP authorisation boundary. Government-related environments are an exception to the default-on rule.

**Security & identity**

- Learn says App Access controls which applications may reach an environment's data, and that Work IQ participation settings do not prevent agentic access. Switching Work IQ off in an environment is not, on its own, a block on every agent.
- The Work IQ MCP server has its own availability control in the Microsoft 365 admin center, separate from the Copilot audience setting and App Access.

**Autonomy & actions**

- Create, update and delete are possible by prompt. Learn says proposed values must be explicitly confirmed before submission and delete also needs explicit confirmation, so a person approves each change. Whether that confirmation applies when a Copilot Studio agent runs without a person present is not stated.
- Learn says business rules and form control metadata (read-only, required) are enforced, and forms with JavaScript event handlers cannot be created or updated through Work IQ.

**Change & support**

- Expect questions about missing environments or apps. Learn's troubleshooting steps are to check Work IQ is enabled for the environment, that the app's **Enable Microsoft 365 Copilot in model-driven apps** setting is **On** or **Default** and the app is published, and that Dataverse roles allow access.
- Learn says users get a record link after create or update, to open the record in the app.

## Cost and licensing

Learn's cost page says usage and billing depend on the experience used to reach Business Applications, and that cost is tracked by experience, not by a dedicated business applications category.

- **Copilot Studio agents:** the Work IQ page says Work IQ in Copilot Studio is powered by the Microsoft Copilot harness, which uses Copilot Credits for usage-based billing, and that a separate spending policy is not required for Work IQ.
- **Copilot Cowork:** Work IQ consumption that supports a Cowork task is attributed to Cowork.
- **Direct calls** (coding agents or custom integrations calling Work IQ): reported under Work IQ API, which can mix Microsoft 365 and business applications context, so it is not a business-applications-only breakdown.
- **Microsoft 365 Copilot Chat:** the cost page says the applicable entitlement includes business-data grounding in the licensed chat scenario.

The cost page says one request can involve several tool calls and reasoning steps, so cost per prompt varies. The cost page gives no fixed price per Business Applications prompt; total cost depends on the consuming experience and work performed. The user page lists access to the Work IQ experience, an enabled environment, the app setting and data permissions as prerequisites and names no licence. Learn also says Work IQ API usage consumes Copilot Credits shared with other eligible services; see [Copilot Credits](/concepts/copilot-credits/).

## Scope

- **Who:** users who can open the environment and the model-driven app and who have access to the Work IQ experience. Learn says they see only the environments and apps their permissions allow.
- **Prerequisites (user page):** a Power Platform administrator enables Work IQ for the environment; the app's **Enable M365 Copilot in model-driven apps** setting (`m365copilotmodelappenabled`) is **Default** or **On**; the user has permission to the environment, app and data.
- **Default environments:** new public production environments, excluding EU and EFTA, government-related and nonproduction environments. Existing environments: switch-on deferred.
- **Clouds and platforms:** the roadmap lists Worldwide (Standard Multi-Tenant) and Web. Learn says Business Applications in Work IQ is not currently available in sovereign or government cloud environments, including DoD, GCC and GCC High.
- **Roles:** AI Administrator (Microsoft 365 admin center settings), Power Platform Administrator (App Access and environment settings), and Environment Maker or System Customizer for app-level participation.
- **Copilot Studio:** the Business apps workload needs **Enable preview workloads** turned on in the agent's settings.

## Governance guidance

### Before rollout

- Decide which environments should take part, and list them against Learn's default-on exclusions (EU and EFTA, government-related, nonproduction), using the Work IQ environment setting in the controls table.
- Ask makers which selected forms use JavaScript OnLoad, OnChange or OnSave event handlers, since Work IQ cannot create or update records using those forms. Custom controls and subgrids are not supported.
- Agree who owns the Copilot Credits budget for Copilot Studio agents and Cowork before any pilot starts.

### At rollout

- Set the tenant audience in the Microsoft 365 admin center to **Specific groups** for a pilot, or leave **All users** (Learn's stated default).
- Turn **Work IQ** on only in pilot environments, and check each app's **Enable Microsoft 365 Copilot in model-driven apps** setting.
- Use App Access control for the environments where particular applications must be blocked, since participation settings do not do that.
- Test a create, an update and a delete as a pilot user, and confirm the confirmation prompt appears.

### After rollout

- Review consumption by experience (Copilot Studio, Cowork, Work IQ API) rather than looking for a separate business applications meter.
- Recheck the default-settings page for the revised date for existing environments.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Work IQ features are on in an environment</strong><br><small>Environment</small><br><small class="controls__note">Environment administrator. Separate from allowing Work IQ to reason over the environment's data.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › environment › Settings › Product › Features › Work IQ <a href="https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/manage-participation" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who in the tenant can use Business Applications data through Copilot</strong><br><small>Tenant</small><br><small class="controls__note">Options: All users (default), Specific groups, No users. Tenant administrator. Learn describes it for Microsoft 365 Copilot; whether it governs the Copilot Studio tool is not stated.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Settings › View all › Business Applications data in Work IQ available to Copilot <a href="https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/default-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Availability of the Work IQ MCP server</strong><br><small>Tenant</small><br><small class="controls__note">AI Administrator. Applies to the whole server. The Copilot Studio Work IQ page says allowing or disallowing MCP servers might not yet be available in your region.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Tools › Work IQ MCP › Block <a href="https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/manage-ai-experience-access" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which applications can access an environment's data</strong><br><small>Environment</small><br><small class="controls__note">Power Platform Administrator. The request body sets access to 1 (Blocked), or 0 (Allowed). After Save, return to the environment and select the applications you want to block from accessing the environment.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Security › Identity &amp; access › App Access Control › environment › Enable › Save <a href="https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/manage-ai-experience-access" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>PATCH &lt;organization-url&gt;/api/data/v9.2/applications(&lt;application-id&gt;)</code> <a href="https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/application" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a model-driven app shares its data with Work IQ</strong><br><small>App</small><br><small class="controls__note">Maker setting; save and publish after changing. User page requires Default or On. Maker article labels it Microsoft Copilot in model-driven apps. Request body sets AppUniqueName, SettingName (m365copilotmodelappenabled), Value.</small></td><td data-label="Admin UI"><strong>Power Apps (maker)</strong><br>Apps › app › Edit › Settings › Features › Enable Microsoft 365 Copilot in model-driven apps <a href="https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/default-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>POST &lt;organization-url&gt;/api/data/v9.2/SaveSettingValue</code> <a href="https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/savesettingvalue" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a Copilot Studio agent can use the Business apps (preview) workload</strong><br><small>Agent</small><br><small class="controls__note">Per-agent maker setting; also clear Business apps (preview) under Sources on the Work IQ tool to drop the workload.</small></td><td data-label="Admin UI"><strong>Copilot Studio (maker)</strong><br>agent › ellipsis (...) › Settings › Work IQ › Preview workloads › Enable preview workloads <a href="https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/add-work-iq" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The settings cascade: tenant audience in the Microsoft 365 admin center, the **Work IQ** setting per environment in the Power Platform admin center, and the app-level setting in Power Apps. Learn says that if the tenant setting is off, data is not shared between Microsoft 365 Copilot Chat and Dataverse even if an app is configured to share it. The roles are in the Scope section.

The tenant setting appears under two names on Learn: the default-settings page says **Business Applications data in Work IQ available to Copilot**, while the AI-experience access page says to open the setting for business applications availability. The row uses the default-settings path.

After Enable > Save in App Access Control, return to the environment and select the applications you want to block from accessing it. The general [App Access article](https://learn.microsoft.com/power-platform/admin/control-app-access-environment) requires a managed environment and gives a different setup sequence: environment > Set up app access control > Access control > Enabled > application > Block > Save.

The general Agent 365 management article includes the Registry tab: Agents > Tools > Registry > Work IQ MCP > Block.

General-purpose controls do not replace these: Learn says participation settings do not stop agentic access, so App Access and the Work IQ MCP block are separate decisions. Dataverse documents SaveSettingValue for app-setting overrides and the application table API for allowing or blocking applications; no automation equivalent was found for the remaining listed settings in November 2026.

## Open questions

- When will Business Applications in Work IQ be switched on for existing environments? Learn says the November 2026 schedule is deferred; watch the default-settings page.
- Does the explicit confirmation step apply when a Copilot Studio agent runs without a person present, or only in a chat with the user?
- Does the Work IQ MCP tenant policy, which Learn says disallows mutation operations by default for Microsoft 365 resource paths, also govern create, update and delete on Business Applications data?
- Which release phase applies to each entry point: the roadmap item lists General Availability and Preview, Learn says MCP and Copilot Studio are generally available, and the Copilot Studio page labels the Business apps workload preview?

<!-- rationale
risk: Medium. Users can create, update and delete Dataverse records by chat, but Learn says only within their own permissions and after explicit confirmation, and switches exist at tenant, environment and app level.
cost: Variable. Learn says charges follow the experience used: Copilot Credits for Copilot Studio agents, Cowork consumption for Cowork, and Work IQ API consumption for direct calls. The cost page gives no fixed price per Business Applications prompt.
impact: Medium. Users of model-driven apps in environments where Work IQ is on notice it first. Learn says it is on by default only in new public production environments, and has deferred switching on existing ones.
-->

<!-- verifier-findings (2026-12-13, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] What's changing: release phase; Scope: Copilot Studio / applicability: The Business Apps workload requires Enable preview workloads to be turned on in the agent's settings. | Found: Searched: "Work IQ" "Business Apps" "preview" Copilot Studio workload generally available; opened add-work-iq. It documents preview workloads generically, but does not identify Business Apps as requiring that switch. | Fix: Replace the Scope bullet with 'Copilot Studio: select Business Apps under Sources on the Work IQ tool; the Work IQ key features section says Business Apps is not selected by default.' Remove the claim that Business Apps requires the preview-workloads switch. Source: https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/add-work-iq.
- [contradicted, blocker] controls[5].ui; Governance controls table / admin-path: The route for allowing the Business Apps workload is Copilot Studio > agent > ellipsis (...) > Settings > Work IQ > Preview workloads > Enable preview workloads. | Found: On the Build tab, under Tools, select Work IQ. ... Under Sources, select the workloads to use ... Business Apps isn't selected by default. | Fix: Set controls[5].ui.path to 'agent > Build > Tools > Work IQ > Sources > Business Apps', retaining its current docs URL. Set governs to 'Whether a Copilot Studio agent can use the Business Apps workload' and note to 'Per-agent workload selection. Business Apps is not selected by default according to Work IQ key features; clear it under Sources to remove the workload.' Update the rendered row identically. Do not describe the generic preview switch as the Business Apps control. | Source: https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/add-work-iq
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [unsupported, minor] What's changing; controls[5].governs and note; Open questions / behaviour: The current Copilot Studio page labels the workload Business apps (preview). | Found: Searched: "Work IQ" "Business Apps" "preview" Copilot Studio workload generally available; opened add-work-iq and use-business-apps-work-iq. The current workload label is Business Apps; no Business apps (preview) label was found. | Fix: Replace 'Business apps (preview)' with 'Business Apps' throughout. Remove the release-phase sentence and open question asserting that the current Copilot Studio page still labels this workload preview.
- [supported, minor] controls[3].ui; Governance controls table / admin-path: App Access is configured at Power Platform admin center > Security > Identity & access > App Access Control > environment > Enable > Save. | Found: Select Security > Identity & access. ... Select App Access Control. ... Select the environment ... Select Enable, and then select Save. ... Return to the environment and select the applications you want to block | Fix: The route reaches App Access but stops before blocking an application. Replace controls[3].ui.path with 'Security > Identity and access > App access control > environment > Set up app access control > Access control > Enabled > application > Block' and controls[3].ui.docs with https://learn.microsoft.com/power-platform/admin/control-app-access-environment. Keep the explanation that the feature-specific page gives a different setup sequence. | Source: https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/manage-ai-experience-access
- [contradicted, minor] front matter: action / consistency: The prepare action rating fits the briefing's launched status, default-on rollout and medium risk with variable metered cost. | Found: status: "launched"; risk: "medium"; cost: "variable"; defaultState: "on"; action: "prepare". The assessment scale assigns act-now to launched changes reaching users without admin action that need a control or decision. | Fix: Set action to 'act-now': the feature is launched, qualifying new production environments receive it by default, and the briefing identifies audience, participation and consumption decisions to take now.
-->
