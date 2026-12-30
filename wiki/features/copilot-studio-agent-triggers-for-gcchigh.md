---
title: "Copilot Studio: event and schedule triggers for agents in GCC High"
slug: "copilot-studio-agent-triggers-for-gcchigh"
roadmapId: 583883
topic: "copilot-studio"
products: ["Microsoft Copilot Studio"]
summary: "Microsoft plans to bring agent triggers, which let Copilot Studio agents run on events or schedules with nobody in the conversation, to GCC High (target February CY2027). Runs bill Copilot Credits; set data policies first."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["GCC High"]
platforms: ["Web"]
targetDate: "February CY2027"
previewDate: null
risk: "high"
cost: "variable"
impact: "medium"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "consumption"
  notes: "Microsoft states that licensing for Copilot Studio US government plans is the same as for public cloud. Trigger activity is billed in Copilot Credits at the Copilot Studio billing rates."
audiences: ["power-platform-admin","security","finops","maker"]
tags: ["copilot-studio","triggers","autonomous-agents","copilot-credits","data-policies","managed-environments","maker-credentials","agent-flows","gcc-high"]
sources:
  - title: "Microsoft 365 Roadmap 583883"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=583883"
    kind: "roadmap"
  - title: "Add triggers to an agent (Microsoft Copilot)"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/authoring-add-event-trigger"
    kind: "learn"
  - title: "Copilot Studio for US government customers"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/requirements-licensing-gcc"
    kind: "learn"
  - title: "Event trigger overview"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/authoring-triggers-about"
    kind: "learn"
  - title: "Billing rates and management"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management"
    kind: "learn"
  - title: "Configure data policies for agents"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/admin-data-loss-prevention"
    kind: "learn"
  - title: "Manage Copilot Credits and capacity for Copilot Studio"
    url: "https://learn.microsoft.com/power-platform/admin/manage-copilot-studio-copilot-credits-capacity"
    kind: "learn"
  - title: "Whether makers can add event triggers to agents in an environment (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/add-connectorstopolicy"
    kind: "learn"
  - title: "Whether users can share solution-aware cloud flows and agent flows, which event triggers depend on (Power Platform admin center)"
    url: "https://learn.microsoft.com/power-platform/admin/managed-environment-sharing-limits"
    kind: "learn"
  - title: "Copilot Credits allocated to an environment, and whether it draws on tenant capacity once they are used (Power Platform admin center)"
    url: "https://learn.microsoft.com/power-platform/admin/programmability-tutorial-manage-copilot-credit-allocations"
    kind: "learn"
videos: []
related: ["autonomous-agents","data-policies","copilot-credits","managed-environments","copilot-studio-share-autonomous-agents-run-only"]
controls:
  - governs: "Whether makers can add event triggers to agents in an environment"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Security > Data and privacy > Data policy > policy > Edit Policy > Add an environment > Assign connectors > Microsoft Copilot Studio > ⋮ > Block"
      docs: "https://learn.microsoft.com/microsoft-copilot-studio/admin-data-loss-prevention"
    api:
      kind: "powershell"
      call: "Add-ConnectorsToPolicy -PolicyName <policy GUID> -Classification Blocked -Connectors <connector objects>"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/add-connectorstopolicy"
    note: "Tenant admin or Environment Admin. Blocking this connector also blocks automated evaluations that use an authenticated account."
  - governs: "Whether users can share solution-aware cloud flows and agent flows, which event triggers depend on"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Environments > managed environment > Edit Managed Environments > Manage sharing > Let people share solution-aware cloud flows"
      docs: "https://learn.microsoft.com/power-platform/admin/managed-environment-sharing-limits"
    api:
      kind: "powershell"
      call: "Set-AdminPowerAppEnvironmentGovernanceConfiguration -EnvironmentName <EnvironmentId> -UpdatedGovernanceConfiguration $governanceConfiguration"
      docs: "https://learn.microsoft.com/power-platform/admin/managed-environment-sharing-limits"
    note: "Managed environments. The governance configuration sets solutionCloudFlows-limitSharingMode to disableSharing or noLimit."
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
    note: "The request body's TenantPool enforcement rule maps to Draw from the available capacity in my tenant. Power Platform Administrator or Global Administrator."
