---
title: "Microsoft Teams: shared display mode and BYOD peripheral detection in DoD and Worldwide"
slug: "microsoft-teams-teams-shared-display-mode-and-peripheral-detection-available-for-dod-envir"
roadmapId: 567465
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams desktop can put a view-only meeting stage on the room screen in bring-your-own-device rooms, and the Teams client reports room peripherals to the Pro Management portal. Admins should decide on peripheral data collection."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","DoD"]
platforms: ["Desktop","Mac"]
targetDate: "August CY2026"
previewDate: null
risk: "medium"
cost: "medium"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "add-on"
  notes: "Pro Management portal access needs at least one Pro, Premium or Teams Shared Device licence. BYOD usage analytics can be enabled by a Shared Space or Shared Space - Single Space licence assigned to the room; a Shared Space licensed device in the room already grants them. No licence specific to shared display mode is published."
audiences: ["m365-admin","service-owner","security","end-user"]
tags: ["teams","teams-rooms","pro-management-portal","byod-rooms","telemetry","privacy","teams-shared-space","powershell","dod"]
sources:
  - title: "Microsoft 365 Roadmap 567465"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=567465"
    kind: "roadmap"
  - title: "Bring Your Own Device Rooms in Teams Pro Management portal"
    url: "https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device"
    kind: "learn"
  - title: "Release notes for Government Channel releases"
    url: "https://learn.microsoft.com/officeupdates/governmentchannel"
    kind: "learn"
  - title: "Setting up Bookable Desks in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/rooms/bookable-desks"
    kind: "learn"
  - title: "Microsoft Teams Shared Space licensing"
    url: "https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/teams-shared-device-license"
    kind: "learn"
  - title: "Microsoft Teams Rooms Pro Management Portal"
    url: "https://learn.microsoft.com/microsoftteams/rooms/managed-meeting-rooms-portal"
    kind: "learn"
  - title: "Accessing the Pro Management portal"
    url: "https://learn.microsoft.com/microsoftteams/rooms/enrolling-mtrp-managed-service"
    kind: "learn"
videos: []
related: ["microsoft-teams-teams-shared-display-mode-and-peripheral-detection-available-for-gcc-h-and","microsoft-teams-additional-health-signals-available-for-teams-rooms-on-android-on-pro-mana"]
controls:
  - governs: "Whether the Teams client sends peripheral data for BYOD discovery and automatic room experiences"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsBYODAndDesksPolicy -Identity <policy name> -DeviceDataCollection Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device"
    note: "Disabling also stops automatic activation of BYOD end-user experiences for those users. The Bookable Desks page says the policy is off by default in government clouds."
  - governs: "Which users, groups or the whole tenant a BYOD and desks policy applies to"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Grant-CSTeamsBYODAndDesksPolicy -PolicyName <policy name> -Identity <user>"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/bookable-desks"
    note: "The page also shows -Group and -Global forms of the same cmdlet."
  - governs: "Whether peripheral data is ingested into the Pro Management portal"
    scope: "tenant"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Settings > General > BYOD Rooms and Desk management"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device"
    api: null
    note: "Enabled by default. Turning it off hides BYOD and desk reports and inventory."
  - governs: "Who can manage all rooms and features in the Pro Management portal"
    scope: "tenant"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Settings > Roles > Teams Rooms Pro Manager > Assignments > Add"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/enrolling-mtrp-managed-service"
    api: null
    note: "The assignment applies to all rooms and room groups."
  - governs: "Admin switch for shared display mode itself"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft documents only the peripheral data collection setting as affecting automatic activation."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-08-11T22:53:53"
changes:
  - date: "2026-11-29"
    note: "New briefing: shared display mode and BYOD peripheral detection for DoD and Worldwide, with the data collection and portal controls."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 74 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected the default state to on and the action to act-now, the room licence for BYOD usage analytics (Shared Space, Single Space or a licensed device in the room), the default-collection wording, and removed an inventory checklist step."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 87 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-11-29"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 87
  confirmed: 85
  unconfirmed: 1
  contradicted: 1
  attempts: 2
  hash: "994ff7880a44e9d7d1c0d0ef3693e37f"
