---
title: "Microsoft Teams Rooms on Windows: room health banner warns users of critical faults"
slug: "microsoft-teams-room-health-signals-and-notifications-in-teams-rooms-on-windows"
roadmapId: 508521
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams Rooms on Windows shows a banner on the front-of-room display and console when a critical fault affects the room. It is on by default and cannot be disabled, so admins should brief helpdesk and room users."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Teams and Surface Devices"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "none"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "The roadmap item states it is available with Teams Rooms Pro. The Teams Rooms release notes list it in version 5.6.135.0 without the icon they use for Pro-only features, so whether Teams Rooms Basic devices also show it is not stated."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams-rooms","pro-management-portal","monitoring","notifications","teams","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 508521"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=508521"
    kind: "roadmap"
  - title: "Teams Rooms (Windows and Android) home screen and admin controls"
    url: "https://learn.microsoft.com/microsoftteams/rooms/mtr-home-refresh"
    kind: "learn"
  - title: "Release notes for Microsoft Teams Rooms"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-release-note"
    kind: "learn"
  - title: "Microsoft Teams Rooms licenses"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing"
    kind: "learn"
  - title: "Role-based access control in the Microsoft Teams Rooms Pro Management Portal"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac"
    kind: "learn"
  - title: "Get teamworkDeviceHealth"
    url: "https://learn.microsoft.com/graph/api/teamworkdevicehealth-get?view=graph-rest-beta"
    kind: "learn"
  - title: "Whether each health signal raises tickets and remediation on all applicable devices (Teams Rooms Pro Management portal)"
    url: "https://learn.microsoft.com/microsoftteams/rooms/signal-settings"
    kind: "learn"
  - title: "Which Teams Rooms app version, and so whether the banner, each device has (Teams admin center)"
    url: "https://learn.microsoft.com/troubleshoot/microsoftteams/teams-rooms-and-devices/new-teams-rooms-feature-not-available"
    kind: "learn"
videos: []
related: ["microsoft-teams-enhanced-issue-detection-in-teams-rooms-on-windows-and-auto-remediation-wi","microsoft-teams-additional-health-signals-available-for-teams-rooms-on-android-on-pro-mana","microsoft-teams-standard-and-basic-licensed-teams-rooms-on-windows-in-the-pro-management-p"]
controls:
  - governs: "Whether the room health banner appears on room screens"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn states the banner is enabled by default, can't be disabled and can't be controlled through signal suppression in the Pro Management portal."
  - governs: "Whether each health signal raises tickets and remediation on all applicable devices"
    scope: "tenant"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Settings > Signals > signal > Disable"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/signal-settings"
    api: null
    note: "Does not affect the banner. Disabling closes the signal's active tickets and prevents further tickets or remediation. Modify needs Global Administrator or Teams Administrator."
  - governs: "Which Teams Rooms app version, and so whether the banner, each device has"
    scope: "other"
    ui:
      surface: "Teams admin center"
      path: "Teams devices > Teams Rooms on Windows > device"
      docs: "https://learn.microsoft.com/troubleshoot/microsoftteams/teams-rooms-and-devices/new-teams-rooms-feature-not-available"
    api: null
    note: "Read-only check. The banner arrived in app version 5.6.135.0 according to the Teams Rooms release notes."
confidence: "high"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-08-11T22:53:53"
changes:
  - date: "2026-12-08"
    note: "New briefing: room health banner on Teams Rooms on Windows, on by default with no off switch, Pro licensing as the roadmap states it, and the related signal settings."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 52 statements contradicted, 4 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-08"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 52
  confirmed: 46
  unconfirmed: 4
  contradicted: 2
  attempts: 1
  hash: "4e71b03b0b84ff036acd964e332bd2f8"
---

## What's changing

Teams Rooms on Windows now shows a banner on both the front-of-room display and the room console when a critical issue affects core meeting functionality. Microsoft Learn says the banner tells users that the room may not support a reliable hybrid meeting and recommends moving to another room if needed.

The banner can appear for sign-in or room authentication failures, network connectivity issues, and a console, display, microphone, speaker or camera that is unavailable, disconnected or misconfigured. Microsoft Learn states that the room health banner is enabled by default, can't be disabled, and can't be controlled through signal suppression in the Teams Rooms Pro Management portal.

The roadmap item is **Launched** (General Availability), with a target of May CY2026, for Worldwide, GCC, GCC High and DoD. The Teams Rooms release notes list "Room health signals and notifications" in app version 5.6.135.0, dated 5/27/2026.

## Why it matters

This puts device faults in front of room users rather than only in an admin console. Microsoft Learn states the banner is enabled by default and can't be disabled, so rooms that have it show it whenever one of the listed faults occurs. Expect users to act on the banner's advice and leave the room, and expect calls to the helpdesk quoting it.

The value depends on how quickly someone fixes the fault. A room that shows a sign-in or camera warning for days teaches users to avoid it, so the banner is best paired with monitoring of the same faults in the Pro Management portal, where the incident can be raised and closed.

## Risk assessment

