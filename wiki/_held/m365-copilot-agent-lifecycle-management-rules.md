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
  - title: "Automated lifecycle rules for agents (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-settings#agent-management-rules"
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
      path: "Agents > Settings > Agent management rules > Add rule"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-settings#agent-management-rules"
    api: null
    note: "Rules include installing Microsoft agents, reassigning ownerless Agent Builder agents to the manager, blocking ownerless agents without usage, applying a template (one-time) and rejecting stale publish requests."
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
updated: "2026-12-03"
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
version: 9
verification:
  status: "held"
  date: "2026-12-16"
  version: 9
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 98
  confirmed: 95
  unconfirmed: 2
  contradicted: 1
  attempts: 1
  hash: "d3bf0b76bff2c57d9f713a4801bae39f"
---

## What's changing

The **Agent settings** page in the Microsoft 365 admin center (**Agents** > **Settings**) includes **Agent management rules**: conditions that identify agents in your tenant and actions applied to them in bulk. Administrators review the affected agents before running a rule. The roadmap item names three scenarios: block risky agents, delete inactive agents and reassign ownerless agents to a manager.

The Agent settings page currently lists five rule-based bulk actions: install Microsoft agents, reassign ownerless agents created with Agent Builder to the manager, block ownerless agents without usage, apply a template to agents, and reject agent publish requests older than a specified number of days. It lists no rule for deleting inactive agents. Microsoft's Agent 365 overview describes rules-based management that can block risky agents, but the settings page does not specify a risky-agent condition or its signals. Apply template is a one-time bulk operation, not a scheduled rule.

Rules complement the manual actions available for eligible agents in the registry, depending on platform and deployment state (Install, Block, Unblock, Uninstall, Pin for users) and the **Agents without owners** card in **All agents**. Pinning requires an agent that is already deployed to some or all users. Blocking an agent built with Agent Builder or Copilot Studio removes it from Copilot and from host apps such as Teams and Outlook; blocking a SharePoint or Foundry agent affects only its availability in Copilot Chat. Microsoft's Researcher and Analyst agents can be blocked tenant-wide but not scoped to users. The [agents admin guide](https://learn.microsoft.com/microsoft-365/copilot/agent-essentials/m365-agents-admin-guide) separately says Researcher and Analyst are part of the core Copilot chat experience and will not fall under any agent-related settings.

The roadmap marks the feature Launched, with a target of May CY2026; conditions-based lifecycle rules are a premium Microsoft Agent 365 capability, and the same page carries the Agent 365 controls (security templates, agent and plugin access by publisher, sharing, user access, tags).

## Why it matters

Agent sprawl is a hygiene problem before it is a security problem. Agents become ownerless when their original creator leaves the organisation, which leaves a gap in ownership governance. Review unused agents to reduce inventory and governance overhead. Manual clean-up does not scale past a few dozen agents.

Rules let you apply a written lifecycle policy in bulk after you have reviewed the affected agents. Reassignment to the manager closes the gap that appears when a maker leaves, but the rule supports only agents created with Microsoft Copilot Agent Builder. The decision for a service owner is not whether to use rules but how aggressive to make them and who reviews the results.

## Risk assessment

**Data exposure**
- Positive: blocking risky and ownerless agents reduces the number of agents with access to data and nobody watching.

**Security & identity**
- The roadmap item names blocking of risky agents, and Microsoft's Agent 365 overview describes rules-based management that can block risky agents. The Agent settings page instead lists 'Block ownerless agents without usage' and does not specify a risky-agent condition or its signals, so confirm what a rule can act on before relying on it. For tenants with an E7 or A365 licence, the agent registry shows risk signals from Microsoft security platforms such as Microsoft Purview, Microsoft Entra and Microsoft Defender; whether a rule uses them is not specified.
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
<tr><td data-label="Control"><strong>Automated lifecycle rules for agents</strong><br><small>Tenant</small><br><small class="controls__note">Rules include installing Microsoft agents, reassigning ownerless Agent Builder agents to the manager, blocking ownerless agents without usage, applying a template (one-time) and rejecting stale publish requests.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Settings › Agent management rules › Add rule <a href="https://learn.microsoft.com/microsoft-agent-365/admin/agent-settings#agent-management-rules" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Manual block or unblock for an agent</strong><br><small>Agent</small><br><small class="controls__note">Graph side is beta and block only; production use is unsupported. Needs delegated CopilotPackages.ReadWrite.All (no application permission) and an Agent 365 licence.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › All agents › agent › Block / Unblock <a href="https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions#block-or-unblock-agents" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/copilot/admin/catalog/packages/{id}/block</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who may use agents</strong><br><small>Tenant</small><br><small class="controls__note">AI Administrator for the signed-in user, delegated ConfigurationMonitoring.ReadWrite.All for the calling app, delegated CopilotPolicySettings.ReadWrite on the TCM service principal with tenant-wide consent (consentType AllPrincipals).</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Settings › User access <a href="https://learn.microsoft.com/microsoft-agent-365/admin/agent-settings#user-access" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Approving or rejecting agent publish requests</strong><br><small>Tenant</small><br><small class="controls__note">Beta, rejection only; production use unsupported. Needs Agent 365 and CopilotPackages.ReadWrite.All. Rejects a pending title submission, not an individual user request; supply the matching version.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › All agents › Requests › agent › Publish to store / Reject submission <a href="https://learn.microsoft.com/microsoft-agent-365/admin/agent-requests#actions-for-requested-agents" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/copilot/admin/catalog/packages/{packageId}/reject</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-reject" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

