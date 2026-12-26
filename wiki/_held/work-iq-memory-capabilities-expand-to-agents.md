---
title: "Work IQ: agents read a user's Copilot memory profile through Work IQ MCP"
slug: "work-iq-memory-capabilities-expand-to-agents"
roadmapId: 578869
topic: "copilot-studio"
products: ["Work IQ"]
summary: "A new Work IQ MCP path lets authorised agents read the signed-in user's Copilot memory profile. Microsoft says the memory read policy is on by default; set it before general availability in January 2027 if agents should not have it."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: "December CY2026"
risk: "high"
cost: "variable"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "mixed"
  notes: "Work IQ is available in Microsoft 365 Copilot experiences and agents for Microsoft 365 Copilot licensed users and is billed in Copilot Credits for custom and third-party agents and for users without that licence. No rate specific to the memory path is published."
audiences: ["m365-admin","security","compliance","finops"]
tags: ["work-iq","memory","mcp","personalisation","privacy","copilot-credits","spending-policies"]
sources:
  - title: "Microsoft 365 Roadmap item 578869"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=578869"
    kind: "roadmap"
  - title: "MC1539004: (Updated) Work IQ expands memory capabilities to agents"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1539004"
    kind: "message-center"
  - title: "Policy governance for Work IQ MCP"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/policy-governance-mcp"
    kind: "learn"
  - title: "Enhanced personalization control"
    url: "https://learn.microsoft.com/graph/control-enhanced-personalization-privacy"
    kind: "learn"
  - title: "Manage Copilot personalization and memory"
    url: "https://learn.microsoft.com/copilot/manage/copilot-personalization-memory"
    kind: "learn"
  - title: "Work IQ overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/"
    kind: "learn"
  - title: "Work IQ API overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/api-overview"
    kind: "learn"
  - title: "Work IQ MCP overview"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/overview"
    kind: "learn"
  - title: "Understand usage-based billing and cost management for Copilot Credits"
    url: "https://learn.microsoft.com/microsoft-365/copilot/usage-based-billing-overview-copilot-credits"
    kind: "learn"
  - title: "Whether the Work IQ MCP server is available to connected AI experiences and coding agents (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/manage-ai-experience-access"
    kind: "learn"
  - title: "Whether Copilot memory is generated (Enhanced personalization), for the tenant or an excluded group (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/enhancedpersonalizationsetting-update?view=graph-rest-beta"
    kind: "learn"
  - title: "Copilot Credits spent on Work IQ API, including policy and per-user limits (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    kind: "learn"
videos: []
related: ["memory","work-iq","m365-copilot-work-iq-apis-remote-mcp-server-support","spending-policies","work-iq-agent-policy-governance"]
controls:
  - governs: "Whether agents can read users' memory through Work IQ MCP (memory read policy)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > Tools > Registry > Work IQ MCP > Policy"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/policy-governance-mcp"
    api: null
    note: "MC1539004 places the memory read policy on this tab (it calls it Policies) and says it is enabled by default. Policy changes can take up to 24 hours to apply."
  - governs: "Whether the Work IQ MCP server is available to connected AI experiences and coding agents"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > Tools > Work IQ MCP > Block"
      docs: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/manage-ai-experience-access"
    api: null
    note: "Applies to the entire Work IQ MCP server, not only the memory path. AI Administrator role."
  - governs: "Whether Copilot memory is generated (Enhanced personalization), for the tenant or an excluded group"
    scope: "tenant"
    ui: null
    api:
      kind: "graph"
      call: "PATCH /beta/copilot/settings/people/enhancedpersonalization"
      docs: "https://learn.microsoft.com/graph/api/enhancedpersonalizationsetting-update?view=graph-rest-beta"
    note: "On by default; preview. The request body sets isEnabledInOrganization and, optionally, disabledForGroup. People Administrator is the least privileged delegated role. Turns memory off for all dependent features."
  - governs: "Copilot Credits spent on Work IQ API, including policy and per-user limits"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost management"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/usage-based-billing-overview-copilot-credits"
    api:
      kind: "graph"
      call: "PATCH /beta/copilot/costManagement/spendingPolicies/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    note: "The request body sets periodLimit and perUserLimit. Covers custom and third-party agent use; not specific to the memory path."
  - governs: "Which agents or users may read memory through Work IQ MCP (per-agent or per-user policy)"
    scope: "agent"
    ui: null
    api: null
    note: "Learn says per-user, per-app and per-agent policy templates aren't part of the initial policy control surface."
  - governs: "Retention rules for Copilot memory"
    scope: "tenant"
    ui: null
    api: null
    note: "Purview retention policies and labels don't apply to Copilot memory; Learn states there are no admin controls to enforce retention rules specifically for it."
