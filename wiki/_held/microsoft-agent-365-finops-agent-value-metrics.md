---
title: "Microsoft Agent 365: AI value and task completion rate per agent in the Microsoft 365 admin center"
slug: "microsoft-agent-365-finops-agent-value-metrics"
roadmapId: 583100
topic: "copilot-studio"
products: ["Microsoft 365 admin center","Microsoft Copilot (Microsoft 365)","Microsoft Copilot Studio","Microsoft Agent 365"]
summary: "Microsoft plans to show each agent's AI value and task completion rate in the agent registry and a new Cost tab, so admins can weigh cost against work done. A reporting view for admins; nothing to configure yet."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "April CY2027"
previewDate: "February CY2027"
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "mixed"
  notes: "The Agent 365 service description lists tracking use cases, outcomes and success rate for Microsoft (1P) agents as a core capability included with a Microsoft cloud subscription, and for non-Microsoft (3P) agents as premium only. Microsoft has not said which row this roadmap item falls under."
audiences: ["m365-admin","finops","service-owner"]
tags: ["agent-365","agent-registry","finops","cost-management","m365-admin-center","copilot-credits","analytics"]
sources:
  - title: "Microsoft 365 Roadmap item 583100"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=583100"
    kind: "roadmap"
  - title: "Understand AI assisted hours and AI value (Frontier)"
    url: "https://learn.microsoft.com/microsoft-agent-365/business-analytics/reference/ai-value"
    kind: "learn"
  - title: "Agent 365 Business Analytics metrics (Frontier)"
    url: "https://learn.microsoft.com/microsoft-agent-365/business-analytics/reference/metrics"
    kind: "learn"
  - title: "How to use the Agent 365 Business Analytics Agents page (Frontier)"
    url: "https://learn.microsoft.com/microsoft-agent-365/business-analytics/services/agents"
    kind: "learn"
  - title: "Agent Registry in Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-registry-overview"
    kind: "learn"
  - title: "Understand agent details in Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-details"
    kind: "learn"
  - title: "Agent management roles and permissions in Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-roles-perms"
    kind: "learn"
  - title: "Agent Registry convergence with Microsoft Agent 365"
    url: "https://learn.microsoft.com/entra/agent-id/agent-registry-convergence"
    kind: "learn"
  - title: "Microsoft Agent 365 - Service Descriptions"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-agent-365/microsoft-agent-365"
    kind: "learn"
  - title: "Overview of Microsoft Agent 365"
    url: "https://learn.microsoft.com/microsoft-agent-365/overview"
    kind: "learn"
  - title: "Blocking or unblocking an agent for the whole organisation (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions"
    kind: "learn"
  - title: "Blocking or unblocking an agent for the whole organisation (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    kind: "learn"
  - title: "Which administrators hold a role that can view agent registry information (Microsoft Entra admin center)"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    kind: "learn"
videos: []
related: ["m365-copilot-agent-365-business-analytics-experience","agent-registry","copilot-studio-cost-management-m365-admin-center","spending-policies","copilot-credits"]
controls:
  - governs: "Blocking or unblocking an agent for the whole organisation"
    scope: "agent"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > All agents > agent > Block"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions"
    api:
      kind: "graph"
      call: "POST /beta/copilot/admin/catalog/packages/{id}/block"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    note: "Existing control, not a setting for the metrics. The Graph call is beta, needs CopilotPackages.ReadWrite.All (delegated) and a Microsoft Agent 365 licence."
  - governs: "Which administrators hold a role that can view agent registry information"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Identity > Roles & admins > role > Add assignments"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    api:
      kind: "graph"
      call: "POST /v1.0/roleManagement/directory/roleAssignments"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    note: "Governs registry access in general; which roles see the new Cost tab is not yet documented. Needs at least Privileged Role Administrator."
