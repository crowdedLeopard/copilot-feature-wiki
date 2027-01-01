---
title: "Microsoft Teams: collaborative meeting notes in instant meetings started with Meet now from the calendar"
slug: "microsoft-teams-meeting-notes-now-available-for-instant-meetings"
roadmapId: 541831
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Loop-based meeting Notes reach instant meetings started with Meet now from the Teams calendar. Notes are editable by participants with access and stored as .loop files. No admin action is needed unless the tenant has turned meeting notes off."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Mac","Web"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's Loop requirements page states that users of Loop components need a OneDrive or SharePoint licence. Nothing specific to notes in instant meetings is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","microsoft-loop","onedrive","cloud-policy","sharing","co-authoring","planner","gcc","gcc-high","dod"]
sources:
  - title: "Admin policies for Loop components and Loop workspaces"
    url: "https://learn.microsoft.com/microsoft-365/loop/loop-admin-configuration"
    kind: "learn"
  - title: "Requirements for Loop components and Loop workspaces"
    url: "https://learn.microsoft.com/microsoft-365/loop/loop-requirements"
    kind: "learn"
  - title: "Overview of Loop storage"
    url: "https://learn.microsoft.com/microsoft-365/loop/loop-storage"
    kind: "learn"
  - title: "Set-SPOTenant"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    kind: "learn"
  - title: "Get-SPOTenant"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/get-spotenant"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Understand how disabling Loop affects Planner"
    url: "https://learn.microsoft.com/planner/understand-how-disabling-loop-affects-planner"
    kind: "learn"
  - title: "Release notes for Microsoft Teams admin features"
    url: "https://learn.microsoft.com/officeupdates/teams-admin#october-12,-2023"
    kind: "learn"
  - title: "Take meeting notes in Microsoft Teams"
    url: "https://support.microsoft.com/office/3eadf032-0ef8-4d60-9e21-0691d317d103"
    kind: "docs"
  - title: "Microsoft 365 Roadmap item 541831"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=541831"
    kind: "roadmap"
videos: []
related: ["microsoft-teams-loop-meeting-notes-stored-in-the-meeting-organizer-s-onedrive","microsoft-teams-sensitivity-label-inheritance-for-loop-meeting-notes","cloud-policy","conditional-access","information-barriers"]
controls:
  - governs: "Whether users can create collaborative meeting notes in Teams"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOTenant -IsCollabMeetingNotesFluidEnabled $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    note: "SharePoint Online administrator. Tenant-wide; can't be set per user. Loop's page says it does not apply to meeting notes in Teams New Calendar."
  - governs: "Whether users can create Loop components in Teams, which Loop's creation-path table lists for private meeting notes"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOTenant -IsLoopEnabled $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    note: "Also turns off Loop components in Teams chats and channels. Tenant-wide; can't be set per user."
  - governs: "Whether users can create Loop components in Teams New Calendar, Outlook, OneNote and Whiteboard"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy > Choose the scope > Configure Settings > Create and view Loop files in Microsoft apps that support Loop"
      docs: "https://learn.microsoft.com/microsoft-365/loop/loop-admin-configuration"
    api: null
    note: "Loop's page says this does not apply to Teams integration outside Teams New Calendar. Changes take up to 90 minutes, or 24 hours with no earlier policy configurations."
confidence: "medium"
created: "2026-12-11"
updated: "2026-12-23"
roadmapModified: "2026-04-03T22:15:57"
changes:
  - date: "2026-12-11"
    note: "New briefing: Loop meeting Notes in instant meetings started with Meet now from the calendar, with the SharePoint and Cloud Policy settings that govern them."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 54 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-11"
    note: "Corrected: Why it matters now says the SharePoint controls are tenant-wide and Teams New Calendar uses group-scoped Cloud Policy; removed an unsupported identity comparison; added the Choose the scope step to the Cloud Policy path."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 59 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 60 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-23"
    note: "Corrected: removed the open question on whose OneDrive holds the notes; notes are now described as editable by participants with access, excluding external attendees; aligned the risk rationale with the calendar-dependent controls; removed the storage review step."
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 56 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 61 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 60 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 3
verification:
  status: "held"
  date: "2027-01-01"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 59
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "51af536104ba2df7e5c26f9f7201fc7a"
---

## What's changing

