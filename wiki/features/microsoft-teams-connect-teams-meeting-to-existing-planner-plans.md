---
title: "Microsoft Teams: connect a meeting to an existing Planner plan"
slug: "microsoft-teams-connect-teams-meeting-to-existing-planner-plans"
roadmapId: 561490
topic: "modern-work"
products: ["Microsoft Teams","Planner"]
summary: "Microsoft plans to let Teams users link a meeting to an existing Planner plan instead of getting a new plan. The notice says it is on by default and needs no action; Targeted Release is planned to begin in late December 2026."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Teams and Surface Devices"]
targetDate: "March CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "mixed"
  notes: "Users with a Microsoft 365 license are entitled to the Planner app in Teams. Facilitator, which can create tasks in the linked plan, is included with a Microsoft Copilot license. A licence specific to linking meetings to plans is not yet published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","planner","facilitator","microsoft-loop","app-management"]
sources:
  - title: "MC1392571: (Updated) Connect Teams meeting to existing Planner Plans"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1392571"
    kind: "message-center"
  - title: "Microsoft 365 Roadmap: Microsoft Teams: Connect Teams meeting to existing Planner Plans"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=561490"
    kind: "roadmap"
  - title: "Set up Facilitator in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/facilitator-teams"
    kind: "learn"
  - title: "Overview of agent and app management and governance in Teams admin center"
    url: "https://learn.microsoft.com/microsoftteams/manage-apps"
    kind: "learn"
  - title: "Manage the Planner app for your organization in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/manage-planner-app"
    kind: "learn"
  - title: "Turn off Planner for your organization"
    url: "https://learn.microsoft.com/planner/disable-planner"
    kind: "learn"
  - title: "Understand how disabling Loop affects Planner"
    url: "https://learn.microsoft.com/planner/understand-how-disabling-loop-affects-planner"
    kind: "learn"
  - title: "Admin policies for Loop components and Loop workspaces"
    url: "https://learn.microsoft.com/microsoft-365/loop/loop-admin-configuration"
    kind: "learn"
  - title: "Update-M365TeamsApp"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "learn"
videos: []
related: ["microsoft-teams-facilitator-can-help-manage-tasks-and-create-documents","planner-expiration-of-plans-from-meetings-due-to-inactivity","app-management","microsoft-teams-loop-meeting-notes-stored-in-the-meeting-organizer-s-onedrive"]
controls:
  - governs: "Whether Facilitator, which can create meeting tasks in the selected plan, is available"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > Facilitator > Allow or Block"
      docs: "https://learn.microsoft.com/microsoftteams/facilitator-teams"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app-id> -IsBlocked <Boolean>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "Facilitator page: allowed by default, but blocked if all apps are blocked. Other Learn pages say built-in agents are managed on the Built-in Teams agents page instead; see notes below."
  - governs: "Whether the Planner app is available in Teams (coarse alternative; not specific to linking meetings to plans)"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > Planner > Block"
      docs: "https://learn.microsoft.com/microsoftteams/manage-planner-app"
    api:
      kind: "powershell"
      call: "Set-PlannerConfiguration -IsPlannerAllowed $false"
      docs: "https://learn.microsoft.com/planner/disable-planner"
    note: "Turns Planner off for the organisation. The disable page's title describes turning off Planner, but the sentence introducing the command says it turns off Outlook calendar sync."
  - governs: "Whether Teams collaborative meeting notes (built on Loop), whose tasks sync to Planner, are created"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOTenant -IsCollabMeetingNotesFluidEnabled $false"
      docs: "https://learn.microsoft.com/microsoft-365/loop/loop-admin-configuration"
    note: "Tenant-wide. Does not apply to collaborative meeting notes in Teams New Calendar, which follow Cloud Policy. The notice does not name which Loop setting this feature depends on."
  - governs: "Admin setting to allow or block linking meetings to existing Planner plans"
    scope: "tenant"
    ui: null
    api: null
    note: "The notice says users choose whether to link a meeting to an existing plan; it names no admin setting for the link itself."
