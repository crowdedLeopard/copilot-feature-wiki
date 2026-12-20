---
title: "Viva Glint: remove participants and their results from a closed survey cycle"
slug: "microsoft-viva-viva-glint-remove-users-from-closed-survey"
roadmapId: 503302
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Viva Glint Admins can permanently remove up to 25 participants at a time, with their results, from a closed survey cycle. Nothing is removed until an admin runs it; agree who may do so and how each removal is recorded."
status: "in-development"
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
  notes: "The Viva Glint licensing page says a Viva Suite or Viva Glint subscription plan is required to use Viva Glint and that individual user licence assignment isn't required. Microsoft publishes no separate licence or charge for removing participants."
audiences: ["service-owner","compliance","m365-admin"]
tags: ["viva-glint","data-subject-requests","privacy","data-governance"]
sources:
  - title: "Microsoft 365 Roadmap 503302"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=503302"
    kind: "roadmap"
  - title: "Delete user data from Viva Glint"
    url: "https://learn.microsoft.com/viva/glint/setup/delete-user-data"
    kind: "learn"
  - title: "Support survey participants during a live Microsoft Viva Glint survey"
    url: "https://learn.microsoft.com/viva/glint/communicate/support-survey-participants"
    kind: "learn"
  - title: "Viva Glint licensing"
    url: "https://learn.microsoft.com/viva/glint/setup/glint-order-teams"
    kind: "learn"
  - title: "Assign Viva Glint Service and Tenant Administrators"
    url: "https://learn.microsoft.com/viva/glint/setup/post-provisioning-next-steps"
    kind: "learn"
  - title: "Key roles for Viva Glint"
    url: "https://learn.microsoft.com/viva/glint/start/role-definitions"
    kind: "learn"
  - title: "Viva Glint Activity Audit Log"
    url: "https://learn.microsoft.com/viva/glint/setup/activity-audit-log"
    kind: "learn"
  - title: "Audit log activities"
    url: "https://learn.microsoft.com/purview/audit-log-activities"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
videos: []
related: ["microsoft-viva-viva-glint-remove-bulk-users-from-closed-survey","microsoft-viva-viva-glint-configure-user-and-survey-data-retention-for-deleted-users-in-vi","microsoft-viva-viva-glint-configure-data-retention-policy-for-viva-glint"]
controls:
  - governs: "Removing participants and their results from a closed survey cycle"
    scope: "other"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > Survey programs > program > closed cycle > Actions > Exclude participants from results"
      docs: "https://learn.microsoft.com/viva/glint/setup/delete-user-data"
    api: null
    note: "Closed cycles only; up to 25 participants at a time; irreversible."
  - governs: "Who holds the Viva Glint Service Admin role, which has all administrative functionality in the app"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Viva Glint > Assign Glint service admin > Add users"
      docs: "https://learn.microsoft.com/viva/glint/setup/post-provisioning-next-steps"
    api: null
    note: "Added or removed only by a Microsoft 365 Global Administrator or Viva Glint Tenant Administrator."
  - governs: "Review of Viva Glint admin activity in the in-app Activity Audit Log"
    scope: "tenant"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > Service Configuration > Activity Audit Log"
      docs: "https://learn.microsoft.com/viva/glint/setup/activity-audit-log"
    api: null
    note: "Keeps a rolling year of activity. Its event table names no event for removing participants at the time of writing (December 2026)."
  - governs: "Tenant-wide or per-admin switch to turn off removing participants from results"
    scope: "tenant"
    ui: null
    api: null
confidence: "high"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2025-10-28T23:15:02"
changes:
  - date: "2026-12-03"
    note: "New briefing: removing participants and their results from closed Viva Glint survey cycles, with the documented 25-at-a-time limit, admin path and audit gap."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 49 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 61 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-20"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 61
  confirmed: 54
  unconfirmed: 2
  contradicted: 5
  attempts: 1
  hash: "52b04906720e2ae53aa1dde0c9daa00e"
---

## What's changing

