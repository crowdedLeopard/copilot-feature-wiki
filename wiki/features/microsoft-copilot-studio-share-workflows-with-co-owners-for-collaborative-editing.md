---
title: "Copilot Studio: share workflows with co-owners for collaborative editing"
slug: "microsoft-copilot-studio-share-workflows-with-co-owners-for-collaborative-editing"
roadmapId: 580864
topic: "copilot-studio"
products: ["Microsoft Copilot Studio"]
summary: "Makers will be able to share a Copilot Studio workflow with co-owners who can view, edit and run it. Targeted for December CY2026; Microsoft Learn does not describe it yet. Review sharing limits and credit capacity."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2026"
previewDate: null
risk: "medium"
cost: "variable"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "consumption"
  notes: "Learn's Workflows overview says workflows consume Copilot Studio capacity for each action they execute. No licence or charge specific to sharing a workflow, or to being a co-owner, is published at the time of writing (November 2026)."
audiences: ["power-platform-admin","maker","security","finops"]
tags: ["copilot-studio","copilot-harness","sharing","sharing-limits","copilot-credits","managed-environments","automation"]
sources:
  - title: "Microsoft 365 Roadmap 580864"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=580864"
    kind: "roadmap"
  - title: "MC1575196: Copilot Studio - Share workflows with co-owners for collaborative editing"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1575196"
    kind: "message-center"
  - title: "Workflows overview (Microsoft Copilot)"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/workflows-experience/flows-overview"
    kind: "learn"
  - title: "Edit and manage your workflow in the designer (Microsoft Copilot)"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/workflows-experience/flow-designer"
    kind: "learn"
  - title: "Manage connections for a workflow (Microsoft Copilot)"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/workflows-experience/manage-connections-workflow"
    kind: "learn"
  - title: "Add a Copilot node to a workflow (Microsoft Copilot)"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/workflows-experience/microsoft-365-copilot-node-workflow"
    kind: "learn"
  - title: "Plan cost and credit consumption for workflows"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/guidance/workflows-credit-consumption"
    kind: "learn"
  - title: "Limit sharing"
    url: "https://learn.microsoft.com/power-platform/admin/managed-environment-sharing-limits"
    kind: "learn"
  - title: "Control how agents are shared"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/admin-sharing-controls-limits"
    kind: "learn"
  - title: "Manage Copilot Credits and capacity for Copilot Studio"
    url: "https://learn.microsoft.com/power-platform/admin/manage-copilot-studio-copilot-credits-capacity"
    kind: "learn"
  - title: "Tutorial: Manage Copilot Credits allocations programmatically"
    url: "https://learn.microsoft.com/power-platform/admin/programmability-tutorial-manage-copilot-credit-allocations"
    kind: "learn"
videos: []
related: ["microsoft-copilot-studio-agent-sharing-amongst-makers","microsoft-copilot-studio-invoke-agents-as-workflow-steps-with-the-agent-node","managed-environments","copilot-credits","connectors"]
controls:
  - governs: "Who users can share flows and agents with, in managed environments"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Environments > managed environment > Edit Managed Environments > Manage sharing > Let people share solution-aware cloud flows"
      docs: "https://learn.microsoft.com/power-platform/admin/managed-environment-sharing-limits"
    api:
      kind: "powershell"
      call: "Set-AdminPowerAppEnvironmentGovernanceConfiguration -EnvironmentName <EnvironmentId> -UpdatedGovernanceConfiguration $governanceConfiguration"
      docs: "https://learn.microsoft.com/power-platform/admin/managed-environment-sharing-limits"
    note: "Page names canvas apps, solution-aware cloud flows and agent flows, and agents; it does not mention Copilot Studio workflows. Not confirmed for workflows. Agent sharing limits apply only to agents that require authentication."
  - governs: "Credit capacity allocated to an environment and where it draws when that runs out"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Licensing > Products > Copilot Studio > Summary > Copilot Studio > Manage Copilot Credits > environment > Copilot Credits"
      docs: "https://learn.microsoft.com/power-platform/admin/manage-copilot-studio-copilot-credits-capacity"
    api:
      kind: "power-platform-api"
      call: "PUT https://api.powerplatform.com/licensing/allocationsV2?api-version=2024-10-01"
      docs: "https://learn.microsoft.com/power-platform/admin/programmability-tutorial-manage-copilot-credit-allocations"
    note: "Role: Power Platform Administrator, Global Administrator or equivalent. When the environment has no Copilot Credits available, new workflow runs, including test runs, are blocked until credits are available."
