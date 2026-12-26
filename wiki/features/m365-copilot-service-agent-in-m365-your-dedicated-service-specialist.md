---
title: "Microsoft 365 Copilot: Service Agent in Microsoft 365 as a dedicated service specialist"
slug: "m365-copilot-service-agent-in-m365-your-dedicated-service-specialist"
roadmapId: 577829
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "The roadmap plans a Service Agent in Microsoft 365 that handles customer inquiries, with a semi or fully autonomous mode. Preview is targeted for December CY2026. Public Preview bills in Copilot Credits; an admin semi/full mode switch is not yet documented."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2027"
previewDate: "December CY2026"
risk: "high"
cost: "variable"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "consumption"
  notes: "Public Preview bills in Copilot Credits: 100 Copilot Credits per agent per month for the agent account and resource access, plus consumptively billed agent activity. The accountable user needs consumption billing enabled. Additional requirements may apply for General Availability."
audiences: ["m365-admin","service-owner","security","finops"]
tags: ["m365-copilot","agent-365","agents","autonomous-agents","work-iq","mcp","monitoring","agent-governance"]
sources:
  - title: "Microsoft 365 Roadmap 577829"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=577829"
    kind: "roadmap"
  - title: "Microsoft 365 Resources for Agents"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-resources-for-agents"
    kind: "learn"
  - title: "Governance and lifecycle actions for agents available in Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions"
    kind: "learn"
  - title: "Overview of Microsoft Agent 365"
    url: "https://learn.microsoft.com/microsoft-agent-365/overview"
    kind: "learn"
  - title: "Overview of Service Agent"
    url: "https://learn.microsoft.com/dynamics365/customer-service/use/service-agent-overview"
    kind: "learn"
  - title: "copilotPackage: block"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    kind: "learn"
  - title: "Agent management roles and permissions in Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-roles-perms"
    kind: "learn"
  - title: "Microsoft Agent 365"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-agent-365/microsoft-agent-365"
    kind: "learn"
  - title: "Activate and onboard Service Agent in Microsoft 365 (preview)"
    url: "https://learn.microsoft.com/dynamics365/customer-service/administer/activate-service-agent-microsoft-365-apps"
    kind: "learn"
  - title: "Service Agent in Microsoft 365 overview (preview)"
    url: "https://learn.microsoft.com/dynamics365/customer-service/administer/service-agent-microsoft-365-apps-overview"
    kind: "learn"
  - title: "Use Service Agent in Microsoft 365 apps (preview)"
    url: "https://learn.microsoft.com/dynamics365/customer-service/use/use-service-agent-microsoft-365-apps"
    kind: "learn"
  - title: "Review Service Agent daily reports (preview)"
    url: "https://learn.microsoft.com/dynamics365/customer-service/use/review-service-agent-daily-reports"
    kind: "learn"
  - title: "Integrate Service Agent with Customer Service (preview)"
    url: "https://learn.microsoft.com/dynamics365/customer-service/administer/integrate-with-customerservice"
    kind: "learn"
  - title: "Agent 365 Package Management API overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/overview"
    kind: "learn"
videos: []
related: ["work-iq","agent-identity","mcp"]
controls:
  - governs: "Whether an agent is blocked for the whole organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > All agents > select an agent > Block"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions"
    api:
      kind: "graph"
      call: "POST https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}/block"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    note: "Applies to the selected agent in the Microsoft 365 admin center; agent blocking does not necessarily revoke connected-service permissions or credentials. The Graph API is beta and needs a Microsoft Agent 365 licence."
confidence: "medium"
created: "2026-11-18"
updated: "2026-12-07"
roadmapModified: "2026-11-17T22:45:29"
changes:
  - date: "2026-11-18"
    note: "New briefing: the roadmap describes the agent; Microsoft Learn has no page for it yet, so controls and licensing are not yet published."
  - date: "2026-11-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 9 of 55 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-18"
    note: "Corrected after verification: added Public Preview billing (Copilot Credits), prerequisites and agent identity from Microsoft 365 Resources for Agents; fixed autonomy-choice wording; dropped the 'separate product' claim."
  - date: "2026-11-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 65 statements confirmed"
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 70 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-24"
    note: "Corrected after verification: the Block action is documented as applying to the selected agent, the agent's own mailbox, calendar and OneDrive access, the AI Administrator and Global Administrator roles, and Agent 365 tool-access control are now stated."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 78 statements not yet confirmed"
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 75 statements not yet confirmed"
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 78 statements not yet confirmed"
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 81 statements not yet confirmed"
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 13 of 81 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-07"
    note: "Corrected after verification: default is now admin activation; added the documented Activity tab, daily report metrics, manager approval and escalation settings, tool access by requester role, knowledge-source access, hiring and backup manager roles and the Dataverse MCP connection; MXC name fixed."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 81 statements not yet confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 80 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 86 statements not yet confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 86 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 88 statements not yet confirmed"