**Data exposure**
- No change: the banner reports device and connectivity faults on the room's own screens and reads no meeting content.

**Security & identity**
- A sign-in or room authentication failure is shown on the room screens to anyone present.

**Autonomy & actions**
- No change: the banner recommends moving to another room but takes no action on the device or meeting.

**Change & support**
- The banner cannot be turned off, and disabling a signal in the Pro Management portal does not suppress it, so rooms with known, tolerated faults (for example a deliberately disconnected second display) will keep showing it until the configuration is corrected.
- Expect more helpdesk contacts naming the banner; give the service desk the list of faults it reports.

## Cost and licensing

The roadmap item states the feature is available with Teams Rooms Pro. The [Microsoft Teams Rooms licenses](https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing) page lists Microsoft Teams Rooms Pro Management in the Pro plan and not in Basic, and says Teams Rooms Basic is provided at no additional cost.

The Teams Rooms release notes mark features that are only available with a Teams Rooms Pro licence with an icon, and their 5.6.135.0 entry for this feature does not carry it. The licences page's feature comparison does not list the room health banner. Whether Basic-licensed devices show the banner is therefore not stated.

No meter or separate price is published for the banner. The indirect cost is helpdesk time and room-user communications.

## Scope

- **Devices:** Teams Rooms on Windows, on both the front-of-room display and the console. The Learn section describing the banner names Teams Rooms on Windows only.
- **Licence:** Teams Rooms Pro according to the roadmap item; Basic is not stated (see Cost and licensing).
- **App version:** introduced in Teams Rooms app 5.6.135.0 (5/27/2026), according to the release notes.
- **Clouds:** Worldwide, GCC, GCC High and DoD, as the roadmap record lists them.
- **Roles:** no role is needed to receive the banner. In the Pro Management portal's built-in roles, Global Administrator and Teams Administrator can view and modify **Settings -> Signals**.

## Governance guidance

### Before rollout
- Check each Teams Rooms on Windows device's app version in the Teams admin center (Teams devices > Teams Rooms on Windows) to see which rooms already run 5.6.135.0 or later.
- Brief the service desk on the faults the banner reports: sign-in, network, console, display, microphone, speaker and camera.
- Tell room users that the banner means the room may not support a reliable hybrid meeting and where to report it.

### At rollout
- Fix rooms with standing faults the banner will report, such as a disconnected display or a resource account that fails to sign in, since the banner can't be disabled.
- Check which signals are disabled in the Pro Management portal (Settings > Signals): a disabled signal raises no tickets or remediation, but signal suppression does not stop the banner.

### After rollout
- Track helpdesk tickets mentioning the banner to find rooms users are abandoning.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the room health banner appears on room screens</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn states the banner is enabled by default, can't be disabled and can't be controlled through signal suppression in the Pro Management portal.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether each health signal raises tickets and remediation on all applicable devices</strong><br><small>Tenant</small><br><small class="controls__note">Does not affect the banner. Disabling closes the signal's active tickets and prevents further tickets or remediation. Modify needs Global Administrator or Teams Administrator.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Settings › Signals › signal › Disable <a href="https://learn.microsoft.com/microsoftteams/rooms/signal-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which Teams Rooms app version, and so whether the banner, each device has</strong><br><small class="controls__note">Read-only check. The banner arrived in app version 5.6.135.0 according to the Teams Rooms release notes.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams devices › Teams Rooms on Windows › device <a href="https://learn.microsoft.com/troubleshoot/microsoftteams/teams-rooms-and-devices/new-teams-rooms-feature-not-available" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn states the room health banner can't be disabled and can't be controlled through signal suppression in the Pro Management portal, so the signal settings row governs tickets and remediation only, not what users see. Modifying **Settings -> Signals** needs Global Administrator or Teams Administrator among the portal's built-in roles; the built-in roles table gives Teams Devices Administrator neither View nor Modify for it. The Microsoft Graph beta APIs for device management under the teamworkDevice resource type, which read device health, are marked on their reference page as deprecated by November 2025 and no longer supported after that date.

## Open questions

- Do Teams Rooms on Windows devices with a Teams Rooms Basic licence show the banner, given that the roadmap item says Teams Rooms Pro and the release notes do not mark it as Pro-only? Watch the Teams Rooms licences page.
- Will Microsoft add a setting to suppress the banner for a room with a known, accepted fault? Watch the Teams Rooms home screen and admin controls page.
- Does a banner shown on a device leave any record in the Pro Management portal or Teams admin center, separate from the underlying signal? Watch the Pro Management portal documentation.
- Will Teams Rooms on Android get the same banner? Watch the Microsoft 365 roadmap and the release notes.

<!-- rationale
risk: Low. The banner only tells people in the room about a fault the device already has; it moves no data and changes no meeting or security setting.
cost: None. The roadmap item states the feature is available with Teams Rooms Pro, and the release notes list it in app version 5.6.135.0; Microsoft publishes no separate charge for it.
impact: Medium. Anyone using a Teams Rooms on Windows device with a critical fault sees the banner, which may send them to another room or to the helpdesk.
-->