confidence: "medium"
created: "2026-12-30"
updated: "2026-12-30"
roadmapModified: "2026-12-30T00:00:14"
changes:
  - date: "2026-12-30"
    note: "New briefing on the planned GCC High release of Copilot Studio agent triggers, with the data policy, flow-sharing and credit allocation controls."
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 79 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-30"
    note: "Corrected the 125% enforcement sentence and the credit-cap checklist step, added the Add an environment step to the data policy path, removed two after-rollout review steps that had no control row, and set the action to review."
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 78 statements confirmed"
version: 2
verification:
  status: "verified"
  date: "2026-12-30"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 78
  confirmed: 78
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "9bcd45493b0eb2e7f94e05f39bc96d47"
---

## What's changing

Microsoft plans to bring triggers for Copilot Studio agents to GCC High. The roadmap item states that triggers let agents respond to events or run on a schedule instead of waiting for someone to start a conversation, for example to follow up on a new request, respond to a business update or handle recurring tasks.

Microsoft's US Government page for Copilot Studio lists **Triggers / Autonomous Agents** as not available in GCC or GCC High at the time of writing (December 2026). In the commercial cloud, Microsoft Learn documents two forms, and the roadmap item does not say which harness it covers, so this briefing describes both:

- **Standard harness** (the page the US Government table links to): an event trigger sends a *trigger payload*, the event details plus instructions, to the agent through a connector. The agent needs generative orchestration turned on. Examples include a new SharePoint item, a new OneDrive file, a completed Planner task or a **Recurrence** schedule.
- **Microsoft Copilot harness** (the page the roadmap item links to): event triggers cover a schedule (**Recurrence**) or a new item in **Office 365 Outlook**, **OneDrive for Business**, **OneNote (Business)** or **SharePoint**, and conversational access is itself a trigger (**Chat with the agent**).

In both forms a maker adds the trigger in Copilot Studio, and the agent reacts to it only after the agent is published. The roadmap item is **In development**, targeted for **February CY2027**, at General Availability, on the web.

## Why it matters

Triggers turn an agent from something a person talks to into something that runs on its own, and three things follow in GCC High. Every trigger firing is billed in Copilot Credits, so a frequent **Recurrence** trigger is a steady spend. On the standard harness, event triggers authenticate only with the maker's credentials, so users of a published agent may reach data or prompt actions through the maker's access. And trigger payloads can carry content such as email text into actions that write elsewhere, including to third-party services reached through connectors, which Microsoft's US Government page says aren't covered by the Copilot Studio US Government compliance and data protection commitments.

Microsoft describes makers in an organisation as able to add event triggers unless a data policy blocks the **Microsoft Copilot Studio** connector, and triggers can be added only where solution-aware cloud flow sharing is turned on. With the target date about a month away, decide those two settings and each environment's Copilot Credits allocation before the feature lands.

## Risk assessment

**Data exposure**
- Trigger payloads can contain sensitive information that the agent can output elsewhere through its actions, as Microsoft's data protection guidance for triggers warns. A data policy that blocks the **Microsoft Copilot Studio** connector stops makers adding event triggers (see the controls table).
- Connectors to third-party services fall outside the Copilot Studio US Government compliance and data protection commitments, per Microsoft's US Government page, so a triggered agent with such a tool can move payload content out of that boundary.

**Security & identity**
- On the standard harness, event triggers can use only the maker's credentials, and users of a published agent with authenticated triggers might access information or prompt actions with them. Copilot Studio reminds the maker of this before publishing.
- On the Microsoft Copilot harness, **Activate for myself** runs the agent with the maker's own credentials; **Share with others** lets other users run it with their own credentials.

