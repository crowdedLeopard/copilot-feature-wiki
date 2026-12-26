---
kind: "concept"
title: "A2A (Agent2Agent protocol): how agents hand tasks to other agents, and where you can stop them"
slug: "a2a"
summary: "A2A is an open protocol for sending tasks between agents. Administrators meet it in Work IQ, Copilot Studio and Microsoft 365 connected agents, and use consent, spending policies and the agent registry to govern it."
created: "2026-11-24"
updated: "2026-11-24"
version: 3
tags: ["a2a","work-iq","copilot-studio","agent-365","declarative-agents","copilot-credits","spending-policies","agent-registry","mcp"]
covers: []
sources:
  - title: "Connect an agent available over the Agent2Agent (A2A) protocol"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/add-agent-agent-to-agent"
    kind: "learn"
  - title: "Work IQ Agent-to-Agent (A2A) overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/a2a/overview"
    kind: "learn"
  - title: "Work IQ API permissions reference"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/permissions"
    kind: "learn"
  - title: "Enable your tenant for Work IQ"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/enable-work-iq"
    kind: "learn"
  - title: "Work IQ API overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/api-overview"
    kind: "learn"
  - title: "Work IQ MCP overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/overview"
    kind: "learn"
  - title: "Manage connected agents in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/manage-connected-agents"
    kind: "learn"
  - title: "Manage connected agents in the Microsoft 365 admin center (Sales)"
    url: "https://learn.microsoft.com/microsoft-sales-copilot/manage-connected-agents"
    kind: "learn"
  - title: "Connect to other agents from a declarative agent"
    url: "https://learn.microsoft.com/plugins/declarative-agent-connected-agent"
    kind: "learn"
  - title: "Agent Registration API overview (preview)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/agent-registration/overview"
    kind: "learn"
  - title: "Create agentRegistration"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/agent-registration/agentregistration-create"
    kind: "learn"
  - title: "Connect agents to Microsoft 365 with Work IQ (preview)"
    url: "https://learn.microsoft.com/azure/foundry/agents/how-to/tools/work-iq"
    kind: "learn"
  - title: "Managing AI experiences enabled by usage-based billing"
    url: "https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits"
    kind: "learn"
  - title: "Usage-Based Billing and Cost Management for Copilot Credits"
    url: "https://learn.microsoft.com/copilot/plan/usage-based-billing-overview-copilot-credits"
    kind: "learn"
  - title: "Plan Licensing and Cost for Microsoft 365 Copilot Extensibility"
    url: "https://learn.microsoft.com/plugins/cost-considerations"
    kind: "learn"
  - title: "Update spendingPolicy"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    kind: "learn"
  - title: "Grant tenant-wide admin consent to an application"
    url: "https://learn.microsoft.com/entra/identity/enterprise-apps/grant-admin-consent"
    kind: "learn"
  - title: "az ad app permission"
    url: "https://learn.microsoft.com/cli/azure/ad/app/permission"
    kind: "learn"
  - title: "Understand agent details in Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-details"
    kind: "learn"
  - title: "Governance and lifecycle actions for agents available in Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions"
    kind: "learn"
  - title: "Manage plugins, skills, and MCP servers in Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers"
    kind: "learn"
  - title: "copilotPackage: block"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    kind: "learn"
  - title: "Configure data policies for agents"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/admin-data-loss-prevention"
    kind: "learn"
  - title: "Data policies for custom connectors"
    url: "https://learn.microsoft.com/power-platform/admin/dlp-custom-connector-parity"
    kind: "learn"