confidence: "medium"
created: "2026-11-23"
updated: "2026-12-11"
roadmapModified: "2026-12-11T00:13:26"
changes:
  - date: "2026-11-23"
    note: "First briefing for this item, based on the roadmap record, notice MC1392571 (timeline updated 12 October 2026) and Learn pages on Facilitator and Planner in Teams."
  - date: "2026-11-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 59 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-23"
    note: "Corrected: removed the Update-M365TeamsApp call from the Facilitator row, aligned Targeted Release wording with the notice, updated the Planner premium licence names and dropped the Teams and Loop enablement checklist bullet."
  - date: "2026-11-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 65 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-23"
    note: "Corrected: the Facilitator row now gives the documented Update-M365TeamsApp operation, with the default qualified and the two Microsoft navigation routes noted; added Planner entitlement and disable-Planner page caveats."
  - date: "2026-11-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 71 statements confirmed"
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 75 statements confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 79 statements confirmed"
  - date: "2026-12-03"
    note: "Roadmap target moved from December CY2026 to March CY2027. Added the Built-in Teams agents route for Facilitator, a Loop meeting notes row (Planner says meeting-note tasks stop syncing when Loop is off) and a row showing no setting governs the link."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 73 statements confirmed"
  - date: "2026-12-11"
    note: "The roadmap record now lists only the General Availability phase; Targeted Release timing is given from notice MC1392571. Controls and licensing re-checked against Microsoft Learn and unchanged."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 76 statements confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 82 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 80 statements not yet confirmed"
version: 5
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 5
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 80
  confirmed: 80
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "1a67bedc12dc55e1cc5ce726e3561c90"
---

## What's changing

Microsoft plans to let users connect a Teams meeting to an existing Planner plan. According to the roadmap item and Microsoft's notice MC1392571, Teams meetings currently create a separate Planner plan for meeting tasks automatically, so tasks for one long-running initiative can end up spread across several plans.

Under the notice, a user links a meeting to an existing plan and tasks created during the meeting can be added to that plan. If no plan is selected, meetings continue to create a new Planner plan, and existing or previously created plans do not change. Facilitator (the AI meeting agent in Teams) can create tasks in the selected plan, and users can create tasks manually if Facilitator is disabled. The notice states that the feature will be available by default and that no action is required.

The roadmap record lists the item as In development with a target of March CY2027, in the General Availability release phase, for Worldwide (Standard Multi-Tenant) on Desktop and Teams and Surface Devices. The notice, updated 12 October 2026, says Targeted Release (Worldwide) begins in late December 2026 (previously late September) and is expected to complete by end of January 2027, and that Microsoft will announce General Availability through Message center. The notice sets no act-by date.

Microsoft Learn has no page for this feature at the time of writing (December 2026), so the behaviour above is the roadmap's and the notice's description. The Learn page for Facilitator lists "Task tracking integration with Planner" among Facilitator capabilities in public preview.

## Why it matters

This arrives without an admin choosing it, so it is a communication and readiness item rather than a configuration project. Meeting tasks that used to land in one auto-generated plan per meeting can, once users link meetings, accumulate in plans that teams already own. The notice itself calls this a change to how task data is organised across plans.

If nobody acts, the notice says the option is available by default and meetings with no plan selected keep creating a new plan. Expect helpdesk questions about which plan a meeting's tasks went to, and about why Facilitator-created tasks do or do not appear in a chosen plan, since Facilitator needs its own licence and is not available in every meeting.

## Risk assessment

**Data exposure**
- Tasks created in a linked meeting can be stored in an existing plan instead of a new auto-generated one (MC1392571). The notice does not say how access to the linked plan relates to who attends the meeting, so confirm this before encouraging users to link meetings that discuss sensitive topics.
- Existing plans and previously created plans do not change, according to the notice.

**Security & identity**
- The notice describes no change to sign-in, roles or permissions. Which account Facilitator uses to write tasks to a plan is not described, so treat it as something to confirm.

