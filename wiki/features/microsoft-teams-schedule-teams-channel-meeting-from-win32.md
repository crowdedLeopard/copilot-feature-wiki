---
title: "Microsoft Teams: schedule channel meetings from classic Outlook for Windows"
slug: "microsoft-teams-schedule-teams-channel-meeting-from-win32"
roadmapId: 571389
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Meeting organisers using classic Outlook can schedule Teams channel meetings, which every channel member can see and join. No admin action is named; check the Channel meeting scheduling policy and tell users."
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
  notes: "The Microsoft Teams service description lists Meetings and Channels - Standard as available in Teams Business and Enterprise plans. Microsoft has published nothing specific to scheduling channel meetings from classic Outlook."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","outlook","channels","meeting-policy"]
sources:
  - title: "Microsoft 365 Roadmap: Microsoft Teams: Schedule Teams Channel Meeting from Win32"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=571389"
    kind: "roadmap"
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
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps"
    kind: "learn"
  - title: "Use Microsoft Teams administrator roles to manage Teams"
    url: "https://learn.microsoft.com/microsoftteams/using-admin-roles"
    kind: "learn"
  - title: "Schedule a meeting in Microsoft Teams"
    url: "https://support.microsoft.com/office/schedule-a-meeting-in-microsoft-teams-943507a9-8583-4c58-b5d2-8ec8265e04e5"
    kind: "docs"
videos: []
related: ["meeting-policy"]
controls:
  - governs: "Whether a user can schedule meetings in a channel, from Teams or, per the roadmap, from classic Outlook"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Meeting scheduling > Channel meeting scheduling"
      docs: "https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowChannelMeetingScheduling $False"
      docs: "https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings"
    note: "Per-user meeting policy, on by default. Turning it off stops new channel meetings; join links of the user's existing channel meetings stop working."
  - governs: "Whether a user can schedule Teams meetings from Outlook"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Meeting scheduling > Outlook add-in"
      docs: "https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowOutlookAddIn $False"
      docs: "https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings"
    note: "Learn says this setting controls whether Teams meetings can be scheduled from Outlook (Windows, Mac, web, and mobile); it also describes the setting in terms of private meetings."
  - governs: "Setting specific to scheduling channel meetings from classic Outlook"
    scope: "user"
    ui: null
    api: null
    note: "Use Channel meeting scheduling to decide who can create channel meetings at all."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-21"
roadmapModified: "2026-11-17T18:36:41"
changes:
  - date: "2026-12-04"
    note: "New briefing: channel meetings from classic Outlook, the meeting policy settings that govern them, and Learn's conflicting add-in guidance."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 46 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Corrected: default state is now Not stated, as Microsoft has not stated the arrival default for the Outlook option, so the action moves to Review; the Outlook add-in note and admin role wording now follow Learn."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 41 statements confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 45 statements confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 40 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-21"
    note: "Corrected: What's changing now cites the December 16, 2026 Teams admin release notes, which confirm the feature; the Teams Meeting add-in page still says channel meetings must be scheduled in Teams."
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 47 statements confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 46 statements confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 46 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 46
  confirmed: 45
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "3be19d94d04b2e195cd02c3da4e09bb7"
---

## What's changing

Organisers can schedule a Microsoft Teams channel meeting from classic Outlook on Windows, rather than only from Teams. The roadmap item states that "users can now schedule Teams Channel Meetings from Win32 (Outlook classic client)", and names no step an administrator must take. A channel meeting is one that, in Microsoft's words, "everybody in a team can see", join and use the chat of.

Microsoft Learn's December 16, 2026 Teams admin release notes confirm that users can now schedule Teams channel meetings from classic Outlook for Windows. The Learn page on the Teams Meeting add-in still says, at the time of writing (December 2026), that the add-in "is for scheduled meetings with specific participants, not for meetings in a channel. Your users must schedule channel meetings within Teams." The add-in page therefore disagrees with the roadmap and the release notes, and has not caught up with the rollout.

The roadmap item is **Rolling out**, with a target of November CY2026, for General Availability and Targeted Release in the Worldwide (Standard Multi-Tenant) cloud. Its description names the Windows (Win32) classic client, while its platform list gives Desktop and Mac.

## Why it matters

Classic Outlook is where many organisers already book meetings, so expect more channel meetings, created by people who did not previously open Teams to schedule them. A channel meeting is visible to the whole channel, so choosing a large or organisation-wide channel in Outlook announces the meeting to everyone in it. Microsoft has not stated the arrival default for this new Outlook option. The roadmap names no admin step; confirm availability with a pilot organiser.

The decision for a service owner is whether everyone who can create channel meetings should be doing so from Outlook as well. The setting Learn documents for who can schedule meetings in a channel is the per-user **Channel meeting scheduling** setting in Teams meeting policies, which Learn says is on by default; Learn documents nothing specific to Outlook for it.

## Risk assessment

**Data exposure**
- A meeting placed in a channel is visible to everyone in that channel, along with its chat. An organiser who picks the wrong or a very large channel from Outlook exposes the meeting's title and details to that audience. The control is **Channel meeting scheduling** in the meeting policy.

**Security & identity**
- No change documented: the roadmap describes a new place to schedule, not a new identity or permission. Learn's prerequisites for the classic Outlook add-in are an Exchange mailbox for the organiser and Modern Authentication sign-in to Teams; whether this option is delivered through that add-in is not yet documented.

**Autonomy & actions**
- No change: the organiser schedules the meeting; nothing acts on its own.

