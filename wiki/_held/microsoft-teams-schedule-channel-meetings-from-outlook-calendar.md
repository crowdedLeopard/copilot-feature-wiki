---
title: "Microsoft Teams: schedule channel meetings from Outlook Calendar"
slug: "microsoft-teams-schedule-channel-meetings-from-outlook-calendar"
roadmapId: 571388
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Microsoft plans to let users schedule Teams channel meetings from Outlook Calendar on desktop and Mac. It is rolling out; the existing Channel meeting scheduling policy decides who can create channel meetings."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac"]
targetDate: "November CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU (Teams service description). No licence or price specific to scheduling channel meetings from Outlook is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","outlook","channels","meeting-policy","powershell"]
sources:
  - title: "Release notes for Microsoft Teams"
    url: "https://learn.microsoft.com/officeupdates/teams-admin"
    kind: "learn"
  - title: "Manage who can start instant meetings and schedule meetings"
    url: "https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings"
    kind: "learn"
  - title: "Admin - Authentication requirements and functionality of the Teams Meeting add-in in Outlook"
    url: "https://learn.microsoft.com/microsoftteams/outlook-add-in-authentication-policy-requirements"
    kind: "learn"
  - title: "Overview of meetings and events in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/overview-meetings-events"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Teams settings and policies reference"
    url: "https://learn.microsoft.com/microsoftteams/settings-policies-reference"
    kind: "learn"
  - title: "Microsoft 365 Roadmap: Microsoft Teams: Schedule Channel Meetings from Outlook Calendar"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=571388"
    kind: "roadmap"
videos: []
related: ["meeting-policy","microsoft-teams-facilitator-can-join-channel-meetings"]
controls:
  - governs: "Which users can schedule meetings in a channel"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Meeting scheduling > Channel meeting scheduling"
      docs: "https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowChannelMeetingScheduling $False"
      docs: "https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings"
    note: "Per-user policy, on by default. When off, users can't create new channel meetings; organisers can still edit existing ones."
  - governs: "Whether users can schedule Teams meetings from Outlook"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Meeting scheduling > Outlook add-in"
      docs: "https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowOutlookAddIn $False"
      docs: "https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings"
    note: "Documented for private meetings and Teams meetings scheduled in Outlook; its effect on channel meetings scheduled from Outlook is not documented."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-20"
roadmapModified: "2026-11-17T18:36:41"
changes:
  - date: "2026-12-04"
    note: "New briefing: channel meetings from Outlook Calendar, the Channel meeting scheduling and Outlook add-in policy settings, and the conflicting Learn guidance."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 38 statements confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 44 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-20"
    note: "Corrected: Microsoft's December 16, 2026 Teams admin release notes now document channel meeting scheduling from classic Outlook for Windows; the client risk bullet and open question are updated to match."
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 51 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-20"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 49
  unconfirmed: 0
  contradicted: 2
  attempts: 2
  hash: "35c0b5a4caf17324bb907b6631d9e396"
---

## What's changing

Microsoft plans to let users schedule Microsoft Teams channel meetings directly from Outlook Calendar. The roadmap item says this streamlines meeting creation and helps keep discussions and meeting content connected in the appropriate channel.

Microsoft's December 16, 2026 Teams admin release notes say users can now schedule Teams channel meetings from classic Outlook for Windows. At the time of writing (December 2026) the Learn page for the Teams Meeting add-in in Outlook still says the add-in "is for scheduled meetings with specific participants, not for meetings in a channel" and that "Your users must schedule channel meetings within Teams." That older add-in guidance therefore conflicts with both the release notes and the roadmap item; expect the add-in page to change as the rollout completes.

A channel meeting is different from a private meeting: Microsoft's meetings overview says that with channel meetings "everybody in a team can see there's a meeting, join the meeting, and use the meeting chat." Microsoft has not stated whether the Outlook option appears for users automatically or what the scheduling form will look like.

The roadmap item lists the status as Rolling out, with a target of November CY2026, for General Availability and Targeted Release, on Desktop and Mac, in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

