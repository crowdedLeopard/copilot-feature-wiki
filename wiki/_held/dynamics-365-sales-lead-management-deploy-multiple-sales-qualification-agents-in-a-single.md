---
title: "Dynamics 365 Sales: run multiple Sales Qualification Agents in one environment"
slug: "dynamics-365-sales-lead-management-deploy-multiple-sales-qualification-agents-in-a-single"
roadmapId: 578076
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)","Dynamics 365 Sales"]
summary: "Dynamics 365 Sales can run several Sales Qualification Agents in one environment, one per product, region or team. Launched per the roadmap; admins create the agents, and usage draws on Copilot Studio capacity."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "September CY2026"
previewDate: "August CY2026"
risk: "medium"
cost: "variable"
impact: "medium"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "consumption"
  notes: "The setup page lists a Copilot Studio licence as a prerequisite, and the agent draws on tenant capacity, prepaid or pay-as-you-go. A rate or licence specific to multiple agents is not yet published."
audiences: ["power-platform-admin","service-owner","finops","change-adoption"]
tags: ["dynamics-365","agents","autonomous-agents","copilot-studio","usage-based-billing","power-platform-admin-center","sales-qualification-agent"]
sources:
  - title: "Microsoft 365 Roadmap: Dynamics 365 Sales: Lead management - Deploy multiple Sales Qualification Agents in a single environment"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=578076"
    kind: "roadmap"
  - title: "Sales Qualification Agent overview"
    url: "https://learn.microsoft.com/dynamics365/sales/sales-qualification-agent"
    kind: "learn"
  - title: "Set up and configure the Sales Qualification Agent"
    url: "https://learn.microsoft.com/dynamics365/sales/configure-sales-qualification-agent"
    kind: "learn"
  - title: "Configure requirements for Sales Qualification Agent"
    url: "https://learn.microsoft.com/dynamics365/sales/configure-requirements-for-sqa-agent"
    kind: "learn"
  - title: "Configure selection criteria for Sales Qualification Agent"
    url: "https://learn.microsoft.com/dynamics365/sales/sales-qualification-agent-selection-criteria"
    kind: "learn"
  - title: "Configure assignment rules for Sales Qualification Agent"
    url: "https://learn.microsoft.com/dynamics365/sales/configure-sqa-assignment-rules"
    kind: "learn"
  - title: "Prerequisites applicable to all Sales agents"
    url: "https://learn.microsoft.com/dynamics365/sales/prerequisites-for-all-agents"
    kind: "learn"
  - title: "Open the sales qualification settings"
    url: "https://learn.microsoft.com/dynamics365/sales/open-sales-qualification-agent-settings"
    kind: "learn"
  - title: "Manage the Sales Qualification Agent"
    url: "https://learn.microsoft.com/dynamics365/sales/manage-sales-qualification-agent"
    kind: "learn"
  - title: "Monitor leads handled by the Sales Qualification Agent"
    url: "https://learn.microsoft.com/dynamics365/sales/monitor-leads-by-sales-qualification-agent"
    kind: "learn"
  - title: "Manage consumption-based billing"
    url: "https://learn.microsoft.com/dynamics365/sales/copilot-consumption-based-billing"
    kind: "learn"
  - title: "Import an agent into a target environment"
    url: "https://learn.microsoft.com/dynamics365/sales/import-export-agent-solutions"
    kind: "learn"
  - title: "Track, manage, and scale Copilot adoption in the Power Platform"
    url: "https://learn.microsoft.com/power-platform/admin/copilot/copilot-hub"
    kind: "learn"
  - title: "SalesAgentProfile (msdyn_salesagentprofile) table/entity reference"
    url: "https://learn.microsoft.com/dynamics365/developer/reference/entities/msdyn_salesagentprofile"
    kind: "learn"
  - title: "Move data across regions for Copilots, AI agents, and generative AI features"
    url: "https://learn.microsoft.com/power-platform/admin/geographical-availability-copilot"
    kind: "learn"
  - title: "Copilot Studio licensing"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/billing-licensing"
    kind: "learn"
