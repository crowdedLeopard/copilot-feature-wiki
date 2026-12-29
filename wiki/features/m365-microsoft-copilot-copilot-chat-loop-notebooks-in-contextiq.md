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
  notes: "The Microsoft Copilot overview says Copilot Chat (Basic) is included with eligible Microsoft 365 licenses. Nothing specific to this feature, such as whether it needs a Microsoft 365 Copilot licence, is published."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["copilot-chat","context-iq","microsoft-loop","copilot-notebooks","cloud-policy","m365-copilot"]
sources:
  - title: "Admin policies for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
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
    note: "The page does not mention Loop Notebooks or Context IQ. Not configured makes creation and integration available, except users whose OneDrive creation is disabled cannot create Copilot Pages or Copilot Notebooks."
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
  - date: "2026-12-05"
    note: "Corrected: the Cloud Policy default now notes that users with OneDrive creation disabled cannot create notebooks; removed wording about own notebooks and no new data path; licensing now cites the Copilot overview."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 46 statements not yet confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 41 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 43 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 44 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 44
  confirmed: 44
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "a66df9688b2d94cb5c4b73c53b0f8104"
---

## What's changing

When a user grounds a prompt in Copilot Chat, they can use Context IQ to scope it to their Loop Notebooks content from the Files tab. Microsoft's Copilot release notes describe Context IQ in Copilot Chat as a way to "include relevant documents in your chats with Context IQ suggestions".

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The roadmap does not say which notebooks appear (a user's own, or shared ones too), and Microsoft Learn does not use the name "Loop Notebooks" at the time of writing (December 2026). Learn does document Copilot Notebooks, which are stored in the same user-owned SharePoint Embedded container as Loop My workspace, but Microsoft has not said whether the roadmap's "Loop Notebooks" are Copilot Notebooks.

The roadmap item lists the feature as **Launched**, General Availability, with a target of December CY2025, on the Web platform, in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

This is a convenience for users: the roadmap describes scoping a prompt to their Loop Notebooks content. The roadmap describes it as something each user chooses to do in the Files tab, and Microsoft documents no admin switch for it, so if nobody acts it is simply available to Copilot Chat users on the web.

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

- **Licence.** The Microsoft Copilot overview says Copilot Chat (Basic) is included with eligible Microsoft 365 licenses. Whether scoping to Loop Notebooks content needs a Microsoft 365 Copilot licence is not yet published.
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
- Confirm whether your tenant has set the **Create and view Copilot Pages and Copilot Notebooks** Cloud Policy setting, and for which groups, to understand the policy restriction on notebook creation.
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
<tr><td data-label="Control"><strong>Whether users can create and view Copilot Pages and Copilot Notebooks</strong><br><small>Group</small><br><small class="controls__note">The page does not mention Loop Notebooks or Context IQ. Not configured makes creation and integration available, except users whose OneDrive creation is disabled cannot create Copilot Pages or Copilot Notebooks.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Create and view Copilot Pages and Copilot Notebooks <a href="https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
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
risk: Low. The roadmap describes a way for users to narrow grounding to their Loop Notebooks content; the roadmap describes no new connector, action or sharing route.
cost: Low. The Microsoft Copilot overview says Copilot Chat (Basic) is included with eligible Microsoft 365 licenses; no price or meter specific to this feature is published, so the known cost is user communication.
impact: Low. Only Copilot Chat users who keep Loop Notebooks content and choose to scope a prompt to it will notice.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].api; Governance controls table / absence: No automation is documented for the group-scoped notebook policy shown in this row. | Found: Searched: "Create and view Copilot Pages and Copilot Notebooks" Graph PowerShell API group. Read notebook admin policy, Cloud Policy overview and graph/utcm-copilot-resources: TCM supports tenant-level policies only and fails when the setting is in a group-level policy. | Fix: Keep controls[0].api null. Append to its note and the matching table note: 'No group-scoped automation is documented. Microsoft Graph Tenant Configuration Management supports this setting in preview only in tenant-level policies; it fails if the setting is configured in any group-level policy.' Add https://learn.microsoft.com/graph/utcm-copilot-resources#prerequisites-and-permissions to sources.
- [supported, minor] Governance controls: general Copilot controls / behaviour: Microsoft documents controls for pinning Copilot Chat. | Found: Pin Microsoft Copilot Chat | Control whether Chat is pinned in supported app navigation. | Fix: Add https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center and https://learn.microsoft.com/copilot/manage/manage-copilot-chat to sources for the paragraph describing pinning, Copilot actions, agents, web search and removing access. | Source: https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center
-->
