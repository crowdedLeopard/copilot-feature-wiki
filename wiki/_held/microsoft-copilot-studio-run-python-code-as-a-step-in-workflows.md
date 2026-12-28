---
title: "Copilot Studio: Python Code node as a step in workflows"
slug: "microsoft-copilot-studio-run-python-code-as-a-step-in-workflows"
roadmapId: 580866
topic: "copilot-studio"
products: ["Microsoft Copilot Studio"]
summary: "Makers can add a Python Code node, documented in preview, as a step in Copilot Studio workflows; each workflow step consumes 0.13 Copilot Credits. Admins should review workflow capacity settings."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "November CY2026"
previewDate: null
risk: "medium"
cost: "variable"
impact: "medium"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "consumption"
  notes: "Microsoft says workflows use Copilot Studio capacity and need no separate Power Automate licence, and consume capacity for each action. Every workflow action, including a deterministic Code-node step, consumes 0.13 Copilot Credits; a distinct rate for AI code generation is not yet published."
audiences: ["power-platform-admin","maker","security","finops"]
tags: ["copilot-studio","workflows","automation","copilot-credits","usage-based-billing","data-policies","power-platform-admin-center"]
sources:
  - title: "Microsoft 365 Roadmap 580866"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=580866"
    kind: "roadmap"
  - title: "Add a code node to a workflow (preview)"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/workflows-experience/code-node-workflow"
    kind: "learn"
  - title: "Workflows overview (Microsoft Copilot)"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/workflows-experience/flows-overview"
    kind: "learn"
  - title: "FAQ for workflows (Microsoft Copilot)"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/workflows-experience/faq-workflows"
    kind: "learn"
  - title: "Overview of usage-based billing"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/billing-credit-overview"
    kind: "learn"
  - title: "Plan cost and credit consumption for workflows"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/guidance/workflows-credit-consumption"
    kind: "learn"
  - title: "Manage Copilot Credits and capacity for Copilot Studio"
    url: "https://learn.microsoft.com/power-platform/admin/manage-copilot-studio-copilot-credits-capacity"
    kind: "learn"
  - title: "Tutorial: Manage Copilot Credits allocations programmatically"
    url: "https://learn.microsoft.com/power-platform/admin/programmability-tutorial-manage-copilot-credit-allocations"
    kind: "learn"
  - title: "Configure data policies for agents"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/admin-data-loss-prevention"
    kind: "learn"
  - title: "Billing rates and management"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management"
    kind: "learn"
videos: []
related: ["microsoft-copilot-studio-invoke-agents-as-workflow-steps-with-the-agent-node","copilot-credits","data-policies","microsoft-copilot-studio-service-principal-owner-for-workflows"]
controls:
  - governs: "Copilot Credit allocation and overage source for an environment's workflow capacity"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Licensing > Products > Copilot Studio > Summary > Copilot Studio > Manage Copilot Credits > environment > Copilot Credits"
      docs: "https://learn.microsoft.com/power-platform/admin/manage-copilot-studio-copilot-credits-capacity"
    api:
      kind: "power-platform-api"
      call: "PUT https://api.powerplatform.com/licensing/allocationsV2?api-version=2024-10-01"
      docs: "https://learn.microsoft.com/power-platform/admin/programmability-tutorial-manage-copilot-credit-allocations"
    note: "Not Code-node specific. Body: enforcementRules ruleType TenantPool. Role: Power Platform or Global Administrator. Overage: same path > Capacity overages: Draw from the available capacity in my tenant / Bill to my pay-as-you-go billing plan"
  - governs: "Switch to turn the Code node off for an environment or tenant"
    scope: "environment"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (November 2026)."
confidence: "medium"
created: "2026-11-20"
updated: "2026-12-06"
roadmapModified: "2026-11-19T21:30:10"
changes:
  - date: "2026-11-20"
    note: "New briefing: roadmap item for a Python Code node in Copilot Studio workflows; Learn has no Code node page yet, so cost and controls rest on the workflows capacity pages."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 58 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-20"
    note: "Corrected after verification: the billing gap now says Microsoft states that natural-language building and LLM use under the Copilot harness consume credits; added the full allocation path and Agent flow actions route."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 62 statements not yet confirmed"
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 68 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-25"
    note: "Corrected after verification: workflow runs are blocked when an environment has no Copilot Credits available, not when prepaid capacity alone is used up; build-time billing clarified; overage path added; two unsupported checklist bullets removed."
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 73 statements confirmed"
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 7 of 70 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Corrected after verification: Learn now documents the Code node in preview; default set to user-opt-in; added its inputs, isolated sandbox, blocked network access, connection step and the 0.13-credit per-step rate; removed resolved open questions."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 80 statements confirmed"
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 80 statements confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 86 statements confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 82 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 4
verification:
  status: "held"
  date: "2026-12-28"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 82
  confirmed: 81
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "2f31cdecdc9de694e950096ba8cfe94e"
---