---

## What's changing

Two bring-your-own-device (BYOD) room features are listed for DoD tenants, and the roadmap record also lists the Worldwide cloud. Microsoft's Pro Management documentation defines a BYOD room as any room without a Microsoft Teams Rooms system or Surface Hub, where people connect their own computer to the room's screen and peripherals.

**Shared display mode.** Microsoft's Government Channel release notes, in an entry for DoD customers, describe it as giving users "the ability to extend their Teams meeting via a pop-out view-only version of the stage onto the TV screen in BYOD meeting rooms", so the host's own desktop stays for their viewing only. The BYOD rooms page says users who plug in peripherals associated with a room have BYOD end-user experiences activated automatically.

**Peripheral detection.** The Teams client discovers room peripherals for the Teams Rooms Pro Management portal: "When a user enters the prejoin screen of a meeting, any connected displays and USB audio/video peripherals are scanned and transmitted to the cloud." A personal device filter holds each peripheral back until at least five unique users in the organisation have used it. The portal can then associate peripherals with room accounts, automatically or by hand, and report usage, quality and peripheral status (offline or moved) per room.

The roadmap item lists the change as Launched, General Availability, with a target of August CY2026, for Desktop and Mac. Shared display mode is therefore on by default wherever peripherals are associated with a room and the Teams client sends peripheral data: the BYOD rooms page says the solution requires peripheral data sent from users to automatically activate BYOD end-user experiences, and links those experiences to Microsoft's shared display mode support article.

## Why it matters

This sends device data from users' own PCs to a cloud portal. Client collection and portal ingestion are separate controls with different documented defaults: the Bookable Desks page says the TeamsBYODAndDesks collection policy is off by default in government clouds, while the BYOD rooms page says portal ingestion is enabled by default. DoD tenants should check the effective policy and the portal ingestion setting separately; for Worldwide tenants the client policy's default is not stated.

The two halves are linked. The BYOD rooms page warns that the solution needs peripheral data sent from users to activate BYOD end-user experiences automatically, so turning collection off for a group also stops the automatic room experience for that group. Expect help-desk questions from users whose meeting stage appears on the room screen when they plug in.

## Risk assessment

**Data exposure**
- The Teams client sends signals that make up a peripheral ID (product ID, vendor ID and serial number) with usage, quality and status information. Microsoft states that no personally identifiable data is collected. Control: `DeviceDataCollection` in the Teams BYOD and desks policy, per user or group.
- Shared display mode puts a view-only copy of the meeting stage on the room screen; whatever is on the stage is visible to everyone in the room.

**Security & identity**
- Users holding the Teams Rooms Pro Manager role, or the Entra roles that grant portal access, have access to all rooms and features in the portal, including the BYOD inventory. Control: role assignments under Settings > Roles in the portal.

**Autonomy & actions**
- Auto association links peripherals to rooms without an admin once enough unique users' signals agree (minimum five). It can be turned off in the portal's settings, and the threshold raised.

**Change & support**
- Peripherals without unique serial numbers cannot be managed in the portal and may cause errors or overcounted usage; Microsoft advises checking with the manufacturer.

## Cost and licensing

- **Portal access**: the [BYOD rooms page](https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device) says "To have access to the portal, you'll need at least one pro, premium, or Teams Shared Device (TSD) license."
- **Usage reports**: the same page says a Teams Shared Device licence is required to unlock the BYOD room usage report, and only rooms with Teams Shared Devices or Pro licences appear in it. The Shared Space licensing page says associating a Teams Shared Space or Teams Shared Space – Single Space licence to a BYOD room account enables usage analytics, and that a Shared Space licensed device in the room, such as a Teams panel, already grants them, with no additional Single Space licence required.
- **Licence name and price**: the [Shared Space licensing page](https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/teams-shared-device-license) says the licence was called Microsoft Teams Shared Devices before April 2026, and that "a single $8 Shared Space license can be used to enable 4 bookable desks or bring your own device (BYOD) rooms" through three additional $0 Single Space licences. The page says the Single Space licence is only available for purchase with a Microsoft Customer Agreement (MCA) billing account. The Shared Space licence is available to DoD tenants.
- **Shared display mode**: Microsoft Learn names no licence specific to shared display mode at the time of writing (November 2026).
- **Indirect cost**: admin time to review peripheral associations and decide on data collection.