version: 4
verification:
  status: "verified-with-gaps"
  date: "2026-12-26"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 88
  confirmed: 87
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "91cca6bf0b947680e4b2ebd72491f9bc"
---

## What's changing

The roadmap item describes a Service Agent in Microsoft 365 that a manager can "hire" and onboard with the company's knowledge sources, communication guidelines and escalation rules. The roadmap says the manager can choose a semi-autonomous or fully autonomous mode, and that the agent handles customer inquiries 24/7.

Per the roadmap, the agent connects to the Microsoft 365 ecosystem, documents, CRM records and knowledge connectors, and is built from the Agent 365 platform using Work IQ. It says a CRM is not a prerequisite, that customers can connect a CRM to create tickets or perform other operations, and that the agent can connect to MCP tools and use custom skills. Managers can monitor its activity, drill into its reasoning and see performance metrics.

The roadmap describes the planned customer-service behaviour. Microsoft Learn also documents Public Preview resources, billing and prerequisites for Service Agent in Microsoft 365 ([Microsoft 365 Resources for Agents](https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-resources-for-agents)). Learn also documents a Dynamics 365 Customer Service assistant that is a Microsoft 365 Copilot agent; the documentation does not establish how its assisted scenarios relate to the roadmap's CRM-optional autonomous capability ([Overview of Service Agent](https://learn.microsoft.com/dynamics365/customer-service/use/service-agent-overview)).

The roadmap status is In development, with a preview targeted for December CY2026 and general availability targeted for December CY2027. These are Microsoft's targets, not commitments. The record lists Worldwide (Standard Multi-Tenant) and the Web platform.

## Why it matters

If this ships as described, it is an agent that talks to customers and can act on records in a CRM or other connected tools, so it is a spend, data and reputation question for service owners as well as an IT one. The roadmap's autonomy choice (semi or full) is the main decision. The roadmap assigns that choice to the manager; Microsoft has not documented how an administrator can limit it.

