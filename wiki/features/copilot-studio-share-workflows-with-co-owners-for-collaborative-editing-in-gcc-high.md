---
title: "Copilot Studio: share workflows with co-owners for collaborative editing in GCC High"
slug: "copilot-studio-share-workflows-with-co-owners-for-collaborative-editing-in-gcc-high"
roadmapId: 583881
topic: "copilot-studio"
products: ["Microsoft Copilot Studio"]
summary: "Copilot Studio makers in GCC High will be able to share a workflow with co-owners who can edit and run it. Targeted for February CY2027; Learn does not document it yet. Review connection choices, flow sharing limits and credit allocation."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["GCC High"]
platforms: ["Web"]
targetDate: "February CY2027"
previewDate: null
risk: "medium"
cost: "variable"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "consumption"
  notes: "Learn says workflows consume Copilot Studio capacity for each action, at 0.13 Copilot Credits per action, and that licensing for Copilot Studio US government plans is the same as for public cloud. No licence or rate specific to sharing a workflow or to co-owners is published."
audiences: ["power-platform-admin","maker","security","finops"]
tags: ["copilot-studio","workflows","copilot-harness","sharing","sharing-limits","connection-references","copilot-credits","managed-environments","gcc-high"]
sources:
  - title: "Microsoft 365 Roadmap 583881"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=583881"
    kind: "roadmap"
  - title: "Workflows overview (Microsoft Copilot)"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/workflows-experience/flows-overview"
    kind: "learn"
  - title: "Manage connections for a workflow (Microsoft Copilot)"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/workflows-experience/manage-connections-workflow"
    kind: "learn"
  - title: "Edit and manage your workflow in the designer (Microsoft Copilot)"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/workflows-experience/flow-designer"
    kind: "learn"
  - title: "Plan cost and credit consumption for workflows"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/guidance/workflows-credit-consumption"
    kind: "learn"
  - title: "Copilot Studio for US government customers"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/requirements-licensing-gcc"
    kind: "learn"
  - title: "Limit sharing"
    url: "https://learn.microsoft.com/power-platform/admin/managed-environment-sharing-limits"
    kind: "learn"
  - title: "Manage Copilot Credits and capacity for Copilot Studio"
    url: "https://learn.microsoft.com/power-platform/admin/manage-copilot-studio-copilot-credits-capacity"
    kind: "learn"
  - title: "Tutorial: Manage Copilot Credits allocations programmatically"
    url: "https://learn.microsoft.com/power-platform/admin/programmability-tutorial-manage-copilot-credit-allocations"
    kind: "learn"
videos: []
related: ["microsoft-copilot-studio-share-workflows-with-co-owners-for-collaborative-editing","microsoft-copilot-studio-service-principal-owner-for-workflows","managed-environments","copilot-credits","connectors"]
controls:
  - governs: "Whether users can share solution-aware cloud flows and agent flows in a managed environment"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Environments > managed environment > Edit Managed Environments > Manage sharing > Let people share solution-aware cloud flows"
      docs: "https://learn.microsoft.com/power-platform/admin/managed-environment-sharing-limits"
    api:
      kind: "powershell"
      call: "Set-AdminPowerAppEnvironmentGovernanceConfiguration -EnvironmentName <EnvironmentId> -UpdatedGovernanceConfiguration $governanceConfiguration"
      docs: "https://learn.microsoft.com/power-platform/admin/managed-environment-sharing-limits"
    note: "Managed environments only. The page names cloud flows and agent flows, not Copilot Studio workflows; not confirmed for workflows. The script sets solutionCloudFlows-limitSharingMode to disableSharing."
  - governs: "Copilot Credits allocated to an environment where workflows run"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Licensing > Products > Copilot Studio > Summary > Copilot Studio > Manage Copilot Credits > environment > Copilot Credits"
      docs: "https://learn.microsoft.com/power-platform/admin/manage-copilot-studio-copilot-credits-capacity"
    api:
      kind: "power-platform-api"
      call: "PUT https://api.powerplatform.com/licensing/allocationsV2?api-version=2024-10-01"
      docs: "https://learn.microsoft.com/power-platform/admin/programmability-tutorial-manage-copilot-credit-allocations"
    note: "Role: Power Platform Administrator, Global Administrator or an equivalent role. The request body sets allocation quantity for entitlementId MCSMessages. New workflow runs are blocked when the environment has no credits."
  - governs: "Whether an environment draws on tenant capacity once its allocated credits are used"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Licensing > Products > Copilot Studio > Manage Copilot Credits > environment > Capacity overages > Draw from the available capacity in my tenant"
      docs: "https://learn.microsoft.com/power-platform/admin/programmability-tutorial-manage-copilot-credit-allocations"
    api:
      kind: "power-platform-api"
      call: "PUT https://api.powerplatform.com/licensing/allocationsV2?api-version=2024-10-01"
      docs: "https://learn.microsoft.com/power-platform/admin/programmability-tutorial-manage-copilot-credit-allocations"
    note: "Cleared caps the environment at its allocation. The request body sets enforcementRules with ruleType TenantPool. Bill to my pay-as-you-go billing plan is a separate overage option."
