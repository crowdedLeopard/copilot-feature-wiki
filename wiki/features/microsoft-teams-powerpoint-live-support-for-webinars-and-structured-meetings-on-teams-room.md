---
title: "Microsoft Teams Rooms on Android: view and interact with PowerPoint Live in webinars and structured meetings"
slug: "microsoft-teams-powerpoint-live-support-for-webinars-and-structured-meetings-on-teams-room"
roadmapId: 576195
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams Rooms on Android devices with a Teams Rooms Pro licence can now show and interact with PowerPoint Live decks in webinars and structured meetings. No new admin setting is documented; check room licences and tell room users."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android"]
targetDate: "November CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "The Teams Rooms release notes mark the feature as available only with the Teams Rooms Pro licence, assigned to the room's resource account. The Teams Rooms licensing page lists \"Share and view all Teams content types\" under both Basic and Pro."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams-rooms","android","powerpoint","teams-events","meeting-policy"]
sources:
  - title: "Microsoft 365 Roadmap 576195"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=576195"
    kind: "roadmap"
  - title: "Release notes for Microsoft Teams Rooms"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-release-note"
    kind: "learn"
  - title: "Microsoft Teams Rooms licenses"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing"
    kind: "learn"
  - title: "Manage meeting policies for content sharing"
    url: "https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing"
    kind: "learn"
  - title: "Teams settings and policies reference"
    url: "https://learn.microsoft.com/microsoftteams/settings-policies-reference"
    kind: "learn"
  - title: "Manage the meeting presentation experience for sensitive Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/manage-meeting-presentation-experience"
    kind: "learn"
  - title: "Teams Rooms can't display PowerPoint Live content"
    url: "https://learn.microsoft.com/troubleshoot/microsoftteams/teams-rooms-and-devices/cannot-display-powerpoint-live-content"
    kind: "learn"
  - title: "Teams Rooms (Windows and Android) home screen and admin controls"
    url: "https://learn.microsoft.com/microsoftteams/rooms/mtr-home-refresh"
    kind: "learn"
  - title: "Whether a user can share PowerPoint Live presentations in meetings and events (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
  - title: "Which Teams Rooms resource accounts hold a Teams Rooms Pro licence (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoftteams/rooms/create-resource-account"
    kind: "learn"
  - title: "Which Teams Rooms resource accounts hold a Teams Rooms Pro licence (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["microsoft-teams-front-of-room-view-control-for-webinars-and-structured-meetings-in-teams-r","microsoft-teams-chat-for-organizers-and-presenters-in-structured-meetings-and-webinars-on","microsoft-teams-powerpoint-live-light-theme-support","meeting-policy"]
controls:
  - governs: "Whether a user can share PowerPoint Live presentations in meetings and events"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Content sharing > PowerPoint Live"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowPowerPointSharing $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "Per-user; default On. Governs who can share, not whether a room can view. External participants inherit the organiser's policy."
  - governs: "Which Teams Rooms resource accounts hold a Teams Rooms Pro licence"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > room > Licenses and apps > Microsoft Teams Rooms Pro"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/create-resource-account"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "The release notes mark this feature Pro-only. Removing Pro removes all Pro features from the room."
  - governs: "Room-level switch for PowerPoint Live in webinars on Teams Rooms on Android"
    scope: "other"
    ui: null
    api: null
    note: "No device, configuration profile or Pro Management portal setting is documented for this feature."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-11-25T00:10:31"
changes:
  - date: "2026-12-04"
    note: "New briefing: PowerPoint Live in webinars and structured meetings on Teams Rooms on Android, a Teams Rooms Pro feature from the November 2026 app update."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 40 statements not yet confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 42 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 45 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 42 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 45 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 45
  confirmed: 43
  unconfirmed: 1
  contradicted: 1
  attempts: 0
  hash: "ca65f96a0699ab6454f350699e291569"
---

## What's changing

People in a room that joins a webinar or structured meeting from a Teams Rooms on Android device can now view and interact with PowerPoint Live presentations that presenters share. The roadmap item says this keeps room participants aligned with the active presentation.

