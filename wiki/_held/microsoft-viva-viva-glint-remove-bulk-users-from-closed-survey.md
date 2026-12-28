---
title: "Viva Glint: remove participants in bulk from closed survey cycles"
slug: "microsoft-viva-viva-glint-remove-bulk-users-from-closed-survey"
roadmapId: 557978
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Microsoft plans to let Viva Glint admins remove survey participants, and their results, from closed survey cycles in bulk. Removal is irreversible. Nothing changes until an admin runs it, so agree who may use it and when."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["GCC"]
platforms: ["Web"]
targetDate: "December CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "The Viva Glint licensing page says a Viva Suite or Viva Glint subscription plan is required to use Viva Glint and that individual user licence assignment isn't required. It names no separate licence or charge for removing participants."
audiences: ["service-owner","compliance","m365-admin"]
tags: ["viva-glint","data-subject-requests","privacy","data-governance","gcc"]
sources:
  - title: "Microsoft 365 Roadmap 557978"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=557978"
    kind: "roadmap"
  - title: "Delete user data from Viva Glint"
    url: "https://learn.microsoft.com/viva/glint/setup/delete-user-data"
    kind: "learn"
  - title: "Viva Glint licensing"
    url: "https://learn.microsoft.com/viva/glint/setup/glint-order-teams"
    kind: "learn"
  - title: "Assign Viva Glint Service and Tenant Administrators"
    url: "https://learn.microsoft.com/viva/glint/setup/post-provisioning-next-steps"
    kind: "learn"
  - title: "Viva Glint Activity Audit Log"
    url: "https://learn.microsoft.com/viva/glint/setup/activity-audit-log"
    kind: "learn"
  - title: "Set up Viva Glint User Roles"
    url: "https://learn.microsoft.com/viva/glint/setup/set-up-user-roles"
    kind: "learn"
  - title: "Set up a Microsoft Viva Glint tenant"
    url: "https://learn.microsoft.com/viva/glint/setup/viva-glint-tenant-provision"
    kind: "learn"
  - title: "Feature availability for Microsoft Viva Glint in Microsoft 365 Government Community Cloud (GCC)"
    url: "https://learn.microsoft.com/viva/glint/setup/supported-environments"
    kind: "learn"
videos: []
related: ["microsoft-viva-viva-glint-configure-user-and-survey-data-retention-for-deleted-users-in-vi","microsoft-viva-viva-glint-configure-data-retention-policy-for-viva-glint"]
controls:
  - governs: "Removing participants and their results from a closed survey cycle"
    scope: "other"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > Survey programs > program > closed cycle > Actions > Remove participants from results"
      docs: "https://learn.microsoft.com/viva/glint/setup/delete-user-data"
    api: null
    note: "Closed cycles only; manual selection up to 25 participants per removal; irreversible."
  - governs: "Who holds the Viva Glint Service Admin role, which has all administrative functionality in the app"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Viva Glint > Assign Glint service admin > Add users"
      docs: "https://learn.microsoft.com/viva/glint/setup/post-provisioning-next-steps"
    api: null
    note: "Assigned by a Microsoft 365 Global Administrator or Viva Glint Tenant Administrator."
  - governs: "Review of Viva Glint admin activity in the in-app Activity Audit Log"
    scope: "tenant"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > Service Configuration > Activity Audit Log"
      docs: "https://learn.microsoft.com/viva/glint/setup/activity-audit-log"
    api: null
    note: "The Delete user data page says every participant removal is recorded here, with a downloadable summary."
  - governs: "Tenant-wide switch to turn off removing participants from results"
    scope: "tenant"
    ui: null
    api: null
confidence: "medium"
created: "2026-11-30"
updated: "2026-12-20"
roadmapModified: "2026-06-11T23:15:28"
changes:
  - date: "2026-11-30"
    note: "New briefing: bulk removal of participants from closed Viva Glint survey cycles, with the documented 25-at-a-time limit and admin path."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 55 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 52 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-20"
    note: "Corrected: the 25-participant limit applies to manual selection only (file upload has no limit); the menu option is Remove participants from results; removals are recorded in the Activity Audit Log; removed an unsupported data-exposure sentence."
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 60 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 62 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-28"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 62
  confirmed: 61
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "5f02e6e6aae00392eed9414d8e117f93"
---

## What's changing

The roadmap item states that Viva Glint Admins will be able to remove survey participants from closed surveys in bulk.