confidence: "medium"
created: "2026-12-16"
updated: "2026-12-16"
roadmapModified: "2026-12-16T00:25:33"
changes:
  - date: "2026-12-16"
    note: "New briefing on planned AI value and task completion rate metrics, and a Cost tab, for agents in the Microsoft 365 admin center."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 66 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-16"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 66
  confirmed: 63
  unconfirmed: 2
  contradicted: 1
  attempts: 1
  hash: "dee64156ebd09058c268a4b8a1bac551"
---

## What's changing

Microsoft plans to add two per-agent metrics, **AI value** and **task completion rate**, to the agent registry in the Microsoft 365 admin center (**Agents > All agents > Registry**), and a new **Cost** tab in each agent's details pane. The roadmap item states the aim is to let administrators compare what an agent costs with the work it completes.

Microsoft Learn does not describe the registry columns or the Cost tab yet: at the time of writing (December 2026) the agent details page lists Details, Users, Data & tools, Security, Permissions, Certification, Activity and other capability-specific tabs, and no Cost tab. What follows about the new view is the roadmap's description. The same two metrics are already documented for the Agent 365 Business Analytics app, a Frontier preview: there, completion rate is "the percentage of sessions where the agent completed the requested use case" and AI value is "the estimated value of the time a person would have needed to complete the work done by the agent or service". Microsoft's AI value methodology page says it applies to Agent 365 Business Analytics and the Microsoft 365 admin center, and that the whole article applies to Cowork assisted hours and value. Whether the admin centre's per-agent figures use the same calculation is not yet documented.

On that methodology, AI value = AI assisted hours × hourly rate, where assisted hours multiply use case frequency, completion rate, AI contribution and time per use case. Microsoft estimates completion by evaluating the last turn of each conversation, and derives hourly rates from O*NET and U.S. Bureau of Labor Statistics data. Administrators can customise the time per use case and the hourly rate.

The roadmap record lists the item as In development, with preview targeted for February CY2027 and general availability targeted for April CY2027, for Worldwide (Standard Multi-Tenant) on the web.

## Why it matters

This puts a dollar estimate of benefit beside an agent's cost in the same screen where administrators block and retire agents. That makes the registry a place for keep-or-retire decisions, and the figure will be quoted in budget discussions. Microsoft's own page says AI value "doesn't represent realized cost savings, increased revenue, or a guaranteed return on investment", and that customised hourly rates and time estimates change the reported value. Expect finance and business owners to ask for these numbers; agree how they will be read before they arrive.

Microsoft has not stated whether the metrics appear automatically or need enabling. No source says existing agent behaviour changes: this is reporting, not a new capability for agents or users.

## Risk assessment

**Data exposure**
- The roadmap places the metrics in the agent registry. Microsoft's roles page gives **View agent registry information** to Global Administrator, AI Administrator, Global Reader, AI Reader, Security Administrator, Security Reader, Reports Reader and User Experience Success Manager, so per-agent cost figures may reach reader roles that do not hold budget responsibility. Which roles see the new Cost tab is not yet documented.

**Security & identity**
- No change: the roadmap describes a view and no new identity, permission or connection.

**Autonomy & actions**
- No change to what agents do. Acting on the metrics uses existing registry actions, such as **Block**, which Microsoft describes as preventing any user from using the agent across the organisation.

**Change & support**
- AI value is an estimate built from Microsoft Research time estimates, an assumed hourly rate and a model-judged completion rate. Retiring an agent on a low figure, or defending one on a high figure, without checking those inputs is the main way this view causes harm.
- Changing the hourly rate or time per use case changes reported value, so record any customisation and who made it.

## Cost and licensing

**Licence.** Microsoft's Agent 365 service description lists "Track 1P use cases, outcomes and success rate" and "Measure spend and impact for agents built on Microsoft (1P) platforms" as core capabilities included with a Microsoft cloud subscription, and "Track 3P AI use cases, outcomes and success rate" and "Measure spend and impact for agents built on non-Microsoft (3P) services" as premium capabilities only. Agent 365 is sold as a stand-alone subscription and is included with Microsoft 365 E7. The roadmap item does not say which of these rows it delivers.