**Change & support**
- Learn still tells administrators that channel meetings must be scheduled in Teams, so helpdesk scripts based on that page will be wrong for users who have the new option.
- Turning a scheduling setting off has side effects: Learn says that once a meeting scheduling setting is off, the join links and conference IDs of existing meetings of that type that the user scheduled don't work. Removing **Channel meeting scheduling** to stop this option would also break those users' existing channel meetings.

## Cost and licensing

The Microsoft Teams service description lists **Meetings** and **Channels - Standard** as available in Teams Business and Enterprise plans, and Learn's add-in page states the requirements for scheduling Teams meetings from classic Outlook (an Exchange mailbox for the organiser and Modern Authentication). Microsoft has published nothing specific to scheduling channel meetings from classic Outlook, and no meter is documented for it at the time of writing.

The indirect cost is admin time to check meeting policy assignments and to update user guidance and helpdesk material.

## Scope

- **Users:** meeting organisers who use classic Outlook, according to the roadmap description, with Teams meeting policy deciding who can schedule channel meetings.
- **Policy:** **Channel meeting scheduling** is a per-user meeting policy setting; Learn says the meeting scheduling settings are all turned on by default.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** the record lists Desktop and Mac; the description names the Win32 classic Outlook client.
- **Rollout:** General Availability and Targeted Release, status Rolling out, target November CY2026.
- **Not in scope:** new Outlook for Windows and Outlook on the web are not mentioned in the roadmap item.

## Governance guidance

### Before rollout
- Check which meeting policies have **Channel meeting scheduling** turned on (Teams admin center > Meetings > Meeting policies) and which users hold them.
- Decide whether any group, such as students or contractors, should not create channel meetings, and assign them a policy with **Channel meeting scheduling** off before they schedule meetings you would later have to break.
- Brief helpdesk that the Learn add-in page still says channel meetings must be scheduled in Teams, and that classic Outlook users may now see the option.

### At rollout
- Tell classic Outlook organisers that a channel meeting is visible to everyone in the channel, and to check the channel before sending.
- Confirm in a test tenant or with a Targeted Release user how the option appears in classic Outlook and whether it follows the user's **Channel meeting scheduling** and **Outlook add-in** settings.

### After rollout
- Avoid switching **Channel meeting scheduling** off for users with existing channel meetings without warning them: Learn says the join links of their existing meetings of that type stop working.
- Watch the Teams Meeting add-in page on Learn for an update that documents this option and any setting specific to it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a user can schedule meetings in a channel, from Teams or, per the roadmap, from classic Outlook</strong><br><small>User</small><br><small class="controls__note">Per-user meeting policy, on by default. Turning it off stops new channel meetings; join links of the user's existing channel meetings stop working.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Meeting scheduling › Channel meeting scheduling <a href="https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowChannelMeetingScheduling $False</code> <a href="https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a user can schedule Teams meetings from Outlook</strong><br><small>User</small><br><small class="controls__note">Learn says this setting controls whether Teams meetings can be scheduled from Outlook (Windows, Mac, web, and mobile); it also describes the setting in terms of private meetings.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Meeting scheduling › Outlook add-in <a href="https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowOutlookAddIn $False</code> <a href="https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Setting specific to scheduling channel meetings from classic Outlook</strong><br><small>User</small><br><small class="controls__note">Use Channel meeting scheduling to decide who can create channel meetings at all.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Both rows are per-user Teams meeting policy settings and can be changed by a Teams Administrator. **Channel meeting scheduling** controls whether a user can schedule a meeting in a channel; when it is off, users can't create new channel meetings, but the organiser can edit existing ones. Learn says **Outlook add-in** controls whether Teams meetings can be scheduled from Outlook (Windows, Mac, web, and mobile); it also describes the setting in terms of private meetings. When a delegate sends a meeting for someone else, the meeting policy of the person who granted delegate permission applies. Microsoft Learn documents no setting specific to scheduling channel meetings from classic Outlook at the time of writing (December 2026).

## Open questions

- Does the classic Outlook option respect the organiser's **Channel meeting scheduling** setting, and is it hidden when that setting is off? Watch the Teams Meeting add-in page on Learn.
- Does turning off **Outlook add-in** remove the ability to schedule channel meetings from Outlook, or only private meetings?
- Is the option delivered through the Teams Meeting add-in, with its Exchange mailbox and Modern Authentication prerequisites, or through Outlook itself?
- Does it reach Outlook for Mac, as the roadmap's platform list suggests, or only the Win32 client named in the description?
- Can organisers select private or shared channels from Outlook, or only standard channels?

<!-- rationale
risk: Low. Channel meetings already exist in Teams under the Channel meeting scheduling policy; this adds a place to create them, so the main exposure is a meeting posted to a wider channel than the organiser meant.
cost: Low. The Teams service description lists meetings and standard channels in Teams Business and Enterprise plans, and no separate licence or meter is published for this option. The cost is admin time and user communication.
impact: Medium. Meeting organisers who work in classic Outlook see a new scheduling choice, and channel members start seeing meetings created from Outlook in their channels.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Nothing acts on its own in this feature. | Found: Searched: Teams channel meetings classic Outlook identity permissions automatic scheduling. Opened roadmap record, Teams admin release notes and add-in requirements. They describe users scheduling meetings but do not state the absolute absence of autonomous actions. | Fix: Replace the Autonomy & actions bullet with: 'The roadmap describes users scheduling channel meetings from classic Outlook; it does not describe autonomous actions.'
-->
