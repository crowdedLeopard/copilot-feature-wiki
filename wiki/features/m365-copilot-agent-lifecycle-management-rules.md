---
title: "Microsoft 365 admin center: rules that automate agent lifecycle management"
slug: "m365-copilot-agent-lifecycle-management-rules"
roadmapId: 481518
topic: "governance"
products: ["Microsoft 365 Admin Center","Microsoft Copilot (Microsoft 365)"]
summary: "The roadmap item says admins can define rules to block risky, delete inactive and reassign ownerless agents. Agent settings lists rules to reassign Agent Builder agents to a manager and block ownerless unused agents."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "medium"
impact: "medium"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "add-on"
  notes: "Conditions-based lifecycle rules are a premium Microsoft Agent 365 capability. Microsoft Agent 365 is available as a stand-alone subscription with eligible Microsoft 365 subscriptions and is included with Microsoft 365 E7. The Microsoft Graph Package Management API requires a Microsoft Agent 365 licence."
audiences: ["m365-admin","security","service-owner","compliance"]
tags: ["m365-admin-center","agents","lifecycle","ownerless-agents","inactive-agents","copilot-control-system","agent-registry","automation"]
sources:
  - title: "Microsoft 365 Roadmap 481518"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=481518"
    kind: "roadmap"
  - title: "Agent settings in Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-settings"
    kind: "learn"
  - title: "Exercise – Use rules and automate agent management"
    url: "https://learn.microsoft.com/training/modules/agent-365-govern/exercise-use-rules"
    kind: "learn"
  - title: "Policy templates"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/policy-template"
    kind: "learn"
  - title: "Governance and lifecycle actions for agents available in Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions"
    kind: "learn"
  - title: "Agent management in Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-365-overview"
    kind: "learn"
  - title: "Manage agent registry in Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-registry-overview"
    kind: "learn"
  - title: "Manage agents in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-365/copilot/agent-essentials/m365-agents-admin-guide"
    kind: "learn"
  - title: "Agent 365 Package Management API overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/overview"
    kind: "learn"
  - title: "copilotPackage: block"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    kind: "learn"
  - title: "copilotPackage: reject"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-reject"
    kind: "learn"
  - title: "Supported Agent resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-agent-resources"
    kind: "learn"
  - title: "Supported resources for remediation and applyOnce (preview)"
    url: "https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources"
    kind: "learn"
  - title: "Set up authentication for Tenant Configuration Management APIs"
    url: "https://learn.microsoft.com/graph/utcm-authentication-setup"
    kind: "learn"
  - title: "Create configurationMonitor"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    kind: "learn"
  - title: "Control how agents are shared"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/admin-sharing-controls-limits"
    kind: "learn"
  - title: "Agents without owners (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-registry-overview#agents-without-owners"
    kind: "learn"
  - title: "Understand agent details in Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-details"
    kind: "learn"
  - title: "Microsoft Agent 365 - Service Descriptions"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-agent-365/microsoft-agent-365"
    kind: "learn"
  - title: "Understand Agents in Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/manage/copilot-agent-store"
    kind: "learn"
  - title: "Manual block or unblock for an agent (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions#block-or-unblock-agents"
    kind: "learn"
  - title: "Who may use agents (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-settings#user-access"
    kind: "learn"
  - title: "Approving or rejecting agent publish requests (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-requests#actions-for-requested-agents"
    kind: "learn"
videos: []
related: []
controls:
  - governs: "Automated lifecycle rules for agents"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > Settings > Agent management rules"
      docs: "https://learn.microsoft.com/training/modules/agent-365-govern/exercise-use-rules"
    api: null
    note: "Rules include installing Microsoft agents, reassigning ownerless Agent Builder agents to the manager, blocking ownerless agents without usage and rejecting stale publish requests."
  - governs: "Manual block or unblock for an agent"
    scope: "agent"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > All agents > agent > Block / Unblock"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions#block-or-unblock-agents"
    api:
      kind: "graph"
      call: "POST /beta/copilot/admin/catalog/packages/{id}/block"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    note: "Graph side is beta and block only; production use is unsupported. Needs delegated CopilotPackages.ReadWrite.All (no application permission) and an Agent 365 licence."
  - governs: "Who may use agents"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > Settings > User access"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-settings#user-access"
    api:
      kind: "graph"
      call: "POST /beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "AI Administrator for the signed-in user, delegated ConfigurationMonitoring.ReadWrite.All for the calling app, delegated CopilotPolicySettings.ReadWrite on the TCM service principal with tenant-wide consent (consentType AllPrincipals)."
  - governs: "Approving or rejecting agent publish requests"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > All agents > Requests > agent > Publish to store / Reject submission"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-requests#actions-for-requested-agents"
    api:
      kind: "graph"
      call: "POST /beta/copilot/admin/catalog/packages/{packageId}/reject"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-reject"
    note: "Beta, rejection only; production use unsupported. Needs Agent 365 and CopilotPackages.ReadWrite.All. Rejects a pending title submission, not an individual user request; supply the matching version."
