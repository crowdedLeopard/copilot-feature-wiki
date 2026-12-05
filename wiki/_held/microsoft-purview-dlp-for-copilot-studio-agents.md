---
title: "Microsoft Purview DLP: block sensitive data in Copilot Studio agent prompts, responses and tool calls"
slug: "microsoft-purview-dlp-for-copilot-studio-agents"
roadmapId: 582697
topic: "governance"
products: ["Microsoft Purview"]
summary: "Microsoft plans a Purview DLP location for Copilot Studio agents, scoped per agent, that blocks sensitive data in prompts, responses and tool calls. Preview is targeted for January CY2027; compliance teams should plan their first policies."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "June CY2027"
previewDate: "January CY2027"
risk: "medium"
cost: "variable"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "unknown"
  notes: "Not yet published for the Agents location. Purview's Copilot Studio page says managing interactions with agents published to non-Microsoft channels requires Purview pay-as-you-go billing; nothing specific to this location is published."
audiences: ["compliance","security","power-platform-admin","finops"]
tags: ["purview","dlp","copilot-studio","agents","agent-governance","tools","sensitive-information-types","activity-explorer"]
sources:
  - title: "Microsoft 365 Roadmap item 582697"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582697"
    kind: "roadmap"
  - title: "Use Microsoft Purview to manage data security & compliance for Microsoft Copilot Studio"
    url: "https://learn.microsoft.com/purview/ai-copilot-studio"
    kind: "learn"
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "Data Loss Prevention policy reference"
    url: "https://learn.microsoft.com/purview/dlp-policy-reference"
    kind: "learn"
  - title: "Learn about Microsoft Purview billing models"
    url: "https://learn.microsoft.com/purview/purview-billing-models"
    kind: "learn"
  - title: "Key concepts - Copilot Studio security and governance"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/security-and-governance"
    kind: "learn"
  - title: "Whether a DLP policy applies to the Microsoft Copilot, Copilot Chat, and Copilot Cowork location (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy"
    kind: "learn"
  - title: "Searching audit records of Copilot Studio agent prompts and responses (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/audit-search"
    kind: "learn"
videos: []
related: ["microsoft-purview-data-loss-prevention-for-m365-copilot-to-safeguard-prompts","microsoft-purview-data-loss-prevention-inline-dlp-for-prompts-for-microsoft-foundry-apps-a","data-policies","sensitive-information-types","copilot-studio-purview-information-protection-labelled-files"]
controls:
  - governs: "Which Copilot Studio agents a DLP policy for the Agents location covers"
    scope: "agent"
    ui: null
    api: null
    note: "Planned by the roadmap item; preview targeted for January CY2027. Not in the DLP policy reference's locations at the time of writing (December 2026)."
  - governs: "Whether a DLP policy applies to the Microsoft Copilot, Copilot Chat, and Copilot Cowork location"
    scope: "user"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DLPCompliancePolicy -Name \"Copilot Policy\" -Locations $loc -EnforcementPlanes @(\"CopilotExperiences\")"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy"
    note: "Existing control. With SharePoint knowledge it can restrict Copilot Studio agents for Teams, SharePoint and Microsoft 365 Copilot by sensitivity label; it is not the Agents location."
  - governs: "Searching audit records of Copilot Studio agent prompts and responses"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Search"
      docs: "https://learn.microsoft.com/purview/audit-search"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog"
      docs: "https://learn.microsoft.com/purview/audit-search"
    note: "Requires the Audit Logs or View-Only Audit Logs role. Run the cmdlet in Exchange Online PowerShell."
confidence: "low"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-12-04T23:10:09"
changes:
  - date: "2026-12-05"
    note: "New briefing: planned Purview DLP Agents location for Copilot Studio agents, with today's nearest DLP and audit controls and the pay-as-you-go prerequisite."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 47 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected: removed the statement that Agents-location policies let administrators choose sensitive information types, and dropped the After rollout step on DLP alerts and Activity Explorer, which had no control row."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 48 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-05"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 48
  confirmed: 47
  unconfirmed: 0
  contradicted: 1
  attempts: 2
  hash: "70f60c91a021d6c02349b097e6a3ca21"
---

## What's changing

Microsoft plans to let administrators apply Microsoft Purview Data Loss Prevention (DLP) policies to agents built in Copilot Studio. The roadmap item states that an administrator creates a DLP policy for a new **Agents** location, scopes it to specific agents, and blocks sensitive information in user prompts, agent responses, and supported tool calls and tool results. Policy matches and actions are to appear in DLP alerts and Activity Explorer, so administrators can investigate.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. At the time of writing (December 2026) the DLP policy reference lists no Agents location. The nearest documented control is the Microsoft Copilot location: Purview's Copilot Studio page says that, when the knowledge source is SharePoint, a DLP policy scoped to that location can restrict agents built in Copilot Studio for Microsoft Teams, SharePoint and Microsoft 365 Copilot from processing content with a specified sensitivity label. Which tool calls count as supported, and what a user sees when something is blocked, are not yet documented.

