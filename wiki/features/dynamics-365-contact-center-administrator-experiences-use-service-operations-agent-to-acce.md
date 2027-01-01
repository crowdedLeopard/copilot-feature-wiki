---
title: "Dynamics 365 Contact Center: Service Operations Agent for conversational admin setup"
slug: "dynamics-365-contact-center-administrator-experiences-use-service-operations-agent-to-acce"
roadmapId: 577808
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)","Dynamics 365 Contact Center"]
summary: "Launched: Service Operations Agent lets Contact Center admins set up channels, queues and routing by chat. It needs a pay-as-you-go plan and can change users and roles, so admins should decide who runs it."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "July CY2026"
previewDate: "April CY2026"
risk: "medium"
cost: "variable"
impact: "low"
defaultState: "on"
action: "review"
licensing:
  model: "consumption"
  notes: "The Learn page names a Power Platform pay-as-you-go plan, charged to an Azure subscription when the agent runs, and lists no licence among its prerequisites. A rate or credit count specific to the Conversational Setup experience is not yet published."
audiences: ["service-owner","power-platform-admin","finops","security"]
tags: ["contact-center","dynamics-365","agents","admin-controls","unified-routing","pay-as-you-go","dataverse","mcp","human-in-the-loop","security-roles"]
sources:
  - title: "Microsoft 365 Roadmap 577808"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=577808"
    kind: "roadmap"
  - title: "Use Service Operations Agent"
    url: "https://learn.microsoft.com/dynamics365/contact-center/administer/use-service-operations-agent"
    kind: "learn"
  - title: "Use industry templates to set up a contact center (preview)"
    url: "https://learn.microsoft.com/dynamics365/contact-center/administer/use-industry-templates"
    kind: "learn"
  - title: "Responsible AI FAQ for Service Operations Agent"
    url: "https://learn.microsoft.com/dynamics365/contact-center/implement/service-operations-agent-rai-faq"
    kind: "learn"
  - title: "Contact center agents in Dynamics 365 Contact Center"
    url: "https://learn.microsoft.com/dynamics365/contact-center/administer/overview-contact-center-agents"
    kind: "learn"
  - title: "Manage consumption-based billing and capacity"
    url: "https://learn.microsoft.com/dynamics365/customer-service/administer/setup-pay-as-you-go"
    kind: "learn"
  - title: "Set up pay-as-you-go"
    url: "https://learn.microsoft.com/power-platform/admin/pay-as-you-go-set-up"
    kind: "learn"
  - title: "pac licensing"
    url: "https://learn.microsoft.com/power-platform/developer/cli/reference/licensing"
    kind: "learn"
  - title: "Security roles and privileges for Dataverse"
    url: "https://learn.microsoft.com/power-platform/admin/security-roles-privileges"
    kind: "learn"
  - title: "Azure Monitor Logs cost calculations and options"
    url: "https://learn.microsoft.com/azure/azure-monitor/logs/cost-logs"
    kind: "learn"
videos: []
related: ["dynamics-365-contact-center-unified-routing-orchestrate-conversation-distribution-with-nat","mcp","security-roles","dynamics-365-customer-service-manage-intraday-operations-with-ai-agent"]
controls:
  - governs: "Whether the environment is on a pay-as-you-go plan that the agent's usage is billed to"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Licensing > Pay-as-you-go plans > New billing plan > Azure subscription > Select environments > environment"
      docs: "https://learn.microsoft.com/power-platform/admin/pay-as-you-go-set-up"
    api:
      kind: "pac-cli"
      call: "pac licensing add-billing-policy-environment --billing-policy-id <billing policy ID> --environment-ids <JSON array of environment IDs>"
      docs: "https://learn.microsoft.com/power-platform/developer/cli/reference/licensing"
    note: "Before Select environments: name, Azure subscription, resource group, Power Platform products, Next; then region and environment. The pac command is Preview and links an existing billing policy; it does not create one."
  - governs: "Tenant or environment switch to turn Service Operations Agent off"
    scope: "other"
    ui: null
    api: null
    note: "Not yet documented. The documented gate is the Omnichannel administrator role plus the connection and billing prerequisites."