Viva Glint Admins can remove survey participants, and the results tied to them, from a survey cycle that has closed. Microsoft Learn documents this as **Remove participants from results** on the [Delete user data from Viva Glint](https://learn.microsoft.com/viva/glint/setup/delete-user-data#remove-participants-from-results-closed-survey-cycles) page, for cases where participants were included by mistake, to support a data subject request (DSR), or when data needs correcting after results were generated.

The page sets out how it behaves:

- Up to 25 participants at a time, from a single closed cycle. Participants can't be removed while a cycle is live; Microsoft's guidance for people included by mistake in a live cycle is to wait for it to close and then use this action.
- The action is irreversible: the participant's results and their association with the cycle cannot be restored.
- The participant and their results are removed from that cycle's analytics and reporting views, manager and overall results are recalculated, and the cycle's results refresh shortly afterwards. No other cycle or user data is affected, and the user's Viva Glint profile is not deleted.
- The admin runs it from the closed cycle's **Actions** menu (**Exclude participants from results**). The page gives no step to switch the feature on first.

This is narrower than **Delete User** on the People page, which deletes the person from Viva Glint; whether their survey responses are erased then depends on a platform-level setting that retains responses and identifiable data by default.

The roadmap record gives the status as In development, with a target of December CY2025, General Availability as the release phase, the Web platform and Worldwide (Standard Multi-Tenant) as the listed cloud. Microsoft Learn already documents the action while the roadmap item still reads In development. A separate briefing covers [bulk removal from closed cycles](/features/microsoft-viva-viva-glint-remove-bulk-users-from-closed-survey/).

## Why it matters

This gives Glint administrators a precise tool for DSRs and data-quality fixes without deleting a person from Viva Glint. It is also a permanent change to results that managers and leaders may already have read and acted on: expect questions when a team's scores move after a removal, and expect trend comparisons for that cycle to shift.

If nobody acts, the Learn page describes nothing being removed: the action runs only when a Glint admin chooses it. The governance work is therefore about who holds Glint admin rights, what justifies a removal, and how each one is recorded outside the app, because the in-app Activity Audit Log's event list does not name this action at the time of writing (December 2026).

## Risk assessment

**Data exposure**
- No new data is read or shared. The action removes one participant's results from one closed cycle's analytics and reporting views; Microsoft documents that no other cycle or user data is affected.

**Security & identity**
- The Learn page gives the action to Viva Glint Admins. Viva Glint Service Admins have access to all administrative functionality and all survey data in the app, and are added or removed only by a Microsoft 365 Global Administrator or a Viva Glint Tenant Administrator in the Microsoft 365 admin center, so that role assignment is the control on who can remove results.

**Autonomy & actions**
- One admin action permanently removes up to 25 participants' results and triggers recalculation of manager and overall results. The Learn page describes no approval step, and says removed results cannot be restored.

**Change & support**
- Reports for a closed cycle change after a removal. Microsoft says audit logging is maintained through the organisation's standard survey administration activity logs, but the Activity Audit Log's event table names no event for this action at the time of writing (December 2026), so keep your own record of each removal.

## Cost and licensing

Using Viva Glint requires a Viva Suite or Viva Glint subscription plan, and the total number of active licences should be greater than or equal to the number of active users in the app; individual user licence assignment isn't required ([Viva Glint licensing](https://learn.microsoft.com/viva/glint/setup/glint-order-teams)). Removing participants is an action inside Viva Glint, so it comes with that subscription. The licensing page publishes no separate price or meter for it.

The indirect cost is Glint admin time: agreeing a removal procedure, checking each participant list before running an irreversible action, and explaining recalculated results to leaders.

## Scope

- **Who runs it:** Viva Glint Admins, per the Learn page. Viva Glint Service Admins are assigned in the Microsoft 365 admin center by a Global Administrator or a Viva Glint Tenant Administrator; Microsoft recommends typically no more than five.
- **Where:** closed survey cycles only, not live cycles; up to 25 participants at a time from a single cycle.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platform:** Web, per the roadmap record.
- **Rollout:** In development on the roadmap, targeted for December CY2025; Microsoft Learn already documents the action.

## Governance guidance

### Before rollout
- List who holds the Viva Glint Service Admin role in the Microsoft 365 admin center and remove anyone who should not be able to delete results permanently.
- Agree with HR and the privacy team which cases justify a removal (DSR, mistaken inclusion, data correction) and who approves each one.
- Decide where each removal is recorded (cycle, participants, reason, approver), since the Activity Audit Log's event table does not name this action.

### At rollout
- Check the participant list against the approved request before selecting **Exclude participants from results**, because the action cannot be undone.
- Tell the affected managers and leaders that the cycle's results will be recalculated, before they see the change.

### After rollout
- Review the Activity Audit Log in Viva Glint after each removal to see what, if anything, it records, and keep your own record alongside.
- Use **Delete User** on the People page, not this action, when a DSR requires deleting the person from Viva Glint rather than one cycle's results.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Removing participants and their results from a closed survey cycle</strong><br><small class="controls__note">Closed cycles only; up to 25 participants at a time; irreversible.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › Survey programs › program › closed cycle › Actions › Exclude participants from results <a href="https://learn.microsoft.com/viva/glint/setup/delete-user-data" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who holds the Viva Glint Service Admin role, which has all administrative functionality in the app</strong><br><small>User</small><br><small class="controls__note">Added or removed only by a Microsoft 365 Global Administrator or Viva Glint Tenant Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Viva Glint › Assign Glint service admin › Add users <a href="https://learn.microsoft.com/viva/glint/setup/post-provisioning-next-steps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Review of Viva Glint admin activity in the in-app Activity Audit Log</strong><br><small>Tenant</small><br><small class="controls__note">Keeps a rolling year of activity. Its event table names no event for removing participants at the time of writing (December 2026).</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › Service Configuration › Activity Audit Log <a href="https://learn.microsoft.com/viva/glint/setup/activity-audit-log" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide or per-admin switch to turn off removing participants from results</strong><br><small>Tenant</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The removal itself is run inside Viva Glint by a Viva Glint Admin; the decisive control is who holds the Viva Glint Service Admin role, which only a Microsoft 365 Global Administrator or a Viva Glint Tenant Administrator can change. The Viva Feature Access Management feature table lists Copilot in Viva Glint for Glint and no feature for removing participants at the time of writing (December 2026). Microsoft Learn documents no PowerShell or API for removing participants or for assigning Service Admins. Beyond the in-app log, Microsoft Purview audit records Viva Glint activities under the VivaGlint record type.

## Open questions

- Will a removal appear as a named event in the Viva Glint Activity Audit Log or under the VivaGlint record type in Microsoft Purview audit? Watch the Activity Audit Log page on Learn.
- Can a custom Viva Glint User Role be given the ability to remove participants, or is it limited to Service Admins? Watch the Set up Viva Glint User Roles page.
- What happens to a removal if the closed survey is later reopened? Watch the Delete user data page.
- Is the roadmap item this documented feature, or a further change to it? Watch Message center and the roadmap entry, which still reads In development.

<!-- rationale
risk: Low. Nothing is removed until a Viva Glint Admin runs the action on a closed cycle; the exposure is an irreversible change to reported results, governed by who holds the Viva Glint Service Admin role.
cost: Low. Viva Glint needs a Viva Suite or Viva Glint subscription plan, and Microsoft publishes no separate charge for this action; the cost is admin time to agree and check removals.
impact: Low. Only Viva Glint Admins use it; managers and leaders notice only when a removal recalculates the results of a cycle they have already seen.
-->

<!-- verifier-findings (2026-12-20, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] summary; What's changing; Risk assessment: Autonomy & actions; Scope; controls[0].note; controls table / behaviour: Participant removal is limited to up to 25 participants at a time. | Found: Select participants manually | A small number of specific participants | Up to 25 participants per removal. Upload a file | Large removals | No limit on the number of participants. | Fix: Qualify every occurrence of the 25-participant limit with 'when selecting participants manually'. In controls[0].note and the rendered note, use 'Closed cycles only; manual selection supports up to 25 participants per removal; irreversible.' Retain the separate bulk-removal briefing link. | Source: https://learn.microsoft.com/viva/glint/setup/delete-user-data
- [contradicted, blocker] controls[0].ui; What's changing; Governance guidance: At rollout; Governance controls table / admin-path: The removal path is Viva Glint admin dashboard > Configuration > Survey programs > program > closed cycle > Actions > Exclude participants from results. | Found: Go to Configuration. Select Survey programs. Choose the relevant program. Open the closed cycle ... From the Actions menu or the overflow menu (...), select [Remove participants from results]. | Fix: Replace controls[0].ui.path and the rendered path with 'Configuration > Survey programs > program > closed cycle > Actions > Remove participants from results'. Replace 'Exclude participants from results' with 'Remove participants from results' in What's changing and the At rollout checklist. | Source: https://learn.microsoft.com/viva/glint/setup/delete-user-data
- [unsupported, major] Risk assessment: Data exposure / behaviour: No new data is read. | Found: Searched: Viva Glint remove participants results reads shares data. Opened Delete user data from Viva Glint; it documents deletion, reporting effects and recalculation, not that the action reads no new data. | Fix: Remove 'No new data is read or shared.' Retain the following sentence describing the documented removal scope.
- [unsupported, major] Risk assessment: Data exposure / behaviour: No new data is shared. | Found: Searched: Viva Glint remove participants results reads shares data. Opened Delete user data from Viva Glint; it states that other cycles and user data are unaffected, not that removal shares no new data. | Fix: Remove 'No new data is read or shared.' Retain the following sentence describing the documented removal scope.
- [contradicted, blocker] Open questions: first bullet; Governance guidance: After rollout / absence: Whether participant removal appears as an event in the in-app Activity Audit Log is still an open question. | Found: Every removal, whether manual or by file upload, is recorded in the Activity Audit Log. ... Find the participant removal event. Download the summary file. | Fix: Replace the first Open questions bullet with 'Will a removal appear under the VivaGlint record type in Microsoft Purview audit? Watch the Viva Glint activities section of the Audit log activities page on Learn.' Replace the first After rollout bullet with 'Review the participant removal event in the Viva Glint Activity Audit Log, download its summary, and keep your own record alongside.' | Source: https://learn.microsoft.com/viva/glint/setup/delete-user-data
- [contradicted, blocker] Open questions: third bullet / absence: Microsoft has not explained what happens to removed participants if the closed survey is later reopened. | Found: If you reopen the cycle later, removed participants don't get new email notifications, and their access to the survey isn't restored. | Fix: Remove the third Open questions bullet, 'What happens to a removal if the closed survey is later reopened? Watch the Delete user data page.' | Source: https://learn.microsoft.com/viva/glint/setup/delete-user-data
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].note; Why it matters; Risk assessment: Change & support; Governance guidance; controls table / absence: The Activity Audit Log page's event table does not name participant removal. | Found: Searched: Viva Glint Activity Audit Log API PowerShell download. Opened Activity Audit Log and read its Event descriptions table: no participant removal entry. Opened Delete user data: every removal is recorded and a participant removal event has a summary. | Fix: Where the missing event-table entry is used to imply an undocumented audit gap, replace that wording with 'Microsoft documents every removal in the Activity Audit Log, with a downloadable summary, although the Activity Audit Log page's event table does not list it.' Keep the recommendation to maintain an independent record.
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: Every control the governance checklist tells the reader to use appears in the controls table. | Found: Checklist: 'Use Delete User on the People page'. Table: participant removal, Service Admin assignment, Activity Audit Log, and a disable switch; no Delete User row. | Fix: Remove the final After rollout checklist bullet instructing readers to use Delete User. Retain the documented comparison in What's changing; do not add a control row.
-->
