---
title: "Microsoft Teams Rooms on Android: coordinated meetings with paired devices and touch boards"
slug: "microsoft-teams-coordinated-meetings-support-on-teams-rooms-on-android"
roadmapId: 569420
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Microsoft plans coordinated meetings for Teams Rooms on Android, so paired room devices and Android touch boards join and leave the same meeting together. Rooms need Teams Rooms Pro; admins should check licences and plan pairings."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Android"]
targetDate: "January CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Included in Microsoft Teams Rooms Pro: the Microsoft Teams Rooms licenses page lists Coordinated meeting under Teams Rooms Pro and not Teams Rooms Basic, and says a feature missing from a licence can't be used on devices assigned that licence."
audiences: ["m365-admin","service-owner"]
tags: ["teams","teams-rooms","android","pro-management-portal","licensing","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap item 569420"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=569420"
    kind: "roadmap"
  - title: "Microsoft Teams Rooms licenses"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing"
    kind: "learn"
  - title: "Set up coordinated meetings between multiple Microsoft Teams Rooms"
    url: "https://learn.microsoft.com/microsoftteams/rooms/coordinated-meetings"
    kind: "learn"
  - title: "Meeting room guidance for Teams"
    url: "https://learn.microsoft.com/microsoftteams/rooms/room-planning-guidance"
    kind: "learn"
  - title: "Teams Device feature comparison (Windows, Android, & Panels)"
    url: "https://learn.microsoft.com/microsoftteams/rooms/teams-devices-feature-comparison"
    kind: "learn"
  - title: "Settings available for remote management in Teams Rooms Pro management portal"
    url: "https://learn.microsoft.com/microsoftteams/rooms/device-settings-available"
    kind: "learn"
  - title: "teamworkDeviceConfiguration resource type"
    url: "https://learn.microsoft.com/graph/api/resources/teamworkdeviceconfiguration?view=graph-rest-beta"
    kind: "learn"
  - title: "Which Teams Rooms resource accounts hold a Teams Rooms Pro licence, which coordinated meetings needs (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which Teams Rooms resource accounts hold a Teams Rooms Pro licence, which coordinated meetings needs (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["licensing","microsoft-teams-one-stop-admin-portal-for-teams-devices-with-teams-rooms-pro-management","microsoft-teams-improved-device-settings-experience-on-teams-rooms-on-android"]
controls:
  - governs: "Whether a Teams Rooms on Android device takes part in coordinated meetings, and with which devices"
    scope: "other"
    ui: null
    api: null
    note: "Learn documents this setting for Teams Rooms on Windows only at the time of writing (December 2026)."
  - governs: "Which Teams Rooms resource accounts hold a Teams Rooms Pro licence, which coordinated meetings needs"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Coordinated meeting is listed under Teams Rooms Pro, not Basic. Needs at least License Administrator or User Administrator."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-09-11T22:10:10"
changes:
  - date: "2026-12-06"
    note: "New briefing: coordinated meetings planned for Teams Rooms on Android, targeted January CY2027; needs Teams Rooms Pro, Android settings not yet documented."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 40 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 40
  confirmed: 37
  unconfirmed: 3
  contradicted: 0
  attempts: 1
  hash: "91ded19628ea803cbd01bc23358e3f33"
---

## What's changing

Microsoft plans to bring coordinated meetings to Teams Rooms on Android. The roadmap item states that paired Teams Rooms on Android devices and Android-based touch boards will work together in the same hybrid meeting, with coordinated join and leave and collaboration across front-of-room displays and touch boards.

Microsoft Learn does not describe the Android version yet, so what follows about its behaviour is the roadmap's description. At the time of writing (December 2026), Learn documents coordinated meetings for Teams Rooms on Windows only: the meeting room guidance says "Coordinated meeting join configuration is only supported on Teams Rooms on Windows", and the Teams device feature comparison lists Coordinated meetings as available on Windows and not available on Android. On Windows, joining a meeting on one device also joins the other devices in the room, each device needs its own Teams Rooms resource account, and each device holds a list of trusted device accounts (UPNs) it accepts join requests from or sends them to. Whether Android works the same way is not yet documented.

The roadmap item is **In development**, targeted for **January CY2027**, as General Availability for Worldwide, GCC, GCC High and DoD on Android. Microsoft has not stated whether the feature is on by default for Android devices or needs configuring.

## Why it matters

For service owners with Android-based rooms, this closes a gap with Windows rooms: a touch board beside the main room system can join the same meeting without someone joining it separately. The planning work is the same as on Windows: which device carries the microphone and camera, which device shows the whiteboard, and which resource accounts trust each other. Microsoft's Windows guidance warns that enabling the microphone on more than one device causes echo and feedback, which is the most likely support call in a badly paired room.

The licence is the decision to take before January. Coordinated meeting is a Teams Rooms Pro feature, and a Teams Rooms Basic licence covers a single Teams Rooms system in a room, so rooms that would pair two devices on Basic licences need Pro. Microsoft has not stated what happens on arrival for Android; no source says existing rooms change behaviour.

## Risk assessment

**Data exposure**
- No change described: the roadmap item describes devices in the same room joining the same meeting, not new data reaching anyone outside it.

**Security & identity**
- On Windows, each paired device signs in with its own Teams Rooms resource account and holds a trusted device accounts list of the UPNs it accepts meeting join requests from. Confirm how the Android version decides which devices to trust before pairing devices, and keep each room's pairings to the devices in that room.

**Autonomy & actions**
- Coordinated join means one device's join brings the others into the meeting. Expect touch boards to join meetings without anyone touching them, and tell room users so.

**Change & support**
- On Windows, Microsoft says to enable the microphone on one device only, or participants hear echo and feedback. Expect the same planning to matter on Android and plan audio and camera roles per room.
- Android settings for this feature are not yet documented, so support staff have no published procedure until Microsoft updates Learn.

## Cost and licensing

**Licence.** The [Microsoft Teams Rooms licenses](https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing) page lists Coordinated meeting under Teams Rooms Pro, with no tick for Teams Rooms Basic, and says that if a feature isn't available for a licence it can't be used on Teams Rooms devices assigned that licence. The same page counts a Teams Rooms on Android device and touch console as a Teams Rooms system. The page does not distinguish platforms for this row.

**Room limits on Basic.** A Teams Rooms Basic licence can license a single certified Teams Rooms system in a room, and an organisation can assign up to 25 Basic licences. Logging into more than one Teams Rooms system in a room with the same resource account needs Teams Rooms Pro.

**Meter.** Microsoft documents no meter for this feature.

**Indirect costs.** Admin time to plan device roles and pair accounts in each room, and possibly a Pro licence for each paired device on Basic today.

## Scope

- **Devices:** Teams Rooms on Android devices and Android-based touch boards, per the roadmap item. Whether Android devices can pair with Teams Rooms on Windows or Surface Hub is not stated.
- **Licences:** Teams Rooms Pro, per the licences page. The licences page lists Teams Rooms Pro for Commercial, Education, Non-Profit, GCC, GCC-High and DoD segments; Teams Rooms Basic is not listed for the government segments.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, per the roadmap record.
- **Platform:** Android.
- **Rollout:** In development, targeted for January CY2027 as General Availability.
- **Prerequisites:** on Windows, each device needs its own Teams Rooms resource account. Android prerequisites are not yet documented.

## Governance guidance

### Before rollout
- List the rooms where a Teams Rooms on Android system sits beside an Android touch board, and decide which device should carry the microphone, camera and whiteboard in each.
- Check the licence on each of those devices' resource accounts in the Microsoft 365 admin center and plan Teams Rooms Pro for any on Teams Rooms Basic.
- Confirm each device has its own Teams Rooms resource account, as Microsoft requires on Windows.

### At rollout
- Watch the Teams Rooms release notes and the Pro Management Portal settings page for the Android coordinated meetings settings before pairing devices.
- Pair one pilot room first and test that joining on the main device brings in the touch board without echo.
- Tell room users that the touch board joins meetings on its own once paired.

### After rollout
- Review support tickets for echo or feedback in paired rooms and correct microphone roles.
- Re-check licences when devices are added to a room, since a Basic licence covers one system per room.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a Teams Rooms on Android device takes part in coordinated meetings, and with which devices</strong><br><small class="controls__note">Learn documents this setting for Teams Rooms on Windows only at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which Teams Rooms resource accounts hold a Teams Rooms Pro licence, which coordinated meetings needs</strong><br><small>User</small><br><small class="controls__note">Coordinated meeting is listed under Teams Rooms Pro, not Basic. Needs at least License Administrator or User Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting or API for coordinated meetings on Teams Rooms on Android at the time of writing (December 2026). The Android tab of the Pro Management Portal settings reference says its full settings list is coming soon. For Teams Rooms on Windows, coordinated meetings are set per device, on the device or in the Pro Management Portal, as described in [Set up coordinated meetings between multiple Microsoft Teams Rooms](https://learn.microsoft.com/microsoftteams/rooms/coordinated-meetings); those steps cover Windows devices, not Android. Assigning licences in the Microsoft 365 admin center needs at least the License Administrator or User Administrator role.

## Open questions

- Where will Android coordinated meetings be configured: on the device, in Teams admin center configuration profiles, in the Pro Management Portal, or all three? Watch the Pro Management Portal settings reference.
- Will Teams Rooms on Android pair only with Android touch boards, or also with Teams Rooms on Windows and Surface Hub?
- Is the feature off until trusted device accounts are entered on each device, as on Windows, or on by default for already paired devices?
- Which Android touch boards and Teams Rooms on Android app versions support it? Watch the Teams Rooms release notes.

<!-- rationale
risk: Low. The change coordinates devices already in the same room and the same meeting; Microsoft describes no new data access, and on Windows each device lists the trusted accounts it accepts meeting join requests from.
cost: Low. The Teams Rooms licences page lists Coordinated meeting as a Teams Rooms Pro feature, not a Basic one, so Pro rooms pay nothing extra; rooms on Basic would need Pro. Otherwise the cost is admin time to plan and pair devices.
impact: Low. Only people in rooms where a Teams Rooms on Android device is paired with another device or touch board notice, plus the admins who set the pairing up.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters / behaviour: Android planning is the same as Windows, including determining which resource accounts trust each other. | Found: Searched: coordinated meetings Android configuration trusted accounts automatic join; Teams Rooms Android coordinated meetings admin settings configuration profiles PowerShell Microsoft Graph API trusted accounts. Opened coordinated-meetings, device-settings-available and pro-portal-settings. | Fix: Replace 'The planning work is the same as on Windows: which device carries the microphone and camera, which device shows the whiteboard, and which resource accounts trust each other.' with 'Use the Windows planning guidance as a starting point for device roles, and confirm Android's trust model before pairing devices.'
- [unsupported, major] Why it matters; Risk assessment: Autonomy & actions; Governance guidance: At rollout / behaviour: On Android, joining on the main device automatically brings the paired touch board into the meeting without separate interaction. | Found: Searched: coordinated meetings Android configuration trusted accounts automatic join; Teams Rooms Android coordinated meetings default enabled prerequisites Windows Surface Hub pairing. Read roadmap record; opened coordinated-meetings and teams-devices-feature-comparison. | Fix: In Why it matters, replace the automatic-join explanation with 'The roadmap plans coordinated join and leave for Android room devices and touch boards.' In Autonomy & actions, replace the bullet with 'Confirm how coordinated join works on Android before telling users whether a touch board joins automatically.' In At rollout, change the pilot bullet to 'Pair one pilot room first and test coordinated join and audio behaviour.' Replace the user-notification bullet with 'Tell room users how joining works after confirming it in the pilot.'
- [unsupported, blocker] Open questions: third question / default: On Windows, coordinated meetings are off until trusted device accounts are entered. | Found: Searched: Teams Rooms Windows coordinated meetings disabled off by default trusted accounts enable default. Opened coordinated-meetings and device-settings-available. Setup requires turning Coordinated Meeting on and entering trusted accounts; neither states this claimed default. | Fix: Replace the third question with 'What is the default state of coordinated meetings on Android, and what configuration is required before paired devices can use it?'
-->