confidence: "medium"
created: "2026-12-29"
updated: "2026-12-29"
roadmapModified: "2026-12-29T00:15:13"
changes:
  - date: "2026-12-29"
    note: "First briefing for the GCC High release of workflow co-owner sharing in Copilot Studio, targeted for February CY2027, with the nearest sharing-limit and credit controls."
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 65 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 65
  confirmed: 65
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "86903a0e123b327b660953b1eb2c3dec"
---

## What's changing

The roadmap item says makers in GCC High will be able to share a Copilot Studio workflow with other users as co-owners, who can view, edit and manage it. Makers share from the workflows page or from the designer. Before sharing they review the connections the workflow uses and their permissions, and reopening Share shows who the workflow is shared with. Co-owners can edit and run the workflow.

Microsoft Learn does not describe sharing workflows yet (December 2026), so what follows about its behaviour is the roadmap's description. For background, Learn describes workflows as an automation experience built in Copilot Studio and powered by the Microsoft Copilot harness, managed on a **Workflows** page and edited in a visual designer. In GCC High, Copilot Studio is reached at high.powerva.microsoft.us and the Power Platform admin center at high.admin.powerplatform.microsoft.us.

The record lists the item as In development, release phase General Availability, targeted for February CY2027, for GCC High on the Web platform. No preview date is given, and the target is Microsoft's plan rather than a commitment.

## Why it matters

Co-ownership widens who can change and run a workflow beyond the person who built it. Learn says an enabled workflow starts a new run whenever its trigger fires: on schedule, on a connector event, or when an agent calls it. A co-owner's edit can therefore change automation that runs with nobody watching, and every action a run executes is billed in Copilot Credits from the environment's capacity.

Microsoft has not stated what happens on arrival, and no source says existing workflows change. The question that decides the risk is the connections. For each connection reference, makers choose **End user account**, where each person who runs the workflow uses their own connection, or **Shared account**, where everyone who runs it uses the shared connection the maker selects, such as the maker's own. In a GCC High tenant, also note Learn's statement that third-party services reached through connectors are not covered by the Copilot Studio US Government compliance and data protection commitments.

## Risk assessment

**Data exposure**

- Co-owners can edit a workflow, per the roadmap, so each person added can change which services it reads from and writes to through its connectors. Learn says third-party applications reached through connectors might store, transmit and process customer data outside the Copilot Studio US Government infrastructure. The roadmap's own safeguard is the maker's review of connections and their permissions before sharing.

**Security & identity**

- With **Shared account**, everyone who runs the workflow uses the selected shared connection; with **End user account**, each person uses their own. Learn says the Manage connections feature is rolling out across supported regions and might not be available in your region yet, so confirm it is present in GCC High before relying on it.
- The Managed Environments sharing rule for solution-aware cloud flows names cloud flows and agent flows, not Copilot Studio workflows, so do not rely on it to block workflow sharing until Microsoft confirms it applies.

