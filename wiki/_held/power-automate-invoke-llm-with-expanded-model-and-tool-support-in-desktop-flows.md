---
title: "Power Automate for desktop: Invoke LLM action with Foundry, OpenAI-compatible models and MCP tools"
slug: "power-automate-invoke-llm-with-expanded-model-and-tool-support-in-desktop-flows"
roadmapId: 582057
topic: "power-platform"
products: ["Power Automate"]
summary: "Desktop flow makers will be able to send prompts and files to a Microsoft Foundry or OpenAI-compatible model they choose and, with Foundry, let it call MCP tools. No admin switch is documented; check data policies before the preview."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop"]
targetDate: "March CY2027"
previewDate: "January CY2027"
risk: "high"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "unknown"
  notes: "Not yet published for this action. Microsoft's Premium RPA features page does not list it, and states that unattended desktop flow runs require the Power Automate Process plan. Charges for the model endpoint the maker configures are not documented."
audiences: ["power-platform-admin","security","maker","service-owner"]
tags: ["power-automate","desktop-flows","microsoft-foundry","mcp","data-policies","endpoint-filtering","work-iq","gcc","gcc-high","dod"]
sources:
  - title: "Power Automate: Invoke LLM with expanded model and tool support in desktop flows"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582057"
    kind: "roadmap"
  - title: "Power Automate for desktop - Build 2606"
    url: "https://learn.microsoft.com/power-platform/released-versions/power-automate-desktop/2606"
    kind: "learn"
  - title: "Data loss prevention (DLP) policy creation"
    url: "https://learn.microsoft.com/power-automate/prevent-data-loss"
    kind: "learn"
  - title: "Data loss prevention (DLP) policies"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/data-loss-prevention"
    kind: "learn"
  - title: "Manage data policies"
    url: "https://learn.microsoft.com/power-platform/admin/prevent-data-loss"
    kind: "learn"
  - title: "Connector endpoint filtering (preview)"
    url: "https://learn.microsoft.com/power-platform/admin/connector-endpoint-filtering"
    kind: "learn"
  - title: "Premium RPA features"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/premium-features"
    kind: "learn"
  - title: "Governance in Power Automate for desktop"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/governance"
    kind: "learn"
  - title: "Advanced connector policies"
    url: "https://learn.microsoft.com/power-platform/admin/advanced-connector-policies"
    kind: "learn"
  - title: "Manage AI experience access to Business Applications in Work IQ"
    url: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/manage-ai-experience-access"
    kind: "learn"
  - title: "Work IQ MCP tool reference"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/tool-reference"
    kind: "learn"
videos: []
related: ["mcp","work-iq","connectors"]
controls:
  - governs: "Tenant or environment switch for the Invoke LLM action"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin setting or registry entry for the action at the time of writing (December 2026)."
  - governs: "Which desktop flow modules flows in an environment may use (data policy)"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Security > Settings > Data and privacy > Data policy > + New Policy > Pre-built connectors"
      docs: "https://learn.microsoft.com/power-platform/admin/prevent-data-loss"
    api:
      kind: "powershell"
      call: "Add-ConnectorsToPolicy -Connectors <desktop flow module objects> -PolicyName <policy name> -Classification Blocked"
      docs: "https://learn.microsoft.com/power-automate/prevent-data-loss"
    note: "Microsoft's list of desktop flow modules in DLP names no Local LLM module at the time of writing; only explicitly classified modules are enforced."
  - governs: "Which model endpoints the action may send prompts and files to"
    scope: "environment"
    ui: null
    api: null
    note: "Connector endpoint filtering (preview) is listed only for HTTP-type connectors, SQL Server, Azure Blob Storage, SMTP, Browser Automation and UI Automation."
