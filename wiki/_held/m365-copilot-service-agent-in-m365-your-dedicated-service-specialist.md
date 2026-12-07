---
title: "Microsoft 365 Copilot: Service Agent in Microsoft 365 as a dedicated service specialist"
slug: "m365-copilot-service-agent-in-m365-your-dedicated-service-specialist"
roadmapId: 577829
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "The roadmap plans a Service Agent in Microsoft 365 that handles customer inquiries, with a semi or fully autonomous mode. Preview is targeted for December CY2026. Public Preview bills in Copilot Credits; autonomy settings are not yet documented."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2027"
previewDate: "December CY2026"
risk: "high"
cost: "variable"
impact: "low"
defaultState: "unknown"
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
updated: "2026-11-24"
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
version: 3
verification:
  status: "held"
  date: "2026-12-07"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 81
  confirmed: 68
  unconfirmed: 0
  contradicted: 13
  attempts: 1
  hash: "b210a20f0ad78c0fd7d3fd0bc7b93b18"
---

## What's changing

The roadmap item describes a Service Agent in Microsoft 365 that a manager can "hire" and onboard with the company's knowledge sources, communication guidelines and escalation rules. The roadmap says the manager can choose a semi-autonomous or fully autonomous mode, and that the agent handles customer inquiries 24/7.

Per the roadmap, the agent connects to the Microsoft 365 ecosystem, documents, CRM records and knowledge connectors, and is built from the Agent 365 platform using Work IQ. It says a CRM is not a prerequisite, that customers can connect a CRM to create tickets or perform other operations, and that the agent can connect to MCP tools and use custom skills. Managers can monitor its activity, drill into its reasoning and see performance metrics.

The roadmap describes the planned customer-service behaviour. Microsoft Learn also documents Public Preview resources, billing and prerequisites for Service Agent in Microsoft 365 ([Microsoft 365 Resources for Agents](https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-resources-for-agents)). Learn also documents a Dynamics 365 Customer Service assistant that is a Microsoft 365 Copilot agent; the documentation does not establish how its assisted scenarios relate to the roadmap's CRM-optional autonomous capability ([Overview of Service Agent](https://learn.microsoft.com/dynamics365/customer-service/use/service-agent-overview)).

The roadmap status is In development, with a preview targeted for December CY2026 and general availability targeted for December CY2027. These are Microsoft's targets, not commitments. The record lists Worldwide (Standard Multi-Tenant) and the Web platform.

## Why it matters

If this ships as described, it is an agent that talks to customers and can act on records in a CRM or other connected tools, so it is a spend, data and reputation question for service owners as well as an IT one. The roadmap's autonomy choice (semi or full) is the main decision. The roadmap assigns that choice to the manager; Microsoft has not documented how an administrator can limit it.

Microsoft has not stated what happens on arrival, so no source says existing behaviour changes. Use the preview window to decide who should own such an agent, which knowledge sources and tools it may use, and what must be escalated to a person.

## Risk assessment

**Data exposure**

- The roadmap says the agent reads real-time data, documents, CRM records and knowledge connectors through Work IQ. For Public Preview, Microsoft documents persistent access to the agent's own mailbox, calendar and OneDrive workspace; the exact permissions for additional connected knowledge sources are not yet documented as of November 2026. See [Work IQ](/concepts/work-iq/) for the general picture.
- The roadmap says customers can connect CRMs as tools. What data leaves the tenant for those systems is not yet documented.

**Security & identity**

- The roadmap says the agent has "enterprise-grade identity". For Public Preview, Microsoft 365 Resources for Agents lists an agent's own account for Service Agent and requires Microsoft Entra Agent ID, provisioned automatically. Feature-specific permissions for connected knowledge sources and tools remain undocumented. See [Agent identity](/concepts/agent-identity/) for how agent identities work in general.

**Autonomy & actions**

- The roadmap says a manager can choose a fully autonomous mode and that the agent can create tickets or perform other operations in a connected CRM. Whether an administrator can cap that autonomy is not yet documented.
- The roadmap says the agent can connect to various MCP tools and to custom skills. See [MCP](/concepts/mcp/) for where such tools can be stopped.

