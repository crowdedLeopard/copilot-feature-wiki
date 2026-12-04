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
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "The Microsoft Teams service description lists Meetings and Channels - Standard as available in Teams Business and Enterprise plans. Microsoft has published nothing specific to scheduling channel meetings from classic Outlook."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","outlook","channels","meeting-policy"]
sources:
  - title: "Microsoft 365 Roadmap: Microsoft Teams: Schedule Teams Channel Meeting from Win32"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=571389"
    kind: "roadmap"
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
    note: "Learn describes it as covering Teams meetings scheduled from Outlook and private meetings from Outlook; its effect on channel meetings from Outlook is not documented."
  - governs: "Setting specific to scheduling channel meetings from classic Outlook"
    scope: "user"
    ui: null
    api: null
    note: "Use Channel meeting scheduling to decide who can create channel meetings at all."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-11-17T18:36:41"
changes:
  - date: "2026-12-04"
    note: "New briefing: channel meetings from classic Outlook, the meeting policy settings that govern them, and Learn's conflicting add-in guidance."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 46 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-04"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 46
  confirmed: 45
  unconfirmed: 1
  contradicted: 0
  attempts: 1
  hash: "085ba2efc8078b5e56d03fbb142682b8"
---

## What's changing

Organisers can schedule a Microsoft Teams channel meeting from classic Outlook on Windows, rather than only from Teams. The roadmap item states that "users can now schedule Teams Channel Meetings from Win32 (Outlook classic client)", and names no step an administrator must take. A channel meeting is one that, in Microsoft's words, "everybody in a team can see", join and use the chat of.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The Learn page on the Teams Meeting add-in still says, at the time of writing (December 2026), that the add-in "is for scheduled meetings with specific participants, not for meetings in a channel. Your users must schedule channel meetings within Teams." The roadmap and Learn therefore disagree, and the Learn page has not caught up with the rollout.

The roadmap item is **Rolling out**, with a target of November CY2026, for General Availability and Targeted Release in the Worldwide (Standard Multi-Tenant) cloud. Its description names the Windows (Win32) classic client, while its platform list gives Desktop and Mac.

## Why it matters

Classic Outlook is where many organisers already book meetings, so expect more channel meetings, created by people who did not previously open Teams to schedule them. A channel meeting is visible to the whole channel, so choosing a large or organisation-wide channel in Outlook announces the meeting to everyone in it. The roadmap names no admin step, so expect the option to reach classic Outlook organisers as it rolls out.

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
<tr><td data-label="Control"><strong>Whether a user can schedule Teams meetings from Outlook</strong><br><small>User</small><br><small class="controls__note">Learn describes it as covering Teams meetings scheduled from Outlook and private meetings from Outlook; its effect on channel meetings from Outlook is not documented.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Meeting scheduling › Outlook add-in <a href="https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowOutlookAddIn $False</code> <a href="https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Setting specific to scheduling channel meetings from classic Outlook</strong><br><small>User</small><br><small class="controls__note">Use Channel meeting scheduling to decide who can create channel meetings at all.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Both rows are per-user Teams meeting policy settings and need a Teams administrator to change them. **Channel meeting scheduling** controls whether a user can schedule a meeting in a channel; when it is off, users can't create new channel meetings, but the organiser can edit existing ones. **Outlook add-in** is described on one Learn page as controlling whether Teams meetings can be scheduled from Outlook and on another as controlling private meetings from Outlook; how it interacts with channel meetings scheduled from Outlook is not documented. When a delegate sends a meeting for someone else, the meeting policy of the person who granted delegate permission applies. Microsoft Learn documents no setting specific to scheduling channel meetings from classic Outlook at the time of writing (December 2026).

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

<!-- verifier-findings (2026-12-04, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] front matter: defaultState; Why it matters: expect the option to reach classic Outlook organisers / default: The new classic Outlook channel meeting scheduling capability arrives on with no administrator action. | Found: Searched: schedule channel meetings Outlook classic automatic enabled default setting; Teams channel meeting Outlook Win32 default enabled rollout administrator action schedule. Read roadmap, Learn add-in requirements and meeting scheduling pages; only the existing policy defaults are stated. | Fix: Set defaultState to "unknown". Add: "Microsoft has not stated the arrival default for this new Outlook option." Replace "The roadmap names no admin step, so expect the option to reach classic Outlook organisers as it rolls out" with "The roadmap names no admin step; confirm availability with a pilot organiser." Existing policy defaults may remain as separately documented facts.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].note; Governance controls; Open questions: Outlook add-in / applicability: The correctly documented Outlook add-in control is presented with a caveat that its effect on channel meetings from Outlook is not documented. | Found: This setting controls whether Teams meetings can be scheduled from within Outlook (Windows, Mac, web, and mobile). When you turn off this setting, users can't schedule Teams meetings when they create a new meeting in Outlook. | Fix: Replace the applicability caveat in controls[1].note and the corresponding Governance controls sentence with: "Learn says this setting controls whether Teams meetings can be scheduled from Outlook (Windows, Mac, web, and mobile); it also describes the setting in terms of private meetings." Keep the separately reported conflict with the add-in documentation, but do not imply that Learn states no general reach for this control. | Source: https://learn.microsoft.com/microsoftteams/manage-who-can-schedule-meetings
- [supported, minor] Governance controls: need a Teams administrator / role: A Teams administrator can change the meeting policy settings. | Found: Teams Administrator | Manage the Teams service, and manage and create Microsoft 365 Groups. Manage meetings, including meeting policies, configurations, and conference bridges. | Fix: Cite https://learn.microsoft.com/microsoftteams/using-admin-roles and replace "need a Teams administrator to change them" with "can be changed by a Teams Administrator" so the sentence does not imply this is the only authorised role. | Source: https://learn.microsoft.com/microsoftteams/using-admin-roles
- [supported, minor] Risk assessment: Data exposure / behaviour: Posting the meeting to the wrong channel exposes its title and meeting details to that channel audience. | Found: When you have a meeting in a channel, everyone in the team will be able to see it and join it in that channel. To view and edit meeting details: 1. Open the Teams mobile app. 2. Tap Calendar. 3. Tap a meeting to view details. | Fix: Add https://support.microsoft.com/office/schedule-a-meeting-in-microsoft-teams-943507a9-8583-4c58-b5d2-8ec8265e04e5 to sources for channel meeting visibility and viewing meeting details. | Source: https://support.microsoft.com/office/schedule-a-meeting-in-microsoft-teams-943507a9-8583-4c58-b5d2-8ec8265e04e5
-->
