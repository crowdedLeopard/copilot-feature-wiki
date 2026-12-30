---
title: "Microsoft Teams Rooms on Windows: switch another multi-camera room's view from the console (Worldwide and GCC)"
slug: "microsoft-teams-camera-view-switching-in-multi-camera-teams-rooms-on-windows-503104"
roadmapId: 503104
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "In Worldwide and GCC, people in a Teams Rooms on Windows meeting can cycle another room's camera feeds from the console or a touch board when that room sends multiple cameras. Teams Rooms Pro is needed; the sending room's admin turns on multiple camera view."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Desktop"]
targetDate: "January CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Included with Microsoft Teams Rooms Pro: the Teams Rooms release notes mark multi-camera view switching as available only with a Teams Rooms Pro license, and multiple camera view on the sending room requires a resource account with Teams Rooms Pro."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams-rooms","pro-management-portal","multiple-camera-view","intelliframe","licensing","gcc"]
sources:
  - title: "Microsoft 365 Roadmap 503104"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=503104"
    kind: "roadmap"
  - title: "Configuring multiple camera view in Microsoft Teams Rooms on Windows"
    url: "https://learn.microsoft.com/microsoftteams/rooms/multicamera-view"
    kind: "learn"
  - title: "Release notes for Microsoft Teams Rooms"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-release-note"
    kind: "learn"
  - title: "Microsoft Teams Rooms licenses"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing"
    kind: "learn"
  - title: "Camera controls in Teams Rooms"
    url: "https://learn.microsoft.com/microsoftteams/rooms/camera-controls"
    kind: "learn"
  - title: "Managing settings for Teams devices"
    url: "https://learn.microsoft.com/microsoftteams/rooms/pro-portal-settings"
    kind: "learn"
  - title: "Microsoft Teams Rooms Pro Management Portal"
    url: "https://learn.microsoft.com/microsoftteams/rooms/managed-meeting-rooms-portal"
    kind: "learn"
  - title: "Set up Remote Access in Microsoft Teams Rooms Pro Management portal"
    url: "https://learn.microsoft.com/microsoftteams/rooms/remotely-access-teams-rooms"
    kind: "learn"
  - title: "Manage a Microsoft Teams Rooms console settings remotely with an XML configuration file"
    url: "https://learn.microsoft.com/microsoftteams/rooms/xml-config-file"
    kind: "learn"
  - title: "teamworkCameraConfiguration resource type"
    url: "https://learn.microsoft.com/graph/api/resources/teamworkcameraconfiguration?view=graph-rest-beta"
    kind: "learn"
  - title: "Whether a room sends multiple camera feeds that other rooms can switch between (Teams Rooms Pro Management portal)"
    url: "https://learn.microsoft.com/microsoftteams/rooms/device-settings-available"
    kind: "learn"
  - title: "Which room resource accounts hold Teams Rooms Pro, which the feature needs (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which room resource accounts hold Teams Rooms Pro, which the feature needs (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["microsoft-teams-camera-view-switching-in-multi-camera-teams-rooms-on-windows","microsoft-teams-local-ptz-for-microsoft-teams-rooms-on-windows","microsoft-teams-intelliframe-people-labels-in-teams-rooms-on-windows","microsoft-teams-enhanced-intelliframe-with-ai-data-channel-for-intelligent-cameras"]
controls:
  - governs: "Whether a room sends multiple camera feeds that other rooms can switch between"
    scope: "other"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Rooms > room > Settings > Peripherals > Multiple Camera views"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/device-settings-available"
    api: null
    note: "Disabled by default. Individual setting changes only, not bulk. Needs Rooms Management permissions and a signed-in device."
  - governs: "Whether a room sends multiple camera feeds, set at the device, and the camera order"
    scope: "other"
    ui:
      surface: "Teams Rooms on Windows device admin settings"
      path: "Settings > Peripherals > Multiple camera view"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/multicamera-view"
    api: null
    note: "Turning it on disables the IntelliFrame toggle; further cameras are added with Video Camera 2 and Add Camera."
  - governs: "Which room resource accounts hold Teams Rooms Pro, which the feature needs"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Assign the Microsoft Teams Rooms Pro SKU to the room's resource account."
  - governs: "Whether in-room users can use Switch camera view on another room's feeds"
    scope: "other"
    ui: null
    api: null
    note: "No setting documented on the receiving room at the time of writing (December 2026)."
confidence: "high"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-04-10T21:45:06"
changes:
  - date: "2026-12-11"
    note: "New briefing for the Worldwide and GCC roadmap item: Pro licensing, sending-room settings, and no documented switch for the receiving room."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 61 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 62 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 60 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 70 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 70
  confirmed: 70
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "7fd29f30eb84e1ebc4826a687ca0e7f7"
---

