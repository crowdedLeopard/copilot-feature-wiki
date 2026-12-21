---
title: "Microsoft Purview DLP: block sensitive data in Microsoft Foundry agent prompts, responses and tool calls"
slug: "microsoft-purview-dlp-for-microsoft-foundry-agents"
roadmapId: 582698
topic: "governance"
products: ["Microsoft Purview"]
summary: "Microsoft plans a Purview DLP Agents location for Foundry-built agents, scoped per agent, that blocks sensitive data in prompts, responses and tool calls. Preview is targeted for March CY2027; Purview pay-as-you-go billing applies to Foundry policies."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "June CY2027"
previewDate: "March CY2027"
risk: "medium"
cost: "variable"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "consumption"
  notes: "Purview's Foundry page says managing policies for Foundry AI interactions requires pay-as-you-go billing; the billing models page meters non-Microsoft 365 AI interactions by number of requests or messages. A rate specific to the Agents location is not yet published."
audiences: ["compliance","security","finops","service-owner"]
tags: ["purview","dlp","microsoft-foundry","agents","tools","sensitive-information-types","activity-explorer","pay-as-you-go","defender-xdr"]
sources:
  - title: "Microsoft 365 Roadmap item 582698"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582698"
    kind: "roadmap"
  - title: "Use Microsoft Purview to manage data security & compliance for Microsoft Foundry"
    url: "https://learn.microsoft.com/purview/ai-azure-foundry"
    kind: "learn"
  - title: "Data Loss Prevention policy reference"
    url: "https://learn.microsoft.com/purview/dlp-policy-reference"
    kind: "learn"
  - title: "New-DlpCompliancePolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy"
    kind: "learn"
  - title: "Learn about Microsoft Purview billing models"
    url: "https://learn.microsoft.com/purview/purview-billing-models"
    kind: "learn"
  - title: "Create and deploy data loss prevention policies"
    url: "https://learn.microsoft.com/purview/dlp-create-deploy-policy"
    kind: "learn"
  - title: "DLP rule that blocks sensitive information types in prompts to an Entra-registered AI app (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancerule"
    kind: "learn"
  - title: "Searching audit records of Foundry prompts and responses (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/audit-search"
    kind: "learn"
videos: []
related: ["microsoft-purview-dlp-for-copilot-studio-agents","microsoft-purview-data-loss-prevention-inline-dlp-for-prompts-for-microsoft-foundry-apps-a","microsoft-purview-azure-ai-foundry-integration-with-microsoft-purview-for-ai","sensitive-information-types","auditing"]
controls:
  - governs: "Which Microsoft Foundry agents a DLP policy for the Agents location covers"
    scope: "agent"
    ui: null
    api: null
    note: "Planned by the roadmap item; preview targeted for March CY2027. Not in the DLP policy reference's locations at the time of writing (December 2026)."
  - governs: "DLP rule that blocks sensitive information types in prompts to an Entra-registered AI app"
    scope: "app"
    ui: null
    api:
      kind: "powershell"
      call: "New-DlpComplianceRule -Policy <policy name> -ContentContainsSensitiveInformation @{Name = \"credit card number\"} -RestrictAccess @(@{setting=\"UploadText\";value=\"Block\"})"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancerule"
    note: "Today's documented route for Foundry, in Security & Compliance PowerShell. The app must integrate with the Microsoft Purview APIs to honour it. It is not the Agents location."
  - governs: "Searching audit records of Foundry prompts and responses"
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
confidence: "medium"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-12-08T00:19:29"
changes:
  - date: "2026-12-08"
    note: "New briefing: planned Purview DLP Agents location for Microsoft Foundry agents, with today's PowerShell route, audit search and the pay-as-you-go meter."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 51 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 53 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-21"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 53
  confirmed: 52
  unconfirmed: 1
  contradicted: 0
  attempts: 1
  hash: "446f071db8e7680b1fba8589a13ea741"
---

## What's changing

Microsoft plans to let administrators apply Microsoft Purview Data Loss Prevention (DLP) policies to agents built in Microsoft Foundry, Microsoft's Azure platform for building AI apps and agents. The roadmap item states that an administrator creates a DLP policy for an **Agents** location, scopes it to specific agents, and blocks sensitive information in user prompts, agent responses, and supported tool calls and tool results. Policy matches and actions are to appear in DLP alerts and Activity Explorer, and alerts are to flow to Defender.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. At the time of writing (December 2026) the DLP policy reference lists no Agents location. What Learn documents for Foundry today is narrower: Purview's Foundry page says support is only available for a DLP policy that blocks prompts based on sensitive information types, configured with a PowerShell cmdlet scoped to a specific Entra-registered AI app, and that the app honours it by integrating with the Microsoft Purview APIs. Which tool calls count as supported, and what a user sees when something is blocked, are not yet documented.

The item is In development, with preview targeted for March CY2027 and general availability for June CY2027, for the Worldwide (Standard Multi-Tenant) cloud on the web.

