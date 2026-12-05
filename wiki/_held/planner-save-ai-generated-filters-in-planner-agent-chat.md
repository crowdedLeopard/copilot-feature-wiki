---
title: "Planner: save AI-generated filters in Planner Agent chat"
slug: "planner-save-ai-generated-filters-in-planner-agent-chat"
roadmapId: 566314
topic: "m365-copilot"
products: ["Planner","Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans to let users save the filters Planner Agent chat generates, for reuse on their plans. The roadmap target is March CY2027. The documented control is the Planner Agent PowerShell setting, which covers the whole chat."
status: "in-development"
releasePhase: ["General Availability","Preview","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "March CY2027"
previewDate: "July CY2026"
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft Learn says users must have a Microsoft Copilot licence to access Planner Agent in Planner. Licensing specific to saved filters is not yet published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["planner","copilot","m365-copilot","agents","powershell","user-experience"]
sources:
  - title: "Turn off or restrict access to Planner Agent and Planner Agent chat in Planner"
    url: "https://learn.microsoft.com/planner/turn-off-planner-agent"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 566314"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=566314"
    kind: "roadmap"
videos: []
related: ["planner-planner-agent-chat","planner-ai-generated-status-reports-in-planner-agent","m365-copilot-planner-agent-in-m365-copilot"]
controls:
  - governs: "Whether Planner Agent and Planner Agent chat, which saved filters sit in, are on for the organisation"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-PlannerConfiguration -AllowPlannerCopilot $false"
      docs: "https://learn.microsoft.com/planner/turn-off-planner-agent"
    note: "Whole-chat switch, not specific to saved filters. Use $true to turn back on. Changes can take up to an hour. Also disables Facilitator's document authoring skill."
  - governs: "Which users get Planner Agent and Planner Agent chat (one security group)"
    scope: "group"
    ui: null
    api:
      kind: "powershell"
      call: "Set-PlannerConfiguration -AllowPlannerCopilot $true -PlannerCopilotAllowedGroupId <security group id>"
      docs: "https://learn.microsoft.com/planner/turn-off-planner-agent"
    note: "Nested group members are included. An invalid group ID turns the features off for all users."
  - governs: "Whether users can save AI-generated filters"
    scope: "tenant"
    ui: null
    api: null
    note: "No separate control documented at the time of writing (December 2026)."
confidence: "medium"
created: "2026-11-16"
updated: "2026-12-05"
roadmapModified: "2026-12-04T23:14:49"
changes:
  - date: "2026-11-16"
    note: "First briefing for this roadmap item; no Learn page describes saved filters yet, so controls rest on the existing Planner Agent access setting."
  - date: "2026-11-16"
    note: "Corrected after verification: removed unsupported claims about automatic availability, saved-filter data inputs and agent interpretation of filters; status and dates unchanged."
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 50 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-21"
    note: "Corrected after verification: removed an unsupported Planner Plan 1 licence statement; licensing now recorded as the Microsoft Copilot licence Planner Agent requires."
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 45 statements confirmed"
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 54 statements confirmed"
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 50 statements confirmed"
  - date: "2026-12-05"
    note: "Target date moved from November CY2026 to March CY2027; the Planner Agent switch is now split into an organisation-wide row and a security-group row."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 61 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected after verification: removed the unsupported claim that the target moved from November CY2026; the page now gives only the current roadmap target, March CY2027."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 56 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 5
verification:
  status: "held"
  date: "2026-12-05"
  version: 5
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 56
  confirmed: 55
  unconfirmed: 1
  contradicted: 0
  attempts: 2
  hash: "c68b7eb7413a570975c34ee47b329aa7"
---

## What's changing

Microsoft plans to let users save the filters that the Planner Agent generates in its chat, so they can reuse them on their plans. The roadmap description reads: "Save AI-filters generated by the Planner Agent for future use on your plans." Microsoft Learn does not describe this feature at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description plus the surrounding product documentation.

Planner Agent chat in premium plans (previously "Copilot in Planner") is an in-app natural language chat. Learn says it lets users request updates to their plans and receive summaries and insights from the plan content. The September 2026 Microsoft 365 Copilot release notes, for the separate roadmap item 560532, tell users to "Use chat commands to update task status or filter your view." Where saved filters are stored, who can see them and whether they can be shared are not documented.

The roadmap record lists the item as In development, with a preview date of July CY2026 and a target date of March CY2027. Both dates are Microsoft's targets, not commitments. The record covers Worldwide (Standard Multi-Tenant) on desktop and web, with General Availability, Preview and Targeted Release phases listed.

## Why it matters

This is a convenience feature inside a chat, so on the sources available it changes little about data, identity or spend. It matters because it adds saved, AI-built state to a tool whose Copilot features Microsoft documents a switch for as a whole, not feature by feature.

Microsoft has not stated whether saved filters will become available automatically to users who already have Planner Agent chat, and no source says existing behaviour changes before then. The March CY2027 target gives service owners time to decide whether the existing Planner Agent access setting is enough, and to tell premium plan users what to expect once Microsoft documents the feature.

## Risk assessment

**Data exposure**

- The roadmap describes saving AI-generated filters for reuse on plans. What a saved filter holds, where it is stored and whether other plan members can see it are not yet documented; confirm these before telling users the feature is safe for sensitive plans.

**Security & identity**

- No new identity or permission model is documented for saved filters. Learn says users need a Microsoft Copilot licence to access Planner Agent in Planner, and the access setting in the controls table limits Planner Agent chat to everyone, nobody or one security group.

**Autonomy & actions**

- The roadmap text describes saving filters, not the agent acting on tasks. Planner Agent chat itself lets users request updates to their plans, and that chat is governed by the same access setting.

**Change & support**

- Expect questions if a saved filter shows different tasks after plan data changes; how saved filters behave then is not documented.
- Turning off Planner Agent also disables the document authoring skill of Facilitator, per Learn, so a blanket switch-off has a side effect outside Planner.

## Cost and licensing

The page [Turn off or restrict access to Planner Agent and Planner Agent chat in Planner](https://learn.microsoft.com/planner/turn-off-planner-agent) says users must have a Microsoft Copilot licence to access Planner Agent in Planner. Saved filters sit inside Planner Agent chat, which that page describes for premium plans. Whether saving filters needs anything beyond that licence is not yet published.

No meter or spending cap for this feature is documented at the time of writing (December 2026). The indirect cost is admin time to decide on the access setting and to brief users.

## Scope

The roadmap record lists the item for Worldwide (Standard Multi-Tenant) only, on desktop and web. It does not list any US Government cloud; the record does not say they are excluded.

It applies to users who can reach Planner Agent chat, which Learn describes for premium plans, and who hold a Microsoft Copilot licence. The access setting is changed in PowerShell after the Planner PowerShell prerequisites are met. Rollout mechanics beyond the listed release phases (General Availability, Preview and Targeted Release) are not stated, and neither is the default state.

## Governance guidance

### Before rollout

- Run Get-PlannerConfiguration and read `AllowPlannerCopilot` and `PlannerCopilotAllowedGroupId` to see who has Planner Agent chat today (first and second controls rows).
- Decide whether premium plan users should keep Planner Agent chat, given that the documented switch covers Planner Agent and its chat together.
- Watch the roadmap item and the Microsoft 365 Copilot release notes for the preview and for a Learn page on saved filters.

### At rollout

- Restrict Planner Agent chat to a pilot security group with Set-PlannerConfiguration if you want a staged start, and allow up to an hour for the change to take effect.
- Tell Planner premium plan users that how saved filters are stored and shared is not yet documented.

### After rollout

- Re-run Get-PlannerConfiguration to confirm the setting still matches your decision.
- Collect user reports of saved filters returning unexpected tasks and raise them with Microsoft support.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Planner Agent and Planner Agent chat, which saved filters sit in, are on for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Whole-chat switch, not specific to saved filters. Use $true to turn back on. Changes can take up to an hour. Also disables Facilitator's document authoring skill.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PlannerConfiguration -AllowPlannerCopilot $false</code> <a href="https://learn.microsoft.com/planner/turn-off-planner-agent" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users get Planner Agent and Planner Agent chat (one security group)</strong><br><small>Group</small><br><small class="controls__note">Nested group members are included. An invalid group ID turns the features off for all users.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PlannerConfiguration -AllowPlannerCopilot $true -PlannerCopilotAllowedGroupId &lt;security group id&gt;</code> <a href="https://learn.microsoft.com/planner/turn-off-planner-agent" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can save AI-generated filters</strong><br><small>Tenant</small><br><small class="controls__note">No separate control documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The documented controls are the Planner Agent access setting, which governs Planner Agent and Planner Agent chat together and is set through PowerShell. Microsoft Learn documents no separate switch for saving filters, and no admin centre page for the Planner Agent access setting in Planner, at the time of writing (December 2026). The same Learn page refers admins to the Microsoft 365 admin center for the Planner Agent in Microsoft Copilot, which is a different surface from the chat inside Planner.

Security group access depends on a valid group ID: Learn says that if the ID is invalid, no users have access even when `AllowPlannerCopilot` is `$true`. Changes can take up to an hour. Learn says Planner Agent plans to provide the same auditing capabilities as premium plans; no audit event for saved filters is documented.

## Open questions

- Where are saved filters stored, and who can see them: only the user, or other plan members?
- Will Microsoft add a separate admin control for saving filters, or will Set-PlannerConfiguration remain the switch? Watch the Planner turn-off page on Microsoft Learn.
- Does saving filters need a licence beyond the Microsoft Copilot licence that Planner Agent already requires?
- Will saved filters reach existing Planner Agent chat users automatically when they ship? Watch Message center and the roadmap item.

<!-- rationale
risk: Low. The roadmap describes saving a filter for reuse on plans, and Microsoft documents no new data source, action or permission for it; the existing Planner Agent access setting governs the chat it sits in.
cost: Low. The only cost the sources show is admin time and user communication. Planner Agent in Planner already requires a Microsoft Copilot licence; nothing specific to saved filters is published.
impact: Low. Only users of Planner Agent chat in premium plans would notice a convenience change inside the chat; other Planner users see nothing new.
-->

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] front matter: changes, 2026-12-05 target-date change note / date: The target date moved from November CY2026 to March CY2027. | Found: Searched: "566314" "November". Read the supplied roadmap record and Copilot release notes, searching the latter for 566314 and saved filters. The record states only March CY2027; no source read establishes an earlier November CY2026 target. | Fix: Replace the change note with: "The current roadmap target is March CY2027; the Planner Agent switch is now split into an organisation-wide row and a security-group row." This removes the unestablished earlier date that remains in the page's history.
-->
