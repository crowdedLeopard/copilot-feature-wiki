---
title: "Microsoft Teams Rooms on Windows: wireless screen sharing with Miracast on touch boards"
slug: "microsoft-teams-miracast-support-for-teams-rooms-on-windows-devices"
roadmapId: 506748
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams Rooms on Windows all-in-one touch boards with a Teams Rooms Pro licence can receive wireless projection from Windows PCs over Miracast. It is disabled by default; administrators turn it on per room and choose the PIN rule."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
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
  notes: "Included with the Teams Rooms Pro licence: the Miracast page asks administrators to license the device with a Teams Rooms Pro license. No separate charge or meter for Miracast is published."
audiences: ["m365-admin","service-owner","security"]
tags: ["teams-rooms","pro-management-portal","screen-sharing","teams"]
sources:
  - title: "Microsoft 365 Roadmap 506748"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=506748"
    kind: "roadmap"
  - title: "Miracast for Microsoft Teams Rooms"
    url: "https://learn.microsoft.com/microsoftteams/rooms/miracast"
    kind: "learn"
  - title: "Settings available for remote management in Teams Rooms Pro management portal"
    url: "https://learn.microsoft.com/microsoftteams/rooms/device-settings-available"
    kind: "learn"
  - title: "Managing settings for Teams devices"
    url: "https://learn.microsoft.com/microsoftteams/rooms/pro-portal-settings"
    kind: "learn"
  - title: "Microsoft Teams Rooms licenses"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing"
    kind: "learn"
  - title: "Teams Rooms (Windows and Android) home screen and admin controls"
    url: "https://learn.microsoft.com/microsoftteams/rooms/mtr-home-refresh"
    kind: "learn"
  - title: "Manage a Microsoft Teams Rooms console settings remotely with an XML configuration file"
    url: "https://learn.microsoft.com/microsoftteams/rooms/xml-config-file"
    kind: "learn"
  - title: "teamworkDeviceConfiguration resource type"
    url: "https://learn.microsoft.com/graph/api/resources/teamworkdeviceconfiguration?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["microsoft-teams-multiple-screen-shares-in-teams-rooms-on-windows","screen-sharing","microsoft-teams-standard-and-basic-licensed-teams-rooms-on-windows-in-the-pro-management-p"]
controls:
  - governs: "Whether a Teams Rooms on Windows touch board accepts Miracast projection"
    scope: "other"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Rooms > room > Settings > Device > Miracast"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/miracast"
    api: null
    note: "Per device. Disabled by default; takes effect after a device restart. Requires a Teams Rooms Pro licence and an all-in-one touch board."
  - governs: "Whether a PIN must be entered before a personal device can cast (Always on, First time only, Off)"
    scope: "other"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Rooms > room > Settings > Device > Connection PIN requirement"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/miracast"
    api: null
    note: "Microsoft recommends Always on to avoid accidental shares."
  - governs: "Whether cast or HDMI content is shared automatically to remote meeting participants"
    scope: "other"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Rooms > room > Settings > Meetings > Automatic Screen sharing"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/device-settings-available"
    api:
      kind: "other"
      call: "SkypeSettings.xml: <AutoScreenShare>false</AutoScreenShare>"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/xml-config-file"
    note: "Disabled by default; applies to Miracast as well as HDMI ingest, per the Miracast page. The XML file is applied at device startup; Microsoft recommends the Pro Management portal instead of XML."
  - governs: "Miracast and PIN settings applied to many rooms at once"
    scope: "other"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Settings > Device Settings > Jobs"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/pro-portal-settings"
    api: null
    note: "Devices, settings and schedule (now or nightly maintenance window) are chosen in the job."
confidence: "high"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-05-11T23:15:11"
changes:
  - date: "2026-12-11"
    note: "New briefing: Miracast wireless sharing on Teams Rooms on Windows touch boards, with the Pro Management portal settings for Miracast, the PIN rule and automatic sharing."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 64 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-11"
    note: "Corrected: the Automatic screen sharing row now gives the SkypeSettings.xml AutoScreenShare element; the Graph beta deprecation is dated November 2025; removed the beacon-name checklist step."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 65 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 65 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 69 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 69
  confirmed: 68
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "e56f8ec6cadfb364bfd80b75d9d16876"
---

## What's changing

Teams Rooms on Windows touch boards can now receive a wireless screen projection from a Windows PC over Miracast, alongside Teams Cast and HDMI ingest. People in the room project with the Windows built-in Cast feature (Win + K). Microsoft's [Miracast for Microsoft Teams Rooms](https://learn.microsoft.com/microsoftteams/rooms/miracast) page says Miracast is disabled by default and is turned on per room in the Teams Rooms Pro Management portal. Changes take effect after the device restarts, after which the room is discoverable for Miracast projection.