confidence: "high"
created: "2026-11-19"
updated: "2026-11-20"
roadmapModified: "2026-10-22T23:45:32"
changes:
  - date: "2026-11-19"
    note: "First briefing: documents the Launched Service Operations Agent, its roles, pay-as-you-go billing prerequisite and the absence of a documented off switch."
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 73 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-19"
    note: "Corrected: prepaid capacity and pay-as-you-go can both be used on the environment; billing path extended; Application Insights and security role sources added."
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 86 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-20"
    note: "Corrected the cost statements: a credit rate for Conversational Setup is not yet published, and the figure Microsoft gives is for the separate preview industry-template setup; added wizard and MCP connection path details."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 79 statements not yet confirmed"
  - date: "2026-11-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 74 statements not yet confirmed"
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 84 statements not yet confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 92 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 98 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 93 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 93
  confirmed: 92
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "05654e25a7eabeaefbdd5cf6014c51ca"
---

## What's changing

Service Operations Agent is an AI agent in Dynamics 365 Contact Center that helps administrators configure, validate and troubleshoot the contact center by typing requests in plain language in the Copilot Service admin center. Microsoft Learn describes it as supporting conversational setup of Dataverse tables such as queues and workstreams.

The Learn page lists what it can do: help set up channels and workstreams; sync phone numbers with Azure Communication Services and Teams; create queues with an out-of-the-box assignment method; add users to queues; create skills and operating hours; manage capacity profiles; create workstreams and route-to-queue rules; and answer questions about the environment, with diagnostics for supported channels. It is available in English only. Rules without conditions are supported, but adding or editing conditions, classification rulesets, assignment rules, overflow rules and percentage-based or multi-queue distribution are not supported through its tools and must be configured manually in the Copilot Service admin center.

To use it, an administrator selects **Launch** in the **Conversational Setup** tile and allows a Dataverse connection through the MCP (Model Context Protocol) server. The roadmap item states the feature is Launched, with a preview date of April CY2026 and a target date of July CY2026, in the General Availability and Preview release phases, for Worldwide (Standard Multi-Tenant) on the web. The roadmap text says it is "Enabled for admins/makers/marketers automatically".

## Why it matters

For a service owner this changes who can alter routing configuration and how quickly. A prompt such as "create a queue and set its assignment method" now changes live configuration without the administrator opening each setup page, and the same agent has documented tools to update users, assign or remove security roles and deactivate accounts. Decide deliberately who holds the Omnichannel administrator role and the System Administrator role, because those roles are the documented gate.

It also introduces a meter. The Learn page requires a pay-as-you-go plan that charges an Azure subscription when the agent runs, so finance owners should expect usage to appear on the Azure bill of the Power Platform account resource rather than in a licence count. If nobody acts, the roadmap says the agent is enabled automatically for admins, but the documented prerequisites mean it does nothing useful until an administrator launches it, allows the connection and has billing in place.

## Risk assessment

**Data exposure**

- The agent needs a Dataverse connection through the MCP server, which the Learn page says "enables the agent to access and manage your environment". It can also answer questions about the environment, so prompts and answers can include configuration data such as queue members' names and email addresses (the ListUsers tool returns them). Microsoft Learn does not state where that processing happens at the time of writing (November 2026).

**Security & identity**

- The Manage users tools can update user details, deactivate an account, and grant or remove a security role. Treat the Omnichannel administrator role (needed to use the agent) and the System Administrator role (needed to manage the connections) as high-trust assignments; see [Dataverse security roles](/concepts/security-roles/).
- The account the MCP connection runs under, and how changes it makes are recorded, are not described on the Learn pages. Confirm both before relying on audit evidence for changes made by chat.

**Autonomy & actions**

- Microsoft describes the experience as keeping a human in the loop, and its responsible AI FAQ says the agent can present draft actions for administrator review and confirmation and is not designed to operate as an autonomous system. The same FAQ says multistep setup and troubleshooting showed more variability in testing and may need clarification, so review each proposed change before accepting it.