Teams meeting Notes, the Loop component that participants use to write a shared agenda, notes and action items, are coming to instant meetings started with **Meet now** from the Teams calendar. The roadmap item describes Notes as co-authored and editable by everyone, kept in sync wherever they have been shared, and openable in the Loop app in a web browser once added. Microsoft's general meeting-notes guidance excludes external attendees from access and editing.

Microsoft Learn documents collaborative meeting notes in Teams in general, through the Loop admin and storage pages, but has no page for this extension to instant meetings. What follows about the instant-meeting behaviour is the roadmap's description; what follows about storage, defaults and controls is Microsoft's documentation for collaborative meeting notes and Loop components in Teams.

The roadmap record gives the status as Rolling out, with a target of April CY2026, for General Availability and Targeted Release on Desktop, Mac and Web, in Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD.

## Why it matters

Meetings started on the spot are often the ones nobody planned to minute. Once a participant adds Notes, those notes become a .loop file that participants with access can edit and that can be shared onwards, so informal conversations may now leave a written, shareable record. Loop's admin page says Loop components default to on for all organisations, so if nobody acts, users in a tenant where meeting notes are enabled get the option as the rollout reaches them.

The SharePoint controls are tenant-wide; Teams New Calendar uses Cloud Policy, which can be scoped to groups. Microsoft's own Loop page names more than one setting for meeting notes depending on the calendar in use. A tenant that turned meeting notes off earlier should check that every route is closed, rather than assume one switch covers instant meetings.

## Risk assessment

**Data exposure**
- Loop's admin page says Loop components are always shared as editable by others, even where the organisation's default link is view-only, so the tenant's default sharing setting does not make instant-meeting notes read-only.
- Microsoft's storage table puts Loop content created in a Teams private meeting in the user's OneDrive, in the Meetings folder, under that user account's lifetime; when the user leaves, the standard OneDrive policy applies.

**Security & identity**
- Loop's admin page points to Conditional Access to block access to existing Loop content and to Information Barriers to restrict collaboration between groups.

**Autonomy & actions**
- No change: Notes are written by people. Microsoft's Planner page says tasks from Teams collaborative meeting notes sync into Planner, and stop syncing when Loop is disabled.

**Change & support**
- Loop's admin page says the creation switches do not restrict access to existing Loop files, so turning notes off later leaves earlier instant-meeting notes in place.
- Expect questions from users about where the notes are kept and who can edit them.

## Cost and licensing

**Licence.** The Loop requirements page states: "Users need a OneDrive or SharePoint license." It lists this as the licence for Loop components, and its availability matrix counts meeting notes among Loop components in Teams. Nothing specific to notes in instant meetings is published.

**Meter.** Microsoft publishes no meter for collaborative meeting notes.

**Indirect costs.** Loop's admin and storage pages say Loop storage counts against the organisation's SharePoint storage quota; for private meetings the files sit in users' OneDrive Meetings folders. Plan for a short communication to users who start instant meetings.

## Scope

- **Users:** people who start or join instant meetings started with Meet now from the Teams calendar, holding the OneDrive or SharePoint licence Loop requires.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD. Loop's availability matrix lists Loop components in Teams, including meeting notes, as available in commercial and US government clouds, but Loop components in Outlook and Teams New Calendar as not available in GCC, GCC High and DoD.
- **Platforms:** Desktop, Mac and Web, per the record.
- **Rollout:** General Availability and Targeted Release, status Rolling out, target April CY2026.
- **Network prerequisite:** the requirements page asks for WebSocket traffic to *.svc.ms and *.office.com to be allowed for real-time collaboration.
- **Who configures it:** the Set-SPOTenant reference says the cmdlet needs a SharePoint Online administrator.

## Governance guidance

### Before rollout
- Run Get-SPOTenant and record the values of IsCollabMeetingNotesFluidEnabled and IsLoopEnabled, so you know whether meeting notes are on in your tenant today.
- Check in the Microsoft 365 Apps admin center whether a policy configuration sets Create and view Loop files in Microsoft apps that support Loop, which governs Loop in Teams New Calendar.
- Decide whether instant meetings should carry editable notes, and if not, plan which of the three settings in the controls table to set, since Microsoft lists different settings for different calendars and IsLoopEnabled and the Cloud Policy setting also turn off Loop in chats, Outlook and other apps.

