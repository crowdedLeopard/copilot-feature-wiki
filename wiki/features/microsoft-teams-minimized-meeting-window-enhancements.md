---
title: "Microsoft Teams: raise hand, react and choose a compact or expanded view from a minimised meeting window"
slug: "microsoft-teams-minimized-meeting-window-enhancements"
roadmapId: 557179
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "When users minimise a Teams meeting on Windows or Mac desktop, a new minimised window appears automatically with raise hand, reactions and a compact or expanded view. It is on by default; admins only need to tell users and the helpdesk."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "high"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Part of the Teams desktop client. The Teams service description says all supported subscription plans can use the Teams desktop clients and lists Meetings in every plan; nothing licence-specific to this feature is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","meeting-controls","emoji","user-experience","macos","meeting-policy","adoption"]
sources:
  - title: "Microsoft 365 Roadmap 557179"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=557179"
    kind: "roadmap"
  - title: "MC1266027: (Updated) Microsoft Teams: New experience when users minimize the meeting window"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1266027"
    kind: "message-center"
  - title: "Manage reactions in Teams meetings and events"
    url: "https://learn.microsoft.com/microsoftteams/manage-reactions-meetings"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
  - title: "Manage the meeting presentation experience for sensitive Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/manage-meeting-presentation-experience"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
videos: []
related: ["microsoft-teams-meeting-toolbar-redesigned","microsoft-teams-pop-out-calls-into-a-new-browser-window","meeting-policy","microsoft-teams-branded-meeting-reactions"]
controls:
  - governs: "Whether the minimised meeting window appears, and which view it uses"
    scope: "tenant"
    ui: null
    api: null
    note: "MC1266027 states the feature is enabled by default and does not require any admin configuration."
  - governs: "Default for reactions, and with them hand-raise, in organisers' Meeting options"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Meeting engagement > Reactions"
      docs: "https://learn.microsoft.com/microsoftteams/manage-reactions-meetings"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowMeetingReactions $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "Existing meeting-wide control, not specific to the minimised window. On by default; organisers can change it per meeting. Turning reactions off also disables hand-raise."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-05-27T23:15:50"
changes:
  - date: "2026-12-06"
    note: "New briefing: minimised meeting window with raise hand, reactions and compact or expanded views, on by default per MC1266027."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 47 statements not yet confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 53 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 53 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 54 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 54
  confirmed: 52
  unconfirmed: 2
  contradicted: 0
  attempts: 0
  hash: "32b2fbbc8dc6449a074329f4fb04e0f1"
---

## What's changing

Teams desktop gets a new minimised meeting window. When a user minimises an active meeting, a smaller window appears automatically in which they can raise their hand and send reactions without restoring the full meeting window. Microsoft Learn does not describe this feature yet, so what follows comes from the roadmap item and Microsoft's notice MC1266027.

Users can switch between two minimised views: an **expanded view** that shows up to four participant videos, and a **compact view** that shows no participant video and takes up less screen space. MC1266027 states that the feature is enabled by default and does not require any admin configuration, and that the experience while screen sharing does not change. It applies to Teams for Windows desktop and Teams for Mac desktop.

The roadmap item lists the status as Rolling out with a target of May CY2026, for General Availability and Targeted Release in the Worldwide (Standard Multi-Tenant) cloud. MC1266027, last updated 3 November 2026, gives a later window: Targeted Release from mid-May 2026, expected to complete by late May 2026, and General Availability (Worldwide) expected to complete by end of November 2026 (previously end of October). The post sets no act-by date.

## Why it matters

This changes default behaviour for nearly everyone who meets on the desktop client. Users who minimise a meeting to work in another app will now see a small meeting window with controls and, in the expanded view, up to four participant videos. Expect questions to the helpdesk from users who did not ask for the window, or who want to know how to switch views.

If nobody acts, the window simply appears: MC1266027 says the feature is on by default and needs no admin configuration. The work for a service owner is communication: tell users and support staff what the two views are, and update any training or support articles that describe what happens when a meeting window is minimised.

## Risk assessment

**Data exposure**
- The expanded view shows up to four participant videos in a small window while the user works in other apps, so meeting video stays on screen where it was previously hidden. Users in open-plan offices or presenting other apps can pick the compact view, which shows no participant video.
- MC1266027 states that the experience while screen sharing does not change.

**Security & identity**
- No change described: MC1266027 describes a change to the meeting window and names no new permission, sign-in or data store.

**Autonomy & actions**
- No change: the window takes no action on its own. Raising a hand and sending a reaction are the user's own choices, made from a smaller surface.

**Change & support**
- The window appears automatically when a meeting is minimised, so users and the helpdesk meet it without warning unless told. MC1266027 suggests notifying users and helpdesk staff and updating internal training or support documentation that refers to Teams meeting window behaviour.
- Microsoft Learn documents no admin setting to turn the minimised window off at the time of writing (December 2026); see the controls table.

## Cost and licensing

**Licence.** The feature is part of the Teams desktop client. The [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) says all supported subscription plans are eligible for access to the Teams desktop clients, and lists Meetings as available in Teams Business and Enterprise plans. Nothing licence-specific to the minimised meeting window is published.

**Meter.** No meter is documented for this feature.

**Indirect costs.** Time to brief users and the helpdesk, and to update training or support material, which MC1266027 itself suggests.

## Scope