**Autonomy & actions**

- An enabled workflow runs whenever its trigger fires, including on a schedule or a connector event. A co-owner who edits such a workflow changes automation that runs unattended.

**Change & support**

- Co-owner runs draw on the environment's credits. Learn says that when the environment has no Copilot Credits available, new workflow runs, including test runs, are blocked until credits are available, while running workflows complete normally.
- Expect questions about who can still edit a workflow when its original maker leaves; Microsoft has not described this.

## Cost and licensing

**Licence.** Learn's US government page says licensing for Copilot Studio US government plans is the same as for public cloud. No licence specific to sharing a workflow or to being a co-owner is published.

**Meter.** The Workflows overview says workflows consume Copilot Studio capacity for each action they execute. Learn's workflow cost guidance says every action consumes 0.13 credits, AI nodes add usage-based consumption on top, and a Copilot node's execution is covered by the user's Microsoft 365 Copilot licence if the user has one. Test runs and evaluations are billed regardless of the licences the maker holds, so co-owners testing their edits consume credits too. In the Power Platform admin center, **Licensing** > **Copilot Studio** shows the **Agent flow actions** used by each workflow.

**What carries on when credits run out.** New workflow runs are blocked when the environment has no Copilot Credits available. The environment's overage setting decides whether it can draw on unallocated tenant capacity or bill a pay-as-you-go plan (allocation and overage rows). If no overage source is enabled, the capacity page says the environment can consume only its allocated prepaid credits.

**Not yet published.** A credit rate or licence requirement specific to co-owners or to sharing a workflow.

## Scope

- **Users:** makers who own workflows and the users they choose as co-owners. Which licence or security role a co-owner needs is not yet published.
- **Clouds and platforms:** the record lists GCC High and the Web platform only. Learn says GCC High requires Microsoft Entra ID for Government for customer identities.
- **Where:** the Workflows page and the workflow designer in Copilot Studio, per the roadmap.
- **Rollout:** In development, targeted for February CY2027; Microsoft has not stated a default or a rollout mechanism.
- **Related sharing limits:** the Managed Environments sharing rules apply in managed environments and name canvas apps, flows and agents.

## Governance guidance

### Before rollout

- Identify the GCC High environments where makers build workflows and check each one's Copilot Credits allocation (allocation row).
- Decide for each of those environments whether **Draw from the available capacity in my tenant** stays selected once its allocation is used (overage row).
- Check whether those environments are managed environments and what **Let people share solution-aware cloud flows** currently allows (sharing limits row).
- Tell makers that **Manage connections** sets End user account or Shared account for each connection reference, and that Shared account means everyone who runs the workflow uses the selected connection.

### At rollout

- Test in a non-production GCC High environment: share a workflow that uses a connection with a test co-owner and record whose connection the co-owner's runs use.
- Check whether clearing **Let people share solution-aware cloud flows** stops workflow sharing, and record the result.

### After rollout