## Scope

- **Clouds**: Worldwide (Standard Multi-Tenant) and DoD, as the roadmap record lists them.
- **Platforms**: Desktop and Mac (record).
- **Rooms**: auto association works only for rooms that have a room account, are bookable in Exchange and visible in the global address list, with audio, video, display or dock peripherals that have unique serial numbers. A BYOD room hidden in the global address list does not appear in the portal's rooms view and cannot be managed there.
- **Portal**: the [Pro Management portal page](https://learn.microsoft.com/microsoftteams/rooms/managed-meeting-rooms-portal) says DoD admins reach it at devices.dod.teams.microsoft.us, and that the mmrdodiot.azure-devices.us endpoint should be reachable from the customer network. The BYOD rooms page gives portal.rooms.microsoft.com.
- **Roles**: the [access page](https://learn.microsoft.com/microsoftteams/rooms/enrolling-mtrp-managed-service) lists Global Administrator, Teams Administrator, Teams Devices Administrator and Global Reader, plus direct role assignment in the portal; Teams Administrators or Teams Devices Administrators assigned to an Administrative Unit cannot access the portal.

## Governance guidance

### Before rollout
- Check the effective `DeviceDataCollection` value in your Teams BYOD and desks policies, especially in DoD, where the Bookable Desks page says the policy is off by default in government clouds.
- Decide which users or groups should send peripheral data, and grant them a policy with `DeviceDataCollection` set accordingly.
- Review who holds the Teams Rooms Pro Manager role in the Pro Management portal.
- Confirm with peripheral manufacturers that room cameras, speakers and docks report unique serial numbers.

### At rollout
- Check the BYOD Rooms and Desk management setting in the portal and turn it off if peripheral data should not be ingested.
- Tell users in BYOD rooms that Teams may show the meeting stage on the room screen when they plug in.

### After rollout
- Decide which BYOD rooms need a Shared Space licence for usage reporting.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Teams client sends peripheral data for BYOD discovery and automatic room experiences</strong><br><small>User</small><br><small class="controls__note">Disabling also stops automatic activation of BYOD end-user experiences for those users. The Bookable Desks page says the policy is off by default in government clouds.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsBYODAndDesksPolicy -Identity &lt;policy name&gt; -DeviceDataCollection Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users, groups or the whole tenant a BYOD and desks policy applies to</strong><br><small>User</small><br><small class="controls__note">The page also shows -Group and -Global forms of the same cmdlet.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Grant-CSTeamsBYODAndDesksPolicy -PolicyName &lt;policy name&gt; -Identity &lt;user&gt;</code> <a href="https://learn.microsoft.com/microsoftteams/rooms/bookable-desks" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether peripheral data is ingested into the Pro Management portal</strong><br><small>Tenant</small><br><small class="controls__note">Enabled by default. Turning it off hides BYOD and desk reports and inventory.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Settings › General › BYOD Rooms and Desk management <a href="https://learn.microsoft.com/microsoftteams/rooms/bring-your-own-device" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can manage all rooms and features in the Pro Management portal</strong><br><small>Tenant</small><br><small class="controls__note">The assignment applies to all rooms and room groups.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Settings › Roles › Teams Rooms Pro Manager › Assignments › Add <a href="https://learn.microsoft.com/microsoftteams/rooms/enrolling-mtrp-managed-service" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Admin switch for shared display mode itself</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft documents only the peripheral data collection setting as affecting automatic activation.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

`DeviceDataCollection` is a per-user Teams policy setting; disabling it stops BYOD and desk information flowing to the service and stops automatic activation of BYOD end-user experiences for those users. The BYOD rooms page asks for a MicrosoftTeams module version greater than 6.5.0; the Bookable Desks page says 6.5.0 or higher. The portal's BYOD Rooms and Desk management setting acts tenant-wide on ingestion: turning it off hides reports and inventory, though Microsoft says the devices continue to exist in the database. The portal also offers **Delete Device Data** for a specific user, an inventory management permission for custom roles, and a setting to turn off auto association or raise its threshold; the BYOD page names these without giving full paths.

## Open questions

- Is there an admin setting that turns off shared display mode itself, separate from peripheral data collection? Watch the BYOD rooms page on Microsoft Learn.
- In Worldwide tenants, is the TeamsBYODAndDesks collection policy on by default? Watch the Bookable Desks and BYOD rooms pages.
- Does shared display mode need any licence in the Teams desktop client?
- Can DoD users start shared display mode by hand when the collection policy is off? Watch Message center and the BYOD rooms page.

<!-- rationale
risk: Medium. The Teams client scans connected displays and USB audio and video peripherals when users reach a meeting's prejoin screen and sends that data to the cloud; per-user and tenant-wide settings govern it.
cost: Medium. Pro Management portal access needs at least one Pro, Premium or Teams Shared Device licence, and BYOD usage analytics can be enabled by a Shared Space or Shared Space - Single Space licence assigned to the room. No licence for shared display mode itself is published.
impact: Medium. People who join meetings from their own PC in BYOD rooms see the room-screen behaviour; room and device admins gain an inventory and reports.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] front matter: defaultState; What's changing / default: The combined DoD and Worldwide change has defaultState on, inferred from conditional automatic BYOD activation. | Found: Searched: Teams shared display mode admin disable policy licensing default enabled BYOD; TeamsBYODAndDesksPolicy default Enabled. Read BYOD rooms, Bookable Desks and meeting room mode support; found conditional activation, not a common rollout default. | Fix: Set defaultState to unknown. Replace the sentence beginning 'Shared display mode is therefore on by default' with 'Microsoft documents automatic BYOD activation when users connect room-associated peripherals and send peripheral data; it does not state a single default for this combined DoD and Worldwide change.' Keep the separate government collection and portal ingestion defaults.
- [contradicted, blocker] What's changing: Shared display mode / availability: The quoted Government Channel shared display mode entry is an entry for DoD customers. | Found: ## Teams Admin: March 14 ### GCCH Customers - New shared display mode for BYOD meeting rooms: The new shared display mode provides users the ability to extend their Teams meeting via a pop-out view-only version of the stage onto the TV screen in BYOD meeting rooms. | Fix: Replace 'in an entry for DoD customers' with 'in an entry for GCC High customers'. Keep DoD availability attributed to roadmap item 567465, which independently states it. | Source: https://learn.microsoft.com/officeupdates/governmentchannel
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Security & identity / role: The Entra roles that grant portal access have access to all rooms and features, including BYOD inventory. | Found: Users who are assigned to the above-mentioned Microsoft Entra built-in roles or to the Teams Rooms Pro Manager role ... will have access to all rooms and features within the Teams Rooms Pro management portal. | Fix: Narrow the sentence to 'Teams Rooms Pro Managers have full portal access; the listed Entra roles also grant portal access, with permissions varying by role.' Cite https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-rbac, whose matrix gives Global Reader inventory View but not Modify and no service-settings access, unlike the access page's broad wording. | Source: https://learn.microsoft.com/microsoftteams/rooms/enrolling-mtrp-managed-service
- [supported, minor] Scope: Portal / availability: The portal page says DoD admins can use devices.dod.teams.microsoft.us. | Found: Microsoft Teams Rooms Pro Management Portal is now available for DoD cloud environment customers. Admins can access it at https://devices.dod.teams.microsoft.us/. | Fix: Keep the portal URL and append 'The general Pro Management service page still lists supported clouds as excluding DoD.' Cite https://learn.microsoft.com/microsoftteams/rooms/rooms-pro-management for that conflicting 'All Microsoft clouds except DoD and Office 365 operated by 21Vianet' statement. | Source: https://learn.microsoft.com/microsoftteams/rooms/managed-meeting-rooms-portal
-->