confidence: "medium"
created: "2026-11-20"
updated: "2026-12-08"
roadmapModified: "2026-11-19T21:30:10"
changes:
  - date: "2026-11-20"
    note: "First briefing for this roadmap item: sharing Copilot Studio workflows with co-owners, targeted for December CY2026, with the nearest existing sharing-limit and capacity controls."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 54 statements not yet confirmed"
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 67 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-25"
    note: "Corrected the capacity-exhaustion wording to Learn's: new workflow runs, including test runs, are blocked when the environment has no Copilot Credits available. Also extended two control paths and removed an unsupported impact sentence."
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 60 statements not yet confirmed"
  - date: "2026-12-01"
    note: "Added Microsoft's notice MC1575196 (general availability by December 18, 2026); noted that agent sharing limits apply only to agents requiring authentication; removed a Share-review checklist step and a control-gap sentence the table did not show."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 64 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 65 statements not yet confirmed"
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 60 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-08"
    note: "Corrected the connection wording: Learn's Manage connections page documents the End user account and Shared account choice for each workflow connection reference, so the page no longer says whose connection a co-owner's run uses is undocumented."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 66 statements not yet confirmed"
version: 4
verification:
  status: "verified-with-gaps"
  date: "2026-12-26"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 66
  confirmed: 66
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "f667478111045a09806fb43b61d1d9c9"
---

## What's changing

The roadmap item says makers will be able to share a Copilot Studio workflow with other users as co-owners, who can view, edit and manage it. Makers share from the workflows page or from the designer. Before sharing, they are asked to review the connections the workflow uses and their permissions, and reopening Share shows who the workflow is shared with. Co-owners can edit and run the workflow.

Microsoft Learn does not describe sharing workflows yet, so what follows about its behaviour is the roadmap's description. For background, Learn describes workflows as an automation experience built in Copilot Studio and powered by the Microsoft Copilot harness, with a Workflows page for managing them and a visual designer for editing them.

The record lists the item as In development with a target of December CY2026, release phase General Availability, for Worldwide (Standard Multi-Tenant) on the Web platform. No preview date is given. The target is Microsoft's plan, not a commitment. Microsoft's notice MC1575196, published on 2026-12-01, says the feature will reach general availability by December 18, 2026, and that the message is for awareness and no action is required.

## Why it matters

Co-ownership widens who can change and run a workflow beyond the person who built it. Workflows can start on a schedule, on a connector event or when an agent calls them, so a co-owner's edit can change automation that runs without anyone pressing a button, and every action that runs consumes Copilot Studio capacity.

Microsoft has not stated what happens on arrival, and no source says existing workflows change. Treat it as an optional maker capability to review before December CY2026, not a change that needs action first. The question that decides the risk is the connections. For each workflow connection reference, makers choose End user account, where each person running the workflow uses their own connection, or Shared account, where everyone uses the selected shared connection, including a maker connection. Manage connections is rolling out across supported regions and might not be available in your region yet. Check which account each connection reference uses before makers share a workflow.

## Risk assessment

**Data exposure**

- Co-owners can edit and run the workflow, per the roadmap, so each person added can change which services the workflow reads and writes through its connections. The roadmap's own safeguard is the maker-side review of connections and their permissions before sharing.

**Security & identity**

- For the Copilot node, Learn says the node runs on behalf of the Microsoft 365 account chosen in its Connection. For each workflow connection reference, makers choose End user account, where each person running the workflow uses their own connection, or Shared account, where everyone uses the selected shared connection, including a maker connection. Manage connections is rolling out across supported regions and might not be available in your region yet. Confirm which account each connection reference uses before sharing a workflow.
- Managed Environments sharing limits name canvas apps, solution-aware cloud flows and agents. The page does not say whether they apply to Copilot Studio workflows, so do not rely on them to block workflow sharing until Microsoft confirms it.

**Autonomy & actions**