confidence: "medium"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2026-12-01T23:59:32"
changes:
  - date: "2026-12-02"
    note: "New briefing: the planned Invoke LLM expansion, the existing Invoke Local LLM action from Build 2606, and the data policy and MCP controls nearest to it."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 7 of 62 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-02"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 62
  confirmed: 55
  unconfirmed: 0
  contradicted: 7
  attempts: 1
  hash: "b33d17a3da80809a83c66f972638b507"
---

## What's changing

Microsoft plans to expand the **Invoke LLM** action in Power Automate for desktop so that a desktop flow can send a prompt, with files attached, to a large language model the organisation chooses, and use the reply in later steps. The roadmap item lists models available through Microsoft Foundry or compatible OpenAI API endpoints, hosted in the cloud, on-premises or locally on compatible devices. When Microsoft Foundry is used, the model can also use tools exposed through MCP (Model Context Protocol) servers available in Power Platform, including Work IQ, to retrieve information and interact with supported services.

Part of this already ships. Power Automate for desktop Build 2606 introduced an **Invoke Local LLM** action in a new **Local LLM** module, which sends prompts to model servers compatible with the OpenAI chat completions API, "specifically locally hosted models such as those served by Ollama". Its main inputs are the endpoint URL, model configuration, user prompt and optional file attachments, with system prompt, temperature, maximum tokens, response format, timeout and API key as advanced options. The roadmap calls the action Invoke LLM. Microsoft Learn does not yet describe the Foundry connection or tool calling, so what follows about those is the roadmap's description.

The roadmap item describes a maker-side capability: customers configure their preferred model provider, connection and model, and file processing and tool calling depend on the model and provider chosen. Microsoft Learn documents no admin setting for the action at the time of writing (December 2026). The roadmap's data-handling note says prompts and attached files are sent to the configured model endpoint, and that customers should ensure their deployment meets their organisation's security and data-handling requirements.

Status: In development. Microsoft targets preview in January CY2027 and general availability in March CY2027, in Worldwide, GCC, GCC High and DoD, on the Desktop platform.

## Why it matters

This makes a desktop flow a route for sending organisational content to a model endpoint that a maker picks. A desktop flow already reads files, screens and applications on the machine it runs on; with this action, what it reads can be placed in a prompt or attached as a file and sent to the endpoint the maker configured, which may be a Foundry deployment, another OpenAI-compatible service or a model on a local device. With Foundry, the roadmap adds tool calls through MCP servers, so the model can reach other services during the run, and the flow then acts on its reply.

Microsoft documents no admin control aimed at this action: there is no switch for it, its Local LLM module is not on the published list of desktop flow modules that data policies can classify, and connector endpoint filtering is listed only for other connectors. Expect governance to rest on deciding which model endpoints are sanctioned, telling makers before the January CY2027 preview target, and checking whether the data policy editor lists the module once the preview arrives.

## Risk assessment

**Data exposure**
- Prompts and attached files go to the configured model endpoint (roadmap), and in the existing Invoke Local LLM action the endpoint URL is an input the maker fills in. Data policies classify desktop flow modules as Business, Non-business or Blocked, but Microsoft's list of desktop flow modules available in DLP names no Local LLM module at the time of writing, and modules not explicitly classified are not enforced.
- Connector endpoint filtering, the data policy feature that restricts destinations, is in preview and is listed only for HTTP, HTTP with Microsoft Entra ID (AD), HTTP Webhook, SQL Server, Azure Blob Storage, SMTP, Browser Automation and UI Automation.

**Security & identity**
- The existing action takes an API key as an advanced option. How the expanded action authenticates to Foundry, and which identity tool calls run under, is not described. Work IQ MCP's tool reference says it uses Microsoft Entra authentication and the signed-in user's Microsoft 365 permissions; which account a desktop flow presents to it is an open question.

**Autonomy & actions**
- With Foundry, the roadmap says the model can use MCP tools to retrieve information and interact with supported services as part of its execution, and later flow steps act on the model's response. For Work IQ MCP, Microsoft states that a tenant policy layer evaluates each tool request and blocks mutation operations by default.