- Review **Licensing** > **Copilot Studio** in the Power Platform admin center for the Agent flow actions used by shared workflows.
- Watch Message center and the Workflows pages on Microsoft Learn for the documented sharing behaviour.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can share solution-aware cloud flows and agent flows in a managed environment</strong><br><small>Environment</small><br><small class="controls__note">Managed environments only. The page names cloud flows and agent flows, not Copilot Studio workflows; not confirmed for workflows. The script sets solutionCloudFlows-limitSharingMode to disableSharing.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Environments › managed environment › Edit Managed Environments › Manage sharing › Let people share solution-aware cloud flows <a href="https://learn.microsoft.com/power-platform/admin/managed-environment-sharing-limits" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-AdminPowerAppEnvironmentGovernanceConfiguration -EnvironmentName &lt;EnvironmentId&gt; -UpdatedGovernanceConfiguration $governanceConfiguration</code> <a href="https://learn.microsoft.com/power-platform/admin/managed-environment-sharing-limits" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Copilot Credits allocated to an environment where workflows run</strong><br><small>Environment</small><br><small class="controls__note">Role: Power Platform Administrator, Global Administrator or an equivalent role. The request body sets allocation quantity for entitlementId MCSMessages. New workflow runs are blocked when the environment has no credits.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Licensing › Products › Copilot Studio › Summary › Copilot Studio › Manage Copilot Credits › environment › Copilot Credits <a href="https://learn.microsoft.com/power-platform/admin/manage-copilot-studio-copilot-credits-capacity" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Power Platform API</strong><br><code>PUT https://api.powerplatform.com/licensing/allocationsV2?api-version=2024-10-01</code> <a href="https://learn.microsoft.com/power-platform/admin/programmability-tutorial-manage-copilot-credit-allocations" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether an environment draws on tenant capacity once its allocated credits are used</strong><br><small>Environment</small><br><small class="controls__note">Cleared caps the environment at its allocation. The request body sets enforcementRules with ruleType TenantPool. Bill to my pay-as-you-go billing plan is a separate overage option.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Licensing › Products › Copilot Studio › Manage Copilot Credits › environment › Capacity overages › Draw from the available capacity in my tenant <a href="https://learn.microsoft.com/power-platform/admin/programmability-tutorial-manage-copilot-credit-allocations" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Power Platform API</strong><br><code>PUT https://api.powerplatform.com/licensing/allocationsV2?api-version=2024-10-01</code> <a href="https://learn.microsoft.com/power-platform/admin/programmability-tutorial-manage-copilot-credit-allocations" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The three rows are existing controls for nearby behaviour; none is confirmed to govern workflow sharing itself.

The sharing rules apply only in managed environments. Learn says they are enforced when users try to share, do not affect users who already have access, and can take up to an hour to be enforced. The allocation and overage rows govern what workflow runs can consume, not who can share a workflow. The credit allocation tutorial says that if a published environment group rule governs **Draw from the available capacity in my tenant**, a change to a single environment is rejected with the TenantPoolLockedByPolicy error.

The End user account or Shared account choice for each connection reference is a maker setting in the workflow designer (**More options** > **Manage connections**), not an admin control. See [Managed Environments](/concepts/managed-environments/) and [Copilot Credits](/concepts/copilot-credits/).

## Open questions

- Do the Managed Environments sharing limits for solution-aware cloud flows apply to Copilot Studio workflows, or will a workflow-specific setting be added? Watch the Limit sharing page.
- Learn's US government feature table lists Triggers / Autonomous Agents as not available in GCC High. Does that affect scheduled or event-triggered workflows that co-owners edit there?
- Which licence or Dataverse security role does a co-owner need, and is any charge specific to sharing published before the February CY2027 target?
- What happens to a workflow's co-owners and its shared connections when the original maker leaves the organisation?

<!-- rationale
risk: Medium. Co-owners can edit and run a workflow, and a connection reference set to Shared account lets everyone who runs the workflow use the selected shared connection. The default state is not stated, so this rates existing behaviour continuing plus the new sharing route.
cost: Variable. Workflows are billed in Copilot Credits, 0.13 credits for every action plus usage-based charges for AI nodes, and co-owners can run them. No charge specific to sharing or co-ownership is published.
impact: Medium. Makers who build workflows in GCC High notice it first, as owners deciding whom to share with and as co-owners who can then edit and run the workflow.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].note; Governance controls / cost: Clearing Draw from the available capacity in my tenant caps the environment at its allocation. | Found: Cleared: the environment is capped at its allocation and stops consuming when the allocation is exhausted. | Fix: Replace 'Cleared caps the environment at its allocation.' in controls[2].note and the rendered table with 'Cleared prevents drawing from unallocated tenant capacity; to cap consumption at the allocation, also leave Bill to my pay-as-you-go billing plan unselected.' The cited tutorial supports the current wording, but https://learn.microsoft.com/power-platform/admin/manage-copilot-studio-copilot-credits-capacity says the pay-as-you-go option permits continued usage and only no overage source limits consumption to allocated prepaid credits. | Source: https://learn.microsoft.com/power-platform/admin/programmability-tutorial-manage-copilot-credit-allocations
-->
