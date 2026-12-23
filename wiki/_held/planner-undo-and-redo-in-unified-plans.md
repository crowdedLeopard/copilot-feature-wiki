---
title: "Planner: undo and redo for edits in unified plans"
slug: "planner-undo-and-redo-in-unified-plans"
roadmapId: 583108
topic: "modern-work"
products: ["Planner"]
summary: "Microsoft plans undo and redo for edits in Planner unified plans on the web and desktop, targeted for January CY2027. No admin setting is documented; tell plan owners and the help desk what undo can and cannot reverse."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High"]
platforms: ["Desktop","Web"]
targetDate: "January CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "The Planner service description says users with Microsoft 365, Planner Plan 1, Planner and Project Plan 3 or Microsoft 365 Copilot can use unified plans, with features depending on licence. It does not list undo and redo, so which licences include them is not yet published."
audiences: ["m365-admin","service-owner","change-adoption","end-user"]
tags: ["planner","auditing","restore","powershell","gcc","gcc-high"]
sources:
  - title: "Planner: Undo and redo in unified plans"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=583108"
    kind: "roadmap"
  - title: "Microsoft Planner for admins"
    url: "https://learn.microsoft.com/planner/planner-for-admins"
    kind: "learn"
  - title: "Microsoft Planner service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description"
    kind: "learn"
  - title: "Restore a deleted plan in Microsoft Planner"
    url: "https://learn.microsoft.com/planner/restore-deleted-plan"
    kind: "learn"
  - title: "Audit log activities"
    url: "https://learn.microsoft.com/purview/audit-log-activities"
    kind: "learn"
  - title: "Whether Planner is available to the organisation at all (PowerShell)"
    url: "https://learn.microsoft.com/planner/disable-planner"
    kind: "learn"
  - title: "Searching audit records of task changes and deletions in Planner (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/audit-search"
    kind: "learn"
  - title: "Searching audit records of task changes and deletions in Planner (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog"
    kind: "learn"
videos: []
related: ["planner-task-history","auditing","planner-task-hierarchy-for-unified-plans","planner-manual-task-dependencies-for-unified-plans"]
controls:
  - governs: "Separate switch for undo and redo in unified plans"
    scope: "tenant"
    ui: null
    api: null
    note: "No admin centre setting or Set-PlannerConfiguration parameter for undo and redo is documented at the time of writing (December 2026)."
  - governs: "Whether Planner is available to the organisation at all"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-PlannerConfiguration -IsPlannerAllowed $false"
      docs: "https://learn.microsoft.com/planner/disable-planner"
    note: "Global admin. Turns off Planner itself, not this feature alone; the page documents PowerShell as the way to do it."
  - governs: "Searching audit records of task changes and deletions in Planner"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Search"
      docs: "https://learn.microsoft.com/purview/audit-search"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog -StartDate <ExDateTime> -EndDate <ExDateTime> -Operations TaskModified,TaskDeleted"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog"
    note: "Planner operation names are on the Audit log activities page. How undo or redo is recorded is not yet documented."
confidence: "low"
created: "2026-12-23"
updated: "2026-12-23"
roadmapModified: "2026-12-23T00:10:49"
changes:
  - date: "2026-12-23"
    note: "New briefing: undo and redo planned for Planner unified plans, with today's licensing for unified plans, the Planner tenant switch and audit search."
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 49 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-23"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 49
  confirmed: 47
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "55f66175ef66b228d9fcd40fd9c95ea7"
---

## What's changing

Microsoft plans to add undo and redo to unified plans in Microsoft Planner. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description.

The roadmap item states that a user who makes an edit by mistake, "such as changing a task's details, moving a task, or deleting something", can reverse it with undo, and can use redo to apply the change again. It does not say how many steps can be undone, whether undo survives closing or refreshing the plan, or whether one person can undo another person's change.

Unified plans are where Planner is heading: the Planner admin page says "Basic plans are now unified plans", and that members of one unified plan can hold different licences, with the capabilities available to each user depending on their assigned licence.

The roadmap item is **In development**, targeted for **January CY2027**, for General Availability on Desktop and Web, in Worldwide (Standard Multi-Tenant), GCC and GCC High. Microsoft has not stated whether it is on for users when it arrives.

## Why it matters