**Meter.** Microsoft publishes no separate price or meter for viewing these metrics. The cost they report is AI usage already billed: the Agent 365 overview says Copilot Credits "are the units your AI usage is billed in". In the Business Analytics app, per-agent cost is shown in U.S. dollars and agents without usage-based billing show a dash; how the admin centre's Cost tab presents cost is not yet documented.

**Spend control.** The service description lists spending policies at tenant, group, user, agent and environment level as a core Agent 365 Cost Management capability; see [spending policies](/concepts/spending-policies/). Blocking an agent (row 1 of the controls table) stops its use.

**Indirect cost.** Admin time to agree how AI value is interpreted and whether to customise the hourly rate.

## Scope

- **Who sees it:** administrators who can open the agent registry in the Microsoft 365 admin center. Microsoft says viewing all agents there "doesn't require a specific license" and names AI Reader as the recommended least-privilege role.
- **Agents covered:** not yet documented; the service description splits Microsoft (1P) and non-Microsoft (3P) agents between core and premium capabilities.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platform:** Web.
- **Release phases:** Preview (target February CY2027) and General Availability (target April CY2027).

## Governance guidance

### Before rollout
- Decide which reader roles (Reports Reader, Global Reader, AI Reader and others with registry access) should see per-agent cost figures, and review assignments in the Microsoft Entra admin center.
- Agree with finance how AI value will be reported, using Microsoft's statement that it is an estimate and not realised savings.
- Choose whether to keep Microsoft's default hourly rate and time per use case or customise them, and record who owns that decision.

### At rollout
- Open **Agents > All agents > Registry** when the preview reaches your tenant and check which agents show AI value, completion rate and a Cost tab.
- Compare one agent's figures with the Copilot Credits shown for it in Cost management before sharing them.

### After rollout
- Review agents with high cost and low completion rate with their owners before blocking or retiring them.
- Use **Block** in the agent details pane to stop an agent that the review decides to retire.
- Recheck reported values after any change to the hourly rate or time per use case.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Blocking or unblocking an agent for the whole organisation</strong><br><small>Agent</small><br><small class="controls__note">Existing control, not a setting for the metrics. The Graph call is beta, needs CopilotPackages.ReadWrite.All (delegated) and a Microsoft Agent 365 licence.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › All agents › agent › Block <a href="https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/copilot/admin/catalog/packages/{id}/block</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which administrators hold a role that can view agent registry information</strong><br><small>Tenant</small><br><small class="controls__note">Governs registry access in general; which roles see the new Cost tab is not yet documented. Needs at least Privileged Role Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Identity › Roles &amp; admins › role › Add assignments <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/roleManagement/directory/roleAssignments</code> <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that switches the AI value or completion rate metrics on or off at the time of writing (December 2026); the controls here govern who can see the registry and what an administrator can do with an agent the metrics flag. Blocking an agent built with Copilot Studio or Agent Builder affects it in Copilot and in Outlook, Teams and other Microsoft 365 apps; blocking a SharePoint or Microsoft Foundry agent affects only its availability in Microsoft Copilot Chat. The Graph block call is a beta API and needs a Microsoft Agent 365 licence. Assigning Microsoft Entra roles needs at least Privileged Role Administrator. Microsoft's AI value page says administrators can customise the hourly rate and time per use case; see [Understand AI assisted hours and AI value](https://learn.microsoft.com/microsoft-agent-365/business-analytics/reference/ai-value).

## Open questions

- Do the admin centre's AI value and completion rate use the same method as the Business Analytics app, and does it extend beyond Cowork to every agent type? Watch the AI value page on Microsoft Learn.
- Which agents get the metrics: Microsoft-platform agents only, or non-Microsoft agents too, and does the latter need an Agent 365 or E7 licence? Watch the Agent 365 service description.
- Which admin roles can open the new Cost tab, and can Reports Reader see per-agent cost? Watch the agent management roles page.
- Does a customised hourly rate set in Business Analytics also change the values shown in the admin centre? Watch Message center for the preview notice.
- Do the metrics appear automatically when the preview arrives, or does an administrator have to enable them?

