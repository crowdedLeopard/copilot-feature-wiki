---
title: "Microsoft Teams Rooms on Windows: switch another multi-camera room's view from the console (GCC High and DoD)"
slug: "microsoft-teams-camera-view-switching-in-multi-camera-teams-rooms-on-windows"
roadmapId: 555855
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "In GCC High and DoD, people in a Teams Rooms on Windows meeting can cycle another room's camera feeds from the console or a touch board when that room sends multiple cameras. Teams Rooms Pro is needed; the sending room's admin turns on multiple camera view."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["GCC High","DoD"]
platforms: ["Desktop","Teams and Surface Devices"]
targetDate: "June CY2026"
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
tags: ["teams-rooms","pro-management-portal","multiple-camera-view","licensing","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 555855"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=555855"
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
  - title: "Which room resource accounts hold Teams Rooms Pro, which both rooms need (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which room resource accounts hold Teams Rooms Pro, which both rooms need (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["microsoft-teams-local-ptz-for-microsoft-teams-rooms-on-windows","microsoft-teams-intelliframe-people-labels-in-teams-rooms-on-windows","microsoft-teams-enhanced-intelliframe-with-ai-data-channel-for-intelligent-cameras"]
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
  - governs: "Which room resource accounts hold Teams Rooms Pro, which both rooms need"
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
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-07-21T22:37:32"
changes:
  - date: "2026-12-10"
    note: "New briefing for the GCC High and DoD roadmap item: Pro licensing, sending-room settings, and no documented switch for the receiving room."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 63 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-10"
    note: "Corrected: Microsoft says switching changes only the viewer's own view, so that open question is removed; noted that the release notes list multiple camera views in webinars and structured meetings."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 64 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 73 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-12"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 73
  confirmed: 71
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "3c1edf6fd2b512dc6a4062090299f9ee"
---

## What's changing

People in a Teams Rooms on Windows meeting can now change which camera feed they see from another Teams Rooms on Windows that sends several cameras. Microsoft's multiple camera view page says that when a remote participant joins from another Teams Rooms system, they can switch the other room's camera view using the participant panel on the console or directly on the video tile on touch boards. On the console, room users find the multi-camera room in the participant panel and select **Switch camera view** from its menu; each selection cycles to the next camera feed, looping through all configured cameras.

The option only has something to switch when the other room has **Multiple camera view** turned on. That room needs a Teams Rooms Pro licence, Teams Rooms on Windows 5.2 or later and up to four Teams certified single-stream USB cameras; multi-stream intelligent cameras are not supported. The multiple camera view setup page limits support to scheduled and Meet Now Teams meetings, excluding peer-to-peer calls and Teams Events. However, the [Teams Rooms release notes](https://learn.microsoft.com/microsoftteams/rooms/rooms-release-note) say multiple camera views from Teams Rooms on Windows are now available in Teams webinar and structured meetings with "Manage what attendees see" enabled; the Microsoft pages disagree about event support. Remote participants on Teams desktop (Windows and Mac) use arrow controls on the room's tile to cycle feeds, which Microsoft says changes their own view only.

The roadmap item lists the feature as Launched for GCC High and DoD, General Availability, with a target of June CY2026, on Desktop and Teams and Surface Devices. Microsoft's Teams Rooms release notes list **Multi-camera view switching** in Teams Rooms on Windows app version 5.5.129.0 (1/28/2026). Microsoft lists the same feature for Worldwide and GCC under roadmap item 503104 (Launched, January CY2026, Desktop); this page covers the GCC High and DoD item.

## Why it matters

For rooms that already send multiple cameras, this makes those rooms more useful in room-to-room meetings: a boardroom can pick the camera angle it wants from a classroom or multi-purpose room without asking anyone there. It adds nothing new for a room to send. The choice of what a room exposes remains with whoever turns on Multiple Camera views and maps its cameras.

If nobody acts, rooms on Teams Rooms Pro that meet a multi-camera room get the **Switch camera view** option on the console, and each user chooses whether to use it. Microsoft documents no admin setting for the switching itself at the time of writing (December 2026). The decisions that matter sit with the sending room: whether to turn on multiple camera view, in what order to map the cameras, and whether to give up IntelliFrame and local pan, tilt and zoom (PTZ) controls to do so.

## Risk assessment

**Data exposure**
- No new data: the switching room can only cycle through feeds the other room already sends to remote participants. Multiple Camera views is disabled by default, so a room sends several feeds only after an admin turns it on (row 1 or 2 of the table).
- Wider angles can show more of a room, such as whiteboards or seating at the back. In-room users can see this: when multiple camera views are enabled, the front-of-room preview and camera settings dialog show all camera streams being sent.

**Security & identity**
- Nothing new to report: the feature is a menu option on the room console inside a meeting the room has already joined.

**Autonomy & actions**
- A person in one room can change which feed their room displays from another room. Microsoft says remote participants change their own view only, without affecting what others see.

**Change & support**
- Turning on Multiple camera view disables the IntelliFrame toggle, and local PTZ controls are not available while it is active, so rooms that rely on either lose them.
- Microsoft warns that older Teams Rooms models might not have capacity to process multiple videos, leading to video freeze or missing streams.

## Cost and licensing

The feature is part of Microsoft Teams Rooms Pro. The Teams Rooms release notes mark **Multi-camera view switching** with the icon that means a feature is available only with a Teams Rooms Pro license, and the multiple camera view page lists a resource account with an assigned Teams Rooms Pro license as a prerequisite for the sending room. The Teams Rooms licensing page lists **Multi-camera support** under Pro and not Basic, and says a feature not available for a licence can't be used on devices assigned that licence. The same page lists GCC-High and DoD in Teams Rooms Pro segment availability.

Indirect costs are Pro licences for any room still on Basic, extra certified cameras, and compute that meets Microsoft's recommendation (Intel Core i5 or above; 9th Generation for two or three cameras, 12th Generation for four).

## Scope

- **Clouds:** GCC High and DoD, as the roadmap record lists them. Worldwide and GCC are covered by roadmap item 503104.
- **Platforms:** Desktop and Teams and Surface Devices, as the record lists them; Microsoft's page describes the console participant panel and the video tile on touch boards.
- **Rooms:** Teams Rooms on Windows on both ends; the sending room needs Teams Rooms Pro, version 5.2 or later and up to four certified single-stream USB cameras.
- **Meetings:** the multiple camera view setup page limits support to scheduled and Meet Now Teams meetings, excluding peer-to-peer calls and Teams Events. However, the Teams Rooms release notes say multiple camera views from Teams Rooms on Windows are now available in Teams webinar and structured meetings with "Manage what attendees see" enabled; the Microsoft pages disagree about event support.
- **Configuration roles:** Pro Management portal settings need role-based access control permissions for Rooms Management.
- **Not in these clouds:** Remote Access in the Pro Management portal, one of the two setup routes on the multiple camera view page, is not available in GCC, GCC-High or DoD tenants.

## Governance guidance

### Before rollout
- Check which Teams Rooms resource accounts hold Teams Rooms Pro (Microsoft 365 admin center > Billing > Licenses), since both rooms need it.
- Choose which large rooms should send multiple camera feeds, and confirm they have certified single-stream USB cameras and the recommended CPU.
- Agree with room owners that turning on Multiple camera view disables IntelliFrame and local PTZ in that room.
### At rollout
- Turn on **Multiple Camera views** per room in the Teams Rooms Pro Management portal or in the device's admin settings; Microsoft documents it as unavailable for bulk changes.
- Map the cameras in the order users should cycle through them, using **Video Camera 2** and **Add Camera**, and check **Preview**.
- Add **Switch camera view** to the quick guide for rooms that meet multi-camera rooms.
### After rollout
- Check **Settings Job History** on each room's **Activity** tab in the portal for failed setting changes.
- Watch multi-camera rooms on older hardware for video freeze or missing streams, and reduce the camera count if they appear.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a room sends multiple camera feeds that other rooms can switch between</strong><br><small class="controls__note">Disabled by default. Individual setting changes only, not bulk. Needs Rooms Management permissions and a signed-in device.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Rooms › room › Settings › Peripherals › Multiple Camera views <a href="https://learn.microsoft.com/microsoftteams/rooms/device-settings-available" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a room sends multiple camera feeds, set at the device, and the camera order</strong><br><small class="controls__note">Turning it on disables the IntelliFrame toggle; further cameras are added with Video Camera 2 and Add Camera.</small></td><td data-label="Admin UI"><strong>Teams Rooms on Windows device admin settings</strong><br>Settings › Peripherals › Multiple camera view <a href="https://learn.microsoft.com/microsoftteams/rooms/multicamera-view" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which room resource accounts hold Teams Rooms Pro, which both rooms need</strong><br><small>User</small><br><small class="controls__note">Assign the Microsoft Teams Rooms Pro SKU to the room's resource account.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether in-room users can use Switch camera view on another room's feeds</strong><br><small class="controls__note">No setting documented on the receiving room at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The controls sit on the sending room. Microsoft documents no setting that stops a receiving room from using **Switch camera view**, so the way to keep a room's other angles from being cycled is to leave Multiple Camera views off in that room. The portal setting is available only for individual setting changes, needs a signed-in device, and requires Rooms Management permissions in the portal's role-based access control. In GCC High and DoD, set it in the portal or on the device, because Remote Access is not available in those tenants. Microsoft has stopped publishing new SkypeSettings.xml settings, and the XML reference lists no multiple camera element.

## Open questions

- Will Microsoft add an admin setting to stop other rooms cycling a room's feeds, separate from turning off Multiple Camera views? Watch Message center and the Pro Management portal settings list.
- Which Teams Rooms on Windows app version brings the feature to GCC High and DoD rooms? Watch the Government Channel release notes.
- Does switching work when the multi-camera room is in another organisation or another Teams cloud? Watch the multiple camera view page.

<!-- rationale
risk: Low. Room users can only cycle between camera feeds that the other room already sends, and the Multiple Camera views setting that makes a room send them is disabled by default.
cost: Low. The feature is marked as Teams Rooms Pro only, and multiple camera view needs Pro on the sending room; the new cost is Pro licences for rooms that lack one, extra cameras and setup time.
impact: Low. Only people in Teams Rooms on Windows that meet with another Windows room sending multiple camera feeds see the new Switch camera view option.
-->

<!-- verifier-findings (2026-12-12, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: cost; Cost and licensing; rationale: cost / consistency: The low cost rating represents indirect costs only while the briefing identifies new Pro licenses and extra cameras as costs. | Found: cost: "low"; "Indirect costs are Pro licences for any room still on Basic, extra certified cameras"; "the new cost is Pro licences for rooms that lack one, extra cameras and setup time." | Fix: Set cost to "medium". Replace "Indirect costs are" with "Potential direct costs are". Replace the cost rationale with "Medium. Switching is included in Teams Rooms Pro, but rooms still on Basic need Pro licences; extra cameras and suitable compute can add direct costs, alongside setup time."
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: Every monitoring control that the checklist tells readers to check appears in the controls table. | Found: After rollout: "Check Settings Job History on each room's Activity tab in the portal for failed setting changes." The table covers sending-room configuration, camera order, Pro licensing and receiving-room switching, but not settings-job history. | Fix: The After rollout checklist step "Check Settings Job History on each room's Activity tab in the portal for failed setting changes" has no corresponding controls-table row.
-->