related: ["work-iq","agent-registry","mcp","spending-policies","copilot-credits","declarative-agents","m365-copilot-use-agent-365-agents-within-m365-copilot-chat-and-declarative-agents","work-iq-a2a-and-mcp-long-running-tasks"]
controls:
  - governs: "Whether Work IQ, and so its A2A endpoint, is enabled in the tenant"
    scope: "tenant"
    ui: null
    api:
      kind: "graph"
      call: "POST /v1.0/servicePrincipals"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/enable-work-iq"
    note: "Global Administrator, one-time. The request body sets appId. Learn's steps run in Graph Explorer, not an admin centre screen."
  - governs: "Which apps may call Work IQ agents on a user's behalf (admin consent for WorkIQAgent.Ask)"
    scope: "app"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Enterprise apps > All applications > application > Security > Permissions > Grant admin consent"
      docs: "https://learn.microsoft.com/entra/identity/enterprise-apps/grant-admin-consent"
    api:
      kind: "azure-cli"
      call: "az ad app permission admin-consent --id <app-id>"
      docs: "https://learn.microsoft.com/cli/azure/ad/app/permission"
    note: "At least Cloud Application Administrator in the portal; the CLI page says to sign in as a global administrator."
  - governs: "Monthly policy limit and per-user limit for Copilot Credits spent on Work IQ API"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost Management > Configuration > spending policy > Spending limits"
      docs: "https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits"
    api:
      kind: "graph"
      call: "PATCH /beta/copilot/costManagement/spendingPolicies/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    note: "Beta. The request body sets periodLimit and perUserLimit; the If-Match header is required."
  - governs: "Whether a Copilot package is blocked for the organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > Tools > Plugins > plugin > Block"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers"
    api:
      kind: "graph"
      call: "POST /beta/copilot/admin/catalog/packages/{id}/block"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    note: "Beta; the API needs a Microsoft Agent 365 licence. Blocking does not necessarily revoke connected-service permissions or credentials."
  - governs: "Which agents Researcher and Sales can invoke as connected agents"
    scope: "agent"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > All agents > Researcher > Connected Agents > + Connect agents"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/manage-connected-agents"
    api: null
    note: "Same steps for Sales, which accepts only declarative agents. Developer-configured connections cannot be removed per Manage connected agents; agent details says removal may depend on how the maker connected them."
  - governs: "Registration of an external agent and its agent card for Microsoft 365 Copilot"
    scope: "tenant"
    ui: null
    api:
      kind: "graph"
      call: "POST /beta/copilot/agentRegistrations"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/agent-registration/agentregistration-create"
    note: "Beta; delegated or application permission AgentRegistration.ReadWrite.All. The request body carries the agent card in agentCard."
  - governs: "Whether a Copilot Studio agent delegates to an external A2A agent, and how it authenticates"
    scope: "maker"
    ui:
      surface: "Copilot Studio (maker)"
      path: "agent > Agents > Add agent > A2A agent"
      docs: "https://learn.microsoft.com/microsoft-copilot-studio/add-agent-agent-to-agent"
    api: null
    note: "For agents using the standard harness. Maker-side. Authentication choices are None, API key and OAuth 2.0; a connection is then selected or created."
confidence: "medium"
dependents: 8
changes:
  - date: "2026-11-24"
    note: "New concept page covering A2A in Work IQ, Copilot Studio and Microsoft 365 connected agents."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 88 statements contradicted, 3 unconfirmed; taken offline until corrected"
  - date: "2026-11-24"
    note: "Corrected after the independent check: block control reworded to Copilot packages, blocking caveat narrowed, data-policy questions replaced with what Learn documents, and minor wording fixes."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 103 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-24"
    note: "Corrected after the independent check: package blocking now points to Agents > Tools > Plugins, an unsupported claim about unauthenticated endpoints is removed, and the connected-agent, Work IQ enablement and spending-policy statements are qualified and sourced."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 106 statements not yet confirmed"
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 111 statements not yet confirmed"
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 108 statements not yet confirmed"
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 110 statements not yet confirmed"
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 104 statements not yet confirmed"
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 107 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 106 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 105 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 106 statements not yet confirmed"
verification:
  status: "verified-with-gaps"
  date: "2026-12-26"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 106
  confirmed: 106
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "4f73032f8f67044d388a5b0afe6c2877"
---

## What it is

The Agent2Agent (A2A) protocol is an open standard for communication and collaboration between agents. It lets one agent send a task to another agent, with structured metadata, and receive a response in a predictable format, so the second agent is delegated to rather than called as a plain API.

Microsoft documents A2A in four places. In each, the first question is which side of the connection is yours.

| Where | Direction | What Learn documents |
| --- | --- | --- |
| Work IQ | Your app or agent calls Work IQ | Work IQ hosts Agent Cards and accepts A2A messages under Microsoft Entra ID delegated authentication |
| Copilot Studio | Your agent calls an external A2A agent | **Add agent** > **A2A agent**, an endpoint URL and a choice of authentication |
| Microsoft 365 connected agents | A primary agent calls a declarative or A2A agent | Admin-added and developer-configured connections |
| Foundry (preview) | A Foundry agent calls Work IQ | Foundry forwards the query to Work IQ as a peer agent |

### Work IQ as an A2A agent
Work IQ supports A2A versions 1.0 and 0.3, chosen by the `A2A-Version` request header; if the header is omitted it uses 0.3. It supports SendMessage and SendStreamingMessage for conversations, and GetTask, CancelTask and SubscribeToTask for managing tasks. Work IQ itself is explained in [Work IQ](/concepts/work-iq/).

### Copilot Studio and connected agents
In Copilot Studio, A2A connections use the custom connector infrastructure. A typical A2A message payload includes a `contextId`, message IDs, locale information and the full chat history, not just the latest user utterance.