**Autonomy & actions**
- Facilitator, an AI agent, can create tasks in the plan a user selected when Facilitator is enabled. Restricting Facilitator in the Teams admin center removes that automation; the notice says users can still create tasks manually if Facilitator is disabled.
- Linking a meeting is the user's choice. Without a selection, a new plan per meeting continues to be created.

**Change & support**
- Facilitator is not supported in 1:1 chats, group chats, or external chats and meetings, and unlicensed users cannot prompt it, so automatic task creation will not be available in every meeting.
- Microsoft's Planner documentation says tasks from Teams collaborative meeting notes, which are built on Loop, do not sync into Planner when Loop is disabled. Tenants that have turned Loop off in Teams should expect a different experience from the notice's description.

## Cost and licensing

Microsoft has not published a licence or meter specific to linking a meeting to an existing plan. What is published is the licensing of the products involved.

- **Planner.** The page on managing the Planner app in Teams says users with a Microsoft 365 license are entitled to the Planner app, and that premium capabilities need a Planner premium license such as Planner Plan 1, Project Plan 3, or Project Plan 5.
- **Facilitator.** The Facilitator setup page says it is included with a Microsoft Copilot license and subject to available capacity. Users also need an eligible Microsoft 365 base license and an eligible Microsoft Teams license.
- **Indirect cost.** Admin time to review Facilitator availability, plus user communication and helpdesk briefing, which the notice suggests.

The roadmap record and the notice describe no meter or additional charge.

## Scope

- **Clouds and platforms.** The roadmap record lists Worldwide (Standard Multi-Tenant), on Desktop and Teams and Surface Devices.
- **Release phases.** The roadmap record lists General Availability. The notice also gives a Targeted Release (Worldwide) window, described above, and says General Availability will be announced in Message center.
- **Who is affected.** Users who create or take part in Teams meetings and use Planner, in organisations with Teams, Planner and Loop enabled (MC1392571).
- **Facilitator.** Optional for the feature as the notice describes it. The Facilitator page says Loop experiences in Teams must be turned on for Facilitator in meetings, that only licensed users can initiate it, and that preview experiences need Teams Public preview participation.
- **Out of scope as described.** Existing and previously created plans do not change.

## Governance guidance

### Before rollout
- Decide whether Facilitator should stay available (the Facilitator page says it is allowed by default) and, if not, restrict it in the Teams admin center before Targeted Release begins in late December 2026.
- Confirm that Planner is not blocked in the Teams admin center and that collaborative meeting notes are not turned off with Set-SPOTenant, since the notice lists Teams, Planner and Loop as prerequisites.
- Draft guidance on when to link a meeting to an existing plan and when to let a meeting create its own plan.
- Brief the helpdesk, as the notice suggests, on where meeting tasks go and how to create tasks manually.

### At rollout
- Test a meeting linked to a plan with two Targeted Release users and check where Facilitator-created and manual tasks appear.
- Check with the owners of the plans you expect users to link whether they accept meeting tasks arriving in those plans.
- Watch Message center for the General Availability announcement, since the notice says Microsoft will post it there.

### After rollout
- Review helpdesk tickets for confusion about which plan holds a meeting's tasks.
- Re-check Microsoft Learn for a page on this feature and for an admin setting that governs linking meetings to plans.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Facilitator, which can create meeting tasks in the selected plan, is available</strong><br><small>Tenant</small><br><small class="controls__note">Facilitator page: allowed by default, but blocked if all apps are blocked. Other Learn pages say built-in agents are managed on the Built-in Teams agents page instead; see notes below.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › Facilitator › Allow or Block <a href="https://learn.microsoft.com/microsoftteams/facilitator-teams" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app-id&gt; -IsBlocked &lt;Boolean&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the Planner app is available in Teams (coarse alternative; not specific to linking meetings to plans)</strong><br><small>Tenant</small><br><small class="controls__note">Turns Planner off for the organisation. The disable page's title describes turning off Planner, but the sentence introducing the command says it turns off Outlook calendar sync.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › Planner › Block <a href="https://learn.microsoft.com/microsoftteams/manage-planner-app" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PlannerConfiguration -IsPlannerAllowed $false</code> <a href="https://learn.microsoft.com/planner/disable-planner" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Teams collaborative meeting notes (built on Loop), whose tasks sync to Planner, are created</strong><br><small>Tenant</small><br><small class="controls__note">Tenant-wide. Does not apply to collaborative meeting notes in Teams New Calendar, which follow Cloud Policy. The notice does not name which Loop setting this feature depends on.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -IsCollabMeetingNotesFluidEnabled $false</code> <a href="https://learn.microsoft.com/microsoft-365/loop/loop-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Admin setting to allow or block linking meetings to existing Planner plans</strong><br><small>Tenant</small><br><small class="controls__note">The notice says users choose whether to link a meeting to an existing plan; it names no admin setting for the link itself.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