confidence: "medium"
created: "2026-11-14"
updated: "2026-12-17"
roadmapModified: "2026-12-17T00:01:42"
changes:
  - date: "2026-11-14"
    note: "New briefing from roadmap item 578869."
  - date: "2026-11-16"
    note: "Added governance controls: admin UI paths and API equivalents, sourced to Microsoft Learn"
  - date: "2026-11-16"
    note: "Taken offline until a corrected version passes its check: a failed check no longer keeps a page online with a notice."
  - date: "2026-11-16"
    note: "Correction: narrowed the cloud wording, Graph call, agent memory path and retention, eDiscovery and audit statements; cost lowered to low."
  - date: "2026-11-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 49 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-16"
    note: "Correction: Work IQ API Copilot Credits billing now stated (cost variable, licensing consumption); removed the claim that no control over the memory path is documented."
  - date: "2026-11-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 58 statements not yet confirmed"
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 55 statements not yet confirmed"
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 53 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-20"
    note: "Correction: agent Memory path and retention now cite the memory management and privacy page, rollout wording updated, and the Graph call printed without its body."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 58 statements confirmed"
  - date: "2026-11-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 60 statements confirmed"
  - date: "2026-12-14"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 54 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-14"
    note: "Correction: stated how enhanced personalization and Work IQ MCP policies govern memory, replacing the claim that their interaction is undocumented; attributed the path to the roadmap as planned."
  - date: "2026-12-14"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 61 statements confirmed"
  - date: "2026-12-17"
    note: "Rewritten from MC1539004: preview from mid-December 2026 and GA in January 2027, memory read policy on by default, action now act-now; added Block, spending and retention rows; dropped the Copilot Studio agent Memory toggle."
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 84 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 88 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 7
verification:
  status: "held"
  date: "2026-12-26"
  version: 7
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 88
  confirmed: 86
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "95e982aadaf7ec2f2c31cedba559e0fd"
---

## What's changing

Work IQ MCP (the Model Context Protocol server through which agents reach Microsoft 365 data) gains a path, /memory/me/coreMemories, that returns the signed-in user's memory profile to authorised agents. Microsoft Learn does not yet describe this path, so what follows about its behaviour comes from the roadmap item and Microsoft's notice MC1539004.

The notice says the path supports only the fetch tool, that memory cannot be written or changed through Work IQ MCP, and that only the authenticated user's own profile is returned. At launch the profile includes Custom Instructions, Saved Memories and memories derived from chat history; the roadmap item also lists relevant work account data, which the notice does not. A new memory read policy for Work IQ MCP is enabled by default, like other read policies, and the notice says no admin action is required. If Enhanced personalization is off, Copilot Memory is off and is not available through the path. Each user's settings in Copilot Chat > Settings > Personalization are respected (Customize Copilot, Saved memories, Chat history & work insights), and changes to these and to Enhanced personalization can take up to 48 hours.

The roadmap status is In development, with preview targeted for December CY2026 and general availability for January CY2027. MC1539004 (updated 16 December 2026) gives public preview (Worldwide) beginning mid-December 2026 and completing by late December 2026, and general availability (Worldwide) beginning early January 2027 and completing by late January 2027. It sets no act-by date.

## Why it matters