For a service owner this is mainly a support change. Accidental moves, edits and deletions in shared plans are a familiar help-desk request, and an undo in the plan itself lets the person who made the mistake fix it straight away. Today, Microsoft's documented route for a deleted plan is for a Microsoft 365 admin to ask Microsoft Support to restore it, within 30 days and only for some plan types. The roadmap does not say whether undo reaches a deleted plan or only edits inside one, so do not change the help desk's recovery procedure until Microsoft documents that.

Microsoft has not stated what happens on arrival, and no source says existing behaviour changes. Expect the main effect to be on user expectations: once undo exists, users will assume any mistake can be reversed, which is worth correcting in communications until its limits are published.

## Risk assessment

**Data exposure**
- No change described: the roadmap item says undo and redo reverse or reapply a user's own edits in a plan, and names no new data that is read, stored or shared.

**Security & identity**
- No change described. Microsoft has not said whether undo is limited to the user's own changes or reaches changes made by other members of the same plan.

**Autonomy & actions**
- Undo can reverse a deletion, by the roadmap's description. If it can also reach other members' changes, a deliberate edit by a plan owner could be reversed by someone else; Microsoft has not documented whether it can. Planner records task changes and deletions in the audit log as Modified a task (TaskModified) and Deleted a task (TaskDeleted); how an undo or redo appears there is not yet documented.