No row in the table governs the link itself. The notice says availability depends on Teams, Planner, Loop and, optionally, Facilitator being enabled in the tenant, and Microsoft Learn documents no setting for linking meetings to plans at the time of writing (December 2026). The other rows are neighbouring controls that affect parts of the feature.

- **Facilitator row.** Restricting Facilitator removes its automatic task creation; per the notice, manual task creation remains. The Facilitator page tells admins to sign in to the Teams admin center with Teams admin credentials. Microsoft pages disagree on navigation: the Facilitator setup page gives Teams apps > Manage apps > Facilitator > Allow or Block, while the app-management page says built-in Teams agents such as Facilitator are managed from the Built-in Teams agents page, not the Manage apps page, under Teams apps > Built-in Teams agents, where Edit availability makes an agent available to everyone, to specific users or groups, or to no one. The Update-M365TeamsApp reference does not say whether it applies to agents on the Built-in Teams agents page.
- **Planner row.** A coarse switch that turns Planner off, not a control over this feature. The Planner PowerShell page is written for a global admin and applies to basic plans in the Planner app in Teams and web, and to all plans in other Planner endpoints.
- **Loop row.** The Loop admin page names SharePoint PowerShell as the tool for collaborative meeting notes in Teams, and says the setting applies to the entire tenant and can't be configured at the user level. Turning it off affects collaborative meeting notes for everyone, not only task syncing.

## Open questions

- Which accounts and permissions decide who can see and edit tasks in a plan once a meeting is linked to it, and does a meeting's attendee list change plan access? Watch the Learn page for the feature and Message center.
- Will an admin setting be published to restrict or turn off linking meetings to plans, or is control limited to the Facilitator, Planner and Loop switches?
- How does the Facilitator "Task tracking integration with Planner" public preview relate to the General Availability release in this rollout?
- Which Loop setting does the notice mean when it says availability depends on Loop being enabled?
- Is a licence beyond Microsoft 365 required for the linking option itself? Watch the Planner licensing pages.

<!-- rationale
risk: Low. Microsoft's notice describes a user choice about which Planner plan receives meeting tasks, with no change to existing plans; how plan access relates to meeting attendees is not stated.
cost: Low. The only cost the sources show is admin time and user communication. A licence specific to linking meetings to plans is not yet published; Facilitator task creation needs a Microsoft Copilot licence.
impact: Medium. Meeting organisers and participants who use Planner get the option by default; meetings with no plan selected keep creating a new plan, so only users who link meetings see a difference.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].api; controls[2].note; Governance controls: Loop row / command: Set-SPOTenant -IsCollabMeetingNotesFluidEnabled $false controls collaborative meeting notes creation in Teams. | Found: Collaborative meeting notes | IsCollabMeetingNotesFluidEnabled (boolean) | This property controls the collaborative meeting notes creation and integration in Microsoft Teams. | Fix: Add to controls[2].note and the rendered Loop row: "The same Learn page's creation-path table maps private meetings (Teams In Meeting experience and Teams Classic Calendar) to IsLoopEnabled instead; its general meeting-notes table names IsCollabMeetingNotesFluidEnabled." See https://learn.microsoft.com/microsoft-365/loop/loop-admin-configuration#creation-path-view-of-the-admin-policy-settings. | Source: https://learn.microsoft.com/microsoft-365/loop/loop-admin-configuration
-->