- **Users:** MC1266027 says all users who join and participate in Microsoft Teams meetings are affected.
- **Platforms:** Teams for Windows desktop and Teams for Mac desktop (the roadmap lists Desktop and Mac). The screen-sharing experience does not change.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Rollout:** Targeted Release from mid-May 2026, expected to complete by late May 2026; General Availability (Worldwide) expected to complete by end of November 2026, per MC1266027.
- **Configuration:** MC1266027 states the feature is enabled by default and does not require any admin configuration.

## Governance guidance

### Before rollout
- Tell users that minimising a Teams meeting on Windows or Mac desktop now opens a small window with raise hand, reactions and a choice of expanded or compact view.
- Brief helpdesk staff on the two views: expanded shows up to four participant videos, compact shows none.
- Update internal training and support articles that describe what happens when a Teams meeting window is minimised.

### At rollout
- Point users who handle sensitive material on screen, or who share a workspace, to the compact view, which shows no participant video.
- Check which meeting policies have **Reactions** turned off (Teams admin center > Meetings > Meeting policies), so the helpdesk knows why some users see no reactions or hand-raise.

### After rollout
- Review helpdesk tickets about Teams meeting windows for repeat questions, and add the answers to the support article.
- Watch Message center and the Set-CsTeamsMeetingPolicy reference for a setting that governs the minimised window, which Microsoft Learn does not document at the time of writing (December 2026).

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the minimised meeting window appears, and which view it uses</strong><br><small>Tenant</small><br><small class="controls__note">MC1266027 states the feature is enabled by default and does not require any admin configuration.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Default for reactions, and with them hand-raise, in organisers' Meeting options</strong><br><small>User</small><br><small class="controls__note">Existing meeting-wide control, not specific to the minimised window. On by default; organisers can change it per meeting. Turning reactions off also disables hand-raise.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Meeting engagement › Reactions <a href="https://learn.microsoft.com/microsoftteams/manage-reactions-meetings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowMeetingReactions $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting that turns the minimised meeting window on or off, or chooses its view, at the time of writing (December 2026); MC1266027 describes the feature as enabled by default with no admin configuration.

The **Reactions** meeting policy setting is an existing control over reactions in meetings, not a control over the minimised window. It sets the default for reactions in the **Meeting options** of organisers who have the policy, and organisers can change it for each meeting. Microsoft's guidance on sensitive meetings notes that turning reactions off also disables the hand-raise feature, so it removes both actions everywhere in the meeting, in the full window as well as the minimised one. See the [meeting policy concept page](/concepts/meeting-policy/).

## Open questions

- Will Microsoft add an admin or user setting to turn off the automatic minimised meeting window? Watch Message center and the Set-CsTeamsMeetingPolicy reference.
- Which minimised view, expanded or compact, does a user see first, and does their choice carry over to later meetings? MC1266027 does not say.
- When an organiser has turned Reactions off in Meeting options, does the minimised window hide its reaction and raise hand buttons? Watch the Teams meeting reactions page on Microsoft Learn.
- Does the new minimised window appear in Teams running in virtual desktops (Azure Virtual Desktop, Windows 365)? MC1266027 names only Teams for Windows desktop and Teams for Mac desktop.

<!-- rationale
risk: Low. It changes how the meeting window looks when minimised; Microsoft's notice MC1266027 describes no new data access, and screen sharing is unaffected.
cost: Low. It comes with the Teams desktop client under an existing Teams licence; the cost Microsoft points to is telling users and helpdesk staff and updating support material.
impact: High. Every user who minimises a Teams meeting on Windows or Mac desktop sees the new window automatically, so default behaviour changes for most meeting participants.
-->

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Data exposure / behaviour: Participant video was previously hidden when a Teams meeting window was minimized. | Found: Searched: "Teams" "minimized" "previously" "video". Read roadmap, MC1266027, Teams Q&A and vdi-2 search excerpts; none establishes the claimed previous behavior of the ordinary desktop meeting window. | Fix: Remove 'where it was previously hidden' from the Data exposure bullet.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The minimized window takes no action on its own. | Found: Searched: "Teams" "minimized" "automatic" "actions". Read roadmap, MC1266027 and returned Teams Q&A excerpts; they describe automatic appearance and user actions, not a comprehensive absence of autonomous behavior. | Fix: Remove 'No change: the window takes no action on its own.' Retain the sentence about raising a hand and sending a reaction being the user's choices.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].api; Governance controls table / command: Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowMeetingReactions $false sets meeting reactions off. | Found: Module: MicrosoftTeams PowerShell module. -AllowMeetingReactions: Set to false to disable Meeting Reactions. Type: Boolean. Default value: True. -Identity: Specify the name of the policy being created. | Fix: Keep the Boolean call. Add to controls[1].note: 'The cmdlet reference specifies Boolean false; the reactions guidance instead shows -AllowMeetingReactions Disabled in its example.' The differing example is at https://learn.microsoft.com/microsoftteams/manage-reactions-meetings. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy
- [supported, minor] Governance guidance: At rollout / admin-path: Teams admin center > Meetings > Meeting policies is the route given to check which policies have Reactions off. | Found: In the left navigation of the Teams admin center, go to Meetings > Meeting policies. Select the policy that you want to edit. Under Meeting engagement, turn the Reactions toggle On or Off. | Fix: Replace the checklist's parenthetical path with 'Teams admin center > Meetings > Meeting policies > policy > Meeting engagement > Reactions', matching controls[1].ui. | Source: https://learn.microsoft.com/microsoftteams/manage-reactions-meetings
-->
