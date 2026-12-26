---
title: "Work IQ: Context IQ adds agents, skills and content sources to the prompt menu"
slug: "work-iq-expandedcontextiq"
roadmapId: 570854
topic: "copilot-studio"
products: ["Work IQ","Microsoft Copilot (Microsoft 365)"]
summary: "Context IQ in Copilot Chat on the web now lets users find and pick agents, skills and more content sources while writing a prompt. The item is Launched; check which agents and skills are available before users find them."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "November CY2026"
previewDate: "October CY2026"
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "mixed"
  notes: "Agents come with Microsoft 365 Copilot (Premium); Basic licences include public-data agents, and shared-tenant-data agents are pay-as-you-go. Copilot Chat skills are for Microsoft Copilot (Premium) users. No charge for the menu itself is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["work-iq","context-iq","copilot-chat","m365-copilot","agents","skills","plugins","agent-registry","pay-as-you-go"]
sources:
  - title: "Microsoft 365 Roadmap 570854"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=570854"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/copilot/improve/release-notes"
    kind: "learn"
  - title: "Build skills for Microsoft 365 Copilot Chat"
    url: "https://learn.microsoft.com/plugins/build-copilot-chat-skills"
    kind: "learn"
  - title: "Purchase and manage agents in Copilot Chat"
    url: "https://learn.microsoft.com/copilot/manage/manage-agents-copilot-chat"
    kind: "learn"
  - title: "Governance and lifecycle actions for agents available in Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions"
    kind: "learn"
  - title: "Manage plugins, skills, and MCP servers"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers"
    kind: "learn"
  - title: "Administer Microsoft 365 Copilot plugins"
    url: "https://learn.microsoft.com/plugins/administrator-guide"
    kind: "learn"
  - title: "copilotPackage: block"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    kind: "learn"
  - title: "copilotPackage resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/resources/copilotpackage"
    kind: "learn"
  - title: "copilotPolicySetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotpolicysetting"
    kind: "learn"
  - title: "Agent settings in Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-settings"
    kind: "learn"
videos: []
related: ["m365-copilot-work-context-suggestions-in-copilot-chat-contextiq-menu","skills","agent-registry","plugins","work-iq"]
controls:
  - governs: "Tenant-wide switch for the new agent, skill and source choices in the Context IQ menu"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (December 2026)."
  - governs: "Whether an agent can be used by anyone in the organisation (block or unblock)"
    scope: "agent"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > All agents > agent > Block"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions"
    api:
      kind: "graph"
      call: "POST https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}/block"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    note: "Beta API; needs a Microsoft Agent 365 licence and delegated CopilotPackages.ReadWrite.All. SharePoint and Foundry agents are blocked in Copilot Chat only."
  - governs: "Whether a plugin or standalone skill package can be used by users and agents (block)"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Agents > Tools > Plugins > plugin or skill > Block"
      docs: "https://learn.microsoft.com/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers"
    api:
      kind: "graph"
      call: "POST https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}/block"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    note: "A skill bundled in a plugin cannot be blocked on its own; block the package. Package element types include AgentSkills."
confidence: "medium"
created: "2026-11-18"
updated: "2026-12-12"
roadmapModified: "2026-12-11T23:02:19"
changes:
  - date: "2026-11-18"
    note: "First briefing for roadmap item 570854; Microsoft Learn does not yet describe the expansion, so it rests on the roadmap text and the existing Context IQ menu."
  - date: "2026-11-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 48 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-18"
    note: "Corrected after verification: agent billing rules for Copilot Chat (Basic) licences, the Agent 365 licence and permission for the packages API, and the November CY2026 target wording."
  - date: "2026-11-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 52 statements confirmed"
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 55 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-19"
    note: "Corrected the agent-blocking automation: the row now gives the Graph block operation (beta, preview) in place of the list call, which stays in the notes as an inventory operation."
  - date: "2026-11-19"
    note: "Corrected the licensing model to mixed, with the published Copilot Chat entitlement and agent billing rules, and reworded the package inventory API note to match the Learn pages."
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 61 statements confirmed"
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 71 statements confirmed"
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 84 statements confirmed"
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 74 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Corrected after verification: the governance notes now state that blocking restricts an agent's use across the organisation, and the cost rationale now agrees with the cost section on existing agent billing rules."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 80 statements confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 79 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-11"
    note: "Corrected after verification: blocking an agent created in SharePoint or Microsoft Foundry only affects its availability in Copilot Chat; the inventory path now includes the Registry tab."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 80 statements confirmed"
  - date: "2026-12-12"
    note: "Status moved to Launched; added the Premium-only licence for Copilot Chat skills and a row for blocking plugin and skill packages."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 62 statements confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 62 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 62 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 80 statements not yet confirmed"