videos: []
related: ["dynamics-365-sales-an-agentic-home-for-all-sales-ai","m365-copilot-sales-development-agent-is-now-available","data-policies"]
controls:
  - governs: "Whether AI agents can be configured and used in Dynamics 365 Sales environments"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Copilot > Settings > Dynamics 365 Sales > AI Agents > environment or environment group > Edit setting > On"
      docs: "https://learn.microsoft.com/power-platform/admin/copilot/copilot-hub"
    api: null
    note: "Tenant admin setting by environment or environment group. Covers the out-of-the-box Sales agents; the page does not mention multi-agent."
  - governs: "Stopping an agent so it no longer processes new leads"
    scope: "agent"
    ui:
      surface: "Sales Hub app"
      path: "Change area > App Settings > General settings > Dynamics 365 AI hub > Agent manager > Create and manage agent > agent > Stop agent"
      docs: "https://learn.microsoft.com/dynamics365/sales/manage-sales-qualification-agent"
    api:
      kind: "rest"
      call: "PATCH /msdyn_salesagentprofiles(<msdyn_salesagentprofileid>)"
      docs: "https://learn.microsoft.com/dynamics365/developer/reference/entities/msdyn_salesagentprofile"
    note: "Stopping keeps the configuration. The request body sets statecode to 0 (Inactive) and statuscode to 3 (Off). Learn says a started agent cannot be deleted without Microsoft Support."
  - governs: "Supervisor view of leads handled, disqualified and handed over by the agent"
    scope: "environment"
    ui:
      surface: "Sales Hub app"
      path: "Change Area > App Settings > General settings > Dynamics 365 AI hub > AI optimization hub > See insights > Sales Qualification Agent > View leads category > lead category"
      docs: "https://learn.microsoft.com/dynamics365/sales/monitor-leads-by-sales-qualification-agent"
    api: null
    note: "Page describes the dashboard for the Sales Qualification Agent; it does not describe a cross-agent view."
confidence: "medium"
created: "2026-11-19"
updated: "2026-12-19"
roadmapModified: "2026-10-23T22:46:11"
changes:
  - date: "2026-11-19"
    note: "New briefing: multiple Sales Qualification Agents per Dynamics 365 Sales environment, with the admin setting, stop and monitoring controls and the capacity billing that apply today."
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 85 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-19"
    note: "Correction: removed an unsupported claim about one agent per lead, fixed the routing sentence to match the selection criteria and assignment rules pages, added the stop-agent conflict and completed the admin path."
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 89 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-19"
    note: "Correction: added the Dataverse Web API call that sets an agent to Off, and removed three checklist steps that had no controls-table row."
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 91 statements not yet confirmed"
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 108 statements not yet confirmed"
  - date: "2026-12-14"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 118 statements not yet confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 101 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-19"
    note: "Correction: the Stop agent risk now gives Learn wording that stopping prevents new lead assignment and affects leads in progress, the claimed documentation conflict is removed, and the dashboard path is completed."
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 108 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-19"
    note: "Correction: completed the admin path for Move data across regions, replaced per-agent mode advice with Learn's one-mode-per-organisation rule, noted Copilot Studio now calls its units Copilot Credits, and removed the reassign step."
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 104 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-19"
    note: "Correction: the Move data across regions step is now described as part of the common one-time setup, noting the checkbox is not displayed for U.S. or government cloud regions; removed the automation-mode instruction from the checklist."
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 104 statements confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 99 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 106 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 6
verification:
  status: "held"
  date: "2026-12-31"
  version: 6
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 106
  confirmed: 101
  unconfirmed: 0
  contradicted: 5
  attempts: 1
  hash: "4f31136affe30e647087536a237ea938"
---

## What's changing

The roadmap item says an organisation can deploy several Sales Qualification Agents in one Dynamics 365 Sales environment, each aimed at a product line, region or sales team. The Sales Qualification Agent is an AI agent that researches leads and, in Research and engage mode, emails them and hands promising ones to sellers. Microsoft Learn documents that agent, but has no page on running several of them at the time of writing (November 2026), so what follows about multi-agent behaviour is the roadmap's description.

The roadmap item lists five behaviours. Each agent has its own ideal customer profile, knowledge sources, templates and consent settings. Incoming leads are checked against agent selection criteria and assigned by configured priority, with a fallback agent for leads that match no specialised criteria. Only one agent engages a lead at a time, and the system hands a lead to another agent, with context, when its interest moves to another product or segment. Agents can share company-level knowledge alongside their own sources. A centralised dashboard lets supervisors monitor activity, reassign leads and follow the qualification journey across agents. The item gives the audience as "Enabled by admins/makers/marketers for end users".

Learn documents the single-agent pieces these build on. Its selection criteria page says the priority of the segment created for an agent is "always low and one above the default segment" and warns that leads overlapping segments used for seller work assignment go to sellers instead of the agent. Its import page refers to agent profiles and advises one solution per profile. Neither page describes routing between several agents.

The roadmap record gives the status as Launched, with a preview date of August CY2026 and a target date of September CY2026. It lists General Availability and Preview as release phases without saying which behaviours sit in which, and lists Worldwide (Standard Multi-Tenant) and the Web platform.