## What's changing

The roadmap item states that a new Code node lets makers run Python as a step in a workflow, for logic that expressions and connectors cannot handle. It lists data transforms, calculations, regex and advanced parsing, and file conversion and parsing (for example PDF → text, CSV, XML). Makers can generate the code from natural language with AI, or write and edit it by hand.

Microsoft Learn now documents the Code node in preview. Preview features are not meant for production use; the roadmap still lists In development and a November CY2026 General Availability target. Learn describes workflows as the Copilot Studio automation experience powered by the Microsoft Copilot harness, and lists their action types as AI capabilities, human in the loop, built-in tools (looping and branching, data operations, date and time functions, child workflows) and connectors. It separates them from agent flows built in the classic experience.

The roadmap record shows the status as In development, with a target of November CY2026, release phase General Availability, the Worldwide (Standard Multi-Tenant) cloud and the Web platform. No preview date is given. These are Microsoft's targets, not commitments.

## Why it matters

A Code node puts custom logic inside a workflow that makers otherwise build from expressions and connectors. For a service owner, that raises two questions: what data a maker's Python can touch, and what each run costs. The preview Code node receives configured name/value inputs, supplied as literal values or dynamic content from earlier workflow steps, and every workflow action, including a deterministic Code-node step, consumes 0.13 Copilot Credits.

Makers choose to add Code (preview) as a step in the workflow designer, and no source says existing workflows change, so nothing forces a decision on the day. The sensible position is to review now: confirm your capacity and overage settings, and decide before makers ask who may use code in workflows and with which data.

## Risk assessment

**Data exposure**

- The roadmap says the node parses files such as PDF, CSV and XML, so it is aimed at document content passing through a workflow. The preview Code node receives configured name/value inputs, supplied as literal values or dynamic content from earlier workflow steps. In preview, Python runs in an isolated sandbox. The preview sandbox blocks network access, including sockets and DNS; calls to services must use connector actions in earlier or later steps.
- Learn's data policy page says data policies apply to Copilot Studio agents in the environments in a policy's scope. Whether they restrict what a Code node can do is not stated.

**Security & identity**

- Learn documents creating or selecting a connection when prompted, with a Connected to Run Python code message, but does not name the Python execution identity. Confirm this before makers put code in workflows that touch Microsoft 365 or line-of-business data.

**Autonomy & actions**

- Learn says workflows can be triggered on demand, on a schedule or by an event, so code in a published workflow can run without a person present.
- The roadmap says makers can generate the code with AI. Expect generated code to need human review before publishing; nothing documented enforces one.

**Change & support**

- Python logic is harder for colleagues who maintain expressions to read and support. Ask makers to record what each Code node does.
- Credits for each workflow appear in the **Credit usage (last 30 days)** column on the Workflows page, which lets you spot a workflow whose consumption changes after code is added.

## Cost and licensing

**Licence.** Learn's workflows FAQ says workflows use Copilot Studio capacity and do not need a separate Power Automate licence. No separate licence for the Code node is stated.

**Meter.** Workflows consume Copilot Studio capacity for each action they execute, and Learn's usage-based billing page says experiences powered by the Microsoft Copilot harness are billed in Copilot Credits. Every workflow action, including a deterministic Code-node step, consumes 0.13 Copilot Credits. Workflows can consume credits before publication: natural-language creation, testing and evaluation are billed, but manual canvas authoring, adding actions and configuring parameters are not.

**Limits.** When an environment has no Copilot Credits available, new workflow runs, including test runs, are blocked until credits are available; running workflows complete normally. Exhausting allocated prepaid credits does not by itself block runs when an enabled tenant-pool or pay-as-you-go overage source can supply credits. Pay-as-you-go billing is Learn's suggested way to avoid interruption. The environment allocation and overage settings are the first row in the controls table.

