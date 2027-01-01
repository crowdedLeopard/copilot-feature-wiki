---
title: "Planner: task details open in a side pane beside Board, Grid and My Tasks views"
slug: "planner-task-details-side-pane-experience"
roadmapId: 566866
topic: "modern-work"
products: ["Planner"]
summary: "Planner can show task details in a side pane next to the Board, Grid or My Tasks view instead of a dialog. A layout change for Planner users; no admin setting is documented, so the work is updating guidance."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac","Web"]
targetDate: "July CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's Planner for admins page lists task creation and editing and the Grid, Board and My Tasks views among the capabilities of a qualifying Microsoft 365 licence. No separate licence, price or meter is published for the side pane."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["planner","user-experience","views","teams","admin-controls"]
sources:
  - title: "Microsoft 365 Roadmap 566866"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=566866"
    kind: "roadmap"
  - title: "What's new in Microsoft Planner | September 2026"
    url: "https://techcommunity.microsoft.com/blog/plannerblog/whats-new-in-microsoft-planner--september-2026/4560866"
    kind: "blog"
  - title: "Microsoft Planner for admins"
    url: "https://learn.microsoft.com/planner/planner-for-admins"
    kind: "learn"
  - title: "Microsoft Planner service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description"
    kind: "learn"
  - title: "Manage the Planner app for your organization in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/manage-planner-app"
    kind: "learn"
  - title: "Turn off Planner for your organization"
    url: "https://learn.microsoft.com/planner/disable-planner"
    kind: "learn"
  - title: "Whether the Planner app is available in Teams (coarse alternative; removes Planner in Teams, not only the pane) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "learn"
videos: []
related: ["planner-my-tasks-redesign","planner-custom-views-for-plans","planner-local-custom-fields-columns","planner-task-history","app-management"]
controls:
  - governs: "Whether the Task Details Side Pane is available, or which layout users get by default"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin setting for the side pane at the time of writing (December 2026)."
  - governs: "Whether the Planner app is available in Teams (coarse alternative; removes Planner in Teams, not only the pane)"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > Planner > Block"
      docs: "https://learn.microsoft.com/microsoftteams/manage-planner-app"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app-id> -IsBlocked <Boolean>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "Turns off the Planner app in Teams for the organisation. Not described as affecting Planner for the web."
  - governs: "Whether Planner is allowed for the organisation (coarse alternative; turns off Planner, not only the pane)"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-PlannerConfiguration -IsPlannerAllowed $false"
      docs: "https://learn.microsoft.com/planner/disable-planner"
    note: "Global admin. Applies to basic plans in the Planner app in Teams and Web and other Planner endpoints; premium plans have a separate page."
confidence: "medium"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-09-01T23:00:02"
changes:
  - date: "2026-12-08"
    note: "New briefing: Task Details Side Pane in Planner, launched; licensing from the Planner admin page, no admin setting documented for the pane."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 38 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 45 statements not yet confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 56 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 58 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 58
  confirmed: 56
  unconfirmed: 2
  contradicted: 0
  attempts: 0
  hash: "49c62eaa3b0ab1ca83df1758c0157b9b"
---

## What's changing

Planner gains a **Task Details Side Pane**: a task's details open in a pane beside the Board, Grid or My Tasks view rather than in a modal dialog over it. The roadmap item states that users can view and edit task details there and update tasks without losing context or switching back and forth from modal dialogs.

Microsoft's Planner blog post *What's new in Microsoft Planner | September 2026* says the pane opens alongside Board, Grid and My Tasks views, and that assignees, dates, notes and checklists can be updated without leaving that view. The same post says Planner remembers the preferred task details layout when the app is reopened, and that on smaller screens task details automatically open in a dialog. Microsoft Learn does not describe the side pane at the time of writing (December 2026), and Microsoft has not stated which layout a user sees first.

The roadmap item is **Launched**, release phase General Availability, with a target of July CY2026, for the Worldwide (Standard Multi-Tenant) cloud on Desktop, Mac and Web.

## Why it matters

This changes where task details appear, not what Planner stores or who can reach it. Microsoft's description covers task fields users already edit, shown beside the view instead of over it. For a service owner the effect is on support and training: guides, screenshots and help desk scripts that show a task opening in a dialog will not match what users with the side pane see, and users on smaller screens will still get a dialog.

Microsoft has not stated what happens on arrival: whether existing users see the side pane straight away or keep the dialog until they pick the new layout. No source says task data, permissions or sharing change. Plan on communication rather than configuration: Microsoft Learn documents no admin setting for the side pane at the time of writing (December 2026).

## Risk assessment

**Data exposure**
- No change described: Microsoft's post names assignees, dates, notes and checklists as what the pane updates, which are fields of the task itself. No source describes the pane showing tasks or plans a user could not already open.

**Security & identity**
- No change: no source describes new sign-in, permission or sharing behaviour for the side pane.

**Autonomy & actions**
- No change: the pane is where a person edits a task; Microsoft describes no automated action tied to it.

**Change & support**
- Help desk scripts and training that show task details in a dialog will not match for users who see the side pane. Because Planner remembers the preferred layout and uses a dialog on smaller screens, two users can describe the same task screen differently.
- Microsoft Learn documents no setting that turns the side pane off or sets the layout for users (December 2026). The admin controls that exist turn off the Planner app in Teams or Planner for the organisation, which removes far more than the pane.

## Cost and licensing