Scheduling a channel meeting is already governed per user by the **Channel meeting scheduling** setting in Teams meeting policies, which Microsoft documents as on by default. This change adds Outlook as a second place to create those meetings, so people who live in Outlook rather than Teams are likely to start creating channel meetings. Because a channel meeting is visible to the whole team and its chat is open to them, an organiser who picks a channel instead of inviting named people widens who sees the meeting and its chat.

Microsoft has not stated what happens on arrival. No source says existing meetings or policies change. Tenants that already restrict channel meeting scheduling for some users should confirm that the restriction holds when those users schedule from Outlook.

## Risk assessment

**Data exposure**
- A meeting scheduled into a channel is visible to everyone in the team, who can join it and use the meeting chat. An organiser choosing a busy channel in Outlook can expose the agenda and chat to more people than a private invite would. The Channel meeting scheduling setting decides who may create channel meetings.

**Security & identity**
- No change documented. Meeting policy is per user; Microsoft notes that when a delegate sends a meeting for someone else, the meeting policy that applies is that of the person who granted delegate permission.

**Autonomy & actions**
- No change: the feature is a scheduling option a person uses; the roadmap describes no automated action.

**Change & support**
- Learn currently tells admins that channel meetings must be scheduled in Teams, so help desk scripts and user guidance based on that page will be out of date as the rollout proceeds.
- Microsoft's December 16, 2026 Teams admin release notes document classic Outlook for Windows; the roadmap lists Desktop and Mac, but those release notes do not specify new Outlook for Windows or Outlook for Mac.

## Cost and licensing

The Microsoft Teams service description says Teams "can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU". Scheduling a channel meeting is a Teams meetings capability, so it sits under that licence. Microsoft publishes no separate licence, add-on or meter for scheduling channel meetings from Outlook at the time of writing (December 2026).

Indirect costs are updating user guidance and help desk articles, and checking meeting policy assignments.

## Scope

- **Users:** people who schedule meetings in Outlook Calendar and are members of Teams channels, subject to the Channel meeting scheduling setting in their meeting policy.
- **Roles:** meeting policies are managed in the Teams admin center or with the Set-CsTeamsMeetingPolicy cmdlet.
- **Clouds:** the roadmap item lists Worldwide (Standard Multi-Tenant) only.
- **Platforms:** Desktop and Mac, per the roadmap item.
- **Rollout:** General Availability and Targeted Release; status Rolling out with a November CY2026 target.
- **Prerequisites:** not yet documented for this feature.

## Governance guidance

### Before rollout
- Check which meeting policies have **Channel meeting scheduling** turned off and which users hold them (Teams admin center > Meetings > Meeting policies).
- Decide whether any group, such as students or contractors, should not create channel meetings, and assign a policy with Channel meeting scheduling off to them.
- Update help desk and user guidance that says channel meetings can only be scheduled in Teams.

### At rollout
- Test with a pilot user on Targeted Release that a user whose policy has Channel meeting scheduling off cannot create a channel meeting from Outlook.
- Test whether turning off **Outlook add-in** in a meeting policy also removes the channel option in Outlook.
- Tell organisers that a channel meeting is visible to the whole team, and to send a private invite when the audience should be limited.

### After rollout
- Revisit the Teams Meeting add-in Learn page for updated guidance on channel meetings from Outlook.
- Review help desk tickets about duplicate or misplaced channel meetings and adjust guidance.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users can schedule meetings in a channel</strong><br><small>User</small><br><small class="controls__note">Per-user policy, on by default. When off, users can't create new channel meetings; organisers can still edit existing ones.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Meeting scheduling › Channel meeting scheduling <a href="https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowChannelMeetingScheduling $False</code> <a href="https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can schedule Teams meetings from Outlook</strong><br><small>User</small><br><small class="controls__note">Documented for private meetings and Teams meetings scheduled in Outlook; its effect on channel meetings scheduled from Outlook is not documented.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Meeting scheduling › Outlook add-in <a href="https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowOutlookAddIn $False</code> <a href="https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Both settings are per-user meeting policy settings, set in the same Meeting scheduling section of a policy. Microsoft documents that if Channel meeting scheduling is turned off, users can't create new channel meetings, but the event organiser can edit existing channel meetings. Turning off a scheduling setting also stops the join links of existing meetings of that type that the user organised; the content is retained. The Outlook add-in setting is described on its page both as controlling whether a user can schedule a private meeting from Outlook and as controlling whether Teams meetings can be scheduled from within Outlook; how it interacts with channel meetings scheduled from Outlook is not documented.