The item is In development, with preview targeted for January CY2027 and general availability for June CY2027, for the Worldwide (Standard Multi-Tenant) cloud on the web.

## Why it matters

Copilot Studio agents take prompts from users, call tools and return answers, and each of those steps can carry sensitive data. Per-agent scoping means a compliance team can start with the few agents that handle regulated data rather than writing one policy for every Copilot experience. Expect tool calls and tool results to need the most testing: the roadmap item names them alongside prompts and responses, but Microsoft has not yet documented which tools are supported.

Microsoft has not stated what happens on arrival, and no source says existing agents will behave differently when the location appears. Copilot Studio also has Power Platform data policies, a separate mechanism (see /concepts/data-policies/); do not assume one replaces the other.

## Risk assessment

**Data exposure**
- Until an Agents-location policy exists, the Purview DLP control documented for these agents is the Microsoft Copilot location restriction, which acts on sensitivity-labelled content when the agent (on Teams, SharePoint or Microsoft 365 Copilot) uses SharePoint knowledge, not on sensitive text typed into a prompt.
- Which tool calls are supported is not yet documented, so a policy may leave some tools uninspected.

**Security & identity**
- No change documented: the roadmap item describes inspection and blocking, not a change to the identity an agent uses.

**Autonomy & actions**
- Expect a blocked tool call to interrupt the step the agent was taking; confirm in the preview how each agent responds before scoping a policy to agents that run business processes.

**Change & support**
- Blocked prompts and responses will reach agent owners and the service desk as support calls; the user message for a block is not yet documented.
- Two DLP mechanisms (Purview DLP and Power Platform data policies) will govern the same agents, often owned by different teams.

## Cost and licensing

**Licence.** The licence that entitles a tenant to the Agents location is not yet published.

**Meter.** Purview's Copilot Studio page says managing AI interactions for Copilot Studio agents published to non-Microsoft channels requires pay-as-you-go billing. Purview pay-as-you-go is Azure based: the Microsoft 365 tenant must be associated with an active Azure subscription, and charges appear on the Azure bill. The Purview billing models page lists a **Data Security for Gen AI Applications** meter for non-Microsoft 365 AI interactions, measured as the number of requests or messages (prompts or responses). Whether Agents-location policies draw on that meter, and at what rate, is not yet published.

**Indirect costs.** Administrator time to choose the sensitive data to protect, test policies against each agent's tools, and triage DLP alerts.

## Scope

- **Who:** agents built in Copilot Studio, scoped per agent, according to the roadmap item. Which channels and environments are covered is not yet documented.
- **Roles:** roles for the Agents location are not yet published. For the existing Microsoft Copilot location, Microsoft lists roles including Purview Data Security AI Admin, Purview Compliance Administrator and Purview Security Administrator.
- **Cloud:** Worldwide (Standard Multi-Tenant), per the roadmap record.
- **Platform:** Web.
- **Rollout:** preview targeted for January CY2027, general availability for June CY2027.
- **Prerequisites:** for agents published to non-Microsoft channels, Purview pay-as-you-go billing (see Cost and licensing).

## Governance guidance

### Before rollout
- List the Copilot Studio agents that handle regulated data, with their channels and tools, so the first Agents-location policy can be scoped to them.
- Identify which of those agents are published to non-Microsoft channels, and agree with the owner of the Azure subscription who pays for Purview pay-as-you-go use.
- Review DLP policies for the Microsoft Copilot, Copilot Chat, and Copilot Cowork location that restrict labelled SharePoint content; they remain the documented DLP control for agents on Teams, SharePoint and Microsoft 365 Copilot.
- Agree with Power Platform administrators who owns Purview DLP and who owns Power Platform data policies for agents.

### At rollout
- Check the Locations page of a new DLP policy in the Microsoft Purview portal for the Agents location once the preview reaches the tenant.
- Create the first policy for one or two agents and test it against each tool those agents call before widening its scope.
- Tell the owners of in-scope agents which sensitive data the policy blocks, so they can recognise blocks in testing.