version: 7
verification:
  status: "verified-with-gaps"
  date: "2026-12-26"
  version: 7
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 80
  confirmed: 80
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "018b8d5c72d0095a1efea79089253a1c"
---

## What's changing

The roadmap item, now marked Launched, expands Context IQ, the menu in Copilot Chat that users open to ground a prompt in chosen content, so that users can discover and select additional agents, skills and content sources while composing prompts. Microsoft Learn does not describe this expansion yet, so which agents, skills and sources appear, and how the menu presents them, rests on the roadmap text.

The menu already grounds prompts in chosen content. The Microsoft 365 Copilot release notes say Context IQ lets users search for and select Microsoft Teams channels, so responses are grounded in a specific channel, and that users can search for and select SharePoint Lists through the Context IQ menu.

Skills are a separate, documented capability. Microsoft's skills page says skills in Copilot Chat are generally available, that users can select an installed skill explicitly or let Copilot select it automatically when it is relevant, and that users control automatic invocation for each skill.

The roadmap record shows the item as Launched, with a preview target of October CY2026 and a general availability target of November CY2026, release phases General Availability and Preview, the Worldwide (Standard Multi-Tenant) cloud and the Web platform. It has no more-info link, and no Message Center post was supplied for it.

## Why it matters

Putting agents and skills in the same menu as files and channels moves part of the choice of what Copilot uses from tenant settings to the user's selection in the prompt box. The controls that decide what a user can pick are therefore the existing agent and plugin controls in the Microsoft 365 admin center, and a tenant that has not reviewed its agent registry or its skills will expose whatever is available today.

Microsoft has not stated whether the new choices appear for everyone on arrival or need an admin step. With the item marked Launched, plan as though users may already see them: review blocked and available agents and skills now, and brief the service desk.

## Risk assessment

**Data exposure**

- An agent or source picked in the menu widens what one prompt draws on. Which content sources are added is not described by Microsoft. The release notes say the SharePoint Lists integration supports Microsoft 365 security and compliance policies for data access; Microsoft has not said the same of the new sources.
- Skill files a user uploads to Copilot Chat are stored in tenant-scoped SharePoint Embedded containers, where sensitivity labels are retained and label policies honoured, according to the skills page.

**Security & identity**

- Blocking an agent or a plugin does not necessarily revoke connected-service permissions or credentials, as the agent actions page warns.

**Autonomy & actions**

- Copilot can select a skill automatically when it is relevant, unless the user turns automatic invocation off for that skill. Skill scripts have no network access at runtime except during browser use, according to the skills page.

**Change & support**

- Users will see new choices in the prompt box. Expect questions about missing items: skills in Copilot Chat are not available to Copilot Chat (Basic) users, and are not supported in tenants that use Microsoft Purview Information Barriers.

## Cost and licensing