<!-- rationale
risk: Low. The roadmap describes a read-only view for administrators; it changes nothing agents or users can do. The main risk is reading an estimated AI value as realised savings.
cost: Low. Microsoft publishes no separate price or meter for the metrics; the costs they report are Copilot Credits already being spent. The service description lists outcome and success-rate tracking for non-Microsoft agents as a premium capability.
impact: Low. Only administrators who can open the agent registry in the Microsoft 365 admin center see the metrics; end users and makers notice nothing.
-->

<!-- verifier-findings (2026-12-16, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Cost and licensing: Meter; rationale: cost / cost: The planned per-agent metrics report AI usage already billed as Copilot Credits. | Found: Searched: '"Agent 365" "AI value" "Cost" "registry"' and '"agent registry" "Cost tab" "licensing"'; read overview, service description, Business Analytics Agents and roadmap. General credit reporting is documented, but this planned Cost tab's billing scope is not. | Fix: Replace 'The cost they report is AI usage already billed: the Agent 365 overview says Copilot Credits "are the units your AI usage is billed in"' with 'Separately, the Agent 365 overview describes Cost management reporting Copilot Credits by user, group, agent and service; the billing scope of the planned Cost tab is not yet documented.' In the cost rationale, replace 'the costs they report are Copilot Credits already being spent' with 'the billing scope of the planned Cost tab is not yet documented'. Keep the existing overview citation; do not infer this tab's meter from general Cost management reporting.
- [unsupported, major] Risk assessment: Change & support / behaviour: The methodology's completion rate is model-judged. | Found: Searched: '"AI value" "completion" "model-judged"' and '"AI value" "completion rate" "judge"'; read ai-value and metrics. They state evaluation of the last conversation turn, but do not identify a model as the completion judge. | Fix: Replace 'a model-judged completion rate' with 'an estimated completion rate' in the Change & support bullet. The cited AI value methodology states that Microsoft estimates completion by evaluating the last conversation turn, without identifying the evaluator.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].api; controls[1].note; rendered table / command: POST /v1.0/roleManagement/directory/roleAssignments assigns a directory role. | Found: POST https://graph.microsoft.com/v1.0/roleManagement/directory/roleAssignments {"@odata.type":"#microsoft.graph.unifiedRoleAssignment","principalId":"<Object ID of user or group>","roleDefinitionId":"<ID of role definition>","directoryScopeId":"/"} | Fix: Keep the call unchanged. Add to controls[1].note: 'The request body sets principalId, roleDefinitionId and directoryScopeId; use directoryScopeId "/" for tenant scope.' The existing cited role-assignment page documents these properties. | Source: https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal
- [supported, minor] Cost and licensing: Spend control / applicability: The service description lists tenant, group, user, agent and environment spending policies as a core Cost Management capability. | Found: Configure spending policies at tenant, group, user, agent and environment level, with custom usage alerts (1P) | Agent 365 Cost Management | Yes | Yes | No | Fix: Retain the service description's scope qualifier: replace the sentence with 'The service description lists spending policies at tenant, group, user, agent and environment level, with custom usage alerts for Microsoft (1P) services, as a core Agent 365 Cost Management capability.' This is background about the listed capability, not a confirmed spending control for the planned Cost tab. | Source: https://learn.microsoft.com/office365/servicedescriptions/microsoft-agent-365/microsoft-agent-365
- [contradicted, minor] Governance guidance: Before rollout and At rollout; controls / consistency: The checklist names calculator customisation and Cost management checks that have no corresponding controls-table rows. | Found: Checklist: 'Choose whether to keep Microsoft's default hourly rate and time per use case or customise them' and 'Compare one agent's figures with the Copilot Credits shown for it in Cost management'. The table contains only Block and Entra role-assignment rows. | Fix: The calculator-customisation and Cost management-comparison checklist steps have no controls-table rows. Remove those two checklist bullets to resolve the mismatch without adding unverified rows; retain the existing explanatory text about the calculator and general Cost management reporting.
-->