## What's changing

People in a Teams Rooms on Windows meeting can change which camera feed they see from another Teams Rooms on Windows that sends several cameras. Microsoft's [multiple camera view page](https://learn.microsoft.com/microsoftteams/rooms/multicamera-view) says that when a remote participant joins from another Teams Rooms system, they can switch the other room's camera view using the participant panel on the console or directly on the video tile for touch boards. On the console, room users find the multi-camera room in the participant panel and select **Switch camera view** from its menu; each selection cycles to the next camera feed, looping through all configured cameras.

The option only has something to switch when the other room has **Multiple camera view** turned on. That room needs a Teams Rooms Pro licence, Teams Rooms on Windows 5.2 or later and up to four Teams certified single-stream USB cameras; multi-stream intelligent cameras are not supported. The setup page limits multiple camera view to scheduled and Meet Now Teams meetings, excluding peer-to-peer calls and Teams Events. The [Teams Rooms release notes](https://learn.microsoft.com/microsoftteams/rooms/rooms-release-note), however, say multiple camera views from Teams Rooms on Windows are now available in Teams webinar and structured meetings with "Manage what attendees see" enabled, so the two Microsoft pages disagree about event support.

The roadmap item lists the feature as Launched for Worldwide (Standard Multi-Tenant) and GCC, General Availability, with a target of January CY2026, on Desktop. The Teams Rooms release notes list **Multi-camera view switching** in Teams Rooms on Windows app version 5.5.129.0 (1/28/2026). Microsoft lists the same feature for GCC High and DoD under roadmap item 555855 (Launched, June CY2026, Desktop and Teams and Surface Devices); this page covers the Worldwide and GCC item.

## Why it matters

For rooms that already send multiple cameras, this makes room-to-room meetings more useful: a boardroom can pick the camera angle it wants from a classroom or multi-purpose room without asking anyone there. It gives no room anything new to send. What a room exposes is still decided by whoever turns on Multiple Camera views there and maps its cameras.

If nobody acts, Pro-licensed rooms on a current app version that meet a multi-camera room get the **Switch camera view** option, and each user chooses whether to use it. Microsoft Learn documents no admin setting for the switching itself at the time of writing (December 2026). The decisions that matter sit with the sending room: whether to turn on multiple camera view, in what order to map the cameras, and whether to give up IntelliFrame and local pan, tilt and zoom (PTZ) controls to do so.

## Risk assessment

**Data exposure**
- No new data: the switching room can only cycle through feeds the other room already sends to remote participants. Multiple Camera views is disabled by default, so a room sends several feeds only after an admin turns it on (rows 1 and 2 of the table).
- Wider angles can show more of a room, such as whiteboards or seating at the back. In-room users can see this: when multiple camera views are enabled, the front-of-room preview and the camera settings dialog show all camera streams being sent.

**Security & identity**
- No change: the feature is a menu option on the room console inside a meeting the room has already joined.

**Autonomy & actions**
- A person in one room changes which feed their room displays from another room. Microsoft says remote participants switch camera angles for their own view only, without affecting what others see.

**Change & support**
- Turning on Multiple camera view disables the IntelliFrame toggle, and local PTZ controls are not available while it is active, so rooms that rely on either lose them.
- Microsoft warns that older Teams Rooms models might not have capacity to process multiple simultaneous videos, leading to video freeze or missing streams.

## Cost and licensing

The feature is part of Microsoft Teams Rooms Pro. The [Teams Rooms release notes](https://learn.microsoft.com/microsoftteams/rooms/rooms-release-note) mark **Multi-camera view switching** with the icon that means a feature is available only with a Teams Rooms Pro license, and the [multiple camera view page](https://learn.microsoft.com/microsoftteams/rooms/multicamera-view) lists a resource account with an assigned Teams Rooms Pro license as a prerequisite for the sending room. The [Teams Rooms licensing page](https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing) lists **Multi-camera support** under Pro and not Basic, says a feature not available for a licence can't be used on devices assigned that licence, and lists GCC among Teams Rooms Pro's segments.

Indirect costs are Pro licences for any room still on Basic, extra certified cameras, and compute that meets Microsoft's recommendation for the sending room (a minimum Intel 9th Generation CPU for two or three cameras, 12th Generation for four).

## Scope

- **Clouds:** Worldwide (Standard Multi-Tenant) and GCC, as the roadmap record lists them. GCC High and DoD are covered by roadmap item 555855.
- **Platforms:** Desktop, as the record lists it; Microsoft's page describes the console participant panel and the video tile on touch boards.
- **Rooms:** Teams Rooms on Windows on both ends; the sending room needs Teams Rooms Pro, version 5.2 or later and up to four certified single-stream USB cameras.
- **Meetings:** scheduled and Meet Now Teams meetings, per the setup page; the release notes add webinars and structured meetings with "Manage what attendees see" enabled (see What's changing).
- **Configuration roles:** Pro Management portal settings need role-based access control permissions for Rooms Management, and apply only to signed-in devices.
- **GCC note:** the Pro Management portal is available in GCC, but its Remote Access feature, one of the two setup routes on the multiple camera view page, is not available in GCC tenants.

## Governance guidance

### Before rollout
- Check which Teams Rooms resource accounts hold Teams Rooms Pro (Microsoft 365 admin center > Billing > Licenses), since the switching feature and the sending room's multiple camera view are both marked Pro.
- Choose which large rooms should send multiple camera feeds, and confirm they have certified single-stream USB cameras and the recommended CPU.
- Agree with room owners that turning on Multiple camera view disables IntelliFrame and local PTZ in that room.
### At rollout
- Turn on **Multiple Camera views** room by room in the Teams Rooms Pro Management portal or in the device's admin settings; the portal documents it as unavailable for bulk changes.
- Map the cameras in the order users should cycle through them, using **Video Camera 2** and **Add Camera** on the device, and check **Preview**.
- Add **Switch camera view** to the quick guide for rooms that meet multi-camera rooms.
### After rollout
- Watch multi-camera rooms on older hardware for video freeze or missing streams, and reduce the camera count if they appear.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a room sends multiple camera feeds that other rooms can switch between</strong><br><small class="controls__note">Disabled by default. Individual setting changes only, not bulk. Needs Rooms Management permissions and a signed-in device.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Rooms › room › Settings › Peripherals › Multiple Camera views <a href="https://learn.microsoft.com/microsoftteams/rooms/device-settings-available" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a room sends multiple camera feeds, set at the device, and the camera order</strong><br><small class="controls__note">Turning it on disables the IntelliFrame toggle; further cameras are added with Video Camera 2 and Add Camera.</small></td><td data-label="Admin UI"><strong>Teams Rooms on Windows device admin settings</strong><br>Settings › Peripherals › Multiple camera view <a href="https://learn.microsoft.com/microsoftteams/rooms/multicamera-view" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which room resource accounts hold Teams Rooms Pro, which the feature needs</strong><br><small>User</small><br><small class="controls__note">Assign the Microsoft Teams Rooms Pro SKU to the room's resource account.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether in-room users can use Switch camera view on another room's feeds</strong><br><small class="controls__note">No setting documented on the receiving room at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The controls sit on the sending room. Microsoft Learn documents no setting that stops a receiving room from using **Switch camera view** at the time of writing (December 2026), so the way to keep a room's other angles from being cycled is to leave Multiple Camera views off in that room. The portal setting is available for individual setting changes only, applies to signed-in devices, and requires Rooms Management permissions in the portal's role-based access control. In GCC, use the portal's Settings tab or the device itself, because Remote Access is not available in GCC tenants. Microsoft no longer publishes new SkypeSettings.xml settings, and the Microsoft Graph camera configuration resource for Teams Rooms devices has no multiple camera property.

## Open questions

- Will Microsoft add an admin setting to stop other rooms cycling a room's feeds, separate from turning off Multiple Camera views? Watch Message center and the Pro Management portal settings list.
- Does the switching room itself need Teams Rooms Pro, or only the room that sends multiple cameras? Watch the Teams Rooms licensing page's feature comparison.
- Is multiple camera view supported in webinars and structured meetings, as the release notes say, or excluded from Teams Events, as the setup page says? Watch the multiple camera view page.
- Does switching work when the multi-camera room is in another organisation or another Teams cloud? Watch the multiple camera view page.

<!-- rationale
risk: Low. Room users can only cycle between camera feeds the other room already sends, and the Multiple Camera views setting that makes a room send them is disabled by default.
cost: Low. Microsoft marks the feature as Teams Rooms Pro only, and multiple camera view needs Pro on the sending room; the new cost is Pro licences for rooms that lack one, extra cameras and setup time.
impact: Low. Only people in a Teams Rooms on Windows meeting with another Windows room that sends multiple camera feeds see the new Switch camera view option.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Scope: Clouds / record: Roadmap item 555855 describes the same camera-view switching feature for the other government clouds. | Found: "id": 555855; "title": "Microsoft Teams: Camera view switching in multi-camera Teams Rooms on Windows"; "clouds": ["GCC High", "DoD"] | Fix: Add https://www.microsoft.com/microsoft-365/roadmap?id=555855 to sources with title 'Microsoft 365 Roadmap 555855' and kind 'roadmap' to support the statements about that item's feature, clouds, status, target and platforms.
-->
