---
title: "Copilot Chat: scope prompts to Loop Notebooks content with Context IQ in the Files tab"
slug: "m365-microsoft-copilot-copilot-chat-loop-notebooks-in-contextiq"
roadmapId: 473447
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Copilot Chat users can use Context IQ to scope a prompt to their Loop Notebooks content in the Files tab. Launched on the web; no admin action is required, but Microsoft Learn does not yet describe the feature."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's Copilot requirements page says Copilot Chat is available to users with an eligible Microsoft 365 subscription. Nothing specific to this feature, such as whether it needs a Microsoft 365 Copilot licence, is published."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["copilot-chat","context-iq","microsoft-loop","copilot-notebooks","cloud-policy","m365-copilot"]
sources:
  - title: "Admin policies for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    kind: "learn"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Archived Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes-archive"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 473447"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=473447"
    kind: "roadmap"
videos: []
related: ["copilot-notebooks","cloud-policy"]
controls:
  - governs: "Whether users can create and view Copilot Pages and Copilot Notebooks"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Create and view Copilot Pages and Copilot Notebooks"
      docs: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    api: null
    note: "Applies to Copilot Pages and Copilot Notebooks; the page does not mention Loop Notebooks or Context IQ. Not configured means available."
  - governs: "Tenant or user switch for scoping Copilot Chat prompts to Loop Notebooks content"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft documents no setting for this Context IQ scope at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-02-27T23:15:13"
changes:
  - date: "2026-12-05"
    note: "New briefing: Context IQ in Copilot Chat can scope prompts to Loop Notebooks content; launched, with no dedicated admin control documented."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 42 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-05"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 42
  confirmed: 38
  unconfirmed: 3
  contradicted: 1
  attempts: 1
  hash: "2873ae11cdb5eb87c0703297a9441d20"
---

## What's changing

