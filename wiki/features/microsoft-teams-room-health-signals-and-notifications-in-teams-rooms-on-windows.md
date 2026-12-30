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
  - title: "Microsoft Teams Rooms Pro Management Portal"
    url: "https://learn.microsoft.com/microsoftteams/rooms/managed-meeting-rooms-portal"
    kind: "learn"
  - title: "Resolve Windows Update issues on Teams Rooms Pro devices"
    url: "https://learn.microsoft.com/troubleshoot/microsoftteams/teams-rooms-and-devices/teams-rooms-device-windows-update-issues"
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
    note: "Does not affect the banner. Disabling closes active tickets and prevents further tickets or remediation. Global Administrator, Teams Administrator (not AU-scoped) can modify it; Teams Rooms Pro Manager has full access."
  - governs: "Which Teams Rooms app version, and so whether the banner, each device has"
    scope: "other"
    ui:
      surface: "Teams admin center"
      path: "Teams devices > Teams Rooms on Windows > device > software health information"
      docs: "https://learn.microsoft.com/troubleshoot/microsoftteams/teams-rooms-and-devices/new-teams-rooms-feature-not-available"
    api:
      kind: "powershell"
      call: "Get-AppxPackage -AllUsers Microsoft.SkypeRoomSystem"
      docs: "https://learn.microsoft.com/troubleshoot/microsoftteams/teams-rooms-and-devices/teams-rooms-device-windows-update-issues"
    note: "Read-only check. The banner arrived in app version 5.6.135.0 according to the release notes. Run the version-check command in an elevated PowerShell prompt on the Teams Rooms device."
confidence: "high"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-08-11T22:53:53"
changes:
  - date: "2026-12-08"
    note: "New briefing: room health banner on Teams Rooms on Windows, on by default with no off switch, Pro licensing as the roadmap states it, and the related signal settings."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 52 statements contradicted, 4 unconfirmed; taken offline until corrected"
  - date: "2026-12-08"
    note: "Corrected the roles for Settings -> Signals, added the PowerShell app-version check and the full admin centre path, and narrowed statements about what the banner does and when it appears."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 58 statements confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 64 statements confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 58 statements confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 65 statements confirmed"
version: 2
verification:
  status: "verified"
  date: "2026-12-30"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 65
  confirmed: 65
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "712aef98aaad8926f368842e9c51e479"
---

## What's changing

Teams Rooms on Windows now shows a banner on both the front-of-room display and the room console when a critical issue affects core meeting functionality. Microsoft Learn says the banner tells users that the room may not support a reliable hybrid meeting and recommends moving to another room if needed.

The banner can appear for sign-in or room authentication failures, network connectivity issues, and a console, display, microphone, speaker or camera that is unavailable, disconnected or misconfigured. Microsoft Learn states that the room health banner is enabled by default, can't be disabled, and can't be controlled through signal suppression in the Teams Rooms Pro Management portal.

The roadmap item is **Launched** (General Availability), with a target of May CY2026, for Worldwide, GCC, GCC High and DoD. The Teams Rooms release notes list "Room health signals and notifications" in app version 5.6.135.0, dated 5/27/2026.

## Why it matters

This puts device faults in front of room users rather than only in an admin console. Microsoft Learn states the banner is enabled by default and can't be disabled, and says notifications can appear for the listed faults depending on the room health state. Expect users to act on the banner's advice and leave the room, and expect calls to the helpdesk quoting it.

The value depends on how quickly someone fixes the fault. A room that shows a sign-in or camera warning for days teaches users to avoid it, so the banner is best paired with monitoring of the same faults in the Pro Management portal, where the incident can be raised and closed.

## Risk assessment

**Data exposure**
- The banner reports device and connectivity faults on the room's own screens.

**Security & identity**
- A sign-in or room authentication failure is shown on the room screens to anyone present.

**Autonomy & actions**
- The banner recommends moving to another room if needed.