- Learn says a workflow trigger can fire on a schedule, on a connector event or when an agent calls the workflow. A co-owner who edits a workflow with those triggers shares responsibility for automation that runs unattended.

**Change & support**

- Co-owner runs draw on the same environment capacity as the owner's. Learn says that when the environment has no Copilot Credits available, new workflow runs, including test runs, are blocked until credits are available, while running workflows complete normally.
- Expect ownership questions in support: who can still edit a workflow when its original maker leaves. Microsoft has not described this.

## Cost and licensing

**Licence.** Learn's Workflows overview says workflows consume Copilot Studio capacity for each action they execute, and the designer page says using, building, testing and evaluating agents built on this harness might consume Copilot Credits. The Learn workflow pages read for this briefing name no separate licence for sharing a workflow or for being a co-owner.

**Meter and where it appears.** Credits are consumed per action when a workflow runs, in the environment that hosts it. In the Power Platform admin center, Licensing > Copilot Studio shows the Agent flow actions used by each workflow.

**What carries on when credits run out.** Learn says that when the environment has no Copilot Credits available, new workflow runs, including test runs, are blocked until credits are available. The environment's overage setting decides whether it can draw on unallocated tenant capacity or bill a pay-as-you-go plan; that is the capacity row in the controls table. If no overage source is enabled, the capacity page says the environment can consume only its allocated prepaid credits.

**Not yet published.** A credit rate or licence requirement specific to co-owners or to sharing a workflow.

## Scope

- **Users:** makers who own workflows and the users they choose as co-owners. Which licence or role a co-owner needs is not yet published.
- **Clouds and platforms:** the record lists Worldwide (Standard Multi-Tenant) and the Web platform only.
- **Where:** the Workflows page and the workflow designer in Copilot Studio, per the roadmap description.
- **Rollout:** In development, targeted for December CY2026; Microsoft has not stated a default or a rollout mechanism.
- **Related sharing limits:** the Managed Environments sharing rules apply in managed environments and name canvas apps, solution-aware cloud flows and agents.

## Governance guidance

### Before rollout

- Identify the environments where makers build workflows, and check their credit allocation and overage source (capacity row).
- Check whether those environments are managed environments, and what the Manage sharing rules for solution-aware cloud flows and agents currently allow (sharing limits row).
- Tell makers what the roadmap asks of them: review the connections a workflow uses, and their permissions, before sharing it.

### At rollout

- Test in a non-production environment: share a workflow that uses a connection with a test co-owner and record whose connection the co-owner's runs use.
- Check whether the Manage sharing rule that stops sharing of solution-aware cloud flows also stops sharing of workflows, and record the result.

### After rollout

- Watch Message center and the Workflows pages on Microsoft Learn for the documented sharing behaviour.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who users can share flows and agents with, in managed environments</strong><br><small>Environment</small><br><small class="controls__note">Page names canvas apps, solution-aware cloud flows and agent flows, and agents; it does not mention Copilot Studio workflows. Not confirmed for workflows. Agent sharing limits apply only to agents that require authentication.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Environments › managed environment › Edit Managed Environments › Manage sharing › Let people share solution-aware cloud flows <a href="https://learn.microsoft.com/power-platform/admin/managed-environment-sharing-limits" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-AdminPowerAppEnvironmentGovernanceConfiguration -EnvironmentName &lt;EnvironmentId&gt; -UpdatedGovernanceConfiguration $governanceConfiguration</code> <a href="https://learn.microsoft.com/power-platform/admin/managed-environment-sharing-limits" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Credit capacity allocated to an environment and where it draws when that runs out</strong><br><small>Environment</small><br><small class="controls__note">Role: Power Platform Administrator, Global Administrator or equivalent. When the environment has no Copilot Credits available, new workflow runs, including test runs, are blocked until credits are available.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Licensing › Products › Copilot Studio › Summary › Copilot Studio › Manage Copilot Credits › environment › Copilot Credits <a href="https://learn.microsoft.com/power-platform/admin/manage-copilot-studio-copilot-credits-capacity" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Power Platform API</strong><br><code>PUT https://api.powerplatform.com/licensing/allocationsV2?api-version=2024-10-01</code> <a href="https://learn.microsoft.com/power-platform/admin/programmability-tutorial-manage-copilot-credit-allocations" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The two rows are existing controls that an administrator uses for nearby behaviour; neither is confirmed to govern workflow sharing itself.

