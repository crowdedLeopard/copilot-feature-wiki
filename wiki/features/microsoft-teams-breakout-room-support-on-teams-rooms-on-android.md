---
title: "Microsoft Teams Rooms on Android: breakout room support"
slug: "microsoft-teams-breakout-room-support-on-teams-rooms-on-android"
roadmapId: 569447
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Meeting organisers can now assign Teams Rooms on Android devices to breakout rooms. Rollout is under way, Microsoft says it is on by default and no action is required; tell organisers and room admins."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Android"]
targetDate: "December CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Learn says Teams Rooms devices managed by central IT should be assigned Teams Rooms Pro or Teams Rooms Basic licences. The Android release notes mark Pro-only features with an icon, and the breakout rooms support entry carries none; no separate price for this feature is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","teams-rooms","meeting-policy","powershell","user-experience","gcc"]
sources:
  - title: "Microsoft 365 Roadmap 569447"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=569447"
    kind: "roadmap"
  - title: "MC1488847: (Updated) Microsoft Teams: Breakout room support for Teams Rooms on Android"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1488847"
    kind: "message-center"
  - title: "Teams Device feature comparison (Windows, Android, & Panels)"
    url: "https://learn.microsoft.com/microsoftteams/rooms/teams-devices-feature-comparison"
    kind: "learn"
  - title: "Release notes for Microsoft Teams Rooms"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-release-note"
    kind: "learn"
  - title: "Microsoft Teams Rooms licenses"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing"
    kind: "learn"
  - title: "Teams settings and policies reference"
    url: "https://learn.microsoft.com/microsoftteams/settings-policies-reference"
    kind: "learn"
  - title: "Plan for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/plan-meetings"
    kind: "learn"
  - title: "Whether breakout rooms are available to users assigned the meeting policy (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps"
    kind: "learn"
videos: []
related: ["meeting-policy","microsoft-teams-language-selection-by-users-in-teams-rooms-on-android","microsoft-teams-chat-for-organizers-and-presenters-in-structured-meetings-and-webinars-on","microsoft-teams-one-stop-admin-portal-for-teams-devices-with-teams-rooms-pro-management"]
controls:
  - governs: "Whether breakout rooms are available to users assigned the meeting policy"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowBreakoutRooms $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps"
    note: "Default value is True. Learn lists AllowBreakoutRooms as a PowerShell-only meeting policy setting that enables the Breakout Rooms functionality."
confidence: "medium"
created: "2026-11-19"
updated: "2026-12-02"
roadmapModified: "2026-12-01T23:59:32"
changes:
  - date: "2026-11-19"
    note: "New briefing: breakout room support for Teams Rooms on Android, with the December 2026 target and the AllowBreakoutRooms meeting policy parameter."
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 45 statements confirmed"
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 49 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-21"
    note: "Corrected: Learn now lists breakout rooms as Available on Android, and its release notes describe support in the November 2026 Android update 1449/1.0.96.2026344105."
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 50 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-21"
    note: "Corrected: the Scope absence now says Microsoft has not documented additional prerequisites or an Android-specific admin role, and Governance controls notes the Plan for Teams meetings comparison."
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 52 statements confirmed"
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 53 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-28"
    note: "Corrected: the AllowBreakoutRooms note and Governance controls now give Learn's description of the parameter without the Android applicability caveat, and that open question is removed."
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 50 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-28"
    note: "Corrected: Risk assessment now says Teams Rooms devices require a Teams Rooms licence and that Basic versus Pro entitlement for this feature is not yet published; the cost rationale no longer says the existing licence still applies."
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 50 statements confirmed"
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 52 statements confirmed"
  - date: "2026-12-02"
    note: "Status moved to Rolling out; the Basic-versus-Pro question is answered from the release notes, which do not mark breakout room support as Pro-only."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 53 statements not yet confirmed"
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 53 statements not yet confirmed"
version: 6
verification:
  status: "verified-with-gaps"
  date: "2026-12-04"
  version: 6
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 53
  confirmed: 52
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "c5e9e027a93f98e03d185fc0cfff5f9a"
---

## What's changing

Meeting organisers can assign Microsoft Teams Rooms on Android devices to breakout rooms and move them between breakout rooms and the main meeting room. The roadmap item describes this as the device being added to a breakout room and moved in and out of the main room to ease breakout session coordination.

Microsoft's notice MC1488847 says the feature will be available by default when rollout is complete, that no action is required, and that it brings Teams Rooms on Android closer to feature parity with Teams Rooms on Windows. Microsoft Learn's device feature comparison lists Participate in breakout rooms as Available on both Windows and Android, and the Teams Rooms release notes describe breakout room support in the November 2026 Android update 1449/1.0.96.2026344105: devices can join a breakout room, allowing in-room participants to stay with their group.

The roadmap record now shows the item as Rolling out, with a target of December CY2026, for Worldwide (Standard Multi-Tenant) and GCC, on Android. MC1488847, updated on 2 November 2026, gives general availability (Worldwide) beginning in early December 2026 (previously mid-November) and expected to be complete by mid-December 2026 (previously late November). The notice gives no GCC schedule and sets no act-by date.

## Why it matters

Organisers who run breakout sessions in rooms equipped with Teams Rooms on Android devices gain a way to include the room device in those sessions. Because Microsoft says the capability is available by default when rollout completes, organisers will find it without any admin step, so the first questions will go to room administrators and the helpdesk.

