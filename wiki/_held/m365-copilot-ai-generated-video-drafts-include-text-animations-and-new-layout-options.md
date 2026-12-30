---
title: "Microsoft Clipchamp: text animations and new layouts in Copilot-generated video drafts"
slug: "m365-copilot-ai-generated-video-drafts-include-text-animations-and-new-layout-options"
roadmapId: 557560
topic: "m365-copilot"
products: ["Microsoft Clipchamp","Microsoft Copilot (Microsoft 365)"]
summary: "Video drafts that Copilot generates in Clipchamp now include text animations and new layout options. The roadmap lists it as launched. Copilot Credits spending policies that cover Clipchamp video creation still govern who can use it."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac","Web"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "variable"
impact: "low"
defaultState: "on"
action: "none"
licensing:
  model: "mixed"
  notes: "Microsoft's help page says AI video creation needs a work account, a Microsoft 365 plan and access to Copilot Chat, with Clipchamp enabled by an administrator; it is turned off by default and must also be enabled by an IT administrator. Microsoft Learn also lists the service under Copilot Credits usage-based billing."
audiences: ["m365-admin","change-adoption","finops"]
tags: ["clipchamp","m365-copilot","copilot-credits","spending-policies","usage-based-billing","onedrive"]
sources:
  - title: "Microsoft 365 Roadmap 557560"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=557560"
    kind: "roadmap"
  - title: "How to create video with Copilot"
    url: "https://support.microsoft.com/clipchamp/how-to-create-video-with-copilot"
    kind: "docs"
  - title: "Understand usage-based billing and cost management for Copilot Credits"
    url: "https://learn.microsoft.com/copilot/plan/usage-based-billing-overview-copilot-credits"
    kind: "learn"
  - title: "Managing AI experiences enabled by usage-based billing"
    url: "https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits"
    kind: "learn"
  - title: "Microsoft Clipchamp service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/windows-365-service-description/microsoft-clipchamp-service-description"
    kind: "learn"
  - title: "Whether a spending policy's users can consume Copilot Credits on Clipchamp: Copilot video creation (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create"
    kind: "learn"
  - title: "Monthly spending limit for a policy and per user (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    kind: "learn"
videos: []
related: ["microsoft-clipchamp-upgraded-music-selection-for-copilot-ai-videos","microsoft-clipchamp-copilot-video-creation-updates","spending-policies","copilot-credits"]
controls:
  - governs: "Whether a spending policy's users can consume Copilot Credits on Clipchamp: Copilot video creation"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost Management > Configuration > spending policy > Agents and services"
      docs: "https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits"
    api:
      kind: "graph"
      call: "POST /beta/copilot/costManagement/spendingPolicies/{id}/serviceSettings"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create"
    note: "Beta API. Required body properties are serviceId and state. Governs the Clipchamp video creation service, not the new layouts alone."
  - governs: "Monthly spending limit for a policy and per user"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost Management > Configuration > spending policy > Spending limits"
      docs: "https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits"
    api:
      kind: "graph"
      call: "PATCH /beta/copilot/costManagement/spendingPolicies/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    note: "Beta API. The request body sets periodLimit or perUserLimit. Users who hit the limit lose access until credits reset on the first of the month."
confidence: "medium"
created: "2026-11-30"
updated: "2026-12-23"
roadmapModified: "2026-09-08T22:57:21"
changes:
  - date: "2026-11-30"
    note: "New briefing: text animations and new layouts in Clipchamp's Copilot-generated video drafts, with the Copilot Credits spending-policy controls for the service."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 55 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 72 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 70 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-13"
    note: "Corrected: removed the unsupported statement that the change does not affect spend, and dropped the after-rollout step on reviewing consumption, which had no control row."
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 78 statements confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 81 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-23"
    note: "Corrected: the prerequisites in the licensing notes, Cost and licensing, Security & identity and Scope now add that AI video creation is turned off by default and must also be enabled by an IT administrator."
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 78 statements confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 78 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 3
verification:
  status: "held"
  date: "2026-12-30"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 78
  confirmed: 77
  unconfirmed: 1
  contradicted: 0
  attempts: 1
  hash: "fbbd8b490d90beac00162109d8b8a939"