<!-- verifier-findings (2026-12-08, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].note; Scope: Roles; Governance controls / role: Modifying Settings > Signals requires Global Administrator or Teams Administrator among the portal's built-in roles. | Found: Teams Rooms Pro Manager: Has full access to the Microsoft Teams Rooms Pro Management portal. | Fix: Replace the role requirement in controls[1].note, Scope and Governance controls with: 'Global Administrator and tenant-wide Teams Administrator can view and modify Settings > Signals; Teams Rooms Pro Manager has full access to the portal.' The cited RBAC page also says Teams Administrator scoped to an administrative unit cannot access the portal; do not describe all Teams Administrator assignments as sufficient. | Source: https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac
- [contradicted, blocker] controls[2].api / absence: No command or automation is documented for checking the installed Teams Rooms app version. | Found: To check the Teams Rooms app version, run the following cmdlet in an elevated PowerShell prompt window: Get-AppxPackage -AllUsers Microsoft.SkypeRoomSystem | Fix: Set controls[2].api.kind to 'powershell', call to 'Get-AppxPackage -AllUsers Microsoft.SkypeRoomSystem', and docs to 'https://learn.microsoft.com/troubleshoot/microsoftteams/teams-rooms-and-devices/teams-rooms-device-windows-update-issues'. Add to the row note: 'Run the version-check command in an elevated PowerShell prompt on the Teams Rooms device.' This is a read operation matching the row's explicit read-only purpose and does not depend on the deprecated Graph APIs. | Source: https://learn.microsoft.com/troubleshoot/microsoftteams/teams-rooms-and-devices/teams-rooms-device-windows-update-issues
- [unsupported, major] Risk assessment: Data exposure / behaviour: The banner reads no meeting content. | Found: Searched: '"room health banner" "meeting content" data actions'; 'Teams Rooms room health banner meeting content data automatic action disconnected second display critical'. Opened Learn mtr-home-refresh and managed-meeting-rooms-portal; neither states this data-access guarantee. | Fix: Remove 'No change:' and 'and reads no meeting content' from the Data exposure bullet, leaving: 'The banner reports device and connectivity faults on the room's own screens.'
- [unsupported, major] Risk assessment: Autonomy & actions; rationale: risk / behaviour: The banner takes no action on the device or meeting, including changing meeting or security settings. | Found: Searched: '"room health banner" "takes" "action"'; '"room health banner" "meeting content" data actions'. Opened Learn mtr-home-refresh and rooms-release-note; they describe a notification and recommendation, not an assurance excluding every other action. | Fix: Replace the Autonomy & actions bullet with 'The banner recommends moving to another room if needed.' Remove 'and changes no meeting or security setting' from the risk rationale. Together with the data-flow correction, the rationale can read: 'Low. The banner tells people in the room about critical room health issues and recommends moving to another room if needed.'
- [unsupported, major] Why it matters; Risk assessment: Change & support / behaviour: Every listed fault necessarily displays a banner that persists until corrected, including a deliberately disconnected second display. | Found: Searched: 'Teams Rooms room health banner meeting content data automatic action disconnected second display critical'. Opened Learn mtr-home-refresh and release notes; Microsoft says banners 'can appear' depending on room health, not that every listed fault always displays one. | Fix: Replace 'so rooms that have it show it whenever one of the listed faults occurs' with 'and says notifications can appear for the listed faults depending on the room health state'. Replace the first Change & support bullet with 'The banner cannot be turned off, and signal suppression in the Pro Management portal does not control it.' Remove the guaranteed persistence and deliberately disconnected second-display example.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui; Governance guidance: Before rollout / admin-path: The installed app version can be checked at Teams admin center > Teams devices > Teams Rooms on Windows > device. | Found: In the Teams admin center, go to Teams devices > Teams Rooms on Windows, select the device, and then review the software health information. | Fix: Extend controls[2].ui.path to 'Teams devices > Teams Rooms on Windows > device > software health information' and use that route in the checklist. The current path reaches the correct device page but omits the section to review. | Source: https://learn.microsoft.com/troubleshoot/microsoftteams/teams-rooms-and-devices/new-teams-rooms-feature-not-available
- [supported, minor] Why it matters / behaviour: The Pro Management portal monitors room faults through incidents that can be raised and closed. | Found: Each incident that is created identifies the issue that has been detected and the corrective action that needs to be taken to restore the room to a healthy state. | Fix: Add 'Microsoft Teams Rooms Pro Management Portal', https://learn.microsoft.com/microsoftteams/rooms/managed-meeting-rooms-portal, to sources. Its incident and room-health sections support this background statement. | Source: https://learn.microsoft.com/microsoftteams/rooms/managed-meeting-rooms-portal
- [unsupported, minor] rationale: risk / behaviour: The banner moves no data. | Found: Searched: '"room health banner" "meeting content" data actions'. Opened Learn mtr-home-refresh and managed-meeting-rooms-portal; neither specifies the banner's data flows or says that it moves no data. | Fix: Remove 'it moves no data' from the risk rationale. Retain the supported description that the banner tells people in the room about critical room health issues.
-->