**Change & support**

- Ambiguous prompts can produce incomplete or incorrect results, per the FAQ. Name the channel, workstream and queue in each prompt; the page notes the workstream and queue must be for the same channel.
- Supported routing is narrower than the admin pages: rules with conditions, classification and overflow rulesets are manual only, so a configuration built by chat may be incomplete until finished by hand.

## Cost and licensing

Besides the two roles, the Learn page lists a Power Platform pay-as-you-go plan and, for troubleshooting during setup, Application Insights configured and connected to Dynamics 365 Contact Center. It names no licence among its prerequisites ([Use Service Operations Agent](https://learn.microsoft.com/dynamics365/contact-center/administer/use-service-operations-agent)).

The meter is the pay-as-you-go plan: the page says it "requires the use of an Azure subscription that the system charges when the agent runs". Microsoft's consumption-billing page says pay-as-you-go is set up by linking an Azure subscription to a Power Platform environment, and that for pay-as-you-go you view usage and adjust budgets in Microsoft Cost Management in the Azure portal ([Manage consumption-based billing and capacity](https://learn.microsoft.com/dynamics365/customer-service/administer/setup-pay-as-you-go)). Pay-as-you-go is available for production and sandbox environments ([Set up pay-as-you-go](https://learn.microsoft.com/power-platform/admin/pay-as-you-go-set-up)).

Indirect costs are Azure and Application Insights charges for the connected resources ([Azure Monitor Logs cost calculations and options](https://learn.microsoft.com/azure/azure-monitor/logs/cost-logs#application-insights-billing)), and administrator time to review what the agent proposes. Not yet published: a rate or credit count specific to the Conversational Setup experience. The Dynamics 365 consumption-billing guidance linked from the agent prerequisites supports prepaid capacity and pay-as-you-go on the same environment, with prepaid capacity consumed first ([Manage consumption-based billing and capacity](https://learn.microsoft.com/dynamics365/customer-service/administer/setup-pay-as-you-go)).

## Scope

**Who and where.** The page applies to Dynamics 365 Contact Center only and is used by administrators; it needs the Omnichannel administrator role to access the agent and the System Administrator role to manage the Power Apps and MCP connections. The roadmap record lists Worldwide (Standard Multi-Tenant) and the web platform; it lists no US Government clouds, which is a record fact, not a statement that they are excluded.

**Rollout.** The roadmap record gives status Launched, with release phases General Availability and Preview. The Learn page does not mark the feature as preview. The agent appears in the **Contact Center Agents** page of the Copilot Service admin center alongside the Customer Assist Agent and Quality Assurance Agent.

**Prerequisites.** A pay-as-you-go plan linked to the environment, Application Insights connected for troubleshooting, and English-language prompts. The first launch asks you to connect to Dataverse through the MCP server and select **Allow once**.

## Governance guidance

### Before rollout

- Identify who holds the Omnichannel administrator and System Administrator roles in each Contact Center environment, and remove either from people who do not need to run setup by chat.
- Set up a pay-as-you-go billing plan for the environment and name the Azure owner who will watch the charges (see the billing row below).
- Connect Application Insights to Dynamics 365 Contact Center if you want the agent to troubleshoot issues during setup.
- Agree which setup tasks stay manual, using the Learn list of unsupported items: conditions in rules, classification, assignment and overflow rulesets.

### At rollout

- Launch **Conversational Setup** first in a non-production environment and check the connection card before allowing it with **Allow once**.
- Write prompts that name the channel, workstream and queue, as the Learn page advises, and review each draft action before confirming.
- Hold off on prompts that change users, roles or accounts until you have confirmed how those changes are recorded.

### After rollout

- Verify each change in the Copilot Service admin center, as Microsoft's responsible AI FAQ recommends for production.
- Review usage and budgets in Microsoft Cost Management in the Azure portal for the Power Platform account resource behind the billing plan.
- Recheck the role holders and the connection when the agent fails to retrieve information; the Learn page gives the steps to refresh the **D365 Contact Center MCP Connection** in Power Apps.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the environment is on a pay-as-you-go plan that the agent's usage is billed to</strong><br><small>Environment</small><br><small class="controls__note">Before Select environments: name, Azure subscription, resource group, Power Platform products, Next; then region and environment. The pac command is Preview and links an existing billing policy; it does not create one.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Licensing › Pay-as-you-go plans › New billing plan › Azure subscription › Select environments › environment <a href="https://learn.microsoft.com/power-platform/admin/pay-as-you-go-set-up" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Power Platform CLI</strong><br><code>pac licensing add-billing-policy-environment --billing-policy-id &lt;billing policy ID&gt; --environment-ids &lt;JSON array of environment IDs&gt;</code> <a href="https://learn.microsoft.com/power-platform/developer/cli/reference/licensing" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant or environment switch to turn Service Operations Agent off</strong><br><small class="controls__note">Not yet documented. The documented gate is the Omnichannel administrator role plus the connection and billing prerequisites.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no switch that turns Service Operations Agent off, so access rests on who holds the Omnichannel administrator role and on whether billing is set up. Role assignment follows the usual Dataverse security role rules; see [Dataverse security roles](/concepts/security-roles/) and Microsoft's [Security roles and privileges for Dataverse](https://learn.microsoft.com/power-platform/admin/security-roles-privileges).

The MCP connection is managed in Power Apps: select the correct environment in the upper-right corner, then **Connections** > **D365 Contact Center MCP Connection**. The Learn page describes deleting and recreating it to refresh it, and requires the System Administrator role to manage it. The page does not present this as a way to block the agent, so do not rely on it as one. Removing the environment from the billing plan stops pay-as-you-go billing for the environment; the consumption-billing page does not say what that does to the agent.

The billing row is preview-labelled in the CLI reference. Environment admins, Power Platform admins, Global admins and Dynamics 365 admins can create billing plans, with the scope limits in the Learn role table.

## Open questions

- Is there a tenant or environment setting to turn Service Operations Agent off, other than withholding the Omnichannel administrator role? Watch the Use Service Operations Agent page.
- Which account do the agent's changes run under, and where are changes made by chat recorded (for example in Dataverse auditing)? Neither page says.
- What does a Conversational Setup run cost? A rate or credit count specific to that experience is not yet published.
- Where is the prompt and configuration context processed and stored, and does the English-only limit change for other languages?
- Does the Quality Assurance Agent or Customer Assist Agent share this meter or these prerequisites? Not stated on the Service Operations Agent page.

<!-- rationale
risk: Medium. The agent works through a Dataverse connection that lets it manage the environment, and its documented tools include assigning security roles and disabling users, with a human in the loop.
cost: Variable. The Learn page says a Power Platform pay-as-you-go plan charges an Azure subscription when the agent runs; no rate or credit count specific to Conversational Setup is published.
impact: Low. Only administrators with the Omnichannel administrator role use it, and it changes setup work rather than anything agents or customers see directly.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters / behaviour: Conversational setup can change configuration without administrators opening each separate setup page. | Found: Create and update configuration artifacts without navigating multiple pages | Fix: Add https://learn.microsoft.com/dynamics365/contact-center/administer/overview-service-operations-agent to sources with the title 'Overview of Service Operations Agent in Dynamics 365 Contact Center'. | Source: https://learn.microsoft.com/dynamics365/contact-center/administer/overview-service-operations-agent
- [contradicted, minor] Governance guidance; Governance controls / consistency: The checklist's controls are all represented in the governance controls table. | Found: Checklist: Identify who holds the Omnichannel administrator and System Administrator roles; Connect Application Insights; Review usage and budgets; Recheck the role holders and the connection. Table: billing-plan membership and an undocumented off switch only. | Fix: Add after the table: 'The checklist also covers role assignments, the Application Insights connection, the MCP connection and Microsoft Cost Management budgets; those controls are not represented in this table.' Do not add rows in this correction.
-->