confidence: "high"
created: "2026-11-13"
updated: "2026-12-17"
roadmapModified: "2026-05-12T23:00:33"
changes:
  - date: "2026-11-13"
    note: "Initial briefing"
  - date: "2026-11-16"
    note: "Added governance controls: admin UI paths and API equivalents, sourced to Microsoft Learn"
  - date: "2026-11-17"
    note: "Corrected after verification: manager reassignment limited to Agent Builder agents, deletion rule attributed to the roadmap only, and the risky-agent, deletion, notification, reversibility, audit-log and API claims narrowed to what Microsoft documents."
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 72 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-17"
    note: "Corrected after verification: registry risk signals now carry the E7 or A365 licence condition, the inventory-filter checklist step was removed, and the publish-request row notes the store page's labels."
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 78 statements not yet confirmed"
  - date: "2026-11-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 80 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-18"
    note: "Corrected the user-access and publish-request admin paths to the current Learn pages, and replaced the retired inventory filter labels with the Agents without owners card."
  - date: "2026-11-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 72 statements confirmed"
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 74 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-19"
    note: "Corrected the API side of the user access and publish-request controls: both now name the preview Microsoft Graph operations that Microsoft Learn documents."
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 77 statements not yet confirmed"
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 77 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-21"
    note: "Corrected licensing: lifecycle rules are a premium Agent 365 capability (add-on, medium cost); noted that Researcher and Analyst sit outside agent settings; removed the Entra manager-attribute checklist step."
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 97 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-21"
    note: "Corrected the user-access control's permission requirements to the Tenant Configuration Management authentication page, and removed the deletion steps from the governance checklist."
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 100 statements not yet confirmed"
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 109 statements not yet confirmed"
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 91 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-03"
    note: "Corrected the launch statement: the roadmap marks the feature Launched with a target of May CY2026, rather than giving May 2026 as the launch date."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 95 statements not yet confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 96 statements not yet confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 80 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 98 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 98 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-17"
    note: "Corrected the rule list to the four actions Agent settings documents (apply template removed), ended the rules path at Agent management rules, marked Dynamic agent risk as preview, and noted the applyOnce mode the user-access API needs."
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 97 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 111 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 100 statements not yet confirmed"
version: 10
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 10
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 100
  confirmed: 100
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "2f86444a9ebc576e7667030f61a331ce"
---

## What's changing

The **Agent settings** page in the Microsoft 365 admin center (**Agents** > **Settings**) includes **Agent management rules**: conditions that identify agents in your tenant and actions applied to them in bulk. Administrators review the affected agents before running a rule. The roadmap item names three scenarios: block risky agents, delete inactive agents and reassign ownerless agents to a manager.

The Agent settings page currently lists four rule-based bulk actions: install Microsoft agents, reassign ownerless agents created with Agent Builder to the manager, block ownerless agents without usage, and reject agent publish requests older than a specified number of days. It lists no rule for deleting inactive agents. Microsoft's Agent 365 overview describes rules-based management that can block risky agents, but the settings page does not specify a risky-agent condition or its signals.

Rules complement the manual actions available for eligible agents in the registry, depending on platform and deployment state (Install, Block, Unblock, Uninstall, Pin for users) and the **Agents without owners** card in **All agents**. Pinning requires an agent that is already deployed to some or all users. Blocking an agent built with Agent Builder or Copilot Studio removes it from Copilot and from host apps such as Teams and Outlook; blocking a SharePoint or Foundry agent affects only its availability in Copilot Chat. Microsoft's Researcher and Analyst agents can be blocked tenant-wide but not scoped to users. The [agents admin guide](https://learn.microsoft.com/microsoft-365/copilot/agent-essentials/m365-agents-admin-guide) separately says Researcher and Analyst are part of the core Copilot chat experience and will not fall under any agent-related settings.