**Change & support**

- A customer-facing agent changes support load and expectations. The roadmap says managers can see activity, reasoning and performance metrics; where those views live is not yet documented.

## Cost and licensing

Public Preview uses Copilot Credits. The agent account, email address and persistent Microsoft 365 resource access cost 100 Copilot Credits per agent per month; agent activity is billed consumptively in addition. Consumption billing begins when the product becomes available. For Public Preview, Frontier enrollment is required; the tenant must have at least one Microsoft 365 Copilot or E7 license, and the accountable user responsible for Service Agent must have consumption billing enabled. Additional requirements may apply for General Availability (Microsoft 365 Resources for Agents). The roadmap says the agent is built from the Agent 365 platform; it does not say Agent 365 is a licence prerequisite.

For the platform, Microsoft Learn says Microsoft Agent 365 is licensed on a per-user basis, and that at least one user must hold a qualifying Agent 365 licence to enable Agent 365 (Overview of Microsoft Agent 365). Whether that applies to this agent is unconfirmed.

Indirect costs are admin and manager time to set up knowledge sources, guidelines and escalation rules, and review of the agent's activity. The published Public Preview billing scope includes tool usage as part of consumptively billed agent activity.

## Scope

The record lists Worldwide (Standard Multi-Tenant) and the Web platform. It lists General Availability and Preview as release phases, with a preview target of December CY2026 and a general availability target of December CY2027.