## Why it matters

Multi-agent turns lead qualification from one rule set into several. The administrator becomes responsible for how leads are split between agents, what each agent is allowed to say, and which capacity pays for the work. The routing decision matters most: the roadmap says a fallback agent takes leads that match nothing else, and Learn warns that a segment overlapping seller work-assignment segments sends leads to sellers instead of the agent, so the segments need to be designed together with sales leadership rather than agent by agent.

If nobody acts, no source says existing single-agent set-ups change. Learn documents an administrator creating and starting an agent, so the exposure comes from the decision to add agents, not from the feature arriving. Because every agent draws on the same tenant capacity, spend and the risk of outreach errors grow with the number of agents started.

## Risk assessment

**Data exposure**

- Learn's prerequisites include accepting data movement under Power Platform admin center > Manage > Environments > environment > Generative AI features > Edit > Move data across regions, part of the common one-time setup; the Move data across regions checkbox is not displayed for environments in U.S. or government cloud regions. Confirm that your organisation accepts that before adding agents.
- The setup page lists a knowledge-source connector for SharePoint or OneDrive that is needed if an agent is configured to use internal documents for enrichment. Because the roadmap gives each agent its own knowledge sources, check which documents each agent is pointed at.

**Security & identity**

- The setup page has an administrator create an Azure application and a Dataverse app user with the AISalesPerson role so the agent can act independently, for example send emails and own records. Confirm whether each additional agent needs its own app user or shares one before creating it.
- The selection criteria page says a new lead's owner must not be the app user used to create the agent. Review lead ownership before adding agents that read different segments.

**Autonomy & actions**

- In Research and engage mode the agent sends outreach and follow-up emails, evaluates fit and can disqualify leads. The roadmap gives each agent its own templates and consent settings, so each agent's email instructions need their own review.
- Stop agent (row 2 of the controls table) prevents new leads from being assigned for processing and also affects leads in progress; review those leads in the supervisor dashboard before stopping. Previously processed leads remain available. The setup page gives the same warning: stopping also affects ongoing processing.

**Change & support**

- The manage page says that once an agent is configured and started it cannot be deleted; deletion goes through Microsoft Support. Plan agent names and segments before starting them.
- Edits to an agent apply to new leads; leads already processed on earlier settings are not reprocessed, so a routing change does not fix leads already handled.
- The billing page says Copilot Studio capacity on the Power Platform environment is consumed by Dynamics 365 Sales environments and other Microsoft services on the tenant, so a heavy agent can use capacity others need.

## Cost and licensing

**Licence.** The setup page lists "You have a Copilot Studio license" among the Sales Qualification Agent prerequisites and links to Copilot Studio licensing. The overview says the agent uses the capacity assigned to your tenant to process leads and generate insights.