Copilot memory is built from far more than what a user types into Copilot. Microsoft's [Enhanced personalization control](https://learn.microsoft.com/graph/control-enhanced-personalization-privacy) page lists Teams chats, Outlook emails, meeting transcripts, profile information, connector data and chats with AI assistants as data processed to generate it. This path hands that memory to agents with Work IQ MCP access, which can include custom and third-party agents. Because the memory read policy starts enabled, those agents can read it, subject to each user's personalisation settings, from the moment the path reaches the tenant unless an administrator acts.

The decision is therefore whether agents outside Microsoft 365 Copilot should see memory at all, and it has to be taken for the whole tenant: the Work IQ MCP policy layer has no per-agent or per-user setting in its initial release. Expect privacy and works council questions, because memory is not covered by Purview retention policies and memory actions are not audited in Purview.

## Risk assessment

**Data exposure**
- The profile carries inferences drawn from chats and work activity, so an agent can receive context about a user that no single document it could open would give it. The memory read policy (Work IQ MCP) is the documented switch for agent access.
- Before leaving the policy on, confirm how each custom or third-party agent stores, logs or forwards what it reads.

**Security & identity**
- Work IQ MCP authorises in layers: Microsoft Entra authentication, OAuth permissions, the signed-in user's permissions and the tenant policy. Learn states that policy can't grant access beyond what the signed-in user is already allowed to access, and the notice says a profile is not shared with other users.
- Which OAuth permission an agent needs for the memory path is not stated in the notice or on Learn.

**Autonomy & actions**
- Read only: the notice says memory cannot be written or modified through Work IQ MCP. Agents may still act on what they read without the user seeing which memories shaped the result.

**Change & support**
- Microsoft says the profile will keep evolving, so its contents may grow after any review. Learn's [personalisation and memory page](https://learn.microsoft.com/copilot/manage/copilot-personalization-memory) says admins can't restrict what type of information is added to Copilot memory, and that memory and personalization actions don't generate audit log entries in Purview.

## Cost and licensing

**Licence.** The [Work IQ overview](https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/) says Work IQ API access is independent of Microsoft 365 Copilot licensing: for Microsoft 365 Copilot licensed users Work IQ is available in all Microsoft 365 Copilot experiences and agents, and is subject to usage-based billing for custom and third-party agents; users without that licence are billed based on usage. MCP is one of the protocols of the Work IQ API ([Work IQ API overview](https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/api-overview)). Copilot memory itself is available to Copilot Chat users with and without a Microsoft Copilot licence.

