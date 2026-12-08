---
title: "Microsoft 365 Copilot: Dynamics 365 and Power Apps data as knowledge in Agent Builder agents"
slug: "m365-copilot-dataverse-data-available-in-agent-builder-declarative-agents"
roadmapId: 573289
topic: "copilot-studio"
products: ["Microsoft Copilot (Microsoft 365)","Microsoft Dataverse","Work IQ"]
summary: "Agent Builder makers can add Dynamics 365 and Power Apps (Dataverse) data as read-only knowledge in declarative agents. It needs Business Applications in Work IQ on for the tenant, environment and app, so admins decide where it reaches."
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
action: "review"
licensing:
  model: "mixed"
  notes: "Dataverse knowledge in declarative agents is available to Microsoft 365 Copilot licensed users, and to Copilot Chat users only in tenants with usage-based billing (Copilot Credits). A credit rate specific to Dataverse-grounded responses is not yet published."
audiences: ["m365-admin","power-platform-admin","maker","compliance"]
tags: ["agent-builder","declarative-agents","dataverse","work-iq","knowledge-grounding","m365-copilot","power-apps","dynamics-365","copilot-credits","pay-as-you-go"]
sources:
  - title: "Microsoft 365 Roadmap 573289"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=573289"
    kind: "roadmap"
  - title: "Add knowledge sources to an agent in Agent Builder"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/agent-builder-add-knowledge"
    kind: "learn"
  - title: "Add knowledge sources to your declarative agent"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/knowledge-sources"
    kind: "learn"
  - title: "Business Applications in Work IQ default settings"
    url: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/default-settings"
    kind: "learn"
  - title: "Quickstart: Set up Business Applications in Work IQ for a pilot"
    url: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/quickstart"
    kind: "learn"
  - title: "Manage AI experience access to Business Applications in Work IQ"
    url: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/manage-ai-experience-access"
    kind: "learn"
  - title: "Manage participation in Business Applications in Work IQ"
    url: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/manage-participation"
    kind: "learn"
  - title: "Understand costs for Business Applications in Work IQ"
    url: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/understand-costs"
    kind: "learn"
  - title: "Set up your development environment for your plugin"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/prerequisites"
    kind: "learn"
  - title: "Billing rates and management"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management"
    kind: "learn"
  - title: "Licensing for agents powered by the standard harness"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/billing-licensing"
    kind: "learn"
  - title: "Microsoft Copilot pay-as-you-go service overview"
    url: "https://learn.microsoft.com/copilot/plan/pay-as-you-go-overview"
    kind: "learn"
  - title: "Business Applications in Work IQ"
    url: "https://learn.microsoft.com/power-apps/maker/data-platform/business-applications-work-iq"
    kind: "learn"
  - title: "Manage feature settings"
    url: "https://learn.microsoft.com/power-platform/admin/settings-features"
    kind: "learn"
videos: []
related: ["m365-copilot-dataverse-data-connected-to-m365-copilot","work-iq","knowledge-grounding","declarative-agents","m365-copilot-sharepoint-list-support-in-agent-builder"]
controls:
  - governs: "Which users can use Power Apps and Dynamics 365 data in Microsoft 365 Copilot, including Agent Builder"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Settings > View all > Business Applications data in Work IQ available to Copilot"
      docs: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/default-settings"
    api: null
    note: "Options: All users (default), Specific groups, No users. Other Microsoft pages label it Business Applications in Work IQ available to Copilot."
  - governs: "Whether Work IQ, including Dataverse data in Agent Builder, is on in an environment"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > environment > Settings > Product > Features > Work IQ"
      docs: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/default-settings"
    api: null
    note: "Environment administrator. On by default only for new public production environments outside the listed exceptions."
  - governs: "Whether a model-driven app's tables, forms and views are available to Agent Builder"
    scope: "app"
    ui:
      surface: "Power Apps (maker)"
      path: "Apps > app > Edit > Settings > Features > Enable Microsoft 365 Copilot in model-driven apps"
      docs: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/default-settings"
    api: null
    note: "Maker-side. A table shared by another enabled app stays available."
confidence: "high"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-12-08T00:18:46"
changes:
  - date: "2026-12-08"
    note: "New briefing: Dataverse knowledge in Agent Builder agents, the three Work IQ settings that govern it, their defaults and the licensing."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 73 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-08"
    note: "Corrected the default state to on, since Work IQ is on by default for new public production environments; qualified the cost rationale by harness; removed two after-rollout steps with no matching control."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 76 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-08"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 76
  confirmed: 74
  unconfirmed: 0
  contradicted: 2
  attempts: 2
  hash: "70caebc3cf405e3e35a6b7b62b62ac18"