The sharing limits apply only in managed environments, and their note says rules are enforced when users try to share and do not affect users who already have access. Rules can take up to an hour to be enforced. The capacity row governs what workflow runs can consume, not who can share a workflow. Learn's credit allocation tutorial says that if a published environment group rule governs Draw from the available capacity in my tenant, a change to an individual environment is rejected with the TenantPoolLockedByPolicy error, and the group rule has to be changed and republished.

## Open questions

- Do the Managed Environments sharing limits for solution-aware cloud flows apply to Copilot Studio workflows, or will a workflow-specific setting be added?
- Which licence or Dataverse role does a co-owner need, and is any charge specific to sharing published before the December CY2026 target?
- What happens to a workflow's co-owners and its connections when the original maker leaves the organisation?

<!-- rationale
risk: Medium. Co-owners can edit and run a workflow, and a connection reference set to Shared account lets everyone who runs it use the selected shared connection. The default state is not stated, so this rates existing behaviour continuing plus the new sharing route.
cost: Variable. Workflows consume Copilot Studio capacity for each action they execute, metered in Copilot Credits, and co-owners can run them. No sharing-specific charge or co-owner licence is published.
impact: Medium. Makers who build workflows notice it first, as co-owners and as the people asked to review connections before sharing.
-->

<!-- verifier-findings (2026-12-26, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model; Why it matters; Cost and licensing; rationale: cost / licensing: Workflows consume Copilot Studio capacity for each action executed, supporting consumption licensing and variable cost. | Found: Workflows consume Copilot Studio capacity for each action they execute. | Fix: Keep the per-action statement and consumption model. Add: 'Microsoft's general harness cost-control guidance lists workflows as covered by a Microsoft 365 Copilot license when run inside a standard harness agent by a licensed user; its workflow-specific guidance says every action consumes 0.13 credits.' Cite https://learn.microsoft.com/power-platform/admin/manage-usage-github-copilot-harness alongside the already cited https://learn.microsoft.com/microsoft-copilot-studio/guidance/workflows-credit-consumption to report the documentation discrepancy. | Source: https://learn.microsoft.com/microsoft-copilot-studio/workflows-experience/flows-overview
- [supported, minor] controls[1].ui; Governance controls table / admin-path: Licensing > Products > Copilot Studio > Summary > Copilot Studio > Manage Copilot Credits > environment > Copilot Credits reaches environment credit allocation. | Found: Under the Copilot Studio heading, select Manage Copilot Credits or Manage sessions. In the allocation panel, select an environment and specify the number of Copilot Credits to allocate in the Copilot Credits textbox. | Fix: Keep the allocation path. Add to controls[1].note: 'In the same allocation panel, under Capacity overages, use Draw from the available capacity in my tenant and Bill to my pay-as-you-go billing plan.' These complete the overage portion of this row at https://learn.microsoft.com/power-platform/admin/manage-copilot-studio-copilot-credits-capacity. | Source: https://learn.microsoft.com/power-platform/admin/manage-copilot-studio-copilot-credits-capacity
- [supported, minor] controls[1].api; Governance controls table / command: PUT https://api.powerplatform.com/licensing/allocationsV2?api-version=2024-10-01 updates environment credit allocations and tenant-capacity draw. | Found: $apiBaseUrl = "https://api.powerplatform.com"; $apiVersion = "2024-10-01"; Invoke-RestMethod -Method Put -Uri "$apiBaseUrl/licensing/allocationsV2?api-version=$apiVersion"; entitlementId = "MCSMessages"; @{ ruleType = "TenantPool"; enabled = $false } | Fix: Keep the endpoint. Add to controls[1].note: 'The API body targets scope.environmentId; allocatedEntitlements uses entitlementId MCSMessages, allocation.quantity for credits, and enforcementRules with ruleType TenantPool and enabled for tenant-pool draw. This tutorial does not document setting pay-as-you-go overage through this request.' The properties and version are documented at https://learn.microsoft.com/power-platform/admin/programmability-tutorial-manage-copilot-credit-allocations. | Source: https://learn.microsoft.com/power-platform/admin/programmability-tutorial-manage-copilot-credit-allocations
-->