**Agents.** The page [Purchase and manage agents in Copilot Chat](https://learn.microsoft.com/copilot/manage/manage-agents-copilot-chat) says the use of agents comes with the Microsoft 365 Copilot (Premium) licence. Declarative agents grounded in instructions and public websites are included with Copilot Chat (Basic) and Microsoft 365 Copilot (Basic) and (Premium). For Basic licences, agents that access shared tenant data are billed on metered consumption through a Copilot Studio subscription, and pay-as-you-go agents are turned off by default for Basic users.

**Skills.** The page [Build skills for Microsoft 365 Copilot Chat](https://learn.microsoft.com/plugins/build-copilot-chat-skills) says skills in Copilot Chat are currently available only to users with Microsoft Copilot (Premium).

**The menu.** Microsoft publishes no separate licence, price or meter for selecting items in Context IQ at the time of writing (December 2026). The indirect cost is admin time to review agents and skills and to brief users. See [Copilot Credits](/concepts/copilot-credits/) for how metered agent use is billed.

## Scope

The roadmap record lists Worldwide (Standard Multi-Tenant) as the cloud and Web as the platform, with the products Work IQ and Microsoft Copilot (Microsoft 365). It does not list the US Government clouds; that is a record fact, not a statement that the feature is unavailable there.

Which users see which choices is not stated for the menu. Documented limits that bear on what users can pick include the licence rules above, the Information Barriers restriction on skills, and the agent and plugin controls in the Microsoft 365 admin center.

## Governance guidance

### Before rollout

- Review the agents users can reach under Agents > All agents in the Microsoft 365 admin center, and block any that should not be selectable in Copilot Chat.
- Review plugins and skill packages under Agents > Tools > Plugins, and block those you do not want users or agents to use.
- Check whether any skill you want to stop is bundled in a plugin, because a bundled skill is governed by its plugin's controls.
- Brief the service desk that Basic users will not see skills, and that blocked agents and plugins cannot be used.

### At rollout

- Test the Context IQ menu in Copilot Chat on the web with a Premium user, a Basic user and a blocked agent, and record what each sees.
- Watch Message center and the Microsoft 365 Copilot release notes for a note on this item that gives a default or a setting.

### After rollout

- Recheck Agents > All agents and Agents > Tools for agents and skills added since your last review.
- Compare user reports of unexpected agents, skills or sources in the menu with your blocked list.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch for the new agent, skill and source choices in the Context IQ menu</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether an agent can be used by anyone in the organisation (block or unblock)</strong><br><small>Agent</small><br><small class="controls__note">Beta API; needs a Microsoft Agent 365 licence and delegated CopilotPackages.ReadWrite.All. SharePoint and Foundry agents are blocked in Copilot Chat only.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › All agents › agent › Block <a href="https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}/block</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a plugin or standalone skill package can be used by users and agents (block)</strong><br><small>App</small><br><small class="controls__note">A skill bundled in a plugin cannot be blocked on its own; block the package. Package element types include AgentSkills.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Agents › Tools › Plugins › plugin or skill › Block <a href="https://learn.microsoft.com/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST https://graph.microsoft.com/beta/copilot/admin/catalog/packages/{id}/block</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant setting for the Context IQ menu or its new choices at the time of writing (December 2026). The Copilot policy settings API lists five supported settings, none of them for Context IQ. The levers today are on what can be selected, not on the menu.

Blocking an agent restricts access to it across the organisation. For agents created with Microsoft Copilot Agent Builder or Copilot Studio it affects Microsoft Copilot and other host products; for agents created with SharePoint or Microsoft Foundry it only affects availability in Microsoft Copilot Chat.

Blocking a plugin package also blocks its included agents. An individual skill inside a package cannot be blocked today; apply the package's controls. Associated MCP servers and connectors can remain available to other plugins, and MCP servers are governed separately under Agents > Tools > Registry.

The Graph block operation is a beta API, requires a Microsoft Agent 365 licence and the delegated CopilotPackages.ReadWrite.All permission. Packages can contain agents or skills: the package resource lists AgentSkills among its element types.

## Open questions

- Which agents, skills and content sources does the Context IQ menu now show, and does it follow the Work IQ button in Copilot Chat? Watch the Microsoft 365 Copilot release notes.
- Did the new choices appear for all users on arrival, and will Microsoft add a tenant setting for the menu? Watch Message center.
- Do personal skills that users upload in Copilot Chat appear in the Agents > Tools registry, where they could be blocked?
- Can an agent selected from the menu take actions, or only ground the response?
- Do the new content sources honour the same security and compliance policies Microsoft states for SharePoint Lists in Context IQ?

<!-- rationale
risk: Medium. Users can pull agents, skills and extra sources into a prompt with one selection; agent and skill blocking in the Microsoft 365 admin center applies, but Microsoft documents no switch for the menu itself.
cost: Low. Microsoft publishes no separate charge for the menu; the known cost is admin and communication time. Agents chosen from it keep their published billing, with shared-data agents metered for Basic licences.
impact: Medium. It changes the prompt box in Copilot Chat on the web for people who compose prompts, and which agents and skills they see depends on their licence and on admin settings.
-->

<!-- verifier-findings (2026-12-26, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters / behaviour: Context IQ already offers file selection in Copilot Chat. | Found: Access cloud files via Context IQ in Microsoft 365 Copilot Chat [Web]. Easily include relevant documents in your chats with Context IQ suggestions. Now access "Browse Cloud Files" from the "Attach Cloud Files" button. | Fix: Add https://learn.microsoft.com/copilot/improve/release-notes-archive to sources to support the existing file-selection statement. | Source: https://learn.microsoft.com/copilot/improve/release-notes-archive
-->