In Microsoft 365, primary agents can connect to declarative agents and to agents available over A2A. An external A2A agent must be registered in the Microsoft Agent 365 agent registry with an agent card. [Manage connected agents](https://learn.microsoft.com/microsoft-agent-365/admin/manage-connected-agents) states that an agent can connect to up to 10 other agents; [Understand agent details](https://learn.microsoft.com/microsoft-agent-365/admin/agent-details) describes the limit as excluding agents added by the maker. See [Agent registry](/concepts/agent-registry/) and [Declarative agents](/concepts/declarative-agents/).

## Why it matters

A2A is a route between agents, so what it exposes depends on the side you are on. Inbound, another party's app or agent reaches Microsoft 365 data through Work IQ: the permissions reference requires an administrator to enable Work IQ, while the MCP overview also says the service principal is created automatically on first use, and an administrator must consent to a permission. The `WorkIQAgent.Ask` permission includes read and write access scoped to the signed-in user. Outbound, your agent sends conversation content to an agent that may sit outside your tenant.

That gives administrators three decisions: whether an agent may call in, which external agents may be connected, and who pays for Work IQ calls. Microsoft has not documented a default for every one of these, so confirm each in your tenant rather than assuming it is closed.

## Cost and licensing

The protocol itself has no price on the pages read for this page; cost arises in the service that hosts the agent. For Work IQ, Microsoft states that you pay for use of the Work IQ API through a usage-based model that uses Copilot Credits. Work IQ setup lists a usage-based billing plan in Copilot Studio, with an Azure subscription and resource group assigned, as a prerequisite. Rates and meters are on [Copilot Credits](/concepts/copilot-credits/); spending limits are on [Spending policies](/concepts/spending-policies/).

The Copilot Studio page for adding an A2A agent names no licence or meter. The Package Management API used to block an agent requires a Microsoft Agent 365 licence.

## Risks and limits

- **Full chat history leaves with the task.** Copilot Studio sends the whole conversation to an A2A agent. A maker who connects an external agent shares more than the latest question.
- **Authentication can be None.** Copilot Studio offers None, API key and OAuth 2.0. Microsoft says to use proper authentication for production.
- **Responsibility sits with you.** Microsoft states that when you connect to agents outside Copilot Studio you are responsible for their use, including data flows and permissions.
- **External connected agents can receive context.** The primary agent decides what context to include in the prompt it sends to an external connected agent.
- **Work IQ consent is broad.** `WorkIQAgent.Ask` allows read and write access to Microsoft 365 resources reachable by Work IQ agents, scoped to the signed-in user. Application-only authentication is not supported, so calls always act as a user.
- **Foundry routes beyond its own boundary.** Request data can be processed outside the Azure compliance boundary when a Foundry agent calls Work IQ.
- **Blocking is not revocation.** Blocking an agent does not necessarily revoke connected-service permissions or credentials.
- **Spend limits stop access.** When a user hits a policy limit, they lose access to the covered agents and services until credits reset on the first of the month.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Work IQ, and so its A2A endpoint, is enabled in the tenant</strong><br><small>Tenant</small><br><small class="controls__note">Global Administrator, one-time. The request body sets appId. Learn's steps run in Graph Explorer, not an admin centre screen.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/servicePrincipals</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/enable-work-iq" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which apps may call Work IQ agents on a user's behalf (admin consent for WorkIQAgent.Ask)</strong><br><small>App</small><br><small class="controls__note">At least Cloud Application Administrator in the portal; the CLI page says to sign in as a global administrator.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Enterprise apps › All applications › application › Security › Permissions › Grant admin consent <a href="https://learn.microsoft.com/entra/identity/enterprise-apps/grant-admin-consent" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Azure CLI</strong><br><code>az ad app permission admin-consent --id &lt;app-id&gt;</code> <a href="https://learn.microsoft.com/cli/azure/ad/app/permission" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Monthly policy limit and per-user limit for Copilot Credits spent on Work IQ API</strong><br><small>Group</small><br><small class="controls__note">Beta. The request body sets periodLimit and perUserLimit; the If-Match header is required.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost Management › Configuration › spending policy › Spending limits <a href="https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/copilot/costManagement/spendingPolicies/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a Copilot package is blocked for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Beta; the API needs a Microsoft Agent 365 licence. Blocking does not necessarily revoke connected-service permissions or credentials.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Tools › Plugins › plugin › Block <a href="https://learn.microsoft.com/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/copilot/admin/catalog/packages/{id}/block</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which agents Researcher and Sales can invoke as connected agents</strong><br><small>Agent</small><br><small class="controls__note">Same steps for Sales, which accepts only declarative agents. Developer-configured connections cannot be removed per Manage connected agents; agent details says removal may depend on how the maker connected them.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › All agents › Researcher › Connected Agents › + Connect agents <a href="https://learn.microsoft.com/microsoft-agent-365/admin/manage-connected-agents" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Registration of an external agent and its agent card for Microsoft 365 Copilot</strong><br><small>Tenant</small><br><small class="controls__note">Beta; delegated or application permission AgentRegistration.ReadWrite.All. The request body carries the agent card in agentCard.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/copilot/agentRegistrations</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/agent-registration/agentregistration-create" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a Copilot Studio agent delegates to an external A2A agent, and how it authenticates</strong><br><small>Maker</small><br><small class="controls__note">For agents using the standard harness. Maker-side. Authentication choices are None, API key and OAuth 2.0; a connection is then selected or created.</small></td><td data-label="Admin UI"><strong>Copilot Studio (maker)</strong><br>agent › Agents › Add agent › A2A agent <a href="https://learn.microsoft.com/microsoft-copilot-studio/add-agent-agent-to-agent" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Enabling Work IQ needs a Global Administrator, once per organisation. Consent in Microsoft Entra needs at least Cloud Application Administrator. Package blocking happens under Agents > Tools > Plugins; installing and connecting agents happen in the Microsoft 365 admin center agent registry. The Package Management API needs a Microsoft Agent 365 licence and is in beta.

The controls act at different points. Consent and enabling decide whether a caller can reach Work IQ; spending policies decide how much it can spend; the registry decides which agents users can install; the Copilot Studio row is set by makers. Blocking an agent does not necessarily revoke connected-service permissions or credentials. Manage connected agents says admins can remove only the connected agents they added; Understand agent details says removal may be possible depending on how the maker connected them.

## What to check

- Confirm whether Work IQ is enabled in your tenant, and who holds Global Administrator for the one-time setup.
- Review which applications have admin consent for `WorkIQAgent.Ask`, `WorkIQ.Read` or `WorkIQ.Act`.
- Check that a spending policy covers Work IQ API, and review its monthly and per-user limits.
- Inspect Agents > Tools > Plugins and block unapproved Copilot packages.
- Open the Connected Agents tab on Researcher and Sales, and remove connections you did not intend.
- Ask makers which A2A endpoints they connected in Copilot Studio and whether any use authentication None.
- Review agent registrations created through the Agent Registration API.

## Open questions

- Power Platform data policies apply to Copilot Studio agents in the environments included in the policy scope. A2A connections use custom connector infrastructure; custom connectors can be classified as Blocked, Business or Non-Business.
- Where does Microsoft publish the Copilot Credit rate for a Work IQ A2A call?
- Tenant-level data policies can classify custom connector host URL patterns as Blocked; the * pattern applies to all custom connectors. This is a custom-connector control, not a separate A2A switch.
- Does Block in the agent registry apply to an agent registered only through an A2A agent card?

<!-- verifier-findings (2026-12-26, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What it is: Microsoft 365 connected agents table row / behaviour: A Microsoft 365 primary agent can invoke a connected agent during a conversation. | Found: For connected agents to work, both the primary agent and the connected agent must be acquired for the user. You can install each agent for users from the Microsoft 365 admin center. | Fix: After the connected-agent description, add: 'Both the primary agent and the connected agent must be acquired for the user before delegation works.' The cited Manage connected agents page states this prerequisite. | Source: https://learn.microsoft.com/microsoft-agent-365/admin/manage-connected-agents
- [supported, minor] controls[1].note; Governance controls / role: The cited Enterprise apps consent procedure requires at least Cloud Application Administrator. | Found: Sign in to the Microsoft Entra admin center as at least a Cloud Application Administrator. | Fix: Keep the role for the cited Enterprise apps procedure and add: 'The Foundry Work IQ setup guide instead requires Global Administrator for tenant-wide consent when configuring its custom Entra app.' Cite https://learn.microsoft.com/azure/foundry/agents/how-to/tools/work-iq#authentication-and-security, whose consent steps state that requirement. | Source: https://learn.microsoft.com/entra/identity/enterprise-apps/grant-admin-consent
- [supported, minor] controls[6].ui; Governance controls table; What it is / admin-path: Standard-harness Studio A2A delegation and authentication are reached through agent > Agents > Add agent > A2A agent. | Found: Go to the Agents page for your main agent and select Add agent. ... Select A2A agent. ... Select the appropriate authentication method ... from the Authentication dropdown. | Fix: Extend controls[6].ui.path and its rendered counterpart to 'agent > Agents > Add agent > A2A agent > Authentication'. The current path reaches the correct form but stops before the authentication control named in the row. | Source: https://learn.microsoft.com/microsoft-copilot-studio/add-agent-agent-to-agent
-->