Microsoft lists the feature in the Teams Rooms on Android app update 1449/1.0.96.2026344105 (November 2026) in the [Teams Rooms release notes](https://learn.microsoft.com/microsoftteams/rooms/rooms-release-note), marked as available only with a Teams Rooms Pro licence. The same notes warn that a release can reach a given device make and model later than Microsoft publishes it, so rooms get the feature as their manufacturer's update arrives. Microsoft Learn does not describe what "interact" covers on the room console or display, and Microsoft has not stated whether the feature needs any step to switch it on.

The roadmap item is Launched, with a target of November CY2026, in General Availability, for the Android platform in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

For service owners this is a room-experience change, not a new data path. A room only shows what a presenter chooses to share, and whether that presenter may share PowerPoint Live at all is set in their Teams meeting policy. The practical questions are which Android rooms carry Teams Rooms Pro, and whether room users and event organisers know they can now follow a PowerPoint Live deck from the room.

Microsoft has not stated what happens on arrival. No source says existing room behaviour changes, and no Microsoft Learn page documents a room-level switch for this feature at the time of writing (December 2026), so the meeting policy on presenters remains the lever.

## Risk assessment

**Data exposure**
- PowerPoint Live lets attendees move forward and back through a shared deck, and Microsoft's guidance on sensitive meetings notes attendees might see sensitive information before the organiser presents it. On a room display, slides reached ahead of the presenter are visible to everyone in the room. Microsoft Learn does not say whether room participants in webinars can browse ahead in this way.
- The control is the presenter's meeting policy (**PowerPoint Live**), which Microsoft documents as manageable through admin policies but not through meeting templates, sensitivity labels or the meeting organiser.

**Security & identity**
- No change: the room joins under its existing resource account and licence.

**Autonomy & actions**
- No change: the feature acts only on presentations people share.

**Change & support**
- Rooms licensed with Teams Rooms Basic don't get this feature, per the release notes, while the licensing page lists "Share and view all Teams content types" for Basic. Expect support calls when a deck shows on one room and not another.
- A Microsoft troubleshooting article for Teams Rooms on Windows says PowerPoint Live in Teams Rooms depends on Microsoft 365 web endpoints including `*.cdn.office.net`, and that the room shows "Can't display content" when they are blocked. Confirm that Android room networks allow the same endpoints.

## Cost and licensing

**Licence.** The [Teams Rooms release notes](https://learn.microsoft.com/microsoftteams/rooms/rooms-release-note) mark PowerPoint Live support for webinars and structured meetings as available only with a Teams Rooms Pro licence. The [Teams Rooms licensing page](https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing) says that if a feature isn't available for a licence, it can't be used on devices assigned that licence, and that the licence goes to the room. The same page lists "Share and view all Teams content types" under both Teams Rooms Basic and Teams Rooms Pro, so the two pages read differently for Basic rooms; the release notes are the more specific statement about this feature.

**Meter.** Microsoft documents no meter for this feature.

**Indirect costs.** Admin time to check room licences and network endpoints, and a short note to room users and event organisers. Moving a Basic room to Pro is a licence purchase; the licensing page covers the plans.

## Scope

- **Devices:** Teams Rooms on Android, joining webinars and structured meetings. The roadmap item lists the Android platform only.
- **Licence:** Teams Rooms Pro on the room's resource account, per the release notes.
- **Version:** Teams Rooms on Android app update 1449/1.0.96.2026344105 (November 2026); availability per device make and model can lag, per the release notes.
- **Presenters:** a presenter can share PowerPoint Live only if their meeting policy allows it; external participants inherit the organiser's policy.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap item lists.
- **Roles:** Teams admin center access to edit meeting policies; Microsoft 365 admin center access to assign licences.

## Governance guidance

### Before rollout
- List Teams Rooms on Android resource accounts and check which hold Microsoft Teams Rooms Pro in the Microsoft 365 admin center (Users > Active users > room > Licenses and apps).
- Review which meeting policies leave **PowerPoint Live** on for the people who present in webinars and structured meetings (Teams admin center > Meetings > Meeting policies > policy > Content sharing).
- Confirm that room networks allow the Microsoft 365 endpoints PowerPoint Live depends on, including `*.cdn.office.net`.

### At rollout
- Check that Android rooms are on app update 1449/1.0.96.2026344105 or later, allowing for the manufacturer delay the release notes describe.
- Tell event organisers and room users that webinar and structured meeting decks can be followed from Android rooms with a Teams Rooms Pro licence.

### After rollout
- Test a webinar with a PowerPoint Live deck from one Pro room and one Basic room, and record the result for the service desk.
- Turn **PowerPoint Live** off in the meeting policy of presenters whose decks shouldn't be browsed ahead by attendees, accepting that this stops them sharing PowerPoint Live in every meeting.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a user can share PowerPoint Live presentations in meetings and events</strong><br><small>User</small><br><small class="controls__note">Per-user; default On. Governs who can share, not whether a room can view. External participants inherit the organiser's policy.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Content sharing › PowerPoint Live <a href="https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowPowerPointSharing $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which Teams Rooms resource accounts hold a Teams Rooms Pro licence</strong><br><small>User</small><br><small class="controls__note">The release notes mark this feature Pro-only. Removing Pro removes all Pro features from the room.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › room › Licenses and apps › Microsoft Teams Rooms Pro <a href="https://learn.microsoft.com/microsoftteams/rooms/create-resource-account" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Room-level switch for PowerPoint Live in webinars on Teams Rooms on Android</strong><br><small class="controls__note">No device, configuration profile or Pro Management portal setting is documented for this feature.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The **PowerPoint Live** meeting policy setting is per user and decides whether that user can share PowerPoint presentations; Microsoft's own example shows a user with it off can still view decks others share. Assigning such a policy to a room's resource account would therefore not, on that page's terms, stop the room viewing a deck. Microsoft documents this setting as manageable through admin policies only, not through meeting templates, sensitivity labels or the organiser. Microsoft Learn documents no room-level or device setting for PowerPoint Live in webinars on Teams Rooms on Android at the time of writing (December 2026). Removing Teams Rooms Pro from a room removes every Pro feature, not only this one.

## Open questions

- What does "interact" mean for a room in a webinar: can the room console browse ahead of the presenter, as other attendees can? Watch the Teams Rooms release notes and the PowerPoint Live support article.
- Is the feature on as soon as the app update installs, or does it need a setting on the device? Watch Message center and the Teams Rooms release notes.
- How should Basic rooms behave, given the release notes mark the feature Pro-only while the licensing page lists viewing all Teams content types for Basic? Watch the Teams Rooms licensing page.
- Does Teams Rooms on Android need the same Microsoft 365 endpoints for PowerPoint Live that Microsoft documents for Teams Rooms on Windows? Watch the Teams Rooms network guidance.

<!-- rationale
risk: Low. The room only receives presentations that presenters share, and whether a presenter can share PowerPoint Live is still decided by their existing Teams meeting policy.
cost: Low. Microsoft's release notes mark this as a Teams Rooms Pro feature, so rooms already on Pro need no new licence; the cost is admin time and any decision to move Teams Rooms Basic rooms to Pro.
impact: Low. Only people using a Teams Rooms on Android device to attend webinars and structured meetings notice the change.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters / behaviour: This room-experience change is not a new data path. | Found: Searched: Teams Rooms Android PowerPoint Live data flow storage network security resource account; read release notes, Rooms security and PowerPoint Live troubleshooting. None states that this Android webinar feature introduces no new data path. | Fix: Replace 'For service owners this is a room-experience change, not a new data path.' with 'For service owners this is a room-experience change.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Change & support; Governance guidance: Before rollout; Open questions / applicability: Checking Android room network access to the required Microsoft 365 and Office content endpoints is applicable advice. | Found: Teams Android devices have the same network requirements as any Microsoft Teams client, including access through firewalls and other security devices. Microsoft Teams, Exchange Online, SharePoint, Microsoft 365 Common, and Office Online | Fix: Cite https://learn.microsoft.com/microsoftteams/rooms/security and https://learn.microsoft.com/microsoft-365/enterprise/urls-and-ip-address-ranges#microsoft-365-common-and-office-online beside the Android network advice. The latter lists *.office.net as DefaultRequired in endpoint set 47. Keep the Windows-specific attribution for the troubleshooting example. | Source: https://learn.microsoft.com/microsoftteams/rooms/security
- [contradicted, minor] Governance guidance: Before rollout; Governance controls / consistency: Every control the governance checklist asks readers to check has a corresponding controls-table row. | Found: Confirm that room networks allow the Microsoft 365 endpoints PowerPoint Live depends on, including `*.cdn.office.net`. The table has only PowerPoint sharing policy, room licence assignment and an undocumented room-level switch. | Fix: Remove the Before rollout bullet 'Confirm that room networks allow the Microsoft 365 endpoints PowerPoint Live depends on, including `*.cdn.office.net`.' It has no corresponding controls-table row. Retain the separately qualified network discussion in Risk assessment.
-->