**Meter.** Work IQ API usage consumes Copilot Credits shared with other eligible services, managed under Copilot > Cost management in the Microsoft 365 admin center, where "Work IQ API for custom apps and agents" is a listed service ([usage-based billing overview](https://learn.microsoft.com/microsoft-365/copilot/usage-based-billing-overview-copilot-credits)). See [Copilot Credits](/concepts/copilot-credits/).

**Spending limits.** Spending policies carry a policy limit and a per-user limit (row 4 of the controls table). The **Auto-apply new services** setting is enabled by default, so existing policies can pick up new services automatically. See [Spending policies](/concepts/spending-policies/).

**Not yet published.** A Copilot Credit rate for a call to the memory path.

**Indirect cost.** Privacy review, works council consultation where required, and user communication about what agents can read.

## Scope

- **Users:** those whose agents have access to the Work IQ MCP server and whose personalisation settings allow the information into their profile (MC1539004).
- **Clouds:** Worldwide (Standard Multi-Tenant), per the roadmap item.
- **Platforms:** Web.
- **Release phase:** Preview, then General Availability.
- **Roles:** the Work IQ MCP policy page asks for an account with permission to manage tenant-level Work IQ or Copilot settings; the Business Applications in Work IQ page names AI Administrator for its Microsoft 365 admin center settings, including the Work IQ MCP Block control. People Administrator is the least privileged role for the Enhanced personalization Graph call.
- **Prerequisite:** Enhanced personalization on (it is on by default).

## Governance guidance

### Before rollout
- Decide with privacy and compliance leads whether agents outside Microsoft 365 Copilot may read users' memory, given that Purview retention and audit do not cover memory.
- List the custom and third-party agents that connect to Work IQ MCP in your tenant, and who owns each one.
- Open Microsoft 365 admin center > Agents > Tools > Registry > Work IQ MCP > Policy and turn the memory read policy off if the answer is no; allow up to 24 hours to apply.
- Check which spending policies include the Work IQ API for custom apps and agents service, and their per-user limits.

### At rollout
- Tell users that connected agents can read their custom instructions, saved memories and chat-history memories, and point them to Copilot Chat > Settings > Personalization.
- Use the Enhanced personalization Graph setting with disabledForGroup for groups whose memory should not be generated at all.
- Confirm the policy decision took effect by testing a pilot agent's request to the memory path.

### After rollout
- Watch Copilot Credit consumption for the Work IQ API service under Copilot > Cost management.
- Re-review the policy each time Microsoft adds content to the memory profile.
- Use eDiscovery for data subject requests that involve saved and chat-history memories.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether agents can read users' memory through Work IQ MCP (memory read policy)</strong><br><small>Tenant</small><br><small class="controls__note">MC1539004 places the memory read policy on this tab (it calls it Policies) and says it is enabled by default. Policy changes can take up to 24 hours to apply.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Tools › Registry › Work IQ MCP › Policy <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/policy-governance-mcp" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the Work IQ MCP server is available to connected AI experiences and coding agents</strong><br><small>Tenant</small><br><small class="controls__note">Applies to the entire Work IQ MCP server, not only the memory path. AI Administrator role.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Tools › Work IQ MCP › Block <a href="https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/manage-ai-experience-access" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot memory is generated (Enhanced personalization), for the tenant or an excluded group</strong><br><small>Tenant</small><br><small class="controls__note">On by default; preview. The request body sets isEnabledInOrganization and, optionally, disabledForGroup. People Administrator is the least privileged delegated role. Turns memory off for all dependent features.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/copilot/settings/people/enhancedpersonalization</code> <a href="https://learn.microsoft.com/graph/api/enhancedpersonalizationsetting-update?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Copilot Credits spent on Work IQ API, including policy and per-user limits</strong><br><small>User</small><br><small class="controls__note">The request body sets periodLimit and perUserLimit. Covers custom and third-party agent use; not specific to the memory path.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost management <a href="https://learn.microsoft.com/microsoft-365/copilot/usage-based-billing-overview-copilot-credits" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/copilot/costManagement/spendingPolicies/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which agents or users may read memory through Work IQ MCP (per-agent or per-user policy)</strong><br><small>Agent</small><br><small class="controls__note">Learn says per-user, per-app and per-agent policy templates aren't part of the initial policy control surface.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Retention rules for Copilot memory</strong><br><small>Tenant</small><br><small class="controls__note">Purview retention policies and labels don't apply to Copilot memory; Learn states there are no admin controls to enforce retention rules specifically for it.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The memory read policy and the Block control act on Work IQ MCP; Enhanced personalization acts one step earlier, on whether memory is generated at all. Microsoft's Enhanced personalization page describes them as complementary: turning Enhanced personalization off stops memory generation and disables dependent features, while Work IQ MCP policies restrict agent access only. Blocking the Work IQ MCP server removes every Work IQ MCP tool, not just memory.

The Work IQ MCP policy is tenant-level: Learn states that per-user, per-app, per-agent or scenario-specific policy templates aren't part of the initial policy control surface. Microsoft Learn documents no API for the Work IQ MCP policy or the Block control at the time of writing (December 2026). Enhanced personalization has no admin centre page documented; it is set through Microsoft Graph beta. Saved memories and chat-history memories are stored in a hidden folder in the user's Exchange mailbox and are discoverable with eDiscovery; custom instructions aren't yet discoverable.

## Open questions

- Which Work IQ OAuth permission does an agent need to call /memory/me/coreMemories? Watch the Work IQ API permissions reference.
- Will the memory read policy gain per-agent or per-user scope, as the policy page says more granular controls might? Watch the Work IQ MCP policy governance page.
- Is each agent's fetch of the memory path recorded anywhere an administrator can review? Watch MC1539004 and the Work IQ MCP pages.
- What does "relevant work account data", listed on the roadmap item but not in the notice, include?
- Is a Copilot Credit rate published for memory path calls? Watch the usage-based billing overview.

<!-- rationale
risk: High. Memory built from users' chats, email and meeting transcripts becomes readable by agents with Work IQ MCP access, on by default, and the policy that governs it applies to the whole tenant with no per-agent option.
cost: Variable. Work IQ API use by custom and third-party agents is billed in Copilot Credits through usage-based billing; no rate specific to the memory path is published.
impact: Medium. Affects users whose agents have access to the Work IQ MCP server, and the administrators who decide whether those agents may read memory.
-->

<!-- verifier-findings (2026-12-26, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Cost and licensing: Not yet published / absence: A Copilot Credit rate for a call to the memory path is not yet published. | Found: Work IQ API consumption consists of two parts: variable charge for query-style consumption (grounding, retrieval, and reasoning) and a static usage component for actions and tools invoked through Work IQ. ... Static | Work IQ Tool API | 0.1 Copilot Credits per API call | Fix: Replace the Not yet published paragraph with 'Microsoft publishes a general Work IQ Tool API rate of 0.1 Copilot Credits per API call for actions and tools invoked through Work IQ; no memory-path-specific rate is published.' Cite https://www.microsoft.com/en-us/licensing/news/work-iq-general-availability. Keep the narrower memory-specific qualification in the licensing notes and rationale. | Source: https://www.microsoft.com/en-us/licensing/news/work-iq-general-availability
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: targetDate; summary; What's changing / record: General availability is targeted for January CY2027. | Found: "targetDate": "January CY2027", "status": "In development" | Fix: In the summary, replace 'set it before general availability in January 2027 if agents should not have it' with 'set it before the expected January 2027 general availability rollout if agents should not have it'.
- [supported, minor] What's changing: rollout paragraph / record: The notice gives Worldwide public preview beginning mid-December 2026 and completing by late December 2026. | Found: Public Preview (Worldwide): Beginning in mid-December 2026 (previously early December) and expected to complete by late December 2026 | Fix: Replace 'public preview (Worldwide) beginning mid-December 2026 and completing by late December 2026' with 'public preview (Worldwide) beginning mid-December 2026 and expected to complete by late December 2026'.
- [supported, minor] What's changing: rollout paragraph / record: The notice gives Worldwide general availability beginning early January 2027 and completing by late January 2027. | Found: General Availability (Worldwide): Beginning in early January 2027 (previously early December 2026) and expected to complete by late January 2027 (previously late December 2026) | Fix: Replace 'general availability (Worldwide) beginning early January 2027 and completing by late January 2027' with 'general availability (Worldwide) beginning early January 2027 and expected to complete by late January 2027'.
- [supported, minor] Cost and licensing: Licence / licensing: Copilot memory is available to Copilot Chat users with and without a Microsoft Copilot licence. | Found: Copilot personalization and memory are in preview and subject to change. ... Copilot memory is available to Copilot Chat users with and without a Microsoft Copilot license. | Fix: Replace the final Licence sentence with 'Copilot personalization and memory are in preview and subject to change; Copilot memory is available to Copilot Chat users with and without a Microsoft Copilot licence.' | Source: https://learn.microsoft.com/copilot/manage/copilot-personalization-memory
- [supported, minor] controls[3].api / command: PATCH /beta/copilot/costManagement/spendingPolicies/{id} updates a spending policy. | Found: APIs under the /beta version are subject to change. Use of these APIs in production applications is not supported. ... PATCH /copilot/costManagement/spendingPolicies/{id} | Fix: Add 'Microsoft Graph beta; subject to change and not supported for production applications.' to controls[3].note and its rendered note. Keep the method, versioned path and request properties. | Source: https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: The eDiscovery control recommended in the checklist has no corresponding controls-table row. | Found: Use eDiscovery for data subject requests that involve saved and chat-history memories. The table covers memory read policy, server Block, Enhanced personalization, spending policies, per-agent/user policy and retention, but not eDiscovery. | Fix: Remove 'Use eDiscovery for data subject requests that involve saved and chat-history memories.' from the After rollout checklist. Keep the supported eDiscovery explanation in Governance controls; do not add a row.
-->