**Meter.** The billing page says selected Copilot and agent capabilities in Dynamics 365 Sales use consumption-based billing, charging per use, with Microsoft Copilot Studio messages as the billing unit. The Sales billing page calls the units messages; [Copilot Studio licensing](https://learn.microsoft.com/microsoft-copilot-studio/billing-licensing) calls the common currency Copilot Credits. You can use prepaid capacity (Copilot Studio message packs) or pay-as-you-go. Both models need the Dynamics 365 Sales environment linked to a Power Platform environment, and prepaid capacity is consumed first. The page points to the Power Platform Licensing Guide for billing and rates.

**Limits.** For depleted quota, the page says the AI capability is unavailable until more capacity is added, and that Dynamics 365 Sales sends in-app notifications when quota is low or depleted. For pay-as-you-go, it points to Microsoft Cost Management in the Azure portal to view usage and adjust spending limits (budgets).

**Indirect costs.** Research and engage mode also needs a shared mailbox and server-side synchronisation between Dynamics 365 Sales and Exchange, plus admin time for each agent's profile, selection criteria, email instructions, handoff criteria and assignment rules.

**Not yet published.** A message rate or licence specific to running several Sales Qualification Agents in one environment.

## Scope

The roadmap record lists Worldwide (Standard Multi-Tenant) and the Web platform, and gives the audience as "Enabled by admins/makers/marketers for end users". The record gives no GCC, GCC High or DoD availability.

Learn's prerequisites page has the common Sales-agent set-up done by someone holding the Power Platform administrator role, and the setup page also requires admin permissions in Dynamics 365 Sales. Creating the agent's Dataverse app user needs the System Administrator role for the Dynamics 365 organisation. Other prerequisites on the setup page include the modern UI for the Sales Hub app, data policies that allow the connectors it lists, in-app notifications, and (for Research and engage) server-side synchronisation with Exchange.

Sellers receive leads handed over by an agent, and supervisors monitor them. The roadmap item does not say whether additional agents roll out gradually.

## Governance guidance

### Before rollout

- Check the AI Agents setting in the Power Platform admin center for each environment or environment group that will host agents (controls table, row 1). Learn says AI capabilities are turned on by default in all environments.
- Confirm that the person creating agents holds the Power Platform administrator role and admin permissions in Dynamics 365 Sales that the prerequisites pages require.

### At rollout

- Learn says only one of Research-only and Research and engage can be deployed in an organisation.
- Test each new agent on a small scale before production, as the setup page recommends, using test leads that match and do not match its selection criteria.
- Tell sellers and supervisors which agent handles which segment, and where handed-over leads appear.

### After rollout

- Review the supervisor dashboard (controls table, row 3) and the leads disqualified by an agent.
- Stop an agent (controls table, row 2) if its outreach goes wrong, and remember Learn says a started agent cannot be deleted without Microsoft Support.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether AI agents can be configured and used in Dynamics 365 Sales environments</strong><br><small>Environment</small><br><small class="controls__note">Tenant admin setting by environment or environment group. Covers the out-of-the-box Sales agents; the page does not mention multi-agent.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Copilot › Settings › Dynamics 365 Sales › AI Agents › environment or environment group › Edit setting › On <a href="https://learn.microsoft.com/power-platform/admin/copilot/copilot-hub" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Stopping an agent so it no longer processes new leads</strong><br><small>Agent</small><br><small class="controls__note">Stopping keeps the configuration. The request body sets statecode to 0 (Inactive) and statuscode to 3 (Off). Learn says a started agent cannot be deleted without Microsoft Support.</small></td><td data-label="Admin UI"><strong>Sales Hub app</strong><br>Change area › App Settings › General settings › Dynamics 365 AI hub › Agent manager › Create and manage agent › agent › Stop agent <a href="https://learn.microsoft.com/dynamics365/sales/manage-sales-qualification-agent" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>PATCH /msdyn_salesagentprofiles(&lt;msdyn_salesagentprofileid&gt;)</code> <a href="https://learn.microsoft.com/dynamics365/developer/reference/entities/msdyn_salesagentprofile" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Supervisor view of leads handled, disqualified and handed over by the agent</strong><br><small>Environment</small><br><small class="controls__note">Page describes the dashboard for the Sales Qualification Agent; it does not describe a cross-agent view.</small></td><td data-label="Admin UI"><strong>Sales Hub app</strong><br>Change Area › App Settings › General settings › Dynamics 365 AI hub › AI optimization hub › See insights › Sales Qualification Agent › View leads category › lead category <a href="https://learn.microsoft.com/dynamics365/sales/monitor-leads-by-sales-qualification-agent" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Row 1 is a tenant administrator setting. Its page says it turns the out-of-the-box Sales AI agents, such as the Sales Qualification Agent and Sales Close Agent, on or off by environment or environment group, and that turning a capability off turns the features off in Dynamics 365 Sales. It is the broadest switch, not a per-agent one.

Rows 2 and 3 live in the Sales Hub app, not an admin centre. Stop agent acts on an agent and keeps its configuration. The dashboard's supervisor views are also available to sellers unless the EnableRoleBasedSystemViews setting is set to true; sellers see only leads they have access to under their security roles.

Learn documents no setting that is specific to multi-agent routing, such as the priority between agents or the fallback agent, at the time of writing (November 2026). Learn documents selection criteria for assigning leads to an agent and assignment rules for handing processed leads to sellers or teams; these pages do not document configuring priority or fallback between agents.

## Open questions

- How are leads routed when several agents' selection criteria match, and how is the fallback agent chosen? Watch the Sales Qualification Agent pages on Microsoft Learn.
- Does each additional agent need its own Azure application, Dataverse app user and shared mailbox, or can agents share them?
- Is there a separate licence or message rate for additional agents, or does each draw on the same Copilot Studio capacity as a single agent?
- Which behaviours in the roadmap item are generally available and which remain in preview, given that both phases are listed?
- How does the handoff between agents interact with the existing handoff to sellers and with the supervisor's reassign action?

<!-- rationale
risk: Medium. In Research and engage mode an agent emails leads on its own, and several agents multiply that; Learn documents an admin creating and starting each agent, so nothing runs until someone sets it up.
cost: Variable. The agent uses Copilot Studio capacity, prepaid or pay-as-you-go; a rate or licence specific to running several agents is not yet published.
impact: Medium. Sales teams, sellers and supervisors using the agents see leads routed, handed over and reassigned; users outside sales qualification do not.
-->

<!-- verifier-findings (2026-12-31, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] licensing.notes; Why it matters; Risk assessment: Change & support; Cost and licensing: Licence / cost: The overview and billing pages describe the agents as drawing on the same tenant-wide capacity shared with Dynamics 365 Sales environments and other Microsoft services on the tenant. | Found: Dynamics 365 Sales agents and other services that use the environment's capacity can consume Copilot Credit capacity. | Fix: Qualify the shared-capacity statements in licensing.notes, Why it matters and Change & support as: 'Dynamics 365 Sales agents and other services using the environment's capacity can consume the same Copilot Credit capacity.' Replace the overview attribution in Licence with: 'The overview says the agent uses Copilot Studio capacity to process leads and generate insights; allocate Copilot Credits to the environment or configure pay-as-you-go billing.' Sources: https://learn.microsoft.com/dynamics365/sales/copilot-consumption-based-billing and https://learn.microsoft.com/dynamics365/sales/sales-qualification-agent. | Source: https://learn.microsoft.com/dynamics365/sales/copilot-consumption-based-billing
- [contradicted, blocker] Cost and licensing: Meter / cost: The Sales billing page says Microsoft Copilot Studio messages are the billing unit and still calls the units messages. | Found: Selected Copilot and agent capabilities in Dynamics 365 Sales consume Copilot Credits for AI interactions and tasks | Fix: Replace the first two sentences under Meter with: 'Selected Copilot and agent capabilities in Dynamics 365 Sales consume Copilot Credits for AI interactions and tasks. Each feature has its own consumption rate, so one interaction can consume multiple credits.' Keep the Sales billing source: https://learn.microsoft.com/dynamics365/sales/copilot-consumption-based-billing. | Source: https://learn.microsoft.com/dynamics365/sales/copilot-consumption-based-billing
- [contradicted, blocker] Cost and licensing: Meter / licensing: The current prepaid capacity offering is described as Copilot Studio message packs. | Found: With prepaid capacity, you purchase Copilot Credit packs and allocate credits to your environment. | Fix: Change 'prepaid capacity (Copilot Studio message packs)' to 'prepaid capacity (Copilot Credit packs)' under Meter, following https://learn.microsoft.com/dynamics365/sales/copilot-consumption-based-billing. | Source: https://learn.microsoft.com/dynamics365/sales/copilot-consumption-based-billing
- [contradicted, blocker] Cost and licensing: Meter / cost: Both billing models require linking the Dynamics 365 Sales environment to a Power Platform environment. | Found: Configure billing for the Power Platform environment that hosts your Dynamics 365 Sales apps. | Fix: Replace 'Both models need the Dynamics 365 Sales environment linked to a Power Platform environment' with 'Configure billing for the Power Platform environment that hosts your Dynamics 365 Sales apps', as stated at https://learn.microsoft.com/dynamics365/sales/copilot-consumption-based-billing. Retain the separate statement that prepaid capacity is consumed first. | Source: https://learn.microsoft.com/dynamics365/sales/copilot-consumption-based-billing
- [contradicted, blocker] Cost and licensing: Limits / cost: Azure budgets are spending limits that the billing page tells administrators to adjust. | Found: Azure budgets provide spending alerts; increasing a budget doesn't allocate Copilot Credits. Review your billing plan and any configured agent consumption limits if usage is blocked. | Fix: Replace the pay-as-you-go sentence under Limits with: 'For pay-as-you-go, use Microsoft Cost Management in the Azure portal to view billed usage. Azure budgets provide spending alerts; increasing a budget does not allocate Copilot Credits.' Source: https://learn.microsoft.com/dynamics365/sales/copilot-consumption-based-billing. | Source: https://learn.microsoft.com/dynamics365/sales/copilot-consumption-based-billing
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls: row 2 / admin-path: Stop agent is reached through Sales Hub > Change area > App Settings > General settings > Dynamics 365 AI hub > Agent manager > Create and manage agent > agent > Stop agent. | Found: Go to the agent settings page. ... On the agent settings page, select Stop agent. | Fix: Keep the path: its entry is confirmed at https://learn.microsoft.com/dynamics365/sales/open-sales-qualification-agent-settings. Add to row 2's note: 'The Open the Sales Qualification Agent settings page calls the entry Create and manage agent; the common prerequisites page calls it Create and manage agents.' The differing label is at https://learn.microsoft.com/dynamics365/sales/prerequisites-for-all-agents. | Source: https://learn.microsoft.com/dynamics365/sales/manage-sales-qualification-agent
-->
