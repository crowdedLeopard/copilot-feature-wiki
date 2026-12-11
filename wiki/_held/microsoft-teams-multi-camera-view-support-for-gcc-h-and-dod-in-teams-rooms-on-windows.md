---
title: "Microsoft Teams Rooms on Windows: multiple camera view for GCC High and DoD"
slug: "microsoft-teams-multi-camera-view-support-for-gcc-h-and-dod-in-teams-rooms-on-windows"
roadmapId: 560049
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "GCC High and DoD rooms on Teams Rooms on Windows can send up to four camera feeds that remote participants switch between. It needs Teams Rooms Pro and stays off until an admin turns on Multiple camera view for each room."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["GCC High","DoD"]
platforms: ["Teams and Surface Devices"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Included with Microsoft Teams Rooms Pro: the Teams Rooms licences page lists Multi-camera support under Pro and not Basic, and the feature page requires a resource account with a Teams Rooms Pro license."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams-rooms","multiple-camera-view","pro-management-portal","licensing","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 560049"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=560049"
    kind: "roadmap"
  - title: "Multiple camera view in Teams Rooms"
    url: "https://learn.microsoft.com/microsoftteams/rooms/multicamera-view"
    kind: "learn"
  - title: "Microsoft Teams Rooms licenses"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing"
    kind: "learn"
  - title: "Device settings available for remote management"
    url: "https://learn.microsoft.com/microsoftteams/rooms/device-settings-available"
    kind: "learn"
  - title: "Managing settings for Teams devices"
    url: "https://learn.microsoft.com/microsoftteams/rooms/pro-portal-settings"
    kind: "learn"
  - title: "Camera controls in Teams Rooms"
    url: "https://learn.microsoft.com/microsoftteams/rooms/camera-controls"
    kind: "learn"
  - title: "Microsoft Teams Rooms Pro Management Portal"
    url: "https://learn.microsoft.com/microsoftteams/rooms/managed-meeting-rooms-portal"
    kind: "learn"
  - title: "Manage a Microsoft Teams Rooms console settings remotely with an XML configuration file"
    url: "https://learn.microsoft.com/microsoftteams/rooms/xml-config-file"
    kind: "learn"
  - title: "teamworkCameraConfiguration resource type"
    url: "https://learn.microsoft.com/graph/api/resources/teamworkcameraconfiguration?view=graph-rest-beta"
    kind: "learn"
  - title: "Which room resource accounts hold Microsoft Teams Rooms Pro, which the feature requires (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which room resource accounts hold Microsoft Teams Rooms Pro, which the feature requires (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["microsoft-teams-camera-view-switching-in-multi-camera-teams-rooms-on-windows","microsoft-teams-local-ptz-for-microsoft-teams-rooms-on-windows","microsoft-teams-intelliframe-people-labels-in-teams-rooms-on-windows","microsoft-teams-enhanced-intelliframe-with-ai-data-channel-for-intelligent-cameras"]
controls:
  - governs: "Whether a room sends multiple camera feeds to the meeting"
    scope: "other"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Rooms > device > Settings > Peripherals > Multiple Camera views"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/device-settings-available"
    api: null
    note: "Disabled by default. Individual setting changes only, not bulk. Needs Rooms Management permissions and a signed-in device."
  - governs: "Whether a room sends multiple camera feeds, set on the device, and the camera order"
    scope: "other"
    ui:
      surface: "Teams Rooms on Windows device admin settings"
      path: "Settings > Peripherals > Multiple camera view"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/multicamera-view"
    api: null
    note: "Enabling it disables the IntelliFrame toggle; further cameras are added with Video Camera 2 and Add Camera."
  - governs: "Which room resource accounts hold Microsoft Teams Rooms Pro, which the feature requires"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Assign the Teams Rooms Pro SKU to the room's resource account. Requires at least License or User Administrator."
  - governs: "Whether remote participants or other rooms can view and switch a room's multiple camera feeds"
    scope: "other"
    ui: null
    api: null
    note: "No receiving-side setting documented at the time of writing (December 2026); the sending room's toggle decides."
confidence: "high"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-06-01T23:15:29"
changes:
  - date: "2026-12-11"
    note: "New briefing: multiple camera view for GCC High and DoD Teams Rooms on Windows, with Pro licensing, per-room settings and hardware limits."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 65 statements contradicted, 4 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-11"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 65
  confirmed: 60
  unconfirmed: 4
  contradicted: 1
  attempts: 1
  hash: "aba9eb1ef524ac3d672faae1caba8b30"
---

## What's changing

Multiple camera view lets a Teams Rooms on Windows system send up to four single stream camera feeds into a Teams meeting, and the roadmap item brings it to GCC High and DoD tenants. Microsoft's page says it is meant to capture in-room participants in large and complex spaces such as multi-purpose rooms and classrooms.

Remote participants on Teams desktop (Windows and Mac) see the room as one composite tile with up to four feeds, and use the arrows on the tile to show all cameras or one; changing their own view does not affect what others see. When content is shared, the tile shows one feed at a time. From another Teams Rooms on Windows system, people in that room select **Switch camera view** from the multi-camera room's menu on the console, which cycles the other room to its next camera. The page states it works in scheduled and Meet Now Teams meetings only, not in peer-to-peer calls or Teams Events.

Nothing changes on arrival: the page says the feature requires admins to enable the **Multiple camera view** toggle and map the cameras in order, and the Teams Rooms Pro Management portal lists the setting as disabled by default.

The roadmap item is **Launched** (General Availability) with a target of May CY2026, for GCC High and DoD, on Teams and Surface Devices.

## Why it matters

For government tenants with large rooms, this is a way to show remote attendees more of the room without moving people to fit one camera. It is a per-room project, not a tenant switch: each room needs a Pro-licensed resource account, supported cameras plugged in correctly, enough compute, and an admin to enable and order the feeds.

If nobody acts, rooms keep sending a single camera feed. Expect the support questions to come after rollout: in a room with multiple camera view on, IntelliFrame is switched off and local pan, tilt and zoom is unavailable, and multiple camera view is not supported in Teams Events or peer-to-peer calls.

## Risk assessment

**Data exposure**
- Up to four cameras show more of a room than one, and each remote participant can pick any feed for their own view. Expect people, whiteboards and screens outside the old single frame to be visible; agree camera placement with room owners before enabling the toggle.

**Security & identity**
- No change to identity: the only account requirement the feature page names is a Teams Rooms resource account with a Teams Rooms Pro license. Changing the setting remotely needs Rooms Management permissions in the Teams Rooms Pro Management portal.

**Autonomy & actions**
- No autonomous behaviour. People choose views; from another Teams Rooms on Windows console, **Switch camera view** cycles the multi-camera room's feed for that viewing room.

**Change & support**
- Turning on **Multiple camera view** disables the **IntelliFrame** toggle, and local PTZ controls are not available while it is active, so rooms that rely on either change behaviour.
- Microsoft warns that older Teams Rooms models might not process multiple videos, causing video freeze or missing streams, and recommends a direct USB port per camera.

## Cost and licensing

**Licence.** The feature needs a Teams Rooms resource account with an assigned Microsoft Teams Rooms Pro license ([Multiple camera view in Teams Rooms](https://learn.microsoft.com/microsoftteams/rooms/multicamera-view)). The [Teams Rooms licences page](https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing) lists **Multi-camera support** under Teams Rooms Pro and not Teams Rooms Basic, and states that a feature not available for a licence can't be used on devices assigned that licence. The same page lists Teams Rooms Pro segment availability as including GCC-High and DoD.

**Meter.** The feature and licensing pages publish no meter for multiple camera view.

**Indirect costs.** Up to four Teams certified single stream USB cameras per room, and possibly newer compute: Microsoft recommends a minimum Intel 9th Generation CPU for two or three cameras and Intel 12th Generation for four, with cameras that support MJPEG. Allow admin time to configure each room, since the portal setting cannot be applied in bulk.

## Scope

- **Clouds:** GCC High and DoD, as the roadmap record lists them.
- **Platform:** Teams Rooms on Windows version 5.2 or later sends the feeds. Remote participants see them on Teams desktop (Windows and Mac) and Teams Rooms on Windows.
- **Hardware:** a maximum of four Teams certified single stream USB cameras; multi-stream intelligent cameras aren't supported in a multiple camera configuration.
- **Meetings:** scheduled and Meet Now Teams meetings only; not peer-to-peer calls or Teams Events.
- **Licence:** Teams Rooms Pro on the room's resource account.
- **Roles:** Rooms Management permissions in the Teams Rooms Pro Management portal to change the setting remotely; at least License or User Administrator to assign the licence. The Pro Management portal is available in the GCC-High and DoD clouds.

## Governance guidance

### Before rollout
- Check which candidate rooms' resource accounts hold Microsoft Teams Rooms Pro, and assign it where they do not (Microsoft 365 admin center > Billing > Licenses).
- Confirm each candidate room runs Teams Rooms on Windows 5.2 or later and meets Microsoft's compute recommendation for the number of cameras.
- Replace any multi-stream intelligent camera in those rooms with up to four Teams certified single stream USB cameras, each on its own USB port.
- Decide per room between IntelliFrame and multiple camera view, since enabling one disables the other's toggle.

### At rollout
- Turn on **Multiple Camera views** for each room in the Teams Rooms Pro Management portal, choosing **Schedule Later** to apply in the nightly maintenance window rather than restart the device during meetings.
- Set the camera order on the device (**Video Camera 2**, **Add Camera**, **Preview**), on site or through Remote Access from the Pro Management portal.
- Tell room users that local pan, tilt and zoom is unavailable while multiple camera view is on, and that it does not apply to Teams Events.

### After rollout
- Check **Settings Job History** on the device's **Activity** tab to confirm each change completed.
- Watch for video freeze or missing streams on older compute and move cameras off shared USB hubs if they appear.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a room sends multiple camera feeds to the meeting</strong><br><small class="controls__note">Disabled by default. Individual setting changes only, not bulk. Needs Rooms Management permissions and a signed-in device.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Rooms › device › Settings › Peripherals › Multiple Camera views <a href="https://learn.microsoft.com/microsoftteams/rooms/device-settings-available" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a room sends multiple camera feeds, set on the device, and the camera order</strong><br><small class="controls__note">Enabling it disables the IntelliFrame toggle; further cameras are added with Video Camera 2 and Add Camera.</small></td><td data-label="Admin UI"><strong>Teams Rooms on Windows device admin settings</strong><br>Settings › Peripherals › Multiple camera view <a href="https://learn.microsoft.com/microsoftteams/rooms/multicamera-view" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which room resource accounts hold Microsoft Teams Rooms Pro, which the feature requires</strong><br><small>User</small><br><small class="controls__note">Assign the Teams Rooms Pro SKU to the room's resource account. Requires at least License or User Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether remote participants or other rooms can view and switch a room's multiple camera feeds</strong><br><small class="controls__note">No receiving-side setting documented at the time of writing (December 2026); the sending room's toggle decides.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The setting is per device. The Pro Management portal offers it for individual setting changes only, not bulk changes, and applies settings only to signed-in devices; changes made on the device sync back to the portal. Remote changes need Rooms Management permissions under the portal's role-based access control. Microsoft Learn documents no XML configuration element and no Microsoft Graph property for multiple camera view at the time of writing (December 2026); the Graph camera configuration resource covers the content camera and the list of connected cameras. Microsoft Learn documents no setting on the receiving side at the time of writing; the feature page describes only the sending room's toggle.

## Open questions

- Does the minimum Teams Rooms on Windows version of 5.2 on the Learn page also apply to GCC High and DoD builds, or do government clouds need a later release? Watch the Teams Rooms release notes.
- Will Microsoft document an XML configuration element or a settings template for **Multiple Camera views**, so it can be deployed to many rooms at once? Watch the device settings page.
- How do participants on Teams web, mobile or Teams Rooms on Android see a multi-camera room, given the page names only Teams desktop and Teams Rooms on Windows?
- Will a meeting or device policy let admins control multiple camera view on the receiving side? Watch Message center and the feature page.

<!-- rationale
risk: Low. Multiple camera view is disabled by default and an admin turns it on room by room; it changes how a room's own video reaches people in the meeting, with no new data source or identity.
cost: Low. The feature comes with Microsoft Teams Rooms Pro, so rooms already on Pro need no further licence for it; rooms on Teams Rooms Basic need Pro, and extra certified cameras are a hardware cost.
impact: Low. Only rooms an admin configures send multiple feeds; remote participants in those meetings notice a composite room tile they can cycle through.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Governance guidance: Before rollout / behaviour: Enabling IntelliFrame also disables the Multiple camera view toggle. | Found: Searched: "IntelliFrame" "multiple camera view" "enabling" "disables". Read rooms/multicamera-view, rooms/camera-controls and Cloud IntelliFrame search excerpts; they do not document this reverse toggle interaction. | Fix: Replace 'Decide per room between IntelliFrame and multiple camera view, since enabling one disables the other's toggle.' with 'Decide per room whether to enable multiple camera view, since doing so disables the IntelliFrame toggle.'
- [unsupported, major] Risk assessment: Security & identity; rationale: risk / behaviour: Multiple camera view makes no change to identity. | Found: Searched: "multiple camera view" "identity" "account"; "multiple camera view" "data source" identity autonomy. Read rooms/multicamera-view and camera-controls. They state the resource-account prerequisite, not that identity is unchanged. | Fix: Remove 'No change to identity:' from Risk assessment, retaining the narrower sentence about the account requirement named by the feature page. Remove 'or identity' from the risk rationale.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Multiple camera view has no autonomous behaviour. | Found: Searched: "multiple camera view" "autonomous"; "multiple camera view" "data source" identity autonomy. Read rooms/multicamera-view and camera-controls. They document manual view selection, not a categorical absence of autonomous behaviour. | Fix: Remove 'No autonomous behaviour.' Retain the supported description beginning 'People choose views'.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Why it matters; Scope; Governance guidance / availability: Multiple camera view is not supported in Teams Events. | Found: Multiple camera view isn't supported in peer-to-peer (P2P) calls or Teams Events; it's available in scheduled and Meet Now Teams meetings only. | Fix: Replace the categorical Teams Events exclusion with: 'The feature page excludes Teams Events, but the Teams Rooms on Windows 5.4.210.0 release notes document multiple camera views in webinars and structured meetings with "Manage what attendees see" enabled; the pages disagree.' Cite https://learn.microsoft.com/microsoftteams/rooms/rooms-release-note alongside the feature page, and qualify the repeated Events exclusions consistently. | Source: https://learn.microsoft.com/microsoftteams/rooms/multicamera-view
- [supported, minor] controls[2].ui; Governance controls table; Governance guidance: Before rollout / admin-path: Room-account licence assignment uses Microsoft 365 admin center > Billing > Licenses > product > Assign licenses. | Found: In the admin center, go to the Billing > Licenses page. 2. Select a product. 3. On the product details page, select Assign licenses. | Fix: Keep controls[2].ui unchanged. Extend the shortened route in Governance guidance's first Before rollout bullet to 'Microsoft 365 admin center > Billing > Licenses > product > Assign licenses', matching the complete route already in the table. | Source: https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users
- [unsupported, minor] rationale: risk / behaviour: Multiple camera view introduces no new data source. | Found: Searched: "multiple camera view" "data source" identity autonomy. Read rooms/multicamera-view and camera-controls. These describe connected-camera feeds but do not state that no new data source is introduced. | Fix: Remove 'with no new data source or identity' from the risk rationale, leaving 'it changes how a room's own video reaches people in the meeting'. This also resolves the rationale's unsupported identity assurance.
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: Every control the governance checklist asks readers to check appears in the controls table. | Found: Check Settings Job History on the device's Activity tab to confirm each change completed. The table covers sending-room configuration, camera order, licence assignment and receiving-side controls, but not settings-job monitoring. | Fix: The After rollout step 'Check Settings Job History on the device's Activity tab to confirm each change completed' has no corresponding controls-table row. Remove this checklist step; no additional control row is requested.
-->