## Why it matters

Foundry agents call tools and return answers as well as taking prompts, and today's documented DLP route covers prompts only and depends on each app's developers integrating with the Purview APIs. An Agents location scoped per agent would let a compliance team start with the agents that handle regulated data and cover responses and tool traffic too. Expect tool calls and tool results to need the most testing, because Microsoft has not yet documented which tools are supported.

Microsoft has not stated what happens on arrival, and no source says existing agents will behave differently when the location appears. Learn already sets a condition worth carrying forward: Purview data security policies for Foundry interactions apply to API calls that use Microsoft Entra ID authentication with a user-context token, or that explicitly include user context. Whether the Agents location keeps that condition is not yet documented.

## Risk assessment

**Data exposure**
- Until an Agents-location policy exists, the documented DLP route for Foundry blocks sensitive information types in prompts only, and only where the app integrates with the Purview APIs; responses and tool results are not covered by it.
- Which tool calls are supported is not yet documented, so a policy may leave some of an agent's tools uninspected.

**Security & identity**
- For calls made without a user-context token or explicit user context, Learn says interactions are displayed in Purview Audit and DSPM for AI Activity Explorer only, so agents called without user context may sit outside policy enforcement today.

**Autonomy & actions**
- Expect a blocked tool call to interrupt the step the agent was taking; confirm in the preview how each agent responds before scoping a policy to agents that run business processes.

**Change & support**
- Blocked prompts and responses will reach Foundry agent owners and the service desk; the user message for a block is not yet documented.
- Policies are written by Purview administrators but the agents belong to Azure teams, so the people who see a block and the people who set the policy are usually different.

## Cost and licensing

**Licence and meter.** Purview's Foundry page says managing policies for Microsoft Foundry AI interactions with Microsoft Purview requires pay-as-you-go billing to be enabled in the organisation, and that Purview Audit includes Foundry data as part of the Purview licence. Purview pay-as-you-go is Azure based: the Microsoft 365 tenant must be associated with an active Azure subscription, and charges appear on an Azure bill at the end of the month (Purview billing models page). That page lists a **Data Security for Gen AI Applications** meter that applies to classification and protection of sensitive content for non-Microsoft 365 AI interactions (prompts and responses), measured as the number of requests or messages. Microsoft points to its Purview pricing page for pay-as-you-go prices.

**Not yet published.** A rate specific to the Agents location, and whether tool calls and tool results are counted on the same meter.

**Indirect costs.** Administrator time to choose the sensitive data to protect, test policies against each agent's tools, and triage the resulting DLP alerts.

## Scope

- **Who:** agents built in Microsoft Foundry, scoped per agent, according to the roadmap item.
- **Roles:** roles for the Agents location are not yet published. For DLP policies generally, the account that creates and deploys them must be a member of Compliance administrator, Compliance data administrator, Information Protection, Information Protection Admin or Security administrator.
- **Cloud:** Worldwide (Standard Multi-Tenant), per the roadmap record.
- **Platform:** Web.
- **Rollout:** preview targeted for March CY2027, general availability for June CY2027.
- **Prerequisites today:** Purview's Foundry page asks for Microsoft Purview Data Security to be enabled for Foundry, either in the Microsoft Foundry Control Plane or in Microsoft Defender for Cloud, and for pay-as-you-go billing to be enabled before Purview manages policies for Foundry interactions.

## Governance guidance

### Before rollout
- List the Foundry agents that handle regulated data, with the tools each one calls, so the first Agents-location policy can be scoped to them.
- Agree with the owner of the Azure subscription linked to Purview pay-as-you-go who pays for Data Security for Gen AI Applications use.
- Ask Foundry developers which agents call models with a user-context token or explicit user context, since Learn ties Foundry policy enforcement to that today.
- Take stock of any DLP rules already created with New-DlpComplianceRule for Entra-registered AI apps, so they are not duplicated by Agents-location policies.

### At rollout
- Check the locations offered for a new DLP policy in the Microsoft Purview portal once the March CY2027 preview reaches the tenant.
- Create the first policy for one or two agents and test it against each tool they call before widening its scope.
- Tell the owners of in-scope agents which sensitive data the policy blocks, so they recognise blocks in testing.