The wiki's view: the change is low risk and low cost, but it changes what a shared room device does in a meeting, and rollout has started. Microsoft recommends informing organisers and room administrators about the capability; the wiki recommends doing so now, and testing one room so support staff know what a room looks like when it is moved between sessions.

## Risk assessment

**Data exposure**
- No new data source is named in the roadmap item or MC1488847. A room device in a breakout room joins that session rather than the main meeting, so confirm in a pilot what the room's microphones, cameras and shared content reach after an organiser moves it.

**Security & identity**
- No change to sign-in is announced. Teams Rooms devices managed by central IT take a Teams Rooms Pro or Basic licence, and the release notes do not mark this feature as Pro-only. See the controls table for the meeting policy parameter that governs breakout rooms.

**Autonomy & actions**
- Organisers move the device, as MC1488847 describes: 'moved between breakout rooms and the main meeting room by meeting organizers'. The notice does not describe any automatic action by the device itself.

**Change & support**
- Room users may be surprised when an organiser moves a shared room device out of the main meeting. Update room guidance and training material that mentions breakout rooms, as Microsoft's notice recommends.
- The rollout window moved from November to December 2026, so check the Message center post again before announcing dates to users.

## Cost and licensing

Microsoft's notice MC1488847 and the roadmap record name no licence, meter or charge for this feature. Learn's Teams Rooms licensing page says Teams Rooms devices managed by central IT should be assigned Teams Rooms Pro or Teams Rooms Basic licences (plus calling or security licences where needed), and lists a Teams Rooms on Android device as a Teams Rooms system. The Teams Rooms release notes mark features that are only available with a Teams Rooms Pro licence with an icon; the breakout rooms support entry in the November 2026 Android update carries no such mark. No price specific to this feature is published.

The costs that are known are indirect: admin time for a pilot and communication to organisers and room administrators.

## Scope

The roadmap item targets Teams Rooms on Android devices, in Worldwide (Standard Multi-Tenant) and GCC, with release phase General Availability. MC1488847 lists the affected parties as organisations using Teams Rooms on Android and meeting organisers who use breakout rooms, and gives a Worldwide rollout schedule only.

Learn introduces breakout room support in Android app update 1449/1.0.96.2026344105 (November 2026), and its release notes say there can be a delay between Microsoft's release and availability on a particular device make and model. Microsoft has not documented additional prerequisites or an administrative role specific to Android breakout-room participation at the time of writing (December 2026).

## Governance guidance

### Before rollout
- Tell meeting organisers and room administrators about the capability, as MC1488847 recommends.
- Find the meeting policy assigned to your regular organisers and check whether AllowBreakoutRooms is set to its default of True or has been turned off.
- Update internal documentation and training that describe breakout rooms for Teams Rooms devices.

### At rollout
- Test one Teams Rooms on Android device in a breakout session run by a pilot organiser before you announce it widely.
- Watch the Message center post MC1488847 for further timeline changes during December 2026.

### After rollout
- Collect organiser and room-user feedback on moving room devices between sessions and raise confirmed issues with Microsoft support.
- Check the Teams Rooms release notes to confirm the Android app build on your devices includes breakout room support.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether breakout rooms are available to users assigned the meeting policy</strong><br><small>User</small><br><small class="controls__note">Default value is True. Learn lists AllowBreakoutRooms as a PowerShell-only meeting policy setting that enables the Breakout Rooms functionality.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowBreakoutRooms $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy?view=teams-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The documented control is the AllowBreakoutRooms parameter of the Teams meeting policy, set with PowerShell. Learn's settings and policies reference lists it under 'PowerShell-only audio & video meeting policies', so no Teams admin center setting is documented for it at the time of writing (December 2026). Learn describes AllowBreakoutRooms as enabling the Breakout Rooms functionality, with a default of True. Learn's Plan for Teams meetings comparison lists breakout rooms as having "No control" for admins, whereas the PowerShell reference documents AllowBreakoutRooms.

## Open questions

- Is there a setting in the Teams admin center, the Teams Rooms Pro Management portal or on the device to turn this capability off for Teams Rooms on Android alone? Watch the Teams Rooms on Android admin documentation.
- When will GCC tenants get it? The roadmap lists GCC, but MC1488847 gives a Worldwide schedule only.
- When will the November 2026 Android app update reach each certified device make and model? Check with the device manufacturer and the Teams Rooms release notes.

<!-- rationale
risk: Low. The change brings an existing Teams meeting feature to Teams Rooms on Android devices, moved only by meeting organisers; the AllowBreakoutRooms meeting policy parameter is the documented control for breakout rooms.
cost: Low. Teams Rooms on Android devices already need a Teams Rooms Basic or Pro licence, and the release notes do not mark breakout room support as Pro-only; the known cost is admin time and organiser communication.
impact: Medium. Meeting organisers who use breakout rooms and people in rooms with Teams Rooms on Android devices notice it; Microsoft says the feature is available by default when rollout completes.
-->

<!-- verifier-findings (2026-12-04, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] rationale: risk / role: Teams Rooms on Android devices are moved only by meeting organisers. | Found: Appoint breakout room managers in a meeting for more help managing the rooms. Breakout room managers can: - Assign and reassign participants to rooms | Fix: In the risk rationale, replace 'moved only by meeting organisers' with 'moved by meeting organisers'. MC1488847 establishes organiser movement but not exclusive organiser authority, and Microsoft's breakout room guidance also permits appointed managers to assign and reassign participants. | Source: https://support.microsoft.com/en-us/office/use-breakout-rooms-in-microsoft-teams-meetings-7de1f48a-da07-466c-a5ab-4ebace28e461
-->