**Change & support**
- Users may expect undo to bring back anything they delete. Microsoft has published nothing on how far back undo reaches, whether it survives a page refresh, or whether it covers deleted plans, so a deleted plan still goes through the Microsoft Support restoration request described on the [Restore a deleted plan](https://learn.microsoft.com/planner/restore-deleted-plan) page.

## Cost and licensing

**Licence.** The Planner service description says: "All users with Microsoft 365, Planner Plan 1, Planner and Project Plan 3, or Microsoft 365 Copilot can use unified plans. The features available to each user in a unified plan depend on their license." Its feature availability table does not list undo and redo, so which of these licences include them is not yet published.

**Meter.** Microsoft has published no meter or charge for undo and redo at the time of writing (December 2026).

**Indirect costs.** Expect a small amount of time to update help-desk scripts and user guidance once Microsoft documents how undo behaves.

## Scope

- **Plans:** unified plans in Planner, according to the roadmap item. The Planner admin page says users with an eligible Microsoft 365 licence can create and work with unified plans. Whether undo and redo also reach premium plans is not stated.
- **Platforms:** Desktop and Web, as the roadmap item lists them. Mobile is not listed.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC and GCC High, as listed on the roadmap item.
- **Release:** General Availability, targeted for January CY2027; status In development.
- **Admin roles:** none documented for this feature, because Microsoft Learn documents no setting for it.

## Governance guidance

### Before rollout
- Tell plan owners and the help desk that Microsoft plans undo and redo for edits in unified plans, and that its limits are not yet published.
- Keep the current recovery procedure for a deleted plan: a Microsoft 365 admin opens a request in Help & support within 30 days of the deletion.
- Watch Message center and the Planner Learn pages for a post on this item before changing help-desk scripts.

### At rollout
- Test in a unified plan whether undo reverses a task deletion, a move between buckets and a detail change, and whether it works after a page refresh.
- Check with two test accounts whether one plan member can undo another member's change.

### After rollout
- Search the audit log for TaskModified and TaskDeleted records in a test plan to see how an undo or redo is recorded.
- Update help-desk guidance with what undo was seen to reverse and what still needs a support request.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Separate switch for undo and redo in unified plans</strong><br><small>Tenant</small><br><small class="controls__note">No admin centre setting or Set-PlannerConfiguration parameter for undo and redo is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Planner is available to the organisation at all</strong><br><small>Tenant</small><br><small class="controls__note">Global admin. Turns off Planner itself, not this feature alone; the page documents PowerShell as the way to do it.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PlannerConfiguration -IsPlannerAllowed $false</code> <a href="https://learn.microsoft.com/planner/disable-planner" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Searching audit records of task changes and deletions in Planner</strong><br><small>Tenant</small><br><small class="controls__note">Planner operation names are on the Audit log activities page. How undo or redo is recorded is not yet documented.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Search <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -StartDate &lt;ExDateTime&gt; -EndDate &lt;ExDateTime&gt; -Operations TaskModified,TaskDeleted</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no switch for undo and redo at the time of writing (December 2026): the documented Set-PlannerConfiguration parameters cover Planner as a whole and other features such as calendar sync, Roster creation and Planner Agent. The closest control is turning off Planner for the organisation, which the Planner page documents for a global admin through PowerShell and which removes Planner itself, not this feature.

The audit rows let you see task changes and deletions, not undo specifically. Search-UnifiedAuditLog runs in Exchange Online PowerShell.

## Open questions

- How many steps can a user undo, and does the undo history survive closing or refreshing the plan? Watch the Planner support pages and Message center.
- Can a member undo a change made by another member of the same unified plan?
- Does undo reach a deleted plan or bucket, or only edits and task deletions inside a plan?
- Which licences include undo and redo, given that features in unified plans depend on each user's licence? Watch the Planner service description.
- How does an undone or redone change appear in the Planner audit records and in task history?

<!-- rationale
risk: Low. Undo and redo reverse a user's own edits inside a plan they can already change; the roadmap item describes no new data access, sharing or automation.
cost: Low. Unified plans come with eligible Microsoft 365 licences, Planner Plan 1, Planner and Project Plan 3 or Microsoft 365 Copilot; licensing for undo and redo itself is not yet published. The known cost is communication time.
impact: Medium. People who edit tasks in unified plans on the web and desktop would use it; it changes nothing for administrators.
-->

<!-- verifier-findings (2026-12-23, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].governs; controls[1].note; Governance controls / applicability: The shutdown control decides whether Planner is available to the organisation at all and removes Planner itself without a plan-type qualification. | Found: Basic plans in the Planner app in Teams and Web All plans in other Planner endpoints (including Planner mobile, and Planner connectors). For premium plans, see Disable Project for the web or Roadmap from Microsoft 365. | Fix: Narrow controls[1].governs to 'Availability of basic (now unified) plans in Planner for Teams and web'. Replace its note with 'Global admin. This is not an undo/redo-only switch; premium plans in Teams and web require separate controls.' Replace the blanket shutdown description in Governance controls with 'The documented PowerShell switch covers basic (now unified) plans in Teams and web, not premium plans on those surfaces.' Keep the existing command and cite https://learn.microsoft.com/planner/disable-planner and the already-cited planner-for-admins page for the unified-plan terminology. | Source: https://learn.microsoft.com/planner/disable-planner
- [contradicted, blocker] Why it matters; Risk assessment: Change & support; Governance guidance: Before rollout / applicability: A deleted plan goes through a Microsoft Support restoration request without an exception for deletion of its parent group. | Found: If the plan was deleted because its parent Microsoft 365 group was deleted, restore the group instead of requesting plan restoration. | Fix: Qualify the recovery guidance in Why it matters, Risk assessment and Before rollout with: 'If the plan was deleted because its parent Microsoft 365 group was deleted, restore the group instead of requesting plan restoration.' Replace the Before rollout recovery bullet with: 'For a supported plan type not deleted with its parent group, a Microsoft 365 admin should request restoration through Help & support as soon as possible; a plan cannot be restored more than 30 days after deletion. If deleting the parent Microsoft 365 group caused the deletion, restore the group instead.' Cite https://learn.microsoft.com/planner/restore-deleted-plan. | Source: https://learn.microsoft.com/planner/restore-deleted-plan
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance controls / command: Set-PlannerConfiguration has a documented parameter controlling Outlook calendar sync. | Found: Set-PlannerConfiguration -AllowCalendarSharing $false | Fix: Add https://learn.microsoft.com/planner/turn-off-outlook-calendar-sync to sources to support the calendar-sync example in Governance controls. | Source: https://learn.microsoft.com/planner/turn-off-outlook-calendar-sync
- [supported, minor] Governance controls / command: Set-PlannerConfiguration has a documented parameter controlling Roster creation. | Found: Set-PlannerConfiguration -AllowRosterCreation $false | Fix: Add https://learn.microsoft.com/planner/disable-roster-containers to sources to support the Roster-creation example in Governance controls. | Source: https://learn.microsoft.com/planner/disable-roster-containers
- [supported, minor] Governance controls / command: Set-PlannerConfiguration has a documented parameter controlling Planner Agent. | Found: To turn off Planner Agent and Planner Agent chat for all users: Set-PlannerConfiguration -AllowPlannerCopilot $false | Fix: Add https://learn.microsoft.com/planner/turn-off-planner-agent to sources to support the Planner Agent example in Governance controls. | Source: https://learn.microsoft.com/planner/turn-off-planner-agent
-->