### After rollout
- Search the audit log for Foundry prompts and responses when investigating a policy match.
- Recheck the meter and the list of supported tool calls before general availability in June CY2027.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which Microsoft Foundry agents a DLP policy for the Agents location covers</strong><br><small>Agent</small><br><small class="controls__note">Planned by the roadmap item; preview targeted for March CY2027. Not in the DLP policy reference's locations at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>DLP rule that blocks sensitive information types in prompts to an Entra-registered AI app</strong><br><small>App</small><br><small class="controls__note">Today's documented route for Foundry, in Security &amp; Compliance PowerShell. The app must integrate with the Microsoft Purview APIs to honour it. It is not the Agents location.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DlpComplianceRule -Policy &lt;policy name&gt; -ContentContainsSensitiveInformation @{Name = &quot;credit card number&quot;} -RestrictAccess @(@{setting=&quot;UploadText&quot;;value=&quot;Block&quot;})</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancerule" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Searching audit records of Foundry prompts and responses</strong><br><small>Tenant</small><br><small class="controls__note">Requires the Audit Logs or View-Only Audit Logs role. Run the cmdlet in Exchange Online PowerShell.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Search <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog</code> <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The Agents location itself is not yet documented, so no admin path, role or PowerShell parameter can be given for it at the time of writing (December 2026); the EnforcementPlanes parameter of New-DlpCompliancePolicy lists Browser, CopilotExperiences, Application and Network. The New-DlpComplianceRule row is today's documented route for Foundry: it is configured in Security & Compliance PowerShell for a policy scoped to an Entra-registered app, and blocks only where the app integrates with the Purview APIs and enforces the result. Searching the audit log requires the Audit Logs or View-Only Audit Logs role.

## Open questions

- Which tool calls and tool results does the Agents location support, and are prompt agents and hosted agents both covered? Watch Purview's Foundry page.
- Does the Agents location still need the app to call the Purview APIs, or a user-context token, for enforcement to happen?
- What rate applies to Agents-location policies, and are tool calls and tool results counted on the Data Security for Gen AI Applications meter? Watch the Purview billing models page.
- Which roles can create an Agents-location policy, and will New-DlpCompliancePolicy gain a value for it at preview?
- Will Microsoft create a default policy for the location, or does nothing apply until an administrator creates one? Watch Message center before the March CY2027 preview.

<!-- rationale
risk: Medium. Rated on today's behaviour continuing, as the default is not stated: the DLP route Learn documents for Foundry today blocks prompts by sensitive information type only, and only for apps that integrate with the Purview APIs.
cost: Variable. Purview's Foundry page says managing policies for Foundry AI interactions requires pay-as-you-go billing, charged to an Azure subscription on the Data Security for Gen AI Applications meter. A rate specific to the Agents location is not yet published.
impact: Low. Compliance and security administrators and Foundry agent owners notice it first; agent users notice only once a policy scoped to their agent blocks something.
-->

<!-- verifier-findings (2026-12-21, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Why it matters; Governance guidance: Before rollout / applicability: Explicitly including user context is an independently documented alternative sufficient condition for current Foundry policy enforcement. | Found: Searched: Purview Foundry user context explicitly include user context data security policies; user_security_context Purview. Read Foundry policy note and linked OpenAI reference, then chat reference; found no passage establishing this alternative. | Fix: Replace the enforcement-condition sentence in Why it matters with 'Purview’s Foundry page says data security policies for Foundry interactions apply to API calls that use Microsoft Entra ID authentication with a user-context token.' Replace the Before rollout bullet with 'Ask Foundry developers which agents call models using Microsoft Entra ID authentication with a user-context token, since Purview’s Foundry page states that condition for policy enforcement today.' Source: https://learn.microsoft.com/purview/ai-azure-foundry.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing / behaviour: Microsoft Foundry is Microsoft's Azure platform for building AI apps and agents. | Found: Microsoft Foundry unifies agents, models, and tools under a single management grouping | Fix: Add https://learn.microsoft.com/azure/ai-foundry/what-is-azure-ai-foundry to sources for the Foundry platform description. | Source: https://learn.microsoft.com/azure/ai-foundry/what-is-azure-ai-foundry
- [supported, minor] Why it matters / behaviour: Foundry agents use tools and reason over user requests. | Found: Most projects on Foundry center on an agent: a model paired with instructions and tools that can reason over a request and take action. | Fix: Cite https://learn.microsoft.com/azure/ai-foundry/what-is-azure-ai-foundry for the statement about existing Foundry agents using tools. | Source: https://learn.microsoft.com/azure/ai-foundry/what-is-azure-ai-foundry
- [supported, minor] What's changing; Why it matters; Risk assessment: Data exposure; rationale: risk / behaviour: The current DLP route described on Purview's Foundry page blocks prompts by sensitive information type, not responses or tool results. | Found: Support today is only available for a DLP policy that blocks prompts based on sensitive information types. | Fix: Attribute prompt-only statements specifically to Purview's Foundry page. Replace 'responses and tool results are not covered by it' with "Purview's Foundry page describes prompt-only blocking; Microsoft's developer guidance also describes Agent Framework middleware passing prompts and responses to Purview and enforcing DLP policies." Cite https://learn.microsoft.com/purview/developer/secure-ai-with-purview#protect-against-data-leaks-and-insider-risks, which states 'Intercept and pass prompts and responses to Microsoft Purview' and 'Enforce your organization’s DLP policies in Microsoft Purview.' | Source: https://learn.microsoft.com/purview/ai-azure-foundry
-->