---

## What's changing

Video drafts that Copilot generates in Microsoft Clipchamp now come with text animations and new layout options. The roadmap item states that users will find updated layouts and text animations on video projects generated with Copilot. It does not describe the layouts or animations further, and Microsoft's help page for creating a video with Copilot does not mention them at the time of writing (November 2026), so what is known about the change itself is the roadmap's description.

The change sits inside Clipchamp's existing AI video creation. Microsoft's help page describes it this way: a user describes the video in a prompt in Clipchamp Home, and the feature generates a script, creates an AI-generated voice narrative and compiles stock footage into a video, which the user can then edit in the Clipchamp video editor. The page lists the title, text and script among the elements that can be AI-generated, and notes that AI video creation has moved from Copilot Create Hub and the Clipchamp video editor to Clipchamp Home.

The roadmap record lists the item as Launched, with a target of May CY2026, in General Availability, for Desktop, Mac and Web, in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

The roadmap describes a change to the appearance of generated video drafts. Going by the roadmap wording, users who can already create videos with Copilot get the new layouts and text animations in their drafts without an administrator doing anything. Teams that check generated videos against a house style before publishing should expect drafts to look different from the ones they are used to.

The point for a service owner is the service around the change. Microsoft Learn lists Clipchamp: Copilot video creation among the services managed by usage-based billing in Copilot Credits, so the spending policies that cover it decide who can use it and how much they can spend. Microsoft has not stated whether the new layouts and animations change how many credits a draft uses.

## Risk assessment

**Data exposure**
- No change described: the roadmap item changes the look of generated drafts, not what they draw on. Microsoft's help page says video projects are saved to a folder called Clipchamp in the user's work OneDrive, and that PowerPoint files with protected sensitivity labels aren't supported as input.

**Security & identity**
- No change described: the help page limits AI video creation to commercial users with a work account (Microsoft Entra ID), a Microsoft 365 plan and access to Copilot Chat, in organisations where an administrator has enabled Clipchamp. It also says AI video creation is turned off by default and must also be enabled by an IT administrator.

**Autonomy & actions**
- No change described: the feature composes a draft that the user reviews, edits and exports. The help page says it uses stock content and does not generate new images or video clips during composition.

**Change & support**
- Drafts now carry animated text and new layouts. Check that animated on-screen text stays readable and accessible before a video is shared, and expect questions from users whose new drafts look different from earlier ones.

## Cost and licensing

**Licence.** Microsoft's help page says AI video creation can be accessed with a work account, a Microsoft 365 plan and access to Copilot Chat, and that Clipchamp must be enabled for the organisation by an administrator. The same page says AI video creation is turned off by default and must also be enabled by an IT administrator. The Microsoft Clipchamp service description says Clipchamp Standard is included for users with Microsoft 365 E3, Microsoft 365 E5, Microsoft 365 Business Premium, Microsoft 365 Business Standard, Office 365 E3, Office 365 E5, Office 365 Business Premium and Office 365 Business Standard.

**Meter.** The Copilot Credits usage-based billing overview on Microsoft Learn lists Clipchamp: Copilot video creation among the services managed by usage-based billing. The help page's answer to "Do I need to pay for AI video creation?" names the licence conditions above and no meter. Read both pages before budgeting.

**Limits.** With a limited monthly budget on a spending policy, users who hit the limit lose access to agents and services for the rest of the month until credits reset on the first of the month (controls rows 1 and 2). A policy uses prepaid credits first, from capacity packs or pre-purchase plans, before moving to pay-as-you-go.

**Not yet published.** The overview gives no credit rate for Clipchamp video creation and refers readers to the Copilot Credits Guide for licensing details. Nothing on cost is published for the new layouts or text animations specifically.

## Scope

- **Users:** commercial users with a work account (Microsoft Entra ID), a Microsoft 365 plan and access to Copilot Chat, in organisations where an administrator has enabled Clipchamp (Microsoft help page). The help page also says AI video creation is turned off by default and must also be enabled by an IT administrator.
- **Cloud:** the roadmap record lists Worldwide (Standard Multi-Tenant).
- **Platforms:** the record lists Desktop, Mac and Web. The help page starts video creation in Clipchamp Home from m365.cloud.microsoft and lists Microsoft Edge, Google Chrome and Safari as supported browsers.
- **Release:** General Availability; status Launched, target May CY2026.
- **Inputs:** a prompt, plus the user's own files or a PowerPoint presentation; PowerPoint files with protected sensitivity labels aren't supported.