For Public Preview, an administrator must activate Service Agent and approve who can create instances; an authorised user then creates and configures an instance ([Activate and onboard Service Agent in Microsoft 365](https://learn.microsoft.com/dynamics365/customer-service/administer/activate-service-agent-microsoft-365-apps)). Use the preview window to decide who should own such an agent, which knowledge sources and tools it may use, and what must be escalated to a person.

## Risk assessment

**Data exposure**

- The roadmap says the agent reads real-time data, documents, CRM records and knowledge connectors through Work IQ. For Public Preview, Microsoft documents persistent access to the agent's own mailbox, calendar and OneDrive workspace. For connected knowledge sources, grant access to the agent's own identity: use access-granting groups or direct read permissions for Microsoft Entra-integrated sources; for non-Microsoft sources, use a supported agent account or identity mapping with read permission ([Activate and onboard Service Agent in Microsoft 365](https://learn.microsoft.com/dynamics365/customer-service/administer/activate-service-agent-microsoft-365-apps)). See [Work IQ](/concepts/work-iq/) for the general picture.
- The roadmap says customers can connect CRMs as tools. What data leaves the tenant for those systems is not yet documented.

**Security & identity**

- The roadmap says the agent has "enterprise-grade identity". For Public Preview, Microsoft 365 Resources for Agents lists an agent's own account for Service Agent and requires Microsoft Entra Agent ID, provisioned automatically. Knowledge sources are reached through the agent's own identity, as above. Managers can configure MCP tool access by requester role; these settings do not grant or replace the agent's permissions in connected systems ([Activate and onboard Service Agent in Microsoft 365](https://learn.microsoft.com/dynamics365/customer-service/administer/activate-service-agent-microsoft-365-apps)). See [Agent identity](/concepts/agent-identity/) for how agent identities work in general.

**Autonomy & actions**

- The roadmap says a manager can choose a fully autonomous mode and that the agent can create tickets or perform other operations in a connected CRM. Whether an administrator can cap that autonomy is not yet documented.
- The roadmap says the agent can connect to various MCP tools and to custom skills. See [MCP](/concepts/mcp/) for where such tools can be stopped.

**Change & support**

- A customer-facing agent changes support load and expectations. Hiring managers and backup managers review interactions on the Activity tab in Teams ([Use Service Agent in Microsoft 365 apps](https://learn.microsoft.com/dynamics365/customer-service/use/use-service-agent-microsoft-365-apps)). The daily email report includes Key Metrics for customer-email inquiry volume, handling outcomes, resolution, escalation and response times; it does not summarise every action across Microsoft 365 ([Review Service Agent daily reports](https://learn.microsoft.com/dynamics365/customer-service/use/review-service-agent-daily-reports)).

## Cost and licensing

Public Preview uses Copilot Credits. The agent account, email address and persistent Microsoft 365 resource access cost 100 Copilot Credits per agent per month; agent activity is billed consumptively in addition. Consumption billing begins when the product becomes available. For Public Preview, Frontier enrollment is required; the tenant must have at least one Microsoft 365 Copilot or E7 license, and the accountable user responsible for Service Agent must have consumption billing enabled. Additional requirements may apply for General Availability (Microsoft 365 Resources for Agents). The roadmap says the agent is built from the Agent 365 platform; it does not say Agent 365 is a licence prerequisite.

For the platform, Microsoft Learn says Microsoft Agent 365 is licensed on a per-user basis, and that at least one user must hold a qualifying Agent 365 licence to enable Agent 365 (Overview of Microsoft Agent 365).

Indirect costs are admin and manager time to set up knowledge sources, guidelines and escalation rules, and review of the agent's activity. The published Public Preview billing scope includes tool usage as part of consumptively billed agent activity.

## Scope

The record lists Worldwide (Standard Multi-Tenant) and the Web platform. It lists General Availability and Preview as release phases, with a preview target of December CY2026 and a general availability target of December CY2027.

For Public Preview, the tenant needs Frontier enrollment and the accountable user responsible for Service Agent needs consumption billing enabled (see Cost and licensing). AI Administrator and Global Administrator have tenant-wide governance authority for agents in the Microsoft 365 admin center ([Agent management roles and permissions](https://learn.microsoft.com/microsoft-agent-365/admin/agent-roles-perms)). For Public Preview, administrators approve the users or security groups that can create Service Agent instances ([Activate and onboard Service Agent in Microsoft 365](https://learn.microsoft.com/dynamics365/customer-service/administer/activate-service-agent-microsoft-365-apps)). For Public Preview, the hiring manager creates, configures and supervises the agent; the backup manager covers these responsibilities when the hiring manager is unavailable ([Service Agent in Microsoft 365 overview](https://learn.microsoft.com/dynamics365/customer-service/administer/service-agent-microsoft-365-apps-overview)). The roadmap says a CRM is not a prerequisite.

## Governance guidance

### Before rollout

- Name the business owner who would manage a service agent, and the escalation rules they would give it.
- Inventory the knowledge sources and CRMs the agent might be given.
- Review how your tenant already uses the Microsoft 365 admin center agent controls in the controls table, so the same process can be applied for agents listed in the registry.
- Decide who will approve connecting any MCP tools.

### At rollout

- Start any preview with the semi-autonomous mode the roadmap describes, if Microsoft makes the choice available to you.
- Check the agent appears in the Agents area of the Microsoft 365 admin center, and record who owns it.
- Test escalation to a person before exposing the agent to real customers.

### After rollout

- Block the agent if it behaves unexpectedly, if it is listed in the registry.
- Watch Message center and the roadmap entry for the licence and for updated dates.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether an agent is blocked for the whole organisation</strong><br><small>Tenant</small><br><small class="controls__note">Applies to the selected agent in the Microsoft 365 admin center; agent blocking does not necessarily revoke connected-service permissions or credentials. The Graph API is beta and needs a Microsoft Agent 365 licence.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › All agents › select an agent › Block <a href="https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}/block</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Manager-configured approval requirements are documented for Public Preview; an administrator-specific semi/full mode switch is not yet documented as of December 2026 ([Activate and onboard Service Agent in Microsoft 365](https://learn.microsoft.com/dynamics365/customer-service/administer/activate-service-agent-microsoft-365-apps)). During Public Preview onboarding, the manager configures Escalation rules to specify when the agent should escalate instead of drafting a normal response. Public Preview requires Microsoft Entra Agent ID, Microsoft Execution Containers (MXC), Microsoft 365 audit logs and Agent 365 cost management. The Block action applies to the selected agent in the Microsoft 365 admin center; blocking does not necessarily revoke connected-service permissions or credentials.

The Graph block API is in beta and requires a Microsoft Agent 365 licence. Agent 365 documents tenant-wide control of plugins, skills, connectors and Microsoft MCP servers accessible to Copilot and Microsoft-platform agents. Microsoft documents Service Agent's Dynamics 365 Customer Service connection through the Dataverse MCP server ([Integrate Service Agent with Customer Service](https://learn.microsoft.com/dynamics365/customer-service/administer/integrate-with-customerservice)).

## Open questions

- How does the Dynamics 365 Customer Service assistant, which Learn describes as a Microsoft 365 Copilot agent, relate to the roadmap's CRM-optional autonomous capability? Watch the Microsoft Learn Service Agent overview and the roadmap entry.
- Which additional licence requirements apply at General Availability? Watch Message center and the Microsoft 365 Resources for Agents page.
- Can an administrator limit the autonomy mode, or does the manager choose it alone?
- Which permissions does the agent's identity need in a particular third-party CRM or MCP integration?
- Does the Activity tab in Teams show the reasoning drill-through the roadmap describes, and which specific audit events and investigation experience in Microsoft Purview cover the agent?

<!-- rationale
risk: High. The roadmap says a manager can choose a fully autonomous mode and that the agent can connect to CRMs and MCP tools. Public Preview requires Microsoft Entra Agent ID and audit logs; manager-configured approval requirements are documented, but an administrator-specific semi/full mode switch is not yet documented as of December 2026.
cost: Variable. Public Preview uses Copilot Credits, including 100 Copilot Credits per agent per month for the agent account and persistent Microsoft 365 resource access, plus consumptively billed agent activity.
impact: Low. The roadmap describes a manager-run agent, so the people who notice are service managers and administrators, not most users. For Public Preview, administrators select the users or security groups that can create instances.
-->

<!-- verifier-findings (2026-12-26, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] summary; What's changing; Why it matters; Risk assessment: Autonomy; rationale: risk / record: The roadmap says the manager can choose semi-autonomous or fully autonomous mode. | Found: Manager can choose the semi or full autonomous mode. | Fix: Keep the roadmap attribution and add: 'For Public Preview, Microsoft's transparency note says Service Agent is not intended for fully autonomous operation without human oversight; its default semiautonomous mode requires manager approval for all customer-facing responses.' Cite https://learn.microsoft.com/dynamics365/customer-service/administer/service-agent-microsoft-365-apps-transparency-note.
- [supported, minor] Risk assessment: Data exposure, second bullet / absence: What data leaves the tenant for connected third-party CRM systems is not yet documented. | Found: Searched: Service Agent Microsoft 365 third party CRM data transfer tenant handoff data. Read activation, overview, integration, use and transparency pages; generic handoff fields are stated, but third-party CRM-specific tenant-egress details are not. | Fix: Replace the absence sentence with 'Third-party CRM-specific data-transfer details are not yet documented as of December 2026.' Generic handoff contents are documented as customer details, a conversation summary and a source-email link at https://learn.microsoft.com/dynamics365/customer-service/use/use-service-agent-microsoft-365-apps.
- [supported, minor] Cost and licensing / licensing: The Public Preview tenant must have at least one Microsoft 365 Copilot or E7 license. | Found: Public Preview customers must be enrolled in the Frontier program, which requires the tenant has at least one Microsoft 365 Copilot or E7 license. | Fix: Keep the resource-page requirement and add: 'The Service Agent onboarding page specifies at least one Microsoft 365 Copilot license in the tenant, or an administrator with a Microsoft 365 E7 license for the current Frontier offer.' Cite https://learn.microsoft.com/dynamics365/customer-service/administer/activate-service-agent-microsoft-365-apps, whose E7 requirement is more specific. | Source: https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-resources-for-agents
- [contradicted, minor] Governance guidance: Before rollout, At rollout; Governance controls table / consistency: Every control the governance checklist asks the reader to approve, select, check or test has a corresponding controls-table row. | Found: Checklist: 'Decide who will approve connecting any MCP tools'; 'Start any preview with the semi-autonomous mode'; 'Check the agent appears ... record who owns it'; 'Test escalation to a person'. Table: 'Whether an agent is blocked for the whole organisation'. | Fix: Remove the four checklist bullets beginning 'Decide who will approve connecting any MCP tools', 'Start any preview with the semi-autonomous mode', 'Check the agent appears in the Agents area', and 'Test escalation to a person'. These steps lack corresponding controls-table rows; do not add rows during this correction.
-->