**Autonomy & actions**
- After publishing, a standard-harness agent reacts automatically each time a trigger fires, choosing from the tools and topics its maker defined. The agent's **Activity** page records each trigger and reaction.

**Change & support**
- Triggers that fire too often can push an agent over service quota limits and get it throttled.
- Where a data policy blocks triggers, makers see an error in the **Triggers** section naming the policy and suggesting they contact their admin, so expect requests to environment admins.

## Cost and licensing

**Licence.** Microsoft's [Copilot Studio for US government customers](https://learn.microsoft.com/microsoft-copilot-studio/requirements-licensing-gcc) page states that licensing for Copilot Studio US government plans is the same as for public cloud.

**Meter: Copilot Credits.** On the standard harness, each trigger payload is processed like a message from a user and the agent's response is billed at the Copilot Credits billing rates; a recurrence trigger set to every 10 minutes sends a payload every 10 minutes ([Event trigger overview](https://learn.microsoft.com/microsoft-copilot-studio/authoring-triggers-about)). [Billing rates and management](https://learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management) counts triggers among agent actions, at 5 Copilot Credits per agent action. Agent flows started by an agent running autonomously after an event trigger consume Copilot Credits at the standard rate even for Microsoft 365 Copilot licensed users, and the Microsoft 365 Copilot "No charge" inclusion doesn't apply to agents powered by the Microsoft Copilot harness. For those agents, using, building, testing and evaluating might consume Copilot Credits, and each end user's autonomous usage is billed through the environment that hosts the agent ([Add triggers to an agent](https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/authoring-add-event-trigger)).