The roadmap marks the feature Launched, with a target of May CY2026; conditions-based lifecycle rules are a premium Microsoft Agent 365 capability, and the same page carries the Agent 365 controls ([security templates](https://learn.microsoft.com/microsoft-agent-365/admin/policy-template), agent and plugin access by publisher, sharing, user access, tags).

## Why it matters

Agent sprawl is a hygiene problem before it is a security problem. Agents become ownerless when their original creator leaves the organisation, which leaves a gap in ownership governance. Review unused agents to reduce inventory and governance overhead. Manual clean-up does not scale past a few dozen agents.

Rules let you apply a written lifecycle policy in bulk after you have reviewed the affected agents. Reassignment to the manager closes the gap that appears when a maker leaves, but the rule supports only agents created with Microsoft Copilot Agent Builder. The decision for a service owner is not whether to use rules but how aggressive to make them and who reviews the results.

## Risk assessment

**Data exposure**
- Positive: blocking risky and ownerless agents reduces the number of agents with access to data and nobody watching.

**Security & identity**
- The roadmap item names blocking of risky agents, and Microsoft's Agent 365 overview describes rules-based management that can block risky agents. The Agent settings page instead lists 'Block ownerless agents without usage' and does not specify a risky-agent condition or its signals, so confirm what a rule can act on before relying on it. For tenants with an E7 or A365 licence, the agent registry shows risk signals (Dynamic agent risk, preview) from Microsoft security platforms such as Microsoft Purview, Microsoft Entra and Microsoft Defender; whether a rule uses them is not specified.
- Reassignment gives a manager owner rights over an agent they did not build, and applies only to Agent Builder agents; the manager may not know what it does.

**Autonomy & actions**
- Admin-center deletion is soft deletion with a 30-day recovery window; permanent deletion cannot be undone. The Agent settings page does not document a separate automatic-deletion rule. Prefer block-then-delete with a grace period.

**Change & support**
- Plan communications for affected users; the Agent settings page does not describe notifications for these lifecycle rules.
- Manager data must be accurate in Entra for reassignment to land with the right person.

## Cost and licensing

- Conditions-based lifecycle rules require the premium Microsoft Agent 365 capability, available through a stand-alone Agent 365 subscription or Microsoft 365 E7 ([Microsoft Agent 365 service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-agent-365/microsoft-agent-365)). The Package Management API behind the Graph block call requires a Microsoft Agent 365 licence.
- Indirect: time to define rules and review their effects monthly.

## Scope

- Registry coverage, not coverage of every rule: the agent inventory includes Microsoft Copilot Studio, SharePoint, Agent Builder, AI Foundry, Agents Toolkit, other Microsoft agent types such as Researcher, and non-Microsoft platforms. Manager reassignment supports only agents created with Microsoft Copilot Agent Builder.
- The roadmap record lists Worldwide (Standard Multi-Tenant) and gives no government cloud dates.
- Roles: administrators with agent management permissions (see Agent management roles and permissions on Learn).

## Governance guidance

### Before rollout
- Write the lifecycle policy: when an unused agent is blocked and who inherits ownerless agents. Check which rules your tenant offers under **Agents** > **Settings** > **Agent management rules** before relying on them.

### At rollout
- Start with reassignment of ownerless Agent Builder agents and blocking of ownerless agents without usage.
- Notify reassigned managers with a short guide to reviewing an inherited agent.

### After rollout
- Review rule outcomes monthly; adjust rule conditions.
- Record each rule's definition and every change to it in your own change log, and tell the maker community about blocked agents where relevant.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Automated lifecycle rules for agents</strong><br><small>Tenant</small><br><small class="controls__note">Rules include installing Microsoft agents, reassigning ownerless Agent Builder agents to the manager, blocking ownerless agents without usage and rejecting stale publish requests.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Settings › Agent management rules <a href="https://learn.microsoft.com/training/modules/agent-365-govern/exercise-use-rules" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Manual block or unblock for an agent</strong><br><small>Agent</small><br><small class="controls__note">Graph side is beta and block only; production use is unsupported. Needs delegated CopilotPackages.ReadWrite.All (no application permission) and an Agent 365 licence.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › All agents › agent › Block / Unblock <a href="https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions#block-or-unblock-agents" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/copilot/admin/catalog/packages/{id}/block</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who may use agents</strong><br><small>Tenant</small><br><small class="controls__note">AI Administrator for the signed-in user, delegated ConfigurationMonitoring.ReadWrite.All for the calling app, delegated CopilotPolicySettings.ReadWrite on the TCM service principal with tenant-wide consent (consentType AllPrincipals).</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Settings › User access <a href="https://learn.microsoft.com/microsoft-agent-365/admin/agent-settings#user-access" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Approving or rejecting agent publish requests</strong><br><small>Tenant</small><br><small class="controls__note">Beta, rejection only; production use unsupported. Needs Agent 365 and CopilotPackages.ReadWrite.All. Rejects a pending title submission, not an individual user request; supply the matching version.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › All agents › Requests › agent › Publish to store / Reject submission <a href="https://learn.microsoft.com/microsoft-agent-365/admin/agent-requests#actions-for-requested-agents" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/copilot/admin/catalog/packages/{packageId}/reject</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-reject" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

As of November 2026, Microsoft documents no API for configuring these admin-center rules, so keep a record of rule definitions and changes by hand. The Package Management API supports block, unblock and ownership reassignment for individual packages; its mutation endpoints are preview. It requires a Microsoft Agent 365 licence, and its calls act on one package, not on a rule.

The block call is beta and Microsoft states that use of beta APIs in production applications is not supported. It requires the delegated permission CopilotPackages.ReadWrite.All; application permissions are not available. Roles are set out in [Agent 365 roles and permissions](https://learn.microsoft.com/microsoft-agent-365/admin/agent-roles-perms).

The configurationMonitors call for user access is preview, and production use is unsupported. It changes the setting only with mode set to applyOnce (the default is monitorOnly) and a baseline resource of type microsoft.agent.useraccess, resourceVersion 1, whose userAssignmentCategory is everyone or noOne ([Supported Agent resources for Tenant Configuration Management](https://learn.microsoft.com/graph/utcm-agent-resources#useraccess-resource-type)).

Agents built in Copilot Studio can also be governed by sharing limits, which you configure as a Managed Environments control in the Power Platform admin center. Sharing limits apply only to agents that require authentication, are enforced when users try to share, and do not affect users who already had access before the rules were applied. See [Control how agents are shared](https://learn.microsoft.com/microsoft-copilot-studio/admin-sharing-controls-limits).

## Open questions

- Which signals, if any, a rule can use to identify risky agents: the Agent settings page does not specify a risky-agent condition.
- Whether rules can be scoped by environment, publisher or tag rather than tenant-wide.
- Notification options for affected users and owners when a rule acts.

<!-- rationale
risk: Low. Reduces sprawl; main hazards are over-aggressive automation and inaccurate manager data.
cost: Medium. Conditions-based lifecycle rules are a premium Agent 365 capability, available through an Agent 365 subscription or Microsoft 365 E7; administrators also spend time defining and reviewing rules.
impact: Medium. Users can lose agents; managers inherit ownership.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; What's changing; Governance guidance; Governance controls table / admin-path: The rules page is at Microsoft 365 admin center > Agents > Settings > Agent management rules. | Found: In the navigation pane, select Agents > Settings > Agent management rules. ... Select the Reassign ownerless agents created with Agent Builder to manager rule. ... Select Run. | Fix: Keep the route to the rules page. Add to controls[0].note and the rendered note: 'For reassignment, select Reassign ownerless agents created with Agent Builder to manager, select the agents to apply the rule to, and select Run.' | Source: https://learn.microsoft.com/training/modules/agent-365-govern/exercise-use-rules
- [supported, minor] What's changing; Risk assessment: Security & identity; Open questions / absence: The Agent settings article does not specify a risky-agent condition. | Found: Searched: "Agent management rules" "risky" "signals". Read Agent settings and exercise-use-rules. Settings lists Block ownerless agents without usage; the cited exercise separately lists Block agents that are confirmed compromised. | Fix: After the settings-article caveat, add: 'The cited training exercise separately lists Block agents that are confirmed compromised among the default available rules, so Microsoft's documented rule lists differ.' Cite https://learn.microsoft.com/training/modules/agent-365-govern/exercise-use-rules.
- [supported, minor] controls[2].api; Governance controls table; Governance controls / command: POST /beta/admin/configurationManagement/configurationMonitors can change agent user access using an applyOnce baseline. | Found: applies a desired-state baseline once in applyOnce mode. ... POST https://graph.microsoft.com/beta/admin/configurationManagement/configurationMonitors | Fix: Add to controls[2].note and the rendered note: 'Set mode to applyOnce and baseline.resources to resourceType microsoft.agent.useraccess, resourceVersion 1, with properties.valueObject.userAssignmentCategory set to everyone or noOne; this resource governs agents built by Microsoft and the organization.' The resource properties are documented at https://learn.microsoft.com/graph/utcm-agent-resources. | Source: https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta
-->