As of November 2026, Microsoft documents no API for configuring these admin-center rules, so keep a record of rule definitions and changes by hand. The Package Management API supports block, unblock and ownership reassignment for individual packages; its mutation endpoints are preview. It requires a Microsoft Agent 365 licence, and its calls act on one package, not on a rule.

The block call is beta and Microsoft states that use of beta APIs in production applications is not supported. It requires the delegated permission CopilotPackages.ReadWrite.All; application permissions are not available. Roles are set out in [Agent 365 roles and permissions](https://learn.microsoft.com/microsoft-agent-365/admin/agent-roles-perms).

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

<!-- verifier-findings (2026-12-16, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing; controls[0].note; Governance controls table / behaviour: The current Agent settings page lists five rule-based bulk actions, including applying a template. | Found: - Install Microsoft agents - Reassign ownerless agents created with Agent Builder to manager - Block ownerless agents without usage - Reject agent publish requests older than a specified number of days | Fix: Change 'five rule-based bulk actions' to 'four rule-based bulk actions' and remove 'apply a template to agents' from that list. Remove 'applying a template (one-time)' from controls[0].note and the corresponding rendered table note. | Source: https://learn.microsoft.com/microsoft-agent-365/admin/agent-settings
- [unsupported, major] What's changing / behaviour: Apply template is a one-time bulk operation rather than a scheduled rule. | Found: Searched: "Agent management rules" "template" notifications scope; site:learn.microsoft.com/microsoft-agent-365 "Apply template" "one-time". Opened agent-settings and policy-template; neither documents this one-time bulk operation. | Fix: Remove 'Apply template is a one-time bulk operation, not a scheduled rule.' Current documentation does not establish that operation.
- [unsupported, blocker] controls[0].ui; Governance controls table / admin-path: The lifecycle-rule route is Agents > Settings > Agent management rules > Add rule. | Found: Searched: "Agent management rules" "Add rule"; site:learn.microsoft.com/microsoft-agent-365/admin/agent-settings "rule". Read agent-settings and exercise-use-rules. Neither documents an Add rule step. | Fix: Replace the UI path and rendered path with 'Agents > Settings > Agent management rules', ending on the documented control page. Cite https://learn.microsoft.com/training/modules/agent-365-govern/exercise-use-rules for that route; do not retain the unsupported Add rule label.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Governance guidance: Before rollout / admin-path: Agent management rules are under Agents > Settings > Agent management rules in the Microsoft 365 admin center. | Found: In the navigation pane, select **Agents** > **Settings** > **Agent management rules**. | Fix: Add https://learn.microsoft.com/training/modules/agent-365-govern/exercise-use-rules to sources for the documented route to Agent management rules. | Source: https://learn.microsoft.com/training/modules/agent-365-govern/exercise-use-rules
- [supported, minor] What's changing: final paragraph / admin-path: Agent settings also provides security templates. | Found: In the navigation pane, expand **Agents**. 3. Select **Settings** > **Templates** > **Add a New Template**. | Fix: Cite https://learn.microsoft.com/microsoft-agent-365/admin/policy-template for security templates, which the current Agent settings article no longer lists in its overview. | Source: https://learn.microsoft.com/microsoft-agent-365/admin/policy-template
- [supported, minor] Risk assessment: Security & identity / behaviour: The registry surfaces risk signals from Microsoft Purview, Microsoft Entra and Microsoft Defender. | Found: Dynamic agent risk (preview) combines correlated signals from Microsoft Entra ID Protection, Microsoft Defender, and Microsoft Purview | Fix: Add '(Dynamic agent risk, preview)' after 'the agent registry shows risk signals' so the briefing preserves the source's preview qualification. | Source: https://learn.microsoft.com/microsoft-agent-365/admin/agent-registry-overview
- [supported, minor] controls[2].api; controls[2].note; Governance controls table / command: POST /beta/admin/configurationManagement/configurationMonitors can configure agent user access. | Found: applies a desired-state baseline once in `applyOnce` mode. ... mode ... defaults to `monitorOnly`. ... POST https://graph.microsoft.com/beta/admin/configurationManagement/configurationMonitors | Fix: Keep the call. Append to controls[2].note and its rendered note: 'Preview; production use unsupported. Set mode to applyOnce and supply baseline.resources with resourceType microsoft.agent.useraccess, resourceVersion 1, and properties.valueObject.userAssignmentCategory set to everyone or noOne.' The setting schema is at the already cited https://learn.microsoft.com/graph/utcm-agent-resources#useraccess-resource-type. | Source: https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta
-->