---

## What's changing

Makers building a declarative agent in Agent Builder can add Power Apps and Dynamics 365 data, held in Microsoft Dataverse, as a knowledge source, so the agent answers questions from business records. In Agent Builder the maker selects **Dynamics 365 and Power Apps** in the **Knowledge** section of the **Configure** tab, then picks specific apps or leaves it to search across all apps ([Add knowledge sources to your declarative agent](https://learn.microsoft.com/microsoft-365/copilot/extensibility/knowledge-sources#dataverse)). If no apps are chosen, queries run across all apps the user has access to.

The source is read-only. Microsoft's Agent Builder page says adding Dataverse provides read access and does not allow creating, updating or deleting records, that Dataverse security settings regulate all data, and that users who do not already have access to the apps or data get no responses ([Add knowledge sources to an agent in Agent Builder](https://learn.microsoft.com/microsoft-365/copilot/extensibility/agent-builder-add-knowledge)).

It runs through Business Applications in Work IQ, which Microsoft controls at three levels: a tenant setting in the Microsoft 365 admin center, the **Work IQ** setting in each Power Platform environment, and an app-level setting in Power Apps ([default settings](https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/default-settings)). The Agent Builder page says admins must first enable it in the Microsoft 365 admin center and for each environment. The tenant setting defaults to **All users**. Work IQ is on by default only for new public production environments, with exceptions for EU and EFTA, government-related and non-production environments; Microsoft has deferred its plan to turn it on for existing environments from the previously documented November 2026 schedule.

The roadmap item is marked Launched, with General Availability and Preview release phases, a preview date of September CY2026 and a target of November CY2026, for the Worldwide (Standard Multi-Tenant) cloud on the Web.

## Why it matters

This puts CRM and business-app records behind agents that makers build and share in Microsoft 365 Copilot. Answers are trimmed to each user's Dataverse permissions, so the change is less about new access than new reach: records that a user could open in a model-driven app become answerable in natural language, in an agent whose app scope the maker chose. Over-broad Dataverse security roles that went unnoticed in an app become easier to exploit through questions. Compliance teams should also note Microsoft's statement that the PCI DSS and HITRUST scope of the source service does not automatically extend to Microsoft 365 Copilot when it retrieves or presents Dataverse data.

If nobody acts, the outcome depends on the environment. In existing environments, makers cannot use the source until an administrator turns on Work IQ there. In new public production environments outside the listed exceptions, Work IQ is on and the tenant audience is All users, so makers can add the data with no admin step. Such environments created from now on start in that position.

## Risk assessment

**Data exposure**
- An agent left at its default searches every app the user can access, so a widely shared agent can surface any Dataverse record a user may read in any participating app. Dataverse security roles are the boundary (see [/concepts/security-roles/](/concepts/security-roles/)).
- Turning off one app does not withdraw a table that other apps also expose: Microsoft says the data remains available until you turn off the other apps that use the table.
- Microsoft's compliance notes say PCI DSS and HITRUST coverage of Dynamics 365 and Power Platform does not automatically extend to Microsoft 365 Copilot presenting Dataverse data; for US FedRAMP-accredited environments, enabling Work IQ might send data outside the FedRAMP boundary.

**Security & identity**
- Responses are permission-trimmed: users without access to the specified apps or data get no responses. Least-privilege security roles in participating environments are the control that matters.

**Autonomy & actions**
- No change: Microsoft documents the Dataverse knowledge source as read-only, with no create, update or delete.

**Change & support**
- Microsoft's pages name the tenant setting differently (Business Applications data in Work IQ available to Copilot, Business Applications in Work IQ available to Copilot, Dataverse Data Available in Microsoft 365 Copilot), and the Dataverse intelligence (preview) setting is now the Work IQ setting. Expect confusion when makers report the option missing.
- Microsoft says some features use extra storage for search indexes, naming semantic modeling and access to Power Apps and Dynamics 365 data through Microsoft 365 Copilot Chat.

## Cost and licensing

**Licence.** Microsoft's agent capabilities table lists **Custom knowledge: Dataverse** as available to Microsoft 365 Copilot licensed users and to Copilot Chat users in tenants with usage-based billing, and not to Copilot Chat users without it ([Agent capabilities and licensing models](https://learn.microsoft.com/microsoft-365/copilot/extensibility/prerequisites#agent-capabilities-and-licensing-models)).

**Licensed users.** Copilot Studio's licensing page says that for Microsoft 365 Copilot licence holders, using agents in Copilot Chat, Teams or SharePoint for classic answers, generative answers or Microsoft Graph tenant grounding is not charged when the agent runs with the user's authenticated identity ([Licensing](https://learn.microsoft.com/microsoft-copilot-studio/billing-licensing)).

**Unlicensed users (meter).** Usage billing applies to agents grounded in tenant data and is consumed as Copilot Credits; an Azure subscription and a billing policy set up in the Microsoft 365 admin center are required. Microsoft's pay-as-you-go overview says pay-as-you-go billing is disabled by default and is billed through the Azure subscription you specify ([pay-as-you-go overview](https://learn.microsoft.com/copilot/plan/pay-as-you-go-overview)). The Copilot Studio rates table lists 2 Copilot Credits per generative answer and 10 for tenant graph grounding for messages, and says Agent Builder agents incur generative answer charges only where the response uses tenant graph grounding ([Billing rates and management](https://learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management#copilot-credits-billing-rates)). Which of these rates a Dataverse-grounded response incurs is not yet published.

**Indirect costs.** Extra storage for search indexes in participating environments (no figure published), and administrator time to set three levels of settings.

## Scope

- **Users:** makers in Agent Builder and the users of their agents, licensed as described under Cost and licensing.
- **Roles:** AI Administrator for the Microsoft 365 admin center setting; Power Platform Administrator for the environment setting; Environment Maker or System Customizer for app-level participation.
- **Clouds:** the roadmap item lists Worldwide (Standard Multi-Tenant). Microsoft says Business Applications in Work IQ is not currently available in DoD, GCC or GCC High.
- **Platforms:** Web, per the roadmap item.
- **Prerequisites:** an environment with a Dynamics 365 or Power Apps model-driven app. Microsoft's pilot quickstart also turns on the Dataverse search option **Show global search bar in all model-driven apps and turn on search indexing to support search-only experiences**.
- **Default environments:** Work IQ is on for new public production environments, except EU and EFTA, government-related, and trial, sandbox and developer environments.

## Governance guidance

### Before rollout
- Decide the audience for **Business Applications data in Work IQ available to Copilot** in the Microsoft 365 admin center; it defaults to All users, so switch to Specific groups if only a pilot should get Dataverse knowledge.
- List the environments where **Work IQ** is on, including production environments created since it became the default, and turn it off where Dataverse data should not reach Microsoft 365 Copilot.
- Identify which agent users hold Microsoft 365 Copilot licences, since others get Dataverse knowledge only if usage-based billing is set up.
- Brief compliance owners on Microsoft's PCI DSS, HITRUST, FERPA and FedRAMP notes before regulated environments participate.

### At rollout
- Ask app makers to set **Enable Microsoft 365 Copilot in model-driven apps** deliberately for each app in participating environments, remembering that a table stays available while any other enabled app exposes it.
- Tell Agent Builder makers to select specific apps rather than leaving the source to search all apps.

### After rollout
- Watch Microsoft's default settings page for the deferred plan to turn Work IQ on in existing environments, and re-check environment settings when it changes.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users can use Power Apps and Dynamics 365 data in Microsoft 365 Copilot, including Agent Builder</strong><br><small>Tenant</small><br><small class="controls__note">Options: All users (default), Specific groups, No users. Other Microsoft pages label it Business Applications in Work IQ available to Copilot.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Settings › View all › Business Applications data in Work IQ available to Copilot <a href="https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/default-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Work IQ, including Dataverse data in Agent Builder, is on in an environment</strong><br><small>Environment</small><br><small class="controls__note">Environment administrator. On by default only for new public production environments outside the listed exceptions.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › environment › Settings › Product › Features › Work IQ <a href="https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/default-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a model-driven app's tables, forms and views are available to Agent Builder</strong><br><small>App</small><br><small class="controls__note">Maker-side. A table shared by another enabled app stays available.</small></td><td data-label="Admin UI"><strong>Power Apps (maker)</strong><br>Apps › app › Edit › Settings › Features › Enable Microsoft 365 Copilot in model-driven apps <a href="https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/default-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The settings cascade. If the tenant setting is off, Microsoft says data is not shared between Microsoft 365 Copilot Chat and Dataverse even when an app is configured to share it; if **Work IQ** is off in an environment, Dataverse access through Agent Builder is not available there; within an environment, only apps with the app-level setting on share their data.

Roles: the tenant setting needs a tenant administrator (Microsoft names AI Administrator); the environment setting an environment administrator or Power Platform Administrator; the app setting a maker with Environment Maker or System Customizer.

Microsoft says these participation settings do not prevent agentic access to environment data and points to **App Access Control** in the Power Platform admin center ([Manage AI experience access](https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/manage-ai-experience-access)). That page gives Copilot Cowork as an example of the applications it governs and does not say whether Agent Builder agents are among them.

The Power Platform **Manage feature settings** page still lists Dataverse intelligence (preview) settings with a default of Off, while Microsoft's Business Applications in Work IQ page says that setting is now the Work IQ setting. Microsoft Learn documents no Graph, PowerShell or CLI operation for any of the three settings at the time of writing (December 2026).

## Open questions

- Which Copilot Credits rate applies to a Dataverse-grounded answer for a usage-based billing user: generative answer, tenant graph grounding, or both? Watch the Copilot Studio billing rates page.
- When will Microsoft turn Work IQ on in existing environments outside the exceptions, now that the November 2026 schedule is deferred? Watch the Business Applications in Work IQ default settings page and Message center.
- Does App Access Control in the Power Platform admin center govern Agent Builder agents reading Dataverse, or only applications such as Copilot Cowork?
- How much storage do the search indexes add per environment?

<!-- rationale
risk: Medium. Agents can answer from any Dynamics 365 or Power Apps record a user can already read, across all their apps unless the maker scopes it. Dataverse permissions and three admin settings govern it, and the tenant setting defaults to All users.
cost: Variable. The cited standard-harness licensing page exempts authenticated licensed-user answers and tenant grounding; its rates page excludes Microsoft Copilot-harness agents from that inclusion. Copilot Chat users without a Microsoft 365 Copilot licence get Dataverse knowledge only through usage-based billing in Copilot Credits.
impact: Medium. Makers building agents in Agent Builder and the people they share those agents with notice it; Power Platform administrators own the environment and app settings.
-->

<!-- verifier-findings (2026-12-08, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[2].api; Governance controls table / absence: Microsoft has not documented an API or automation operation for the app-level participation setting. | Found: Creates or updates app/organization level override. AppUniqueName: Model-driven app unique name (Optional). SettingName: Setting definition unique name (Required). Value: Overridden value that needs to be set (Required). | Fix: Replace controls[2].api null with kind rest, call 'POST /api/data/v9.2/SaveSettingValue', and docs https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/savesettingvalue. Note: 'The request body identifies the app with AppUniqueName, sets SettingName to m365copilotmodelappenabled, and supplies the overridden Value.' The setting-name mapping is documented at https://learn.microsoft.com/power-apps/user/use-business-apps-work-iq#prerequisites; the supported settings API is confirmed at https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/get-update-setting-value-using-code#web-apis and POST action invocation at https://learn.microsoft.com/power-apps/developer/data-platform/webapi/use-web-api-actions. Cite these mapping and API pages. | Source: https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/savesettingvalue
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Cost and licensing: Licensed users / licensing: The cited licensing page exempts authenticated Microsoft 365 Copilot licensed users' classic answers, generative answers and Microsoft Graph tenant grounding. | Found: If you have a Microsoft 365 Copilot license, using agents in Copilot Chat, Microsoft Teams, or SharePoint for classic answers, generative answers, or Microsoft Graph tenant grounding isn't charged when the agent runs with your authenticated identity. | Fix: Replace the Licensed users paragraph with: 'For agents powered by the standard harness, the cited licensing page says authenticated Microsoft 365 Copilot licensed users are not charged for classic answers, generative answers or Microsoft Graph tenant grounding in Copilot Chat, Teams or SharePoint. The billing-rates footnote excludes agents powered by the Microsoft Copilot harness from this inclusion.' Retain the licensing citation and cite https://learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management#copilot-credits-billing-rates for the second sentence. This carries the qualification already stated in the cost rationale into the body without assigning either harness to Agent Builder. | Source: https://learn.microsoft.com/microsoft-copilot-studio/billing-licensing
- [supported, minor] Why it matters; Scope: Users; rationale: impact / behaviour: Makers can share Agent Builder agents with other users in their organization. | Found: You can share the agents you build in Agent Builder with users in your organization. | Fix: Add https://learn.microsoft.com/microsoft-365/copilot/extensibility/agent-builder-share-manage-agents to sources to support the sharing statement. | Source: https://learn.microsoft.com/microsoft-365/copilot/extensibility/agent-builder-share-manage-agents
- [contradicted, minor] Governance guidance: At rollout; controls / consistency: Every control the governance checklist asks readers to set is represented in the controls table. | Found: Tell Agent Builder makers to select specific apps rather than leaving the source to search all apps. The controls table contains only the tenant audience, environment Work IQ, and model-driven app participation settings. | Fix: The 'Tell Agent Builder makers to select specific apps' checklist step has no matching controls row. Remove this step from Governance guidance; the app-scoping option is already explained in What's changing.
-->
