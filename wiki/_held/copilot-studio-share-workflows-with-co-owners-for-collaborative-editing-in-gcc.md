---
title: "Copilot Studio: share workflows with co-owners for collaborative editing in GCC"
slug: "copilot-studio-share-workflows-with-co-owners-for-collaborative-editing-in-gcc"
roadmapId: 583880
topic: "copilot-studio"
products: ["Microsoft Copilot Studio"]
summary: "Makers in GCC will be able to share a Copilot Studio workflow with co-owners who can view, edit and run it. Targeted for January CY2027; Learn does not describe it yet. Review connections, sharing limits and credit capacity."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["GCC"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: null
risk: "medium"
cost: "variable"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "consumption"
  notes: "Learn's Workflows overview says workflows consume Copilot Studio capacity for each action they execute, and the workflow credit guidance gives 0.13 credits per action. Learn's US government page says Copilot Studio US government licensing is the same as for public cloud. No charge specific to sharing is published."
audiences: ["power-platform-admin","maker","compliance","finops"]
tags: ["copilot-studio","workflows","copilot-harness","sharing","sharing-limits","connection-references","copilot-credits","managed-environments","connectors","gcc"]
sources:
  - title: "Microsoft 365 Roadmap 583880"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=583880"
    kind: "roadmap"
  - title: "Workflows overview (Microsoft Copilot)"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/workflows-experience/flows-overview"
    kind: "learn"
  - title: "Manage connections for a workflow (Microsoft Copilot)"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/workflows-experience/manage-connections-workflow"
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
    note: "Managed environments only. The configuration sets solutionCloudFlows-limitSharingMode to disableSharing. The page does not name Copilot Studio workflows; not confirmed for them."
  - governs: "Copilot Credits allocated to an environment, and whether it draws on tenant capacity once they are used"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Licensing > Products > Copilot Studio > Manage Copilot Credits > environment > Capacity overages > Draw from the available capacity in my tenant"
      docs: "https://learn.microsoft.com/power-platform/admin/programmability-tutorial-manage-copilot-credit-allocations"
    api:
      kind: "power-platform-api"
      call: "PUT https://api.powerplatform.com/licensing/allocationsV2?api-version=2024-10-01"
      docs: "https://learn.microsoft.com/power-platform/admin/programmability-tutorial-manage-copilot-credit-allocations"
    note: "Power Platform Administrator, Global Administrator or equivalent. The request body sets enforcementRules with ruleType TenantPool. The tutorial gives the commercial endpoint and no GCC endpoint."
confidence: "medium"
created: "2026-12-29"
updated: "2026-12-29"
roadmapModified: "2026-12-29T00:15:13"
changes:
  - date: "2026-12-29"
    note: "First briefing for this roadmap item: sharing Copilot Studio workflows with co-owners in GCC, targeted for January CY2027, with the nearest existing sharing-limit and capacity controls and the GCC third-party connector caveat."
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 68 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 68
  confirmed: 66
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "53350a96667b03529f16dea5311d969c"
---

## What's changing

Microsoft plans to let makers in GCC share a Copilot Studio workflow with other users as co-owners, who can view, edit and manage it. The roadmap item says makers will share from the workflows page or from the designer, review the connections the workflow uses and their permissions before sharing, and see who the workflow is shared with when they reopen Share. Co-owners can edit and run the workflow.

Microsoft Learn does not describe sharing workflows yet, so what follows about its behaviour is the roadmap's description. For background, Learn describes workflows as an automation experience built in Copilot Studio and powered by the Microsoft Copilot harness, reviewed and managed on a **Workflows** page and created in a visual designer.

The record lists the item as In development, release phase General Availability, targeted for January CY2027, for GCC on the Web platform, with no preview date. The target is Microsoft's plan, not a commitment. The wiki's briefing on the worldwide roadmap item for the same capability is at /features/microsoft-copilot-studio-share-workflows-with-co-owners-for-collaborative-editing/.

## Why it matters

Co-ownership widens who can change and run a workflow beyond the person who built it. Learn says an enabled workflow starts a new run whenever its trigger fires, on a schedule, on a connector event or when an agent calls it, so a co-owner's edit changes automation that runs without anyone pressing a button, and every action that runs consumes Copilot Studio capacity.

Microsoft has not stated what happens on arrival, and no source says existing workflows change. Treat it as an optional maker capability to review before the January CY2027 target. For a GCC tenant the deciding question is the connections: for each connection reference the maker chooses **End user account** or **Shared account**, and a co-owner who can edit the workflow can also change which services it reaches.

## Risk assessment

**Data exposure**

- Per the roadmap, co-owners can edit and run the workflow, so each person added can change which services the workflow reads from and writes to through its connectors. The roadmap's safeguard is the maker's review of connections and their permissions before sharing.
- Learn's Copilot Studio US government page says third-party applications and services integrated through Power Automate cloud flows and connectors might store, transmit and process customer data outside the Copilot Studio US Government infrastructure, and aren't covered by its compliance and data protection commitments. The page does not name workflows; check with your compliance lead before co-owners add third-party connectors to a workflow.

**Security & identity**

- For each connection reference, **End user account** means each person who runs the workflow uses their own connection; **Shared account** means everyone uses the shared connection the maker selects, such as the maker's own. Learn says Manage connections is rolling out across supported regions and might not be available in your region yet. Confirm whose connection a co-owner's runs use before relying on it.
- The Managed Environments sharing rules name canvas apps, solution-aware cloud flows and agent flows, and agents. Do not rely on them to stop workflow sharing until a test shows they apply.

**Autonomy & actions**

- An enabled workflow runs whenever its trigger fires. A co-owner who edits a scheduled or event-triggered workflow shares responsibility for automation that runs unattended. Learn says a disabled workflow keeps its definition and run history but its trigger doesn't start new runs.

**Change & support**

- Learn says that when the environment has no Copilot Credits available, new workflow runs, including test runs, are blocked until credits are available, while running workflows complete normally. Co-owners' test runs draw on the same environment capacity.
- Expect questions about who can still edit a workflow when its original maker leaves; Microsoft has not described this.

## Cost and licensing

**Licence.** Learn's Copilot Studio US government page says licensing for Copilot Studio US government plans is the same as for public cloud. The Workflows overview says workflows consume Copilot Studio capacity for each action they execute.

**Meter.** The workflow credit guidance says every action consumes 0.13 credits, whether deterministic or AI-powered, and AI nodes add usage-based consumption on top. Running a node test, running the workflow end to end and running evaluations consume credits, regardless of the licences the maker holds, so co-owners' testing counts too. The Workflows page shows **Credit usage (last 30 days)** per workflow, and Power Platform admin center > **Licensing** > **Copilot Studio** shows the **Agent flow actions** used by each workflow.

**What carries on when credits run out.** New workflow runs are blocked until credits are available. The capacity page offers two overage routes per environment: **Draw from the available capacity in my tenant** and **Bill to my pay-as-you-go billing plan**. The allocation tutorial says that with the first cleared, the environment is capped at its allocation (capacity row); pay-as-you-go is a separate route.

**Not yet published.** A credit rate or licence requirement specific to co-owners or to sharing a workflow.

## Scope

- **Users:** makers who own workflows and the users they add as co-owners. The licence or role a co-owner needs is not yet published.
- **Clouds and platforms:** the record lists GCC and the Web platform only.
- **Where:** the Workflows page and the workflow designer in Copilot Studio, per the roadmap. Learn's US government page gives gcc.powerva.microsoft.us for Copilot Studio and gcc.admin.powerplatform.microsoft.us for the Power Platform admin center in GCC.
- **Rollout:** In development, targeted for January CY2027; Microsoft has not stated a default or a rollout mechanism.
- **Related sharing limits:** the Managed Environments sharing rules are set on managed environments and name canvas apps, solution-aware cloud flows and agent flows, and agents.

## Governance guidance

### Before rollout

- Identify the GCC environments where makers build workflows, and check their Copilot Credit allocation and whether **Draw from the available capacity in my tenant** is selected (capacity row).
- Check which of those environments are managed environments, and what the **Let people share solution-aware cloud flows** rule currently allows (sharing limits row).
- Brief makers on what the roadmap asks of them: review the connections a workflow uses, and their permissions, before sharing it, and choose **End user account** or **Shared account** for each connection reference deliberately.
- Agree with your compliance lead which third-party connectors are acceptable in workflows that will have co-owners, given the US government page's statement on third-party services.

### At rollout

- Test in a non-production GCC environment: share a workflow that uses a Shared account connection with a test co-owner, and record whose connection the co-owner's runs use.
- Check whether clearing **Let people share solution-aware cloud flows** in a managed environment also stops sharing of workflows, and record the result.

### After rollout

- Review **Agent flow actions** under Licensing > Copilot Studio, and the Workflows page's credit usage column, for environments where workflows have co-owners.
- Watch Message center and the Workflows pages on Microsoft Learn for the documented sharing behaviour.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can share solution-aware cloud flows and agent flows in a managed environment</strong><br><small>Environment</small><br><small class="controls__note">Managed environments only. The configuration sets solutionCloudFlows-limitSharingMode to disableSharing. The page does not name Copilot Studio workflows; not confirmed for them.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Environments › managed environment › Edit Managed Environments › Manage sharing › Let people share solution-aware cloud flows <a href="https://learn.microsoft.com/power-platform/admin/managed-environment-sharing-limits" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-AdminPowerAppEnvironmentGovernanceConfiguration -EnvironmentName &lt;EnvironmentId&gt; -UpdatedGovernanceConfiguration $governanceConfiguration</code> <a href="https://learn.microsoft.com/power-platform/admin/managed-environment-sharing-limits" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Copilot Credits allocated to an environment, and whether it draws on tenant capacity once they are used</strong><br><small>Environment</small><br><small class="controls__note">Power Platform Administrator, Global Administrator or equivalent. The request body sets enforcementRules with ruleType TenantPool. The tutorial gives the commercial endpoint and no GCC endpoint.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Licensing › Products › Copilot Studio › Manage Copilot Credits › environment › Capacity overages › Draw from the available capacity in my tenant <a href="https://learn.microsoft.com/power-platform/admin/programmability-tutorial-manage-copilot-credit-allocations" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Power Platform API</strong><br><code>PUT https://api.powerplatform.com/licensing/allocationsV2?api-version=2024-10-01</code> <a href="https://learn.microsoft.com/power-platform/admin/programmability-tutorial-manage-copilot-credit-allocations" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Both rows are existing controls for nearby behaviour; neither is confirmed to govern workflow sharing itself. The Limit sharing page names canvas apps, solution-aware cloud flows and agent flows, and agents, and does not name Copilot Studio workflows. Its rules are enforced when users try to share, don't affect users who already have access, and may take up to an hour to start being enforced.

The capacity row governs what workflow runs can consume, not who can share a workflow. If a published environment group rule governs **Draw from the available capacity in my tenant**, changes to an individual environment are rejected with the TenantPoolLockedByPolicy error, and the group rule has to be changed and republished. In GCC, the Power Platform admin center is reached at gcc.admin.powerplatform.microsoft.us.

## Open questions

- Are workflows on the Microsoft Copilot harness available in GCC environments today? Learn's Copilot Studio US government feature table does not list them; watch that page.
- Do the Managed Environments sharing rules for solution-aware cloud flows apply to Copilot Studio workflows, or will a workflow-specific setting be added?
- Is the pay-as-you-go overage route available to GCC environments, and which Power Platform API endpoint does GCC use for credit allocations?
- Which licence or Dataverse security role does a co-owner need, and what happens to co-owners and shared connections when the original maker leaves?

<!-- rationale
risk: Medium. Co-owners can edit and run a workflow, and a connection reference set to Shared account lets everyone who runs it use the selected shared connection. The default state is not stated, so this rates existing behaviour plus the new sharing route.
cost: Variable. Workflows consume Copilot Studio capacity for each action they execute, at 0.13 Copilot Credits per action plus usage-based charges for AI nodes, and co-owners can run them. No sharing-specific charge or co-owner licence is published.
impact: Medium. GCC makers who build workflows notice it first, as owners asked to review connections before sharing and as co-owners who can edit and run shared workflows.
-->

<!-- verifier-findings (2026-12-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Cost and licensing: Meter; rationale: cost / cost: AI nodes add usage-based consumption on top of the per-action charge, without a licence-covered exception. | Found: the workflow action itself still incurs the 0.13 charge, but the Microsoft Copilot execution is covered by the user's Microsoft 365 Copilot license if the user has one. | Fix: After the AI-node charging sentence, add: 'For Microsoft Copilot nodes, including Researcher, the action still costs 0.13 credits, but Microsoft Copilot execution is covered by the user's Microsoft 365 Copilot licence if they have one.' In the cost rationale, replace 'plus usage-based charges for AI nodes' with 'plus usage-based AI-node charges, except Microsoft Copilot execution covered by the user's Microsoft 365 Copilot licence'. The cited workflow credit guidance states this exception. | Source: https://learn.microsoft.com/microsoft-copilot-studio/guidance/workflows-credit-consumption
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance: Before rollout; Governance controls / consistency: The checklist tells makers to choose End user account or Shared account, but neither control row covers that maker-side setting. | Found: choose End user account or Shared account for each connection reference deliberately. ... controls: sharing solution-aware cloud flows and agent flows; Copilot Credits allocated to an environment | Fix: Replace the Before rollout bullet with: 'Brief makers on what the roadmap asks of them: review the connections a workflow uses, and their permissions, before sharing it.' This removes the instruction to configure a control that has no table row.
-->