## Governance guidance

### Before rollout
- Confirm which spending policies in Copilot > Cost Management include Clipchamp: Copilot video creation under Agents and services, and which users or groups each one scopes.
- Check the monthly policy and per-user limits on those policies, since hitting a limit ends access to the covered services until the first of the next month.

### At rollout
- Tell users who create videos with Copilot that drafts now include text animations and new layouts, and that they can change the draft in the Clipchamp video editor before exporting.
- Ask communications or brand owners to review a few new drafts against the house video style before videos are published.

### After rollout
- Adjust the services or limits in each spending policy if video creation use grows.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a spending policy's users can consume Copilot Credits on Clipchamp: Copilot video creation</strong><br><small>Group</small><br><small class="controls__note">Beta API. Required body properties are serviceId and state. Governs the Clipchamp video creation service, not the new layouts alone.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost Management › Configuration › spending policy › Agents and services <a href="https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/copilot/costManagement/spendingPolicies/{id}/serviceSettings</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Monthly spending limit for a policy and per user</strong><br><small>Group</small><br><small class="controls__note">Beta API. The request body sets periodLimit or perUserLimit. Users who hit the limit lose access until credits reset on the first of the month.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost Management › Configuration › spending policy › Spending limits <a href="https://learn.microsoft.com/copilot/implement/usage-based-billing-manage-copilot-credits" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/copilot/costManagement/spendingPolicies/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Both rows govern the Clipchamp video creation service as a whole through Copilot Credits spending policies in the Microsoft 365 admin center; neither is specific to the new layouts or text animations. The Copilot Credits overview lists Clipchamp: Copilot video creation among the services these policies manage.

- When a policy has a limited monthly budget and users hit it, they lose access to agents and services for the rest of the month until credits reset on the first of the month.
- Microsoft's page says a Global administrator or a Billing administrator can override the billing method a policy uses.
- The Microsoft Graph operations are beta APIs; Microsoft says they are subject to change and their use in production applications is not supported.
- Microsoft's help page says users see Create a video in Clipchamp Home only where Clipchamp is enabled for the organisation by an administrator.

## Open questions

- Do the new layouts and text animations change how many Copilot Credits a generated video uses? Watch the Copilot Credits usage-based billing overview and the Copilot Credits Guide.
- Can users pick or turn off text animations and layouts before a draft is generated, or only change them afterwards in the Clipchamp video editor? Watch Microsoft's help page on creating a video with Copilot.
- Do organisation brand kits apply to the new layouts and animated text in generated drafts? Watch the Clipchamp help pages and Message center.
- When will Microsoft's help page, which names a Microsoft 365 plan and access to Copilot Chat, be aligned with the Copilot Credits billing listing for Clipchamp video creation? Watch Message center.

<!-- rationale
risk: Low. The roadmap describes a change to how generated drafts look; Microsoft documents no new data source, permission or action for it.
cost: Variable. Microsoft Learn lists Clipchamp: Copilot video creation among services billed in Copilot Credits; no credit rate for it, or for the new layouts, is given on that page.
impact: Low. Only people who create videos with Copilot in Clipchamp notice, and they see differently styled drafts.
-->

<!-- verifier-findings (2026-12-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] front matter: defaultState; Why it matters / default: The new layouts and text animations reach existing video creators without administrator action. | Found: Searched: "557560" "layouts"; "Clipchamp" "text animations" "default"; "Clipchamp" "new layout" "automatically". Read roadmap, How to create video with Copilot, and How to enable or disable features in Clipchamp. | Fix: Set defaultState to "unknown". Replace the second sentence of Why it matters with: "The roadmap says users will find updated layouts and text animations on Copilot-generated video projects; it does not state whether this change requires administrator action." The documented opt-in for AI video creation is a prerequisite for the surrounding service, not evidence of the layouts' rollout default.
-->