**Licence.** The side pane is a way to view and edit tasks in Planner's views. The *Microsoft Planner for admins* page says users with a qualifying Microsoft 365 licence have "task creation and editing capabilities, various plan views - including Grid, Board, Schedule, and Charts - My Day, My Tasks, and more", and lists the plans that include Planner in Microsoft 365, among them Microsoft 365 Business Basic, Office 365 E1, Office 365 E3, Office 365 E5 and Microsoft 365 A1.

**Fields by licence.** The same page says the capabilities available to users in Planner depend on their assigned licences, with more in unified plans for users with Microsoft Copilot, Planner Plan 1 or Planner and Project Plan 3. Expect the pane to show what each user's licence allows them to edit; Microsoft has not described this for the pane specifically.

**Meter.** Microsoft publishes no separate licence, price or meter for the Task Details Side Pane in the *Microsoft Planner service description* at the time of writing (December 2026).

**Indirect cost.** Admin and adoption time to update Planner guidance and help desk material.

## Scope

- **Views:** Board, Grid and My Tasks, as the roadmap item and Microsoft's post name them.
- **Platforms:** Desktop, Mac and Web, per the roadmap item. Microsoft's post says task details open in a dialog on smaller screens.
- **Cloud:** Worldwide (Standard Multi-Tenant). The roadmap item lists no US Government cloud.
- **Release:** General Availability, status Launched, target July CY2026.
- **Licence:** a Microsoft 365 plan that includes Planner (see Cost and licensing).
- **Not stated:** whether the pane applies to premium plans, and to Planner in Teams and Outlook as well as the surfaces the roadmap lists.

## Governance guidance

### Before rollout
- Update Planner how-to guides, screenshots and help desk scripts that show task details opening in a dialog, adding the side pane for Board, Grid and My Tasks views.
- Tell help desk staff that task details still open in a dialog on smaller screens, as Microsoft's post describes, so this is not logged as a fault.

### At rollout
- Open a task in a test account in Planner for the web and note which layout appears first and how a user changes it, since Microsoft has not stated the default.
- Send a short change notice to frequent Planner users explaining that task details can open beside the Board, Grid and My Tasks views.

### After rollout
- Review help desk tickets about Planner task details for confusion between the side pane and the dialog layout, and adjust guidance.
- Check Message center for a Planner post about the task details layout or a setting that controls it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Task Details Side Pane is available, or which layout users get by default</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin setting for the side pane at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the Planner app is available in Teams (coarse alternative; removes Planner in Teams, not only the pane)</strong><br><small>Tenant</small><br><small class="controls__note">Turns off the Planner app in Teams for the organisation. Not described as affecting Planner for the web.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › Planner › Block <a href="https://learn.microsoft.com/microsoftteams/manage-planner-app" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app-id&gt; -IsBlocked &lt;Boolean&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Planner is allowed for the organisation (coarse alternative; turns off Planner, not only the pane)</strong><br><small>Tenant</small><br><small class="controls__note">Global admin. Applies to basic plans in the Planner app in Teams and Web and other Planner endpoints; premium plans have a separate page.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PlannerConfiguration -IsPlannerAllowed $false</code> <a href="https://learn.microsoft.com/planner/disable-planner" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting, tenant-wide or per user, for the Task Details Side Pane at the time of writing (December 2026); Microsoft's post says Planner remembers the preferred task details layout when the app is reopened. The other two rows are coarse alternatives that remove Planner itself, not the pane: blocking the Planner app in the Teams admin center turns it off in Teams, and `Set-PlannerConfiguration -IsPlannerAllowed $false` turns off Planner for the organisation for basic plans in the Planner app in Teams and Web and other Planner endpoints. The *Turn off Planner* page describes the PowerShell route for a global admin and points to a separate page for premium plans. Neither is proportionate to a layout change; they are listed so nobody mistakes them for a control over the pane.

## Open questions

- Which layout, side pane or dialog, does a user see the first time they open a task after the change, and how do they switch? Watch Message center and Planner's support articles.
- Does the side pane apply to premium plans as well as basic (unified) plans?
- Does the side pane appear in the Planner app in Teams and in Planner in Outlook, or only on the Desktop, Mac and Web surfaces the roadmap lists?
- At what screen size does Planner switch to the dialog instead of the side pane?
- Will Microsoft add an admin setting to set the default task details layout for users?

<!-- rationale
risk: Low. Microsoft describes the pane as a new place to edit the same task fields (assignees, dates, notes, checklists); no change to data, sharing or permissions is described.
cost: Low. Task editing and Planner views come with the Microsoft 365 plans that include Planner; the only cost the sources show is updating user guidance and help desk material.
impact: Medium. People who work in Planner on the web, desktop and Mac see task details in a different place; Microsoft has not stated whether the side pane replaces the dialog for everyone by default.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: first sentence / behaviour: The change does not change what Planner stores. | Found: Searched: "Planner" "Task Details Side Pane" storage permissions sharing sign-in. Read roadmap, September blog, side-pane Support article, service description and Planner security search excerpt. None expressly guarantees unchanged storage for this feature. | Fix: Replace 'This changes where task details appear, not what Planner stores or who can reach it.' with 'This changes where task details appear; Microsoft describes no change to task data or access permissions.'
- [unsupported, major] Why it matters: first sentence / behaviour: The change does not change who can reach Planner data. | Found: Searched: "Planner" "Task Details Side Pane" storage permissions sharing sign-in. Read roadmap, September blog, side-pane Support article and Planner security search excerpt. General container access rules do not expressly establish an unchanged-access history for this feature. | Fix: Replace 'This changes where task details appear, not what Planner stores or who can reach it.' with 'This changes where task details appear; Microsoft describes no change to task data or access permissions.'
-->