When a user grounds a prompt in Copilot Chat, they can use Context IQ to scope it to their Loop Notebooks content from the Files tab. Microsoft's Copilot release notes describe Context IQ in Copilot Chat as a way to "include relevant documents in your chats with Context IQ suggestions".

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The roadmap does not say which notebooks appear (a user's own, or shared ones too), and Microsoft Learn does not use the name "Loop Notebooks" at the time of writing (December 2026). Learn does document Copilot Notebooks, which are stored in the same user-owned SharePoint Embedded container as Loop My workspace, but Microsoft has not said whether the roadmap's "Loop Notebooks" are Copilot Notebooks.

The roadmap item lists the feature as **Launched**, General Availability, with a target of December CY2025, on the Web platform, in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

This is a convenience for users rather than a new data path: the roadmap describes users narrowing a prompt to their own notebook content. The roadmap describes it as something each user chooses to do in the Files tab, and Microsoft documents no admin switch for it, so if nobody acts it is simply available to Copilot Chat users on the web.

The service-owner work is small: be ready to answer questions about where "Loop Notebooks" content lives and why it appears in the Files tab, and, if your organisation has turned off Copilot Notebooks through Cloud Policy, confirm with Microsoft whether that setting also hides this content in Context IQ.

## Risk assessment

**Data exposure**
- The roadmap describes scoping to "your" Loop Notebooks content, which narrows grounding rather than widening it. Microsoft has not described whether shared notebooks also appear; check this before telling users what they will see.

**Security & identity**
- No change described: the roadmap names no new sign-in, permission or connector.

**Autonomy & actions**
- No change: the feature selects content for grounding a prompt and the roadmap describes no action taken on that content.

**Change & support**
- Expect questions about the name: Microsoft Learn documents Copilot Notebooks and Loop workspaces, not "Loop Notebooks", so help-desk staff should be told which items users are likely to see in the Files tab once Microsoft clarifies.

## Cost and licensing

- **Licence.** The Microsoft Copilot requirements page states that Microsoft Copilot Chat is available to users with an eligible Microsoft 365 subscription. Whether scoping to Loop Notebooks content needs a Microsoft 365 Copilot licence is not yet published.
- **Meter.** No meter or charge specific to this feature is published.
- **Indirect costs.** User communication and help-desk briefing.

## Scope

- **Users:** Copilot Chat users who have Loop Notebooks content, according to the roadmap.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the roadmap lists it.
- **Platform:** Web.
- **Rollout:** the roadmap status is Launched (General Availability), target December CY2025.
- **Prerequisites:** not stated beyond access to Copilot Chat.

## Governance guidance

### Before rollout
- Confirm whether your tenant has set the **Create and view Copilot Pages and Copilot Notebooks** Cloud Policy setting, and for which groups, so you know who can create notebooks at all.
- Check with Microsoft (Message center or a support case) whether "Loop Notebooks" in this roadmap item means Copilot Notebooks, Loop workspaces or both.

### At rollout
- Brief the help desk that the Files tab in Copilot Chat on the web can now offer Loop Notebooks content as a Context IQ scope.
- Tell Copilot Chat users that they can narrow a prompt to their notebook content from the Files tab.

### After rollout
- Review user feedback on which notebooks appear in the Files tab and record the answer in your internal Copilot guidance.
- Re-check the Microsoft 365 Copilot release notes and the Copilot Notebooks admin pages for documentation of this feature.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create and view Copilot Pages and Copilot Notebooks</strong><br><small>Group</small><br><small class="controls__note">Applies to Copilot Pages and Copilot Notebooks; the page does not mention Loop Notebooks or Context IQ. Not configured means available.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Create and view Copilot Pages and Copilot Notebooks <a href="https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Tenant or user switch for scoping Copilot Chat prompts to Loop Notebooks content</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft documents no setting for this Context IQ scope at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft documents no setting for this Context IQ scope on its own at the time of writing (December 2026). The Copilot controls listed for Copilot Chat cover pinning, Copilot actions, agents, web search and removing access to Copilot Chat, not individual reference sources.

The Cloud Policy row governs Copilot Pages and Copilot Notebooks. Its page does not mention Loop Notebooks or Context IQ, so whether it hides Loop Notebooks content in this picker is not documented. A Cloud Policy change takes up to 90 minutes to apply where policy configurations already existed, and up to 24 hours where there were none. Disabling it does not delete existing notebooks.

## Open questions

- Are the roadmap's "Loop Notebooks" the Copilot Notebooks that Microsoft Learn documents, Loop workspaces, or something else? Watch the Microsoft 365 Copilot release notes.
- Does the Files tab show only notebooks the user owns, or also notebooks shared with them?
- Does disabling **Create and view Copilot Pages and Copilot Notebooks** in Cloud Policy remove this content from Context IQ in Copilot Chat?
- Does scoping to Loop Notebooks content work for Copilot Chat users without a Microsoft 365 Copilot licence?

<!-- rationale
risk: Low. The roadmap describes a way for users to narrow grounding to their own Loop Notebooks content; the roadmap describes no new connector, action or sharing route.
cost: Low. Copilot Chat is available to users with an eligible Microsoft 365 subscription; no price or meter specific to this feature is published, so the known cost is user communication.
impact: Low. Only Copilot Chat users who keep Loop Notebooks content and choose to scope a prompt to it will notice; nothing changes for anyone else.
-->

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters; rationale: risk / behaviour: The roadmap describes grounding in notebooks the user owns. | Found: Searched: "Loop Notebooks" Context IQ Copilot Chat Files tab licensing shared notebooks admin settings; "Loop Notebooks" licensing price meter prerequisites shared Context IQ. Read roadmap and relevant Learn results; "your" is not an ownership restriction. | Fix: Replace 'their own notebook content' with 'their Loop Notebooks content' in Why it matters, and replace 'their own Loop Notebooks content' with 'their Loop Notebooks content' in the risk rationale.
- [unsupported, major] Why it matters / behaviour: This feature is not a new data path. | Found: Searched: Copilot Chat Context IQ Loop Notebooks reference source disable admin switch license price meter; "Loop Notebooks" "ContextIQ". Read roadmap, archived release notes and privacy-and-protections search excerpt; none establishes unchanged data access for this feature. | Fix: Replace 'This is a convenience for users rather than a new data path: the roadmap describes users narrowing a prompt to their own notebook content.' with 'This is a convenience for users: the roadmap describes scoping a prompt to their Loop Notebooks content.'
- [contradicted, blocker] controls[0].note; Governance controls table; Governance guidance: Before rollout / default: Not configured means Copilot Pages and Copilot Notebooks are available, without qualification. | Found: If your organization disabled the creation of OneDrive, regardless of the setting noted here, these people in your organization can't create Copilot Pages or Copilot Notebooks. | Fix: Replace 'Not configured means available.' in the row note and rendered table with 'Not configured makes creation and integration available, except users whose OneDrive creation is disabled cannot create Copilot Pages or Copilot Notebooks.' In Before rollout, replace 'so you know who can create notebooks at all' with 'to understand the policy restriction on notebook creation'. Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.notes; Cost and licensing; rationale: cost / licensing: The Copilot requirements page says Copilot Chat is available with an eligible Microsoft 365 subscription. | Found: Copilot Chat (Basic) is the standalone baseline experience included with eligible Microsoft 365 licenses. | Fix: Replace the attribution in licensing.notes and Cost and licensing with: 'The Microsoft Copilot overview says Copilot Chat (Basic) is included with eligible Microsoft 365 licenses.' Cite https://learn.microsoft.com/copilot/plan/copilot-overview, which is already in sources; the requirements page now states that a Microsoft Copilot license is not required for Copilot Chat. | Source: https://learn.microsoft.com/copilot/plan/copilot-overview
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The group Cloud Policy path is Microsoft 365 Apps admin center > Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Create and view Copilot Pages and Copilot Notebooks. | Found: In Configure Settings, choose one of the following settings: For Create and view Copilot Pages and Copilot Notebooks | Fix: Keep the path. Add https://learn.microsoft.com/deployoffice/admincenter/overview-cloud-policy to sources; it confirms the Microsoft 365 Apps admin center surface and the route to policy configurations, while the existing cited article documents the setting and remaining steps. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration
- [unsupported, minor] rationale: impact / default: Nothing changes for anyone who does not keep Loop Notebooks content and choose to scope a prompt to it. | Found: Searched: "Loop Notebooks" "Files" Copilot release notes; "Loop Notebooks" "ContextIQ". Read roadmap and relevant Learn results; they establish the scoping capability, not an assurance that all other users' experience is unchanged. | Fix: Remove '; nothing changes for anyone else' from the impact rationale. Keep the low impact judgement without this absolute assertion about other users.
-->