**Limits.** Credits allocated to an environment are a cap only when **Draw from the available capacity in my tenant** is cleared and no pay-as-you-go plan is selected; for eligible environments with no allocation configuration, drawing from tenant capacity is selected by default (controls table, third row). Tenant prepaid-capacity enforcement is triggered at 125% consumption, but environments with allocated credits remaining are protected until those credits are exhausted. Environments billing overage to pay-as-you-go can continue through that plan ([enforcement example](https://learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management#enforcement-example)).

**Indirect costs.** Admin time to set data policies and allocations, and maker time to test triggers before publishing.

## Scope

- **Cloud:** GCC High, per the roadmap record. Microsoft's US Government page lists triggers as not available in GCC or GCC High at the time of writing (December 2026).
- **Platform:** web. The same page lists the **Teams & Microsoft Copilot Channel** as not available in GCC High and says Copilot Studio US Government client applications are limited to the web-user client.
- **Who:** makers, unless a data policy blocks the **Microsoft Copilot Studio** connector in their environment. On the standard harness, triggers need generative orchestration, which the US Government page lists as available in GCC High.
- **Prerequisite:** solution-aware cloud flow sharing turned on in the environment.
- **Admin roles:** a tenant admin or Environment Admin configures data policies; Power Platform Administrator or Global Administrator manages Copilot Credits allocations.
- **GCC High URLs:** Copilot Studio at high.powerva.microsoft.us; Power Platform admin center at high.admin.powerplatform.microsoft.us.

## Governance guidance

### Before rollout
- Decide per environment whether makers may add event triggers, and block the **Microsoft Copilot Studio** connector in a data policy where they may not; this also blocks automated evaluations that use an authenticated account.
- Allocate Copilot Credits to environments that will host triggered agents; where the allocation should be a cap, clear **Draw from the available capacity in my tenant** and ensure **Bill to my pay-as-you-go billing plan** is not selected.
- Check which managed environments have **Let people share solution-aware cloud flows** turned off, since makers there cannot add event triggers.
- Brief makers that standard-harness triggers run with their own credentials and that users of a published agent may act through them.

### At rollout
- Confirm at high.powerva.microsoft.us that an agent in an environment with the blocking policy shows the data policy error in its **Triggers** section.
- Ask makers to test each trigger with the testing flask before publishing, and to narrow trigger parameters to the events the agent needs.

### After rollout
- Watch the Copilot Studio US Government page for the triggers row to change for GCC High.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether makers can add event triggers to agents in an environment</strong><br><small>Environment</small><br><small class="controls__note">Tenant admin or Environment Admin. Blocking this connector also blocks automated evaluations that use an authenticated account.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Security › Data and privacy › Data policy › policy › Edit Policy › Add an environment › Assign connectors › Microsoft Copilot Studio › ⋮ › Block <a href="https://learn.microsoft.com/microsoft-copilot-studio/admin-data-loss-prevention" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-ConnectorsToPolicy -PolicyName &lt;policy GUID&gt; -Classification Blocked -Connectors &lt;connector objects&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/add-connectorstopolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can share solution-aware cloud flows and agent flows, which event triggers depend on</strong><br><small>Environment</small><br><small class="controls__note">Managed environments. The governance configuration sets solutionCloudFlows-limitSharingMode to disableSharing or noLimit.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Environments › managed environment › Edit Managed Environments › Manage sharing › Let people share solution-aware cloud flows <a href="https://learn.microsoft.com/power-platform/admin/managed-environment-sharing-limits" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-AdminPowerAppEnvironmentGovernanceConfiguration -EnvironmentName &lt;EnvironmentId&gt; -UpdatedGovernanceConfiguration $governanceConfiguration</code> <a href="https://learn.microsoft.com/power-platform/admin/managed-environment-sharing-limits" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Copilot Credits allocated to an environment, and whether it draws on tenant capacity once they are used</strong><br><small>Environment</small><br><small class="controls__note">The request body's TenantPool enforcement rule maps to Draw from the available capacity in my tenant. Power Platform Administrator or Global Administrator.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Licensing › Products › Copilot Studio › Manage Copilot Credits › environment › Capacity overages › Draw from the available capacity in my tenant <a href="https://learn.microsoft.com/power-platform/admin/programmability-tutorial-manage-copilot-credit-allocations" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Power Platform API</strong><br><code>PUT https://api.powerplatform.com/licensing/allocationsV2?api-version=2024-10-01</code> <a href="https://learn.microsoft.com/power-platform/admin/programmability-tutorial-manage-copilot-credit-allocations" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Data policies are configured by a tenant admin or an Environment Admin and apply to Copilot Studio agents in the environments in the policy's scope; a policy with tenant scope applies to all agents in all environments across the tenant. Blocking the **Microsoft Copilot Studio** connector stops makers adding event triggers and also stops automated evaluations that use an authenticated account. The solution-aware cloud flow sharing rule is a Managed Environments setting; sharing rules can take up to an hour to be enforced. Credit allocation needs the Power Platform Administrator or Global Administrator role, and a published environment-group rule that governs **Draw from the available capacity in my tenant** overrides the per-environment setting.

## Open questions

- Will GCC High receive triggers for standard-harness agents, Microsoft Copilot harness agents or both? Watch the Copilot Studio US Government page and Message center.
- Will GCC High tenants have the pay-as-you-go plan and per-agent monthly limits that bound trigger spend in the commercial cloud? Watch the Copilot Studio licensing pages.
- Which connectors' triggers will appear in the GCC High trigger library, given the Teams channel is not available there? Check in high.powerva.microsoft.us once the feature lands.
- Will standard-harness triggers in GCC High still authenticate only with the maker's credentials? Watch the event trigger overview.

<!-- rationale
risk: High. Once available, makers can publish agents that act on events with nobody present, and on the standard harness those triggers authenticate only with the maker's credentials, unless a data policy blocks the Microsoft Copilot Studio connector.
cost: Variable. Each trigger payload is billed like a user message in Copilot Credits, and agent flows a triggered agent calls bill at the standard rate even for Microsoft 365 Copilot licensed users.
impact: Medium. Makers in GCC High environments get a new way to build agents; end users meet only the triggered agents that makers publish or share.
-->