**Change & support**
- The banner cannot be turned off, and signal suppression in the Pro Management portal does not control it.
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
- **Roles:** no role is needed to receive the banner. Global Administrator and Teams Administrator can view and modify **Settings -> Signals** in the Pro Management portal; a Teams Administrator assigned to an administrative unit can't access the portal. Teams Rooms Pro Manager has full access to the portal.

## Governance guidance

### Before rollout
- Check each Teams Rooms on Windows device's app version in the Teams admin center (Teams devices > Teams Rooms on Windows > device > software health information) to see which rooms already run 5.6.135.0 or later.
- Brief the service desk on the faults the banner reports: sign-in, network, console, display, microphone, speaker and camera.
- Tell room users that the banner means the room may not support a reliable hybrid meeting and where to report it.

### At rollout
- Fix rooms with standing faults the banner can report, such as a disconnected display or a resource account that fails to sign in, since the banner can't be disabled.
- Check which signals are disabled in the Pro Management portal (Settings > Signals): a disabled signal raises no tickets or remediation, but signal suppression does not stop the banner.

### After rollout
- Track helpdesk tickets mentioning the banner to find rooms users are abandoning.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the room health banner appears on room screens</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn states the banner is enabled by default, can't be disabled and can't be controlled through signal suppression in the Pro Management portal.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether each health signal raises tickets and remediation on all applicable devices</strong><br><small>Tenant</small><br><small class="controls__note">Does not affect the banner. Disabling closes active tickets and prevents further tickets or remediation. Global Administrator, Teams Administrator (not AU-scoped) can modify it; Teams Rooms Pro Manager has full access.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Settings › Signals › signal › Disable <a href="https://learn.microsoft.com/microsoftteams/rooms/signal-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which Teams Rooms app version, and so whether the banner, each device has</strong><br><small class="controls__note">Read-only check. The banner arrived in app version 5.6.135.0 according to the release notes. Run the version-check command in an elevated PowerShell prompt on the Teams Rooms device.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams devices › Teams Rooms on Windows › device › software health information <a href="https://learn.microsoft.com/troubleshoot/microsoftteams/teams-rooms-and-devices/new-teams-rooms-feature-not-available" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Get-AppxPackage -AllUsers Microsoft.SkypeRoomSystem</code> <a href="https://learn.microsoft.com/troubleshoot/microsoftteams/teams-rooms-and-devices/teams-rooms-device-windows-update-issues" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn states the room health banner can't be disabled and can't be controlled through signal suppression in the Pro Management portal, so the signal settings row governs tickets and remediation only, not what users see. Among the Microsoft Entra built-in roles, Global Administrator and Teams Administrator can view and modify **Settings -> Signals**; the built-in roles table gives Teams Devices Administrator neither View nor Modify for it, and a Teams Administrator assigned to an administrative unit can't access the portal. Teams Rooms Pro Manager has full access to the portal. The Microsoft Graph beta APIs for device management under the teamworkDevice resource type, which read device health, are marked on their reference page as deprecated by November 2025 and no longer supported after that date.

## Open questions

- Do Teams Rooms on Windows devices with a Teams Rooms Basic licence show the banner, given that the roadmap item says Teams Rooms Pro and the release notes do not mark it as Pro-only? Watch the Teams Rooms licences page.
- Will Microsoft add a setting to suppress the banner for a room with a known, accepted fault? Watch the Teams Rooms home screen and admin controls page.
- Does a banner shown on a device leave any record in the Pro Management portal or Teams admin center, separate from the underlying signal? Watch the Pro Management portal documentation.
- Will Teams Rooms on Android get the same banner? Watch the Microsoft 365 roadmap and the release notes.

<!-- rationale
risk: Low. The banner tells people in the room about critical room health issues and recommends moving to another room if needed.
cost: None. The roadmap item states the feature is available with Teams Rooms Pro, and the release notes list it in app version 5.6.135.0; Microsoft publishes no separate charge for it.
impact: Medium. Anyone using a Teams Rooms on Windows device with a critical fault sees the banner, which may send them to another room or to the helpdesk.
-->
