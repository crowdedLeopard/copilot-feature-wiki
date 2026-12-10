---
title: "Microsoft Teams: assign breakout room participants in bulk from a CSV file"
slug: "microsoft-teams-add-breakout-room-participants-in-bulk-using-csv"
roadmapId: 559387
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Meeting organisers on Teams desktop can assign breakout room participants in bulk by uploading a CSV file. Microsoft documents no separate control; breakout rooms as a whole follow the PowerShell-only AllowBreakoutRooms setting."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Breakout rooms come with Teams meetings, which the Microsoft Teams service description lists for Teams Business and Enterprise plans, GCC, GCC High, DoD and Education. No licence or charge specific to CSV assignment is published."
audiences: ["m365-admin","service-owner","end-user"]
tags: ["teams","breakout-rooms","meeting-policy","meeting-controls","powershell"]
sources:
  - title: "Microsoft 365 Roadmap item 559387"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=559387"
    kind: "roadmap"
  - title: "Teams settings and policies reference"
    url: "https://learn.microsoft.com/microsoftteams/settings-policies-reference"
    kind: "learn"
  - title: "Plan for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/plan-meetings"
    kind: "learn"
  - title: "Supported Microsoft Teams resources for Tenant Configuration Management"
    url: "https://learn.microsoft.com/graph/utcm-teams-resources"
    kind: "learn"
  - title: "Meetings and events feature and capacity comparison"
    url: "https://learn.microsoft.com/microsoftteams/meetings-events-feature-comparison"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Whether meetings created by users with the policy can use breakout rooms (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
videos: []
related: ["microsoft-teams-breakout-rooms-up-to-1-000-attendees-in-teams-meetings","meeting-policy","microsoft-teams-breakout-room-support-on-teams-rooms-on-android"]
controls:
  - governs: "Whether meetings created by users with the policy can use breakout rooms"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowBreakoutRooms $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "Default True. Listed as PowerShell-only in the Teams settings and policies reference. Switches breakout rooms off entirely, not only CSV assignment."
  - governs: "Setting for CSV assignment of breakout room participants on its own"
    scope: "tenant"
    ui: null
    api: null
    note: "Only the on/off AllowBreakoutRooms parameter is documented at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-07-01T23:03:18"
changes:
  - date: "2026-12-10"
    note: "New briefing: organisers on Teams desktop can assign breakout room participants from a CSV file; governed only by the PowerShell-only AllowBreakoutRooms setting."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 38 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-10"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 38
  confirmed: 34
  unconfirmed: 3
  contradicted: 1
  attempts: 1
  hash: "a11a6fa9fc06111500e978a790311b8d"
---

## What's changing

Meeting organisers can assign participants to breakout rooms in bulk by uploading a CSV file, instead of placing each person in a room by hand. The roadmap item describes this as "support for bulk breakout room participant assignment using a CSV file, helping organizers save time when setting up breakout rooms".

Microsoft Learn does not describe this feature yet, so what is known about its behaviour is the roadmap's description. Microsoft has not published the file format, which columns it expects, whether co-organisers or breakout room managers can use it, or how it handles names that do not match the meeting's participants. Microsoft has also not stated whether the option appears for every organiser on arrival.

The roadmap item lists the feature as **Launched**, with a target of May CY2026, for Teams on **Desktop**, in the General Availability and Targeted Release phases, and in the Worldwide (Standard Multi-Tenant) cloud only.

## Why it matters

For administrators this is a convenience for organisers rather than a new exposure. Breakout rooms already exist, and assigning people from a file changes how the rooms are filled, not who can attend or what they can reach. The practical effect is on trainers, educators and event teams who run large sessions: Microsoft's [comparison page](https://learn.microsoft.com/microsoftteams/meetings-events-feature-comparison) says breakout rooms work in meetings and events of up to 1,000 attendees, and assigning that many people by hand is where a file helps.

Microsoft has not stated what happens on arrival. No source says existing breakout room behaviour changes, so the main task is to tell organisers the option exists and to expect support questions about the file format until Microsoft documents it.

## Risk assessment

**Data exposure**
- An organiser's CSV file is a list of meeting participants built outside Teams. Microsoft has not documented what the file contains or whether Teams keeps it after the upload. Treat it like any attendee list under existing data handling rules.

**Security & identity**
- No change described: the roadmap item covers assigning people to rooms within a meeting, not who can join the meeting.

**Autonomy & actions**
- No change: the organiser chooses to upload the file; nothing is described as happening automatically.

**Change & support**
- A malformed file or names that do not match the meeting's participants are the likely source of support calls, and Microsoft has not yet published the expected format or how mismatches are handled.
- The roadmap item lists Desktop as the only platform, so expect questions from organisers who look for the option on other Teams clients.

## Cost and licensing

- **Licence:** breakout rooms are part of Teams meetings. The [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) lists Meetings for Teams Business plans, Teams Enterprise plans, GCC, GCC High, DoD and Education, and the [Meetings and events feature and capacity comparison](https://learn.microsoft.com/microsoftteams/meetings-events-feature-comparison) marks breakout rooms as available in meetings, without a Teams Premium marker. No licence specific to CSV assignment is published.
- **Meter:** Microsoft publishes no meter or charge for this feature.
- **Indirect cost:** time to update organiser guidance and train event and training teams on the file format once Microsoft documents it.

## Scope

- **Who:** meeting organisers who use breakout rooms, per the roadmap item. Whether co-organisers or breakout room managers can also upload a file is not yet documented.
- **Policy:** breakout rooms are available to meetings created by users whose meeting policy has `AllowBreakoutRooms` set to True, the default.
- **Limits:** breakout rooms are supported in meetings and events of up to 1,000 attendees, per the comparison page.
- **Platform:** Desktop, per the roadmap item.
- **Clouds:** Worldwide (Standard Multi-Tenant) is the only cloud the roadmap item lists.
- **Release:** General Availability and Targeted Release; status Launched, target May CY2026.

## Governance guidance

### Before rollout
- Check the `AllowBreakoutRooms` value in the meeting policies assigned to trainers and event organisers, since the CSV option sits inside breakout rooms.
- Decide whether any user groups should not use breakout rooms at all, and set `AllowBreakoutRooms` to False in their meeting policy with `Set-CsTeamsMeetingPolicy`.

### At rollout
- Tell trainers, educators and event teams that breakout room assignments can be loaded from a CSV file on Teams desktop.
- Confirm with a pilot organiser on Teams desktop that the upload option appears and which file layout it accepts.

### After rollout
- Add the accepted CSV layout to organiser guidance once Microsoft documents it or the pilot confirms it.
- Triage reports of a missing upload option against the organiser's client (Desktop only on the roadmap item) and their `AllowBreakoutRooms` value.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether meetings created by users with the policy can use breakout rooms</strong><br><small>User</small><br><small class="controls__note">Default True. Listed as PowerShell-only in the Teams settings and policies reference. Switches breakout rooms off entirely, not only CSV assignment.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowBreakoutRooms $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Setting for CSV assignment of breakout room participants on its own</strong><br><small>Tenant</small><br><small class="controls__note">Only the on/off AllowBreakoutRooms parameter is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The [Teams settings and policies reference](https://learn.microsoft.com/microsoftteams/settings-policies-reference) lists `AllowBreakoutRooms` (default True) under "PowerShell-only audio & video meeting policies", so it has no Teams admin center toggle. Microsoft's [Plan for Teams meetings](https://learn.microsoft.com/microsoftteams/plan-meetings) page lists breakout rooms as "No control" for admins; the two pages disagree, and the cmdlet reference documents the parameter. Microsoft's [Teams resource reference](https://learn.microsoft.com/graph/utcm-teams-resources#meetingpolicy-resource-type) says the setting decides whether meetings created by users with the policy can use breakout rooms, so it is applied through the organiser's policy. It switches breakout rooms on or off as a whole; Microsoft Learn documents no setting for CSV assignment on its own at the time of writing (December 2026). The cmdlet is part of the MicrosoftTeams PowerShell module.

## Open questions

- What layout does the CSV file need (participant email addresses, display names, room names), and is there a template? Watch the Teams breakout rooms support article.
- Can co-organisers and breakout room managers upload a file, or only the meeting organiser?
- How does Teams handle rows for people who are not in the meeting, or for guests and external participants?
- Is the upload available when rooms are created before the meeting as well as during it?
- Will Microsoft add an admin setting for the CSV option separate from `AllowBreakoutRooms`? Watch Message center.

<!-- rationale
risk: Low. The change speeds up assigning people to breakout rooms that organisers already run; it gives no new access, and breakout rooms as a whole can be switched off with the AllowBreakoutRooms meeting policy setting.
cost: Low. Breakout rooms are part of Teams meetings, which the Teams service description lists for Business, Enterprise and Education plans; the known cost is time to update organiser guidance. Nothing specific to the CSV option is published.
impact: Low. Only organisers who choose to use breakout rooms and upload a CSV file notice; attendees see the same breakout room experience.
-->

<!-- verifier-findings (2026-12-10, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing: Microsoft Learn does not describe this feature yet / absence: Microsoft Learn does not describe the CSV assignment feature yet. | Found: Add breakout room participants in bulk using CSV: This feature enables support for bulk breakout room participant assignment using a CSV file, helping organizers save time when setting up breakout rooms. | Fix: Replace the first sentence of that paragraph with: 'Microsoft Learn's June 17, 2026 Teams admin release notes also announce bulk breakout room participant assignment using a CSV file, but give no file-format or upload instructions.' Cite https://learn.microsoft.com/officeupdates/teams-admin#june-17,-2026. | Source: https://learn.microsoft.com/officeupdates/teams-admin#june-17,-2026
- [unsupported, major] Why it matters; rationale: risk / behaviour: CSV assignment does not change who can attend or what participants can reach and gives no new access. | Found: Searched: Teams breakout rooms CSV upload bulk assign participants format co-organizers default licensing charge policy. Read roadmap, Teams admin release notes and Manage breakout rooms; they describe assignment but do not establish unchanged access or admission semantics for CSV imports. | Fix: Replace 'assigning people from a file changes how the rooms are filled, not who can attend or what they can reach' with 'the roadmap describes a new way to assign participants to rooms'. Remove 'it gives no new access' from the risk rationale.
- [unsupported, major] Risk assessment: Data exposure / behaviour: The organiser's assignment CSV is a participant list built outside Teams. | Found: Searched: "breakout rooms" "CSV" "format"; Teams breakout rooms CSV file upload retained retention co-organizer manager columns mismatch. Read roadmap, Teams admin release notes and Manage breakout rooms; none specifies where the assignment file is created. | Fix: Remove 'An organiser's CSV file is a list of meeting participants built outside Teams.' Retain the following sentence identifying the undocumented file contents and retention.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [unsupported, minor] rationale: impact / behaviour: Only organisers using CSV notice the change and attendees see the same breakout room experience. | Found: Searched: "Teams" "breakout" "CSV"; Teams breakout rooms CSV upload bulk assign participants format co-organizers default licensing charge policy. Read roadmap, Teams admin release notes and Manage breakout rooms; none establishes unchanged attendee experience for CSV assignment. | Fix: Replace the impact rationale with: 'Low. The roadmap describes a convenience for organisers setting up breakout rooms using a CSV file.'
-->
