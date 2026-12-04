---
title: "Work IQ: human in the loop for agents and agent flows"
slug: "work-iq-human-in-the-loop"
roadmapId: 570672
topic: "copilot-studio"
products: ["Work IQ","Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans to let agents and agent flows pause for human input or approval before continuing, with a preview targeted for December CY2026. Only the roadmap describes it so far; makers and approvers are affected, and no admin action is documented yet."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: "December CY2026"
risk: "low"
cost: "variable"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "consumption"
  notes: "Work IQ in Copilot Studio uses consumption billing through the Microsoft Copilot harness, which uses Copilot Credits. A rate or licence specific to human-in-the-loop pauses is not yet published."
audiences: ["service-owner","maker","m365-admin","security"]
tags: ["work-iq","human-in-the-loop","agents","agent-flows","approvals","copilot-credits"]
sources:
  - title: "Microsoft 365 Roadmap item 570672"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=570672"
    kind: "roadmap"
  - title: "Work IQ in Copilot Studio (Microsoft Copilot)"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/add-work-iq"
    kind: "learn"
  - title: "Work IQ overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/"
    kind: "learn"
  - title: "Policy governance for Work IQ MCP"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/policy-governance-mcp"
    kind: "learn"
  - title: "Add human-in-the-loop gates to workflows"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/guidance/workflows-human-in-the-loop"
    kind: "learn"
  - title: "Request information from human review in agent flows"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/flows-request-for-information"
    kind: "learn"
  - title: "Add tools to custom agents"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/add-tools-custom-agent"
    kind: "learn"
videos: []
related: ["copilot-studio-require-human-approval-for-tool-calls","work-iq","copilot-credits"]
controls:
  - governs: "Work IQ MCP policy on or off for the tenant, including whether write operations are allowed"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > Tools > Work IQ MCP > Policy"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/policy-governance-mcp"
    api: null
    note: "Needs an account that can manage tenant-level Work IQ or Copilot settings. Governs Work IQ MCP tool requests, not a pause for approval."
  - governs: "Whether an agent asks the user to confirm before running a tool"
    scope: "agent"
    ui:
      surface: "Copilot Studio (maker)"
      path: "Agents > agent > Tools > tool > Details > Ask the end user before running"
      docs: "https://learn.microsoft.com/microsoft-copilot-studio/add-tools-custom-agent"
    api: null
    note: "Maker-side, per tool, for agents on the standard harness. Set to No by default."
  - governs: "Tenant policy requiring a human pause or approval in Work IQ agents and agent flows"
    scope: "tenant"
    ui: null
    api: null
confidence: "low"
created: "2026-11-15"
updated: "2026-12-04"
roadmapModified: "2026-12-04T00:17:04"
changes:
  - date: "2026-11-15"
    note: "New briefing: Work IQ human in the loop, in development; roadmap text only."
  - date: "2026-11-16"
    note: "Added governance controls: admin UI paths and API equivalents, sourced to Microsoft Learn"
  - date: "2026-11-16"
    note: "Taken offline until a corrected version passes its check: a failed check no longer keeps a page online with a notice."
  - date: "2026-11-16"
    note: "Corrected after a failed check: removed the claim that Copilot Studio approval prompts cannot be mandated centrally, noted the conflicting write-operation defaults, and set action to review."
  - date: "2026-11-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 27 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-16"
    note: "Corrected after a failed check: licensing is now consumption (Work IQ uses consumption billing with Copilot Credits), and the Copilot Studio tool-confirmation setting is described as applying to agents using the standard harness."
  - date: "2026-11-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 29 statements not yet confirmed"
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 30 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-17"
    note: "Corrected the Copilot Studio tool-confirmation path to Agents > agent > Tools > tool > Details > Ask the end user before running."
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 32 statements confirmed"
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 31 statements confirmed"
  - date: "2026-12-04"
    note: "Preview target moved from November to December CY2026; added the human-review steps Copilot Studio already documents for workflows and agent flows, and the Work IQ MCP policy's role and 24-hour delay."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 52 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 6
verification:
  status: "held"
  date: "2026-12-04"
  version: 6
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 52
  confirmed: 51
  unconfirmed: 1
  contradicted: 0
  attempts: 1
  hash: "4442e1924e96355e3f40708c2e2a67b5"
---

## What's changing

The roadmap item states that Microsoft plans to "allow agents and agent flows to pause for human input or approval before continuing" as part of Work IQ. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description.

Copilot Studio already documents human-review steps of its own. In workflows built on the Microsoft Copilot harness, a human review node "sends a request through Microsoft Teams or Outlook, pauses the workflow, and resumes when the person responds", and an inline agent can request human assistance when it is unsure. In agent flows on the standard harness, the **Request for information** action pauses the flow and emails designated reviewers through Outlook. Microsoft has not said whether this roadmap item extends these steps or adds a separate mechanism.

The item is listed under Work IQ and Microsoft Copilot (Microsoft 365), for the Worldwide (Standard Multi-Tenant) cloud, on the web. Its status is In development, with a preview targeted for December CY2026 and general availability targeted for January CY2027.

## Why it matters

Human approval is one of the few controls that sits between an agent's decision and its action. Work IQ in Copilot Studio documents write operations as on by default, so a pause before an agent sends mail or changes data would matter most for agents that write. Whether that pause can be required centrally or depends on each maker choosing it decides whether it becomes a baseline control or an option.

Microsoft has not stated what happens on arrival: whether existing agents gain a pause, or whether makers must add one. Plan which agent actions should wait for a person and who answers, because a pause with no available approver stalls the run.

## Risk assessment

**Data exposure**
- A pause sends a request to a person. In today's agent flows, the request email carries the maker's title and message, and Microsoft notes that requests could reach users outside the environment the flow was built in. What a Work IQ pause shows the approver is not yet documented.

**Security & identity**
- Work IQ actions are user scoped and run in the context of a specific user. Microsoft has not described how an approver is identified or how a response is recorded for this feature.

**Autonomy & actions**
- The feature is intended to stop a run until a person responds. Until it ships, the tenant-level Work IQ MCP policy is the documented admin control over write operations; the per-tool confirmation in Copilot Studio is set by makers.

**Change & support**
- Paused runs depend on someone answering. In today's agent flows only the first response is used and requests go through Outlook only; timeouts and rejection handling for this feature are not yet documented.

## Cost and licensing

Work IQ in Copilot Studio is powered by the Microsoft Copilot harness, which uses Copilot Credits for usage-based billing, and the [Work IQ in Copilot Studio page](https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/add-work-iq) states that Work IQ uses consumption billing and that a separate spending policy isn't required for Work IQ. The [Work IQ overview](https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/) states that for Microsoft 365 Copilot licensed users Work IQ is available in all Microsoft 365 Copilot experiences and agents, and is subject to usage-based billing for custom and third-party agents. See [Copilot Credits](/concepts/copilot-credits/).

A credit rate or licence specific to human-in-the-loop pauses is not yet published. Indirect costs are approvers' time and the time a paused run holds work open.

## Scope

- **Who:** makers of agents and agent flows that use Work IQ, and the people asked to respond. Work IQ is added by default to every new Copilot Studio agent that uses the Microsoft Copilot harness.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the roadmap record lists. Other clouds are not listed.
- **Platform:** web.
- **Roles:** changing the Work IQ MCP policy needs an account with permission to manage tenant-level Work IQ or Copilot settings. Roles for a human-in-the-loop setting are not yet documented.
- **Rollout:** preview targeted for December CY2026, general availability for January CY2027.

## Governance guidance

### Before rollout
- List the Work IQ agents and agent flows that create, update, delete or send data, and decide which of those actions should wait for a person.
- Check the Work IQ MCP policy state in the Microsoft 365 admin center, since the two Learn pages describe different write defaults.
- Name an approver and a fallback for each action that should pause, before makers build the pause in.

### At rollout
- Ask makers of standard-harness agents to set **Ask the end user before running** to Yes on tools that send or change data, until a Work IQ pause is documented.
- Pilot the new pause on one low-volume agent flow and record where the request reaches the approver.
- Tell approvers how requests will arrive and what is expected of them.

### After rollout
- Measure how long runs wait for a response and which requests go unanswered.
- Review whether approvals are granted without scrutiny, and narrow the actions that pause if they are.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Work IQ MCP policy on or off for the tenant, including whether write operations are allowed</strong><br><small>Tenant</small><br><small class="controls__note">Needs an account that can manage tenant-level Work IQ or Copilot settings. Governs Work IQ MCP tool requests, not a pause for approval.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Tools › Work IQ MCP › Policy <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/policy-governance-mcp" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether an agent asks the user to confirm before running a tool</strong><br><small>Agent</small><br><small class="controls__note">Maker-side, per tool, for agents on the standard harness. Set to No by default.</small></td><td data-label="Admin UI"><strong>Copilot Studio (maker)</strong><br>Agents › agent › Tools › tool › Details › Ask the end user before running <a href="https://learn.microsoft.com/microsoft-copilot-studio/add-tools-custom-agent" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Tenant policy requiring a human pause or approval in Work IQ agents and agent flows</strong><br><small>Tenant</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

No admin control for human-in-the-loop pauses in Work IQ is documented at the time of writing (December 2026). The [Work IQ MCP policy](https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/policy-governance-mcp) is tenant-level only: per-user, per-app, per-agent and scenario-specific policy templates are not part of the initial control surface, and a change can take up to 24 hours to apply. That page says mutation operations aren't allowed by default, while the [Work IQ in Copilot Studio page](https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/add-work-iq) says write operations are on by default and that allowing or disallowing tooling in the Microsoft 365 admin center might not be available in every region yet. Check your own tenant.

**Ask the end user before running** is a per-tool maker setting, set to No by default, described for agents on the standard harness; it does not cover agents on the Microsoft Copilot harness.

## Open questions

- Can administrators require a human pause for Work IQ write actions by policy, or is it set by each maker? Watch the Work IQ MCP policy governance page.
- Does the feature reuse the Copilot Studio human review node and Request for information action, or add a new mechanism?
- Where do approvers respond (Teams, Outlook or elsewhere), and is each response recorded in an audit log?
- What happens when nobody responds or the request is rejected, and is there a timeout?
- Does a paused run consume Copilot Credits while waiting? Watch Message center and the Copilot Studio billing pages.

<!-- rationale
risk: Low. The roadmap describes a pause for a person's input or approval, which adds oversight rather than autonomy; how it is enforced and who approves are not yet documented.
cost: Variable. Work IQ in Copilot Studio uses consumption billing in Copilot Credits; a charge specific to pauses or approvals is not yet published.
impact: Medium. Makers who build agents and agent flows, and the people asked to respond to pauses, notice it; other users do not.
-->

<!-- verifier-findings (2026-12-04, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Governance controls: final sentence / applicability: The Ask the end user before running setting does not cover agents on the Microsoft Copilot harness. | Found: Searched: '"Ask the end user before running" "Microsoft Copilot harness"', '"Ask the end user before running"'. Opened Add tools to custom agents and Add a tool to an agent (Microsoft Copilot). The former scopes its article to standard harness; neither states the claimed exclusion. | Fix: Remove the final clause '; it does not cover agents on the Microsoft Copilot harness'. End the sentence after 'described for agents on the standard harness'. The cited page establishes that documentation scope, not an explicit exclusion of the setting from the other harness.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The Work IQ MCP policy is reached in Microsoft 365 admin center through Agents > Tools > Work IQ MCP > Policy. | Found: In the left navigation, select Agents > Tools. ... In the tools registry, select Work IQ MCP. ... select the Policy tab when it's available. ... Review the current policy state, then turn policy on or off for the tenant as needed. | Fix: Keep the documented path and add to controls[0].note: 'On the Policy tab, review the current policy state and turn policy on or off for the tenant as needed.' This completes the instruction after the path stops on the right tab. | Source: https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/policy-governance-mcp
-->