Miracast content is treated like HDMI ingest: it shows on the front-of-room display and can be shared to remote participants in a Teams meeting. If **Automatic screen sharing** is on for the room, a Miracast projection is shared into the meeting automatically. A **Connection PIN requirement** decides whether the room displays a PIN to authorise the personal device: always, the first time a device connects, or never. The room acts as the receiver and supports two modes: over the network, where sender and room must be on the same network, and peer-to-peer, where the wireless adapters talk directly and the two can be on separate networks.

The roadmap item lists the feature as Rolling out for General Availability, with a target of May CY2026, in the Worldwide (Standard Multi-Tenant) cloud. The roadmap describes it as for "Teams Rooms on Windows devices including touch boards", while the Learn page requires an all-in-one touch board and says Teams Rooms devices with a console are not yet supported. Miracast isn't available for Teams Rooms on Android.

## Why it matters

Miracast adds a cable-free input to the room that works from a Windows PC that supports Miracast, which cuts reliance on HDMI cables and on the Teams app for sharing. Because it is disabled by default and set per room, nothing changes in a tenant until an administrator enables it in the Pro Management portal.

The decision that matters is the PIN rule. With **Connection PIN requirement** set to Off, Microsoft's scenario table says no PIN is displayed and content from a personal device is cast straight onto the front-of-room display, and into the meeting as well if Automatic screen sharing is on. In peer-to-peer mode the sending PC need not be on the room's network. Microsoft's own advice is to set the PIN requirement to Always on to avoid accidental shares; expect to need a reason to choose anything else.

## Risk assessment

**Data exposure**
- Miracast content is treated like HDMI ingest, so whatever a person casts is visible in the room and can be shared to remote meeting participants. With **Automatic screen sharing** on, it goes into the meeting without a further step; with it off, the person must share from the share tray. Set this per room in the Pro Management portal (controls table).
- On the device itself, turning off Automatic screen sharing under Settings > Meetings stops automatic sharing into a meeting but, as Microsoft notes, does not stop automatic sharing onto the front-of-room display.

**Security & identity**
- The Connection PIN requirement is the gate Microsoft describes for which personal device may project. Set to Off, no PIN is shown and content is cast on connection; set to First time only, a device authorised once is not asked again. Microsoft recommends Always on.
- Peer-to-peer mode lets the sender and the room sit on entirely separated networks, so plan on the PIN rule, not network separation, to decide which PCs can cast to a Miracast-enabled room.

**Autonomy & actions**
- No change: Miracast projects what the person casting chooses to share. The automatic step Microsoft describes is sharing into the meeting when Automatic screen sharing is on.

**Change & support**
- Settings changes take effect after a device restart. **Apply Now** restarts the device as soon as possible, which can interrupt a meeting; **Schedule Later** applies the change in the nightly maintenance window.
- Microsoft supports Miracast on all-in-one touch boards; rooms with a console are not yet supported and Miracast isn't available for Teams Rooms on Android, so expect questions from users of other rooms.
- The beacon name people see when casting comes from the device's *Computer description* field; unclear names will lead people to cast to the wrong room.

## Cost and licensing