### After rollout
- Search the audit log for Copilot Studio interactions when investigating a match.
- Recheck licensing and the list of supported tool calls before general availability.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which Copilot Studio agents a DLP policy for the Agents location covers</strong><br><small>Agent</small><br><small class="controls__note">Planned by the roadmap item; preview targeted for January CY2027. Not in the DLP policy reference's locations at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a DLP policy applies to the Microsoft Copilot, Copilot Chat, and Copilot Cowork location</strong><br><small>User</small><br><small class="controls__note">Existing control. With SharePoint knowledge it can restrict Copilot Studio agents for Teams, SharePoint and Microsoft 365 Copilot by sensitivity label; it is not the Agents location.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPCompliancePolicy -Name &quot;Copilot Policy&quot; -Locations $loc -EnforcementPlanes @(&quot;CopilotExperiences&quot;)</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Searching audit records of Copilot Studio agent prompts and responses</strong><br><small>Tenant</small><br><small class="controls__note">Requires the Audit Logs or View-Only Audit Logs role. Run the cmdlet in Exchange Online PowerShell.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Search <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog</code> <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The Agents location itself is not yet documented, so no admin path, role or PowerShell parameter can be given for it at the time of writing (December 2026). The Microsoft Copilot location row is today's nearest control: it restricts processing of labelled content and is not a substitute for blocking sensitive text in prompts, responses or tool calls. Searching the audit log requires the Audit Logs or View-Only Audit Logs role. Power Platform data policies for Copilot Studio are configured separately and are not covered here.

## Open questions

- Which licence or Purview pay-as-you-go meter covers Agents-location policies, and does it differ between agents on Microsoft and non-Microsoft channels? Watch the Purview billing models page.
- Which tool calls and tool results are supported, and are an agent's knowledge sources inspected as well?
- Which roles can create an Agents-location policy, and will New-DlpCompliancePolicy support the location at preview?
- Does the location cover agents in every channel and environment, and what does a user see when a prompt, response or tool call is blocked?
- Will Microsoft create a default policy for the location, or does nothing apply until an administrator creates one? Watch Message center before the January CY2027 preview.

<!-- rationale
risk: Medium. Rated on today's behaviour continuing, as the default is not stated: the Purview DLP control documented for Copilot Studio agents today restricts content by sensitivity label for agents grounded in SharePoint, not sensitive text in prompts or tool calls.
cost: Variable. Purview's Copilot Studio page requires pay-as-you-go billing, charged through an Azure subscription, to manage interactions with agents published to non-Microsoft channels. The licence and any rate for the Agents location are not yet published.
impact: Low. Compliance and security administrators notice it first; users of an agent notice only once a policy scoped to that agent blocks a prompt, response or tool call.
-->

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Cost and licensing: Meter; Open questions / absence: Whether Agents-location policies draw on the Data Security for Gen AI Applications meter is not published. | Found: Data Security for Gen AI Applications | Applies to classification and protection of sensitive content for non-M365 AI interactions (prompts/responses) | Fix: Replace 'Whether Agents-location policies draw on that meter, and at what rate, is not yet published' with 'The published meter covers classification and protection of sensitive content for non-Microsoft 365 AI interactions (prompts and responses). A rate specific to the Agents location is not yet published.' Narrow the first Open question to 'What rate applies to the Agents location, and what entitlement covers agents on Microsoft channels?' The billing page's class already covers protection of non-Microsoft 365 prompts and responses; do not report that general reach as unconfirmed. Source: https://learn.microsoft.com/purview/purview-billing-models. | Source: https://learn.microsoft.com/purview/purview-billing-models
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model; licensing.notes; Cost and licensing: Licence; rationale: cost / licensing: Licensing is unknown specifically for the new Agents location. | Found: Searched: Purview DLP Copilot Studio Agents location licensing billing Data Security Gen AI rate; opened ai-copilot-studio and purview-billing-models, and read Purview service-description licensing excerpt. No Agents-specific entitlement is stated. | Fix: Set licensing.model to mixed to reflect Purview's published general billing models. Keep the Agents-specific gap and state in notes: 'Purview uses per-user licensing for Microsoft 365 sources and pay-as-you-go billing for non-Microsoft 365 sources. Managing interactions with Copilot Studio agents published to non-Microsoft channels requires pay-as-you-go billing. An entitlement specific to the Agents location is not yet published.' Sources: https://learn.microsoft.com/purview/purview-billing-models and https://learn.microsoft.com/purview/ai-copilot-studio.
- [supported, minor] Why it matters / behaviour: Copilot Studio agents invoke tools. | Found: The agent's orchestration runtime uses the description to determine when to invoke the tool. | Fix: Add https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/add-tools-custom-agent to sources; it documents the stated tool-invocation behaviour. | Source: https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/add-tools-custom-agent#tools-blocked-by-your-organization's-policies
-->