## Open questions

- Does the Channel meeting scheduling policy block the new Outlook option for users who have it turned off? Watch the Manage who can schedule meetings page.
- Does turning off the Outlook add-in setting also remove the ability to schedule channel meetings from Outlook?
- When will Microsoft document availability in new Outlook for Windows and Outlook for Mac? Watch the Teams admin release notes.
- Does the option appear for all users automatically, and will Microsoft send a Message center post for it?

<!-- rationale
risk: Low. Channel meetings already exist and the Channel meeting scheduling setting in Teams meeting policies decides who can create them; the change adds another place to start one.
cost: Low. Teams comes with qualifying Microsoft 365 offerings or a standalone licence; no separate licence or meter for this feature is published, so the cost is communication and support time.
impact: Medium. Meeting organisers who schedule from Outlook and work in Teams channels notice a new option; channel members see more channel meetings appear.
-->

<!-- verifier-findings (2026-12-20, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance controls: final sentence / absence: The prose says how the Outlook add-in control interacts with channel meetings scheduled from Outlook is not documented. | Found: This setting controls whether Teams meetings can be scheduled from within Outlook (Windows, Mac, web, and mobile). When you turn off this setting, users can't schedule Teams meetings when they create a new meeting in Outlook. | Fix: Replace the clause 'how it interacts with channel meetings scheduled from Outlook is not documented' with 'Microsoft states that when this setting is off, users cannot schedule Teams meetings when creating a new meeting in Outlook'. Cite https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings. Keep the separately reported older guidance conflict and the pilot-test advice rather than asserting an undocumented general policy reach. | Source: https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings
- [contradicted, blocker] Scope: Prerequisites / absence: Prerequisites are not yet documented for scheduling Teams channel meetings from Outlook. | Found: Scheduling Teams meetings in Outlook is only available for M365 Business Exchange accounts. | Fix: Replace the prerequisites bullet with: '**Prerequisites:** Microsoft states that scheduling Teams meetings in Outlook is only available for M365 Business Exchange accounts; additional prerequisites specific to the new channel-scheduling option are not yet documented.' Cite https://support.microsoft.com/office/schedule-a-microsoft-teams-meeting-from-outlook-883cc15c-580f-441a-92ea-0992c00a9b0f. | Source: https://support.microsoft.com/office/schedule-a-microsoft-teams-meeting-from-outlook-883cc15c-580f-441a-92ea-0992c00a9b0f
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].note; Governance controls table / applicability: The correctly documented Outlook add-in control row says its effect on channel meetings scheduled from Outlook is not documented. | Found: This setting controls whether Teams meetings can be scheduled from within Outlook (Windows, Mac, web, and mobile). | Fix: Replace the row note with: 'Microsoft describes this setting as controlling whether Teams meetings can be scheduled from within Outlook (Windows, Mac, web, and mobile). The same page also describes it as a private-meeting control.' Retain the separately reported conflict with older add-in guidance. | Source: https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings
- [supported, minor] Governance guidance: Before rollout, first bullet / admin-path: Teams admin center > Meetings > Meeting policies is the starting page for reviewing Channel meeting scheduling in meeting policies. | Found: In the Teams admin center, expand Meetings > Meeting policies and choose the policy you want to update. ... Under Meeting scheduling ... toggle Channel meeting scheduling to Off. | Fix: Extend the parenthesised route to 'Teams admin center > Meetings > Meeting policies > policy > Meeting scheduling > Channel meeting scheduling'. The existing route reaches the correct policy-list page but stops before the setting. | Source: https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings
-->