**Licence.** The [Miracast page](https://learn.microsoft.com/microsoftteams/rooms/miracast) lists "License the device with a Teams Rooms Pro license" as a requirement. The [Teams Rooms licences page](https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing) says that if a feature isn't available for a licence, it can't be used on Teams Rooms devices assigned that licence, so rooms on Teams Rooms Basic (which Microsoft provides at no additional cost) would need Teams Rooms Pro to use Miracast. Licence type per device is shown in the **License Type** column of the Pro Management portal's Rooms and Inventory views.

**Meter.** The Miracast page publishes no separate charge or meter for Miracast.

**Indirect costs.** Admin time to set the PIN rule and Automatic screen sharing per room or by settings job, a device restart per change, and user workstations that support Miracast, which the page lists as a requirement.

## Scope

- **Devices:** Teams Rooms on Windows all-in-one touch boards licensed with Teams Rooms Pro. Teams Rooms devices with a console are not yet supported, and Miracast isn't available for Teams Rooms on Android.
- **Users:** people in the room with a Windows PC that supports Miracast, using the built-in Cast feature (Win + K).
- **Who configures it:** administrators with the role-based access control permissions for Rooms Management in the Teams Rooms Pro Management portal. Settings management is available only for signed-in devices.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** Teams and Surface Devices, per the roadmap record.
- **Rollout:** status Rolling out, General Availability, target May CY2026. Each room is discoverable for Miracast only after the setting is applied and the device restarts.

## Governance guidance

### Before rollout
- Check the **License Type** column in the Pro Management portal's Rooms or Inventory view to find which touch-board rooms hold Teams Rooms Pro.
- Decide the **Connection PIN requirement** for each class of room; Microsoft recommends Always on to avoid accidental shares.
- Decide whether **Automatic screen sharing** should be on in rooms that will accept Miracast, since it sends cast content into meetings without a further step.
- Confirm with the desktop team that staff PCs support Miracast, and whether they share a network with the rooms, which decides between over-the-network and peer-to-peer projection.

### At rollout
- Turn on **Miracast** and set the PIN requirement under Rooms > room > Settings > Device in the Pro Management portal, or for many rooms with a job under Settings > Device Settings > Jobs.
- Schedule the change for the nightly maintenance window rather than Apply Now, because the setting takes effect after a device restart.
- Tell room users that Miracast works on touch boards only, and which rooms have it.

### After rollout
- Review **Settings Job History** under the room's Activity tab to confirm each job completed and see who submitted it.
- Re-check Automatic screen sharing and the PIN requirement in rooms where content reached a meeting unintentionally.
- Recheck the Miracast page for console-based Teams Rooms on Windows support before promising Miracast in those rooms.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a Teams Rooms on Windows touch board accepts Miracast projection</strong><br><small class="controls__note">Per device. Disabled by default; takes effect after a device restart. Requires a Teams Rooms Pro licence and an all-in-one touch board.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Rooms › room › Settings › Device › Miracast <a href="https://learn.microsoft.com/microsoftteams/rooms/miracast" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a PIN must be entered before a personal device can cast (Always on, First time only, Off)</strong><br><small class="controls__note">Microsoft recommends Always on to avoid accidental shares.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Rooms › room › Settings › Device › Connection PIN requirement <a href="https://learn.microsoft.com/microsoftteams/rooms/miracast" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether cast or HDMI content is shared automatically to remote meeting participants</strong><br><small class="controls__note">Disabled by default; applies to Miracast as well as HDMI ingest, per the Miracast page. The XML file is applied at device startup; Microsoft recommends the Pro Management portal instead of XML.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Rooms › room › Settings › Meetings › Automatic Screen sharing <a href="https://learn.microsoft.com/microsoftteams/rooms/device-settings-available" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>SkypeSettings.xml: &lt;AutoScreenShare&gt;false&lt;/AutoScreenShare&gt;</code> <a href="https://learn.microsoft.com/microsoftteams/rooms/xml-config-file" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Miracast and PIN settings applied to many rooms at once</strong><br><small class="controls__note">Devices, settings and schedule (now or nightly maintenance window) are chosen in the job.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Settings › Device Settings › Jobs <a href="https://learn.microsoft.com/microsoftteams/rooms/pro-portal-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- **Roles.** Changing device settings in the Pro Management portal needs the role-based access control permissions for Rooms Management, and works only for signed-in devices.
- **How the controls interact.** The PIN requirement decides whether a personal device must be authorised before its content reaches the front-of-room display; Automatic screen sharing decides whether it then goes into the meeting. Microsoft's scenario table on the Miracast page gives the outcome of each combination.
- **Automation.** Microsoft Learn documents no PowerShell cmdlet or Microsoft Graph operation that sets Miracast, the PIN requirement or Automatic screen sharing at the time of writing (December 2026). Microsoft no longer publishes new settings for the SkypeSettings.xml file and directs administrators to the Pro Management portal. The Graph `teamworkDeviceConfiguration` beta resource offers only a read operation and is documented as deprecated and unsupported after November 2025.
- **Beacon name.** The Miracast page gives a registry command to change the *Computer description* value the beacon shows: `Set-ItemProperty -Path "HKLM:\SYSTEM\CurrentControlSet\Services\LanmanServer\Parameters" -Name "srvcomment" -Value "<name>"`.

## Open questions

- When will Teams Rooms on Windows devices with a console be supported, given that the roadmap item says "including touch boards"? Watch the Miracast for Microsoft Teams Rooms page.
- Will Microsoft add Miracast and the Connection PIN requirement to the settings listed for remote management and bulk templates in the Pro Management portal, or to a scriptable interface?
- Is a Miracast session (which device projected, and when) recorded anywhere an administrator can review, such as the room's activity history or device logs?
- Can a sending PC be restricted to organisation-managed devices beyond the PIN rule? Watch the Miracast page and Message center.

<!-- rationale
risk: Low. Miracast is disabled by default on Teams Rooms devices, so nothing is exposed until an administrator turns it on; the Connection PIN requirement and Automatic screen sharing then decide who can project and whether content reaches remote participants.
cost: Low. Miracast needs a Teams Rooms Pro licence on the device. Rooms already on Pro need only admin time and a device restart; rooms licensed with Teams Rooms Basic would need Pro to use it.
impact: Low. Only people using rooms where an administrator has enabled Miracast notice it, and only on all-in-one touch boards; rooms with a console are not yet supported.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance: Before rollout and After rollout; Governance controls / consistency: Every control the governance checklist tells readers to check has a controls-table row. | Found: Check the License Type column ... Review Settings Job History ... The table contains only Miracast, Connection PIN requirement, Automatic Screen sharing and bulk settings jobs. | Fix: Remove the checklist bullets beginning 'Check the License Type column' and 'Review Settings Job History': neither licensing inventory nor settings-job history has a controls-table row. Do not add rows as part of this correction.
-->