Microsoft Learn already documents a **Remove participants from results** feature on the [Delete user data from Viva Glint](https://learn.microsoft.com/viva/glint/setup/delete-user-data#remove-participants-from-results-closed-survey-cycles) page. It lets Viva Glint Admins remove participants from a single closed cycle: manual selection allows up to 25 participants per removal; file upload has no limit on the number of participants. It is used, for example, when participants were included by mistake, to support a data subject request (DSR) or to correct data after results were generated. Participants can't be removed while a cycle is live. The page says the action is irreversible, that it removes the participant and their results from that cycle's analytics and reporting views, that manager and overall results are recalculated, and that it does not delete the user's profile data or affect any other cycle. The admin runs it from the closed cycle's **Actions** menu (**Remove participants from results**); the page gives no step to switch it on first.

This is narrower than **Delete User** on the People page, which deletes the person from Viva Glint and, depending on the platform-level data deletion setting, can erase their survey responses too (see [/features/microsoft-viva-viva-glint-configure-user-and-survey-data-retention-for-deleted-users-in-vi/](/features/microsoft-viva-viva-glint-configure-user-and-survey-data-retention-for-deleted-users-in-vi/)).

The roadmap record gives the status as In development, General Availability as the release phase, the Web platform, GCC as the only listed cloud, and a target of December CY2026. Learn already documents the action. Microsoft has not said whether the roadmap item is this documented feature, a larger batch size, or its arrival in GCC.

## Why it matters

A per-cycle removal is a precise tool for DSRs and data-quality fixes, but it is also a permanent change to reported results that leaders may already have seen and acted on. Expect questions when a manager's scores shift after a removal.

If nobody acts, the Learn page describes nothing being removed: the action runs only when a Glint admin chooses it. The governance work is therefore about who holds Glint admin rights, what justifies a removal, and how each one is reviewed. Microsoft documents every removal in the Activity Audit Log, with a downloadable summary identifying who ran it, the cycle and each email address included with its result.

## Risk assessment

**Data exposure**
- The action removes a participant's results from one closed cycle; Microsoft documents that the user's profile data and other cycles are not affected.

**Security & identity**
- The page attributes the action to Viva Glint Admins. Viva Glint Service Admins have access to all administrative functionality and all survey data in the app, and are added only by a Microsoft 365 Global Administrator or a Viva Glint Tenant Administrator, so that role assignment is the control on who can remove results.

**Autonomy & actions**
- A single admin action permanently removes participants' results (manual selection allows up to 25 participants per removal; file upload has no limit on the number of participants) and triggers recalculation of manager and overall results. Microsoft documents no approval step and no way to restore removed results.

**Change & support**
- Reports for a closed cycle change after a removal, which can alter trend comparisons and manager scores already shared. Microsoft documents every removal in the Activity Audit Log, with a downloadable summary identifying who ran it, the cycle and each email address included with its result.

## Cost and licensing

Using Viva Glint requires a Viva Suite or Viva Glint subscription plan, and the total number of active licences should be greater than or equal to the number of active users in the app; individual user licence assignment isn't required ([Viva Glint licensing](https://learn.microsoft.com/viva/glint/setup/glint-order-teams)). That page publishes no separate price or meter for removing participants from results, and Microsoft has not published one for the roadmap item.

The indirect cost is Glint admin time to agree a removal procedure, check each list of participants before running an irreversible action, and explain recalculated results to leaders.

## Scope

- **Who runs it:** Viva Glint Admins, per the Learn page. Viva Glint Service Admins are assigned in the Microsoft 365 admin center by a Global Administrator or Viva Glint Tenant Administrator.
- **Where:** closed survey cycles only; not live cycles. Manual selection allows up to 25 participants per removal; file upload has no limit on the number of participants. Each removal applies to a single closed cycle.
- **Clouds:** the roadmap record lists GCC. Microsoft documents Viva Glint as available for commercial tenants and GCC and not for GCC High, and lists survey administration as available in GCC.
- **Platform:** Web, per the roadmap record.
- **Rollout:** In development, targeted for December CY2026 on the roadmap; Learn already documents the action.

## Governance guidance

### Before rollout
- List who holds the Viva Glint Service Admin role in the Microsoft 365 admin center and remove anyone who should not be able to delete survey results.
- Agree with HR and privacy owners which reasons justify a removal (DSR, mistaken inclusion, data correction) and who signs off each one.

### At rollout
- Brief Glint admins that removal is irreversible and recalculates manager and overall results for the cycle.
- Tell HR business partners and leaders who use closed-cycle reports that results may be recalculated after an approved removal.
- Do not treat participant removal as deletion of all of a person's data: this action keeps the user's profile data.

### After rollout
- Review the Viva Glint Activity Audit Log for Service Admin role changes and review participant removal events and their downloadable summaries.
- Reconcile your own removal record against the participant counts of affected closed cycles.
- Watch the Learn page and Message center for whether the 25-participant limit for manual selection changes when the roadmap item ships.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Removing participants and their results from a closed survey cycle</strong><br><small class="controls__note">Closed cycles only; manual selection up to 25 participants per removal; irreversible.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › Survey programs › program › closed cycle › Actions › Remove participants from results <a href="https://learn.microsoft.com/viva/glint/setup/delete-user-data" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who holds the Viva Glint Service Admin role, which has all administrative functionality in the app</strong><br><small>User</small><br><small class="controls__note">Assigned by a Microsoft 365 Global Administrator or Viva Glint Tenant Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Viva Glint › Assign Glint service admin › Add users <a href="https://learn.microsoft.com/viva/glint/setup/post-provisioning-next-steps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Review of Viva Glint admin activity in the in-app Activity Audit Log</strong><br><small>Tenant</small><br><small class="controls__note">The Delete user data page says every participant removal is recorded here, with a downloadable summary.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › Service Configuration › Activity Audit Log <a href="https://learn.microsoft.com/viva/glint/setup/activity-audit-log" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch to turn off removing participants from results</strong><br><small>Tenant</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Learn attributes the action to Viva Glint Admins but does not name the user-role permission that allows it, so a custom Glint user role's reach over it is not documented at the time of writing (November 2026). Viva Glint Service Admin membership is managed only from the Microsoft 365 admin center, by a Global Administrator or Viva Glint Tenant Administrator. Microsoft documents no tenant switch that turns this action off and no approval step before it runs; control rests on who holds admin rights and on your own procedure.

## Open questions

- Is the roadmap item the existing **Remove participants from results** feature (manual selection up to 25 participants per removal; file upload with no limit on the number of participants), a larger batch size, or its release in GCC? Watch the Learn page and Message center.
- Which Viva Glint user-role permission allows **Remove participants from results**, and can it be withheld from non-Service Admin roles?
- Is a participant removal also recorded in the Microsoft Purview audit log, outside the Glint Activity Audit Log?
- Does a removal from a closed cycle also remove that participant's data from raw data exports and Viva Insights analysis for the cycle?

<!-- rationale
risk: Low. The removal is an action for Viva Glint admins on a closed cycle, and nothing is removed until one runs it; the care needed is that Microsoft documents it as irreversible and as recalculating manager and overall results.
cost: Low. Viva Glint already requires a Viva Suite or Viva Glint subscription plan, and Microsoft publishes no separate charge for this action; the cost is Glint admin time.
impact: Low. Viva Glint admins use it; managers and leaders notice when a closed cycle's reports are recalculated after a removal.
-->

<!-- verifier-findings (2026-12-28, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Open questions: final question, raw data exports / absence: Whether closed-cycle participant removal also removes the participant's data from raw data exports remains an open question. | Found: The participant and their survey data are permanently removed from that cycle's reports, analytics, and raw data exports. | Fix: Remove the raw-data-export uncertainty by replacing the final question with: 'Does a removal from a closed cycle also remove that participant's data from Viva Insights analysis for the cycle?' The existing cited page https://learn.microsoft.com/viva/glint/setup/delete-user-data explicitly states that removal affects the cycle's raw data exports. | Source: https://learn.microsoft.com/viva/glint/setup/delete-user-data
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance controls: closing paragraph / admin-path: Service Admin membership is managed only from the Microsoft 365 admin center. | Found: Users can only be added/removed to this role by a Microsoft 365 Global Administrator or a Viva Glint Tenant Administrator from the Microsoft 365 Admin Center. | Fix: Replace the sentence with: 'The administrator-assignment page directs Global Administrators or Viva Glint Tenant Administrators to manage Service Admin membership in the Microsoft 365 admin center; the tenant-provisioning page separately says Service Admins can be updated or added within the product.' Cite https://learn.microsoft.com/viva/glint/setup/viva-glint-tenant-provision, which says 'You can update this or add more Viva Glint service administrators within the product anytime.' | Source: https://learn.microsoft.com/viva/glint/setup/post-provisioning-next-steps
-->