**Change & support**
- A model's reply can differ between runs, so flows that branch on it can behave differently on the same input; expect support calls about timeouts and unexpected response formats.
- Classifying the module later has a cost: a desktop flow that violates a data policy is marked as suspended and its run option disabled, so existing flows that use the action stop until makers remove it.

## Cost and licensing

**Licence.** Microsoft has not published licensing for the Invoke LLM action. The [Premium RPA features](https://learn.microsoft.com/power-automate/desktop-flows/premium-features) page lists what the Power Automate Premium licence adds for desktop flows, including triggering or scheduling desktop flow runs from cloud flows, and does not list this action. The same page states that unattended desktop flow executions require the Power Automate Process plan; that rule governs how a flow runs, whatever actions it contains.

**Meter.** No Power Platform meter for this action is documented at the time of writing. The roadmap says customers configure their own model provider, connection and model, so budget for whatever the chosen endpoint costs and confirm its billing with that provider.

**Indirect costs.** Admin time to agree sanctioned endpoints, classify the module in data policies once it is listed, and handle flows suspended by a policy change.

**Not yet published.** Whether the action is a premium RPA feature, and whether Power Automate charges anything for it.

## Scope

- **Who:** makers building desktop flows in Power Automate for desktop (roadmap).
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Platform:** Desktop.
- **Release phases:** Preview, targeted for January CY2027; General Availability, targeted for March CY2027.
- **Model providers:** models available through Microsoft Foundry or compatible OpenAI API endpoints; tool calling through MCP servers is described for Microsoft Foundry only (roadmap).
- **Prerequisites:** the minimum Power Automate for desktop version for the expanded action is not yet published. Data policy enforcement for desktop flows needs Power Automate for desktop 2.14.173.21294 or later.

## Governance guidance

### Before rollout
- Decide which model endpoints makers may use (Foundry deployments, other OpenAI-compatible services, local models) and publish that list to desktop flow makers before the January CY2027 preview target.
- Ask the owners of your Microsoft Foundry resources which deployments makers may connect to, since tool calling through MCP servers depends on Foundry.
- Check the data policies that cover environments where desktop flows run, and whether desktop flow modules are shown in the policy editor at all.

### At rollout
- Look for the Local LLM module, or a new module for the expanded action, in the data policy editor (Power Platform admin center > Security > Data and privacy > Data policy) and classify it explicitly; an unclassified module is not enforced.
- Test the preview in a non-production environment with a sanctioned endpoint and note what the action asks for: endpoint, connection, API key.
- Watch Message center for any notice about enabling the preview.

### After rollout
- Review desktop flows suspended after a data policy change, and agree with their owners whether to remove the action or move the flow.
- Recheck Microsoft's list of desktop flow modules in DLP and the connector endpoint filtering list for the LLM module.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant or environment switch for the Invoke LLM action</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin setting or registry entry for the action at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which desktop flow modules flows in an environment may use (data policy)</strong><br><small>Environment</small><br><small class="controls__note">Microsoft's list of desktop flow modules in DLP names no Local LLM module at the time of writing; only explicitly classified modules are enforced.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Security › Settings › Data and privacy › Data policy › + New Policy › Pre-built connectors <a href="https://learn.microsoft.com/power-platform/admin/prevent-data-loss" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-ConnectorsToPolicy -Connectors &lt;desktop flow module objects&gt; -PolicyName &lt;policy name&gt; -Classification Blocked</code> <a href="https://learn.microsoft.com/power-automate/prevent-data-loss" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which model endpoints the action may send prompts and files to</strong><br><small>Environment</small><br><small class="controls__note">Connector endpoint filtering (preview) is listed only for HTTP-type connectors, SQL Server, Azure Blob Storage, SMTP, Browser Automation and UI Automation.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Data policies are the nearest existing control, and they reach desktop flows module by module: only modules explicitly placed in Business, Non-business or Blocked are enforced, even when the default group is Blocked. Desktop flow modules appear in the policy editor only after the **Show desktop flow actions in DLP policies** tenant setting is turned on (Power Platform admin center > Settings > Tenant settings > Desktop flow actions in DLP); the page says it can't be changed once enabled, and gives a PowerShell script as the alternative.

For the tool side, two controls outside desktop flows are documented. [Advanced connector policies](https://learn.microsoft.com/power-platform/admin/advanced-connector-policies) can block an entire MCP server in Power Platform, and the Microsoft 365 admin center has an availability control for the whole [Work IQ MCP server](https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/manage-ai-experience-access) (Agents > Tools > Work IQ MCP > Block). Neither page names desktop flows or this action, so whether they stop tool calls made through it is an open question. See also [/concepts/mcp/](/concepts/mcp/) and [/concepts/work-iq/](/concepts/work-iq/).

## Open questions

- Will the expanded action appear as a module in data policies, under what name, and will it be listed in Microsoft's desktop flow modules in DLP? Watch the data loss prevention page for Power Automate.
- Will connector endpoint filtering, or another setting, let admins restrict which model endpoints the action may call?
- How does the action authenticate to Microsoft Foundry, and which identity do MCP tool calls, including Work IQ, run under in attended and unattended runs?
- Does the preview need an admin to enable it, and is the action a premium RPA feature or charged separately? Watch Message center and the Power Automate for desktop release notes.
- Do advanced connector policy blocks on MCP servers and Work IQ MCP tenant policies apply to tool calls made through this action?

<!-- rationale
risk: High. Makers choose the endpoint that prompts and attached files are sent to, Microsoft documents no admin switch for the action, and its Local LLM module is not on Microsoft's published list of desktop flow modules that data policies can classify.
cost: Low. The only cost Microsoft documents is admin time. Licensing for the action is not yet published, and Microsoft has not documented how calls to the configured model endpoint are charged.
impact: Medium. Makers who build desktop flows notice it; other people are affected only through the flows those makers build and run.
-->

<!-- verifier-findings (2026-12-02, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Change & support / behaviour: Existing flows affected by classifying the module stop until makers remove the action. | Found: To resolve a violation, go to the designer and delete or disable the actions causing this error. | Fix: Replace 'so existing flows that use the action stop until makers remove it' with 'so affected flows cannot run while they violate the policy; makers can delete or disable the actions causing the violation'. | Source: https://learn.microsoft.com/power-automate/desktop-flows/data-loss-prevention
- [contradicted, blocker] front matter: licensing.notes; rationale: cost / absence: Charges for calls to the model endpoint the maker configures are not documented. | Found: Billing typically uses separate meters for input and output tokens, and some models also have a meter for cached tokens. The billing unit and rate can vary by model, deployment type, and meter. | Fix: Replace the model-endpoint billing absence in licensing.notes and the cost rationale with: 'Foundry documents model billing, typically through input and output token meters; units and rates depend on the model and deployment. Confirm the selected endpoint's billing with its provider. No separate Invoke LLM action charge is documented.' Cite https://learn.microsoft.com/azure/foundry/concepts/billing-concepts. | Source: https://learn.microsoft.com/azure/foundry/concepts/billing-concepts
- [contradicted, blocker] front matter: cost; rationale: cost / consistency: Cost is low because the only documented cost is admin time. | Found: Microsoft Foundry bills you for the underlying Azure services and models that you use. How each charge accrues depends on its billing model, such as pay-as-you-go or provisioned throughput. | Fix: Set cost to 'variable'. Replace the cost rationale with: 'Variable. Calls to a configured Foundry deployment use its model billing, typically input and output token meters, with rates depending on the model and deployment. A separate Power Automate charge for this action is not yet published.' Cite https://learn.microsoft.com/azure/foundry/concepts/billing-concepts in Cost and licensing. | Source: https://learn.microsoft.com/azure/foundry/concepts/billing-concepts
- [contradicted, blocker] Governance controls: tool-side caveat; Open questions: final bullet / applicability: Whether advanced connector policy server blocks stop the planned action's MCP tool calls is unconfirmed because the documentation does not name desktop flows or this action. | Found: MCP servers are special connector endpoints that expose MCP-enabled APIs and tooling capabilities within Power Platform. Blocking the entire MCP server is supported. | Fix: Replace the advanced-connector-policy part of the caveat with: 'Advanced connector policies support blocking an entire MCP server in Power Platform; they do not provide granular control over individual MCP tools.' Remove the corresponding applicability question. The roadmap explicitly places the planned tools on MCP servers available in Power Platform. Do not equate the separate exclusion of desktop-flow virtual connectors with an exclusion of MCP servers. | Source: https://learn.microsoft.com/power-platform/admin/advanced-connector-policies
- [contradicted, blocker] Governance controls: tool-side caveat / applicability: Whether the Work IQ MCP availability block stops calls through this action is an open question because the page does not name desktop flows. | Found: The Work IQ MCP server has its own availability control for connected AI experiences and coding agents. This control applies to the entire Work IQ MCP server | Fix: Remove the Work IQ availability caveat and retain the documented reach: 'The Work IQ MCP availability control applies to the entire server, separate from Copilot audience settings or App Access.' The unknown desktop-flow authentication identity can remain an open question. | Source: https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/manage-ai-experience-access
- [contradicted, blocker] Open questions: final bullet / applicability: Whether Work IQ MCP tenant policies apply to tool calls through this action remains undocumented. | Found: Tenant-level control applies across the tenant. Per-user, per-app, per-agent, or scenario-specific policy templates aren't part of the initial policy control surface. | Fix: Remove the Work IQ tenant-policy applicability question. If replacing it, say: 'Work IQ MCP policy adds a tenant-wide request-time governance layer; the identity presented by this desktop action remains undocumented.' Cite https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/policy-governance-mcp. | Source: https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/policy-governance-mcp
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Security & identity / behaviour: Work IQ MCP uses the signed-in user's Microsoft 365 permissions. | Found: Work IQ MCP uses Microsoft Entra authentication and the signed-in user's Microsoft 365 permissions when its tools access Microsoft Graph resource paths. | Fix: Add the source's qualification to this sentence: 'when its tools access Microsoft Graph resource paths'. The reference also describes connected enterprise sources. | Source: https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/tool-reference
- [supported, minor] Risk assessment: Change & support / behaviour: A model's reply can differ between runs on the same input. | Found: You might get a slightly different completion each time you call the API, even if your prompt stays the same. You can control this behavior with the Temperature setting. | Fix: Cite https://learn.microsoft.com/azure/ai-foundry/openai/how-to/completions for the factual premise about model-output variability; retain the resulting support-risk discussion as analysis. | Source: https://learn.microsoft.com/azure/ai-foundry/openai/how-to/completions
- [supported, minor] front matter: licensing.model; licensing.notes; Cost and licensing; rationale: cost / licensing: Action-specific licensing is unpublished and the licensing model is unknown. | Found: The Power Automate Free license includes creating and running cloud flows (without sharing), as well as authoring and running desktop flows locally (attended). Connector usage is limited to standard connectors only. | Fix: Set licensing.model to 'included' under the standard's product-level entitlement rule, and cite https://learn.microsoft.com/power-platform/admin/power-automate-licensing/types. Say: 'Power Automate Free includes local attended desktop flows with standard connectors only; Power Automate Premium includes attended desktop automation. Microsoft has not published an Invoke LLM-specific entitlement.' Searches for '"Power Automate" "Invoke LLM" licensing pricing meter' and the action release notes found no action-specific licence. | Source: https://learn.microsoft.com/power-platform/admin/power-automate-licensing/types
- [supported, minor] front matter: licensing.notes; Cost and licensing: Licence / licensing: The Premium RPA features page states that unattended desktop executions require the Power Automate Process plan. | Found: Unattended desktop flow executions require the Power Automate Process plan (previously named Power Automate per flow). | Fix: Keep the attribution to the Premium RPA page, but replace 'that rule governs how a flow runs, whatever actions it contains' with: 'Microsoft also documents pay-as-you-go as an alternative for unattended desktop flows.' Cite https://learn.microsoft.com/power-platform/admin/power-automate-licensing/types, which says to subscribe to Process licences 'or enable pay-as-you-go', and https://learn.microsoft.com/power-platform/admin/pay-as-you-go-meters, which documents per-run unattended billing. | Source: https://learn.microsoft.com/power-automate/desktop-flows/premium-features
- [supported, minor] controls[1].ui / admin-path: The Power Platform admin center route is Security > Settings > Data and privacy > Data policy > + New Policy > Pre-built connectors. | Found: In the Security pane, under Settings, select Data and privacy. In the Data protection and privacy screen, select the Data policy section. Select + New Policy. | Fix: The labels and order are correct, but the path stops on the connector-assignment page. Extend it to 'Security > Settings > Data and privacy > Data policy > + New Policy > Pre-built connectors > connectors > Move to Business', the classification operation the cited walkthrough explicitly demonstrates. Keep policy grouping choices explained by the row's note rather than treating arrival at the page as a change. | Source: https://learn.microsoft.com/power-platform/admin/prevent-data-loss
- [supported, minor] Governance guidance: At rollout / admin-path: The prose gives Power Platform admin center > Security > Data and privacy > Data policy as the data-policy editor route. | Found: Select Security in the navigation pane. In the Security pane, under Settings, select Data and privacy. In the Data protection and privacy screen, select the Data policy section. | Fix: Use 'Power Platform admin center > Security > Settings > Data and privacy > Data policy'. Settings is the documented heading, not an additional selectable page; the printed route is otherwise correct. | Source: https://learn.microsoft.com/power-platform/admin/prevent-data-loss
- [supported, minor] Governance controls: desktop-flow action groups paragraph / admin-path: The tenant-setting route is Power Platform admin center > Settings > Tenant settings > Desktop flow actions in DLP. | Found: On the Tenant settings page, select Desktop flow actions in DLP. Turn on Show desktop flow actions in DLP policies, and then select Save. | Fix: Complete the route to the toggle: 'Power Platform admin center > Settings > Tenant settings > Desktop flow actions in DLP > Show desktop flow actions in DLP policies'. | Source: https://learn.microsoft.com/power-automate/prevent-data-loss
- [contradicted, minor] Governance guidance: Before rollout; Governance controls table / consistency: The checklist asks readers to check desktop-action visibility, but the controls table has no row for its documented tenant setting. | Found: Check the data policies that cover environments where desktop flows run, and whether desktop flow modules are shown in the policy editor at all. | Fix: The checklist's desktop-action visibility check has no corresponding control row. Without adding rows, remove ', and whether desktop flow modules are shown in the policy editor at all' from the Before rollout bullet; retain the separately documented explanation in Governance controls.
- [supported, minor] Why it matters: first paragraph / behaviour: Desktop flows can read files on the machine. | Found: You can use the file actions to manage files, retrieve their properties, read and write data, and convert them to other types. | Fix: Cite https://learn.microsoft.com/power-automate/desktop-flows/actions-reference/file for the existing ability to read files. | Source: https://learn.microsoft.com/power-automate/desktop-flows/actions-reference/file
- [supported, minor] Why it matters: first paragraph / behaviour: Desktop flows can extract data from application windows and their UI components. | Found: To extract a piece of data from an application window, such as its title, location, or size, use the Get details of window action. | Fix: Cite https://learn.microsoft.com/power-automate/desktop-flows/desktop-automation for the existing ability to extract application-window and UI-element data. | Source: https://learn.microsoft.com/power-automate/desktop-flows/desktop-automation
-->