For Public Preview, the tenant needs Frontier enrollment and the accountable user responsible for Service Agent needs consumption billing enabled (see Cost and licensing). AI Administrator and Global Administrator have tenant-wide governance authority for agents in the Microsoft 365 admin center; who can hire this planned autonomous capability and its feature-specific configuration roles are not yet published as of November 2026 ([Agent management roles and permissions](https://learn.microsoft.com/microsoft-agent-365/admin/agent-roles-perms)). The roadmap says a CRM is not a prerequisite.

## Governance guidance

### Before rollout

- Name the business owner who would manage a service agent, and the escalation rules they would give it.
- Inventory the knowledge sources and CRMs the agent might be given.
- Review how your tenant already uses the Microsoft 365 admin center agent controls in the controls table, so the same process can be applied for agents listed in the registry.
- Decide who will approve connecting any MCP tools once Microsoft documents how this agent uses them.

### At rollout

- Start any preview with the semi-autonomous mode the roadmap describes, if Microsoft makes the choice available to you.
- Check the agent appears in the Agents area of the Microsoft 365 admin center, and record who owns it.
- Test escalation to a person before exposing the agent to real customers.

### After rollout

- Review the activity, reasoning and performance views the roadmap describes once they are documented.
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

Microsoft has not documented an autonomy or escalation setting specific to Service Agent in Microsoft 365. Public Preview requires Microsoft Entra Agent ID, Microsoft local containers (MXC), Microsoft 365 audit logs and Agent 365 cost management. The Block action applies to the selected agent in the Microsoft 365 admin center; blocking does not necessarily revoke connected-service permissions or credentials.

The Graph block API is in beta and requires a Microsoft Agent 365 licence. The administrator control for the roadmap's semi/full autonomy choice and its escalation-rule configuration are not yet documented as of November 2026. Agent 365 documents tenant-wide control of plugins, skills, connectors and Microsoft MCP servers accessible to Copilot and Microsoft-platform agents; connection-specific setup for this planned capability remains undocumented.

## Open questions

- How does the Dynamics 365 Customer Service assistant, which Learn describes as a Microsoft 365 Copilot agent, relate to the roadmap's CRM-optional autonomous capability? Watch the Microsoft Learn Service Agent overview and the roadmap entry.
- Which additional licence requirements apply at General Availability, and does the agent need a Microsoft Agent 365 licence? Watch Message center and the Microsoft 365 Resources for Agents page.
- Can an administrator limit the autonomy mode, or does the manager choose it alone?
- Which permissions does the agent hold to reach Work IQ, CRMs and MCP tools?
- Which admin centre shows the agent's activity, reasoning and metrics, and which specific audit events and investigation experience in Microsoft Purview cover it?

<!-- rationale
risk: High. The roadmap says a manager can choose a fully autonomous mode and that the agent can connect to CRMs and MCP tools. Public Preview requires Microsoft Entra Agent ID and audit logs, but feature-specific autonomy and escalation settings remain undocumented.
cost: Variable. Public Preview uses Copilot Credits, including 100 Copilot Credits per agent per month for the agent account and persistent Microsoft 365 resource access, plus consumptively billed agent activity.
impact: Low. The roadmap describes a manager-run agent, so the people who notice are service managers and administrators, not most users. Microsoft has not said who gets it.
-->

<!-- verifier-findings (2026-12-07, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: defaultState; Why it matters / default: The default state is unknown because Microsoft has not stated what happens on arrival. | Found: An administrator activates Service Agent and controls who can create instances. An authorized user then creates and configures an instance, assigns team members, tests its behavior, and supervises its work. | Fix: Set defaultState to 'admin-opt-in'. Replace the first sentence of Why it matters' second paragraph with: 'For Public Preview, an administrator must activate Service Agent and approve who can create instances; an authorized user then creates and configures an instance.' Cite https://learn.microsoft.com/dynamics365/customer-service/administer/activate-service-agent-microsoft-365-apps. | Source: https://learn.microsoft.com/dynamics365/customer-service/administer/activate-service-agent-microsoft-365-apps
- [contradicted, blocker] Cost and licensing: platform paragraph; Open questions / absence: Whether the Agent 365 licence requirement applies to this Agent 365-based Microsoft 365 agent is unconfirmed. | Found: Microsoft Agent 365 enables agents to operate across Microsoft 365 services and enterprise workflows, which requires a Microsoft Agent 365 license for each user. | Fix: Remove 'Whether that applies to this agent is unconfirmed.' and the corresponding 'does the agent need a Microsoft Agent 365 licence?' part of Open questions. Microsoft Entra licensing states the requirement for Agent 365 agents operating across Microsoft 365 services; do not treat this platform-wide requirement as wholly undocumented. | Source: https://learn.microsoft.com/entra/fundamentals/licensing#microsoft-entra-agent-id
- [contradicted, blocker] Risk assessment: Data exposure; Security & identity / absence: Feature-specific permissions for additional connected knowledge sources are undocumented. | Found: For sources integrated with Microsoft Entra, add the agent's account to the groups that grant access to the required content, or assign read permissions directly. | Fix: Replace this absence in both risk bullets with: 'For connected knowledge sources, grant access to the agent's own identity: use access-granting groups or direct read permissions for Microsoft Entra-integrated sources; for non-Microsoft sources, use a supported agent account or identity mapping with read permission.' Cite https://learn.microsoft.com/dynamics365/customer-service/administer/activate-service-agent-microsoft-365-apps. | Source: https://learn.microsoft.com/dynamics365/customer-service/administer/activate-service-agent-microsoft-365-apps
- [contradicted, blocker] Risk assessment: Security & identity; Open questions / absence: Feature-specific permissions for connected tools remain undocumented. | Found: As a manager, you can control which tools the agent can use based on who makes a request: a Manager, Collaborator, or Customer. ... They don't ... replace the agent's permissions in the connected system. | Fix: Replace the tool-permissions absence with: 'Managers can configure MCP tool access by requester role; these settings do not grant or replace the agent's permissions in connected systems.' Cite https://learn.microsoft.com/dynamics365/customer-service/administer/activate-service-agent-microsoft-365-apps. Narrow the corresponding Open question to permission details for a particular third-party integration rather than claiming no feature-specific permission model is documented. | Source: https://learn.microsoft.com/dynamics365/customer-service/administer/activate-service-agent-microsoft-365-apps
- [contradicted, blocker] summary; Governance controls; rationale: risk / absence: Microsoft has not documented an autonomy setting specific to Service Agent in Microsoft 365. | Found: Configure approval requirements, follow-up timing, the maximum number of follow-ups, and other operational guardrails that are available to your instance. | Fix: Replace the general autonomy-settings absence in the summary, Governance controls and risk rationale with: 'Manager-configured approval requirements are documented for Public Preview; an administrator-specific semi/full mode switch is not yet documented as of December 2026.' Cite https://learn.microsoft.com/dynamics365/customer-service/administer/activate-service-agent-microsoft-365-apps. | Source: https://learn.microsoft.com/dynamics365/customer-service/administer/activate-service-agent-microsoft-365-apps
- [contradicted, blocker] Governance controls; rationale: risk / absence: Microsoft has not documented feature-specific escalation-rule configuration. | Found: Under Escalation rules, specify when the agent should escalate instead of drafting a normal response. Triggers can include keywords, low confidence, missing knowledge, sensitive topics, or customer sentiment. | Fix: Replace the escalation-setting absence with: 'During Public Preview onboarding, the manager configures Escalation rules to specify when the agent should escalate instead of drafting a normal response.' Cite https://learn.microsoft.com/dynamics365/customer-service/administer/activate-service-agent-microsoft-365-apps, and remove the claim that escalation settings remain undocumented from the risk rationale. | Source: https://learn.microsoft.com/dynamics365/customer-service/administer/activate-service-agent-microsoft-365-apps
- [contradicted, blocker] Risk assessment: Change & support; Governance guidance: After rollout; Open questions / absence: Where managers can review Service Agent activity is not documented. | Found: Hiring managers and backup managers can use the Activity tab in Teams to review agent interactions across supported Microsoft 365 apps. | Fix: Replace the activity-view absence in Risk assessment with: 'Hiring managers and backup managers review interactions on the Activity tab in Teams.' Cite https://learn.microsoft.com/dynamics365/customer-service/use/use-service-agent-microsoft-365-apps. Do not imply this view shows an undocumented reasoning drill-through. | Source: https://learn.microsoft.com/dynamics365/customer-service/use/use-service-agent-microsoft-365-apps#monitor-activity-in-teams
- [contradicted, blocker] Scope / absence: Who can hire the planned capability is not published. | Found: Activation is an administrative governance step that makes Service Agent available for approved users or groups to create instances. | Fix: Replace the hiring-role absence with: 'For Public Preview, administrators approve the users or security groups that can create Service Agent instances.' Cite https://learn.microsoft.com/dynamics365/customer-service/administer/activate-service-agent-microsoft-365-apps. | Source: https://learn.microsoft.com/dynamics365/customer-service/administer/activate-service-agent-microsoft-365-apps
- [contradicted, blocker] Scope / absence: Feature-specific configuration roles are not published. | Found: Hiring manager: Creates, configures, and supervises the agent. ... Backup manager: Performs the hiring manager's responsibilities when the hiring manager is unavailable. | Fix: Replace the configuration-role absence with: 'For Public Preview, the hiring manager creates, configures and supervises the agent; the backup manager covers these responsibilities when the hiring manager is unavailable.' Cite https://learn.microsoft.com/dynamics365/customer-service/administer/service-agent-microsoft-365-apps-overview. | Source: https://learn.microsoft.com/dynamics365/customer-service/administer/service-agent-microsoft-365-apps-overview
- [contradicted, blocker] Governance controls: final paragraph; Governance guidance: Before rollout / absence: Connection-specific setup for this capability remains undocumented. | Found: Service Agent connects to Dynamics 365 through the Dataverse Model Context Protocol (MCP) server. | Fix: Replace the broad connection-setup absence with: 'Microsoft documents Service Agent's Dynamics 365 Customer Service connection through the Dataverse MCP server.' Cite https://learn.microsoft.com/dynamics365/customer-service/administer/integrate-with-customerservice. Remove 'once Microsoft documents how this agent uses them' from the checklist's MCP-approval advice, since onboarding now documents tool use and administrator approval. | Source: https://learn.microsoft.com/dynamics365/customer-service/administer/integrate-with-customerservice
- [contradicted, blocker] Risk assessment: Change & support; Governance guidance: After rollout; Open questions / absence: Where managers can review Service Agent performance metrics is not documented. | Found: Key Metrics | Inquiry volume, handling outcomes, resolution, escalation, and response-time measurements. | Fix: Replace the metrics-view absence with: 'The daily email report includes Key Metrics for customer-email inquiry volume, handling outcomes, resolution, escalation and response times; it does not summarize every action across Microsoft 365.' Cite https://learn.microsoft.com/dynamics365/customer-service/use/review-service-agent-daily-reports. | Source: https://learn.microsoft.com/dynamics365/customer-service/use/review-service-agent-daily-reports
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] summary; front matter: previewDate; What's changing; Scope / record: The roadmap preview target is December CY2026. | Found: "previewDate": "December CY2026" | Fix: Keep the roadmap target and status, but add to What's changing: 'Microsoft 365 Resources for Agents lists Service Agent Public Preview availability for Frontier customers as December 7, 2026, while the roadmap still says In development.' The availability table was read at https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-resources-for-agents.
- [supported, minor] summary; What's changing; Risk assessment: Autonomy; rationale: risk / record: The roadmap says a manager can choose a fully autonomous mode. | Found: Manager can choose the semi or full autonomous mode. | Fix: Retain the roadmap attribution and add: 'The Public Preview transparency note says Service Agent is not intended for fully autonomous operation without human oversight and requires manager approval for all customer-facing responses by default.' Cite https://learn.microsoft.com/dynamics365/customer-service/administer/service-agent-microsoft-365-apps-transparency-note, whose intended-use and default-mode passages were read.
- [supported, minor] Cost and licensing / licensing: Frontier requires at least one Microsoft 365 Copilot or E7 license in the tenant. | Found: Public Preview customers must be enrolled in the Frontier program, which requires the tenant has at least one Microsoft 365 Copilot or E7 license. | Fix: Add: 'The Service Agent activation prerequisites specify at least one Microsoft 365 Copilot licence in the tenant, or an administrator with a Microsoft 365 E7 licence for the current Frontier offer.' Cite https://learn.microsoft.com/dynamics365/customer-service/administer/activate-service-agent-microsoft-365-apps, whose prerequisites were read and qualify the E7 route more specifically than the cited resources page. | Source: https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-resources-for-agents
- [supported, minor] controls[0].api; Governance controls table / command: POST https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}/block blocks the package representing an agent across the organisation. | Found: Block a Copilot package to prevent its usage. ... POST https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}/block | Fix: Add 'Agent 365 Package Management API overview' at https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/overview to sources with kind 'learn'. Its text, read in this run, states that a package represents an agent or tool and that blocking a package prevents its usage across the organisation. Keep the printed call unchanged. | Source: https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block
- [supported, minor] Governance controls: Public Preview prerequisites / applicability: Public Preview requires the MXC isolated runtime, called Microsoft local containers in the briefing. | Found: the following controls are required for all products above: ... Isolated runtime environment: Microsoft Execution Containers (MXC). | Fix: Replace 'Microsoft local containers (MXC)' with 'Microsoft Execution Containers (MXC)' in Governance controls. | Source: https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-resources-for-agents
- [contradicted, minor] rationale: impact / absence: Microsoft has not said who gets Service Agent. | Found: After activation, Service Agent is available to the approved audience in Teams and the Microsoft 365 Copilot agent store. | Fix: Replace 'Microsoft has not said who gets it.' with 'For Public Preview, administrators select the users or security groups that can create instances.' Cite https://learn.microsoft.com/dynamics365/customer-service/administer/activate-service-agent-microsoft-365-apps. | Source: https://learn.microsoft.com/dynamics365/customer-service/administer/activate-service-agent-microsoft-365-apps
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The checklist tells readers to review activity and performance views, but the controls table contains only the blocking control. | Found: Review the activity, reasoning and performance views the roadmap describes once they are documented. ... Whether an agent is blocked for the whole organisation | Fix: The After rollout checklist step 'Review the activity, reasoning and performance views' has no corresponding monitoring row in the controls table. Remove that checklist step; the corrected monitoring description can remain in Risk assessment. Do not add a control row as part of this correction.
-->