**Not yet published.** A distinct Copilot Credit rate for the Code node's AI code generation is not yet published. Microsoft states that building experiences with natural language and using LLMs under the Microsoft Copilot harness consume credits.

## Scope

The roadmap record lists Worldwide (Standard Multi-Tenant) as the cloud and Web as the platform, with release phase General Availability. It lists no other clouds.

The node is for makers building workflows in Copilot Studio. Learn describes workflows as a Microsoft Copilot harness experience, created from **Workflows** > **New workflow**. Whether the Code node also appears in classic workflows is not stated.

Capacity is managed per environment. Learn says allocating credits through the Power Platform API requires the Power Platform Administrator or Global Administrator role, or an equivalent role that can manage licensing and capacity.

## Governance guidance

### Before rollout

- Check how Copilot Credits are allocated to the environments where makers build workflows, and whether each environment may draw from tenant capacity or a pay-as-you-go plan once its allocation runs out (first row of the controls table).
- Ask the makers who build workflows which ones would use Python, and agree who approves code that handles files or business data.

### At rollout

- Tell makers that the Code node is documented in preview and that preview features are not meant for production use.

### After rollout

- Re-read the Code node's preview documentation for its identity, data and credit rate, and update the capacity settings accordingly.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Copilot Credit allocation and overage source for an environment's workflow capacity</strong><br><small>Environment</small><br><small class="controls__note">Not Code-node specific. Body: enforcementRules ruleType TenantPool. Role: Power Platform or Global Administrator. Overage: same path &gt; Capacity overages: Draw from the available capacity in my tenant / Bill to my pay-as-you-go billing plan</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Licensing › Products › Copilot Studio › Summary › Copilot Studio › Manage Copilot Credits › environment › Copilot Credits <a href="https://learn.microsoft.com/power-platform/admin/manage-copilot-studio-copilot-credits-capacity" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Power Platform API</strong><br><code>PUT https://api.powerplatform.com/licensing/allocationsV2?api-version=2024-10-01</code> <a href="https://learn.microsoft.com/power-platform/admin/programmability-tutorial-manage-copilot-credit-allocations" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Switch to turn the Code node off for an environment or tenant</strong><br><small>Environment</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The first row governs the credit capacity that workflows draw on, not the Code node itself. The second row records that Microsoft Learn describes no Code-node-specific setting at the time of writing (November 2026).

Learn's tutorial notes that if a published environment group rule governs **Draw from the available capacity in my tenant**, updates to an individual environment are rejected with the `TenantPoolLockedByPolicy` error, whether made in the admin centre or through the API. If no overage source is enabled, Learn says the environment can consume only its allocated prepaid credits.

Data policies are the general control over connectors in Copilot Studio. Learn's page says they apply to Copilot Studio agents in the environments in a policy's scope; its reach over a Code node is an open question.

## Open questions

- Will Microsoft provide an admin setting to turn the Code node off for an environment or the tenant? Watch the Power Platform admin center documentation and Message center.
- Is there a distinct credit rate for generating code with AI in the Code node? Watch the Learn billing rates and usage-based billing pages.
- Which identity does the Python execution use? Watch the Learn workflows pages.
- Do data policies restrict what the Code node can do? Watch Learn's data policies page for agents.

<!-- rationale
risk: Medium. Makers could run custom Python, including on parsed files, inside workflows, and Microsoft Learn documents no Code-node-specific admin setting at the time of writing (November 2026).
cost: Variable. Workflows consume Copilot Studio capacity (Copilot Credits) for each action they execute; every workflow action, including a deterministic Code-node step, consumes 0.13 Copilot Credits.
impact: Medium. Makers who build workflows notice it first; admins notice through credit consumption and any data-handling questions.
-->

<!-- verifier-findings (2026-12-28, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Autonomy & actions / absence: Nothing documented enforces human review of AI-generated workflow code before publishing. | Found: Maker approval: Every agent or workflow change made through natural language requires your approval before it's saved, whether you're creating a new artifact or updating an existing one. Review each proposed change before you approve it. | Fix: Remove '; nothing documented enforces one' and end the sentence after 'publishing'. Keep the human-review recommendation without denying the maker-approval safeguard documented at https://learn.microsoft.com/microsoft-copilot-studio/system-service-card-copilot-studio#safety-components-and-mitigations. | Source: https://learn.microsoft.com/microsoft-copilot-studio/system-service-card-copilot-studio#safety-components-and-mitigations
-->