### At rollout
- Tell users that Notes in instant meetings are editable by participants with access and are stored in OneDrive, and that the tenant's view-only link default does not apply to them.
- Test, in a pilot tenant or with a Targeted Release user, which setting stops Notes in a Meet now meeting from the calendar your users run.

### After rollout
- Check that Planner tasks assigned in instant-meeting notes appear for the people assigned, if your teams rely on that sync.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create collaborative meeting notes in Teams</strong><br><small>Tenant</small><br><small class="controls__note">SharePoint Online administrator. Tenant-wide; can't be set per user. Loop's page says it does not apply to meeting notes in Teams New Calendar.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -IsCollabMeetingNotesFluidEnabled $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can create Loop components in Teams, which Loop's creation-path table lists for private meeting notes</strong><br><small>Tenant</small><br><small class="controls__note">Also turns off Loop components in Teams chats and channels. Tenant-wide; can't be set per user.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -IsLoopEnabled $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can create Loop components in Teams New Calendar, Outlook, OneNote and Whiteboard</strong><br><small>Group</small><br><small class="controls__note">Loop's page says this does not apply to Teams integration outside Teams New Calendar. Changes take up to 90 minutes, or 24 hours with no earlier policy configurations.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy › Choose the scope › Configure Settings › Create and view Loop files in Microsoft apps that support Loop <a href="https://learn.microsoft.com/microsoft-365/loop/loop-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

All three settings decide whether new Loop content can be created; Loop's admin page says they do not restrict access to existing Loop files. To block access to existing notes, the page points to Conditional Access policies, and to restrict collaboration between groups, to Information Barriers.

Microsoft's Loop admin page is not consistent about which SharePoint property governs notes in private meetings. Its summary table assigns collaborative meeting notes in Teams to IsCollabMeetingNotesFluidEnabled, while its creation-path table says a Teams private meeting (Teams In Meeting experience and Teams Classic Calendar) checks IsLoopEnabled, and a private meeting in Teams New Calendar checks the Cloud Policy settings. Set all of them if the aim is to turn notes off.

The two SharePoint properties apply to the whole tenant and can't be set per user. The Cloud Policy setting can be scoped to groups. Loop's admin page says a tenant with several regions must disable Loop components in every region for consistent results.

## Open questions

- Does Meet now from the calendar open in Teams New Calendar or Teams Classic Calendar, and so which setting (IsCollabMeetingNotesFluidEnabled, IsLoopEnabled or the Cloud Policy setting) stops Notes in an instant meeting? Watch the Loop admin policies page.
- In GCC, GCC High and DoD, where Loop's matrix lists Loop in Teams New Calendar as not available, which calendar route delivers this feature? Watch Message center.
- Will Microsoft offer a setting that turns Notes off for instant meetings only, leaving scheduled meetings unchanged? Watch the Teams admin release notes.

<!-- rationale
risk: Low. The change extends collaborative meeting notes, which Loop's admin page says default to on, to one more meeting type; the notes stay in OneDrive or SharePoint, with creation governed by tenant-wide SharePoint controls or group-scoped Cloud Policy, depending on the calendar in use.
cost: Low. Loop's requirements page asks only for a OneDrive or SharePoint licence; the indirect cost is storage, which counts against the organisation's SharePoint quota, and user communication.
impact: Medium. People who start instant meetings with Meet now from the calendar get a Notes option they did not have there before; administrators see no new setting.
-->

<!-- verifier-findings (2027-01-01, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0].ui; Governance controls: first row / absence: No admin UI is documented for controlling whether users can create collaborative meeting notes in Teams. | Found: go to **Meetings** > **Meeting policies**. Select the policy that you want to edit. Go to the **Content sharing** section. This setting controls whether a user can create and share notes in a meeting. | Fix: Narrow controls[0].governs and its rendered row label to 'The tenant-wide SharePoint property for collaborative meeting notes creation and integration in Teams', so the null UI describes that property rather than all meeting-notes controls. Keep its tenant scope and SharePoint command. Add after the table: 'Teams separately documents a per-user Shared notes policy at Teams admin center > Meetings > Meeting policies > policy > Content sharing > Shared notes. Its content-sharing guidance describes the Meeting Notes tab as supported only in meetings with fewer than 20 participants.' Cite https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing and https://learn.microsoft.com/microsoftteams/manage-chat-sensitive-meetings#options-for-meetings-without-chat; these describe a distinct policy, not a per-user version of the SharePoint property. | Source: https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing
-->
