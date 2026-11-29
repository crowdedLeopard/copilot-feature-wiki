---
title: "Microsoft Teams Rooms on Android: reserve a free room on the spot from the console"
slug: "microsoft-teams-ad-hoc-room-reservation-from-teams-rooms-on-android-console"
roadmapId: 548652
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams Rooms on Android consoles in Pro-licensed rooms show a Reserve button to book a free room for immediate use. Admins switch it per device with Allow ad hoc room reservation; Microsoft does not state the default."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High"]
platforms: ["Android","Teams and Surface Devices"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "none"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Included with Microsoft Teams Rooms Pro: the Teams Rooms on Android release notes mark ad-hoc room reservation with the icon for features only available with the Teams Rooms Pro license, and the roadmap item says it is available in Teams Rooms Pro-licensed rooms."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams-rooms","teams","pro-management-portal","admin-controls","gcc","gcc-high"]
sources:
  - title: "Microsoft 365 Roadmap item 548652"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=548652"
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
  - title: "Transitioning Teams Android Device Management from Teams Admin Center to the Teams Rooms Pro Management Portal"
    url: "https://learn.microsoft.com/microsoftteams/rooms/aboutunifieddevicemanagement-pmp1"
    kind: "learn"
  - title: "Managing settings for Teams devices"
    url: "https://learn.microsoft.com/microsoftteams/rooms/pro-portal-settings"
    kind: "learn"
  - title: "Settings available for remote management in Teams Rooms Pro management portal"
    url: "https://learn.microsoft.com/microsoftteams/rooms/device-settings-available?tabs=AndroidSettings"
    kind: "learn"
  - title: "teamworkFeaturesConfiguration resource type"
    url: "https://learn.microsoft.com/graph/api/resources/teamworkfeaturesconfiguration?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["microsoft-teams-ad-hoc-room-reservation-from-teams-rooms-on-windows-console","microsoft-teams-one-stop-admin-portal-for-teams-devices-with-teams-rooms-pro-management","microsoft-teams-improved-device-settings-experience-on-teams-rooms-on-android"]
controls:
  - governs: "Whether the Reserve button for ad-hoc room reservation appears on a Teams Rooms on Android console"
    scope: "other"
    ui:
      surface: "Teams Rooms on Android device settings"
      path: "Teams Admin Settings > Meetings > Allow ad hoc room reservation"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/mtr-home-refresh"
    api: null
    note: "Set per device. The same page says the Teams admin center configuration profile can also set it, without giving a path; that route is being retired in favour of the Pro Management portal."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-08-12T22:47:48"
changes:
  - date: "2026-11-29"
    note: "New briefing: ad-hoc room reservation on Teams Rooms on Android consoles, its per-device setting, Teams Rooms Pro licensing and the move of Android settings management to the Pro Management portal."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 50 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 50
  confirmed: 47
  unconfirmed: 2
  contradicted: 1
  attempts: 1
  hash: "174dbfc1db71c8588ac7b632bb0fafd3"
---

## What's changing

Teams Rooms on Android consoles gain a **Reserve** button that lets people in a free meeting room book it for immediate use. Microsoft's page on the Teams Rooms home screen says the button "appears on the calendar when the room is available", and gives the aim as avoiding scheduling conflicts so that spontaneous meetings are not interrupted.

The feature is limited to rooms with a Teams Rooms Pro licence. Administrators control it on each device with the **Allow ad hoc room reservation** setting under **Teams Admin Settings** > **Meetings**, or through the Teams Rooms on Android configuration profile in the Teams admin center. Microsoft does not state whether the setting is on or off when a device receives the update.

The roadmap item is **Launched** for General Availability, with a target of April CY2026, on Worldwide, GCC and GCC High. The Teams Rooms release notes list it in Teams Rooms on Android app version 1449/1.0.96.2026087210 (April 2026), and note that there can be a delay before a released feature reaches a particular device make and model. The same capability exists on Teams Rooms on Windows; see [/features/microsoft-teams-ad-hoc-room-reservation-from-teams-rooms-on-windows-console/](/features/microsoft-teams-ad-hoc-room-reservation-from-teams-rooms-on-windows-console/).

## Why it matters

The change moves some room booking to the room itself. A walk-in group can hold a free room on the room calendar instead of risking being displaced by someone who books it from a desk a minute later. Facilities teams that use room calendars for utilisation figures will see these short-notice bookings alongside scheduled ones.

Microsoft has not stated what happens on arrival, so check a Pro-licensed console on the April 2026 app or later to see whether the button shows. The timing also matters for where the setting is managed: Microsoft is moving Teams Rooms on Android device management from the Teams admin center to the Teams Rooms Pro Management portal, so the configuration-profile route the feature page names is being retired.

## Risk assessment

**Data exposure**
- No new data reach is described: the button books the room the console belongs to. Who the booking shows as organiser, and what subject it carries on the room calendar, is not documented, so check on a test room before relying on the **Show meeting names** privacy setting.

**Security & identity**
- Microsoft does not describe which identity creates the reservation. Confirm it on a test room rather than assume it is the room's resource account.

**Autonomy & actions**
- Anyone at the console can place a booking on the room calendar while the room is free. The control is the per-device **Allow ad hoc room reservation** setting; how long a reservation lasts and whether the room mailbox's Exchange calendar processing settings apply to it are not documented for Teams Rooms on Android.

**Change & support**
- The release notes say the feature may reach some device makes and models later than others, so rooms with different hardware may behave differently for a while.
- The Teams admin center route for Teams Rooms on Android settings is being retired in favour of the Pro Management portal, which changes where support staff look for this setting.

## Cost and licensing

- **Licence:** the Teams Rooms on Android release notes state that features marked with the Pro icon "are only available with Teams Rooms Pro license", and ad-hoc room reservation carries that icon. The roadmap item says the same: "Available in Teams Rooms Pro-licensed rooms".
- **Rooms on Basic:** the Microsoft Teams Rooms licenses page states that a feature not available for a licence "can't be used on Teams Rooms devices that have been assigned that license". A room on Teams Rooms Basic would need a Teams Rooms Pro licence to get the button.
- **Meter:** Microsoft documents no meter or separate charge for this feature at the time of writing (November 2026).
- **Indirect cost:** admin time to decide the setting per room, to brief room users and facilities staff, and to move Teams Rooms on Android settings management to the Pro Management portal.

## Scope

- **Devices:** Teams Rooms on Android consoles signed in with a Teams Rooms Pro licensed account. The Pro Management portal's **Rooms** view shows each device's licence in its **License Type** column.
- **Version:** Teams Rooms on Android app 1449/1.0.96.2026087210 (April 2026) or later; availability on a given make and model can lag.
- **Clouds (roadmap record):** Worldwide, GCC and GCC High.
- **Platforms (roadmap record):** Android, Teams and Surface Devices.
- **Management surfaces:** on the device under **Teams Admin Settings** > **Meetings**, or the Teams admin center configuration profile. Microsoft's transition page says Teams admin center administration for Teams Rooms on Android in public clouds starts deprecating by mid-November and completes by end of November 2026; for GCC High it completes by 15 December, and for GCC by 30 January. The same page's FAQ gives October 2026 for the deprecation.
- **Not in this item:** Teams Rooms on Windows and Teams panels, which have their own reservation features and settings.

## Governance guidance

### Before rollout
- List the rooms that run Teams Rooms on Android under a Teams Rooms Pro licence, using the **License Type** column in the Pro Management portal **Rooms** view.
- Decide, room by room, whether walk-in booking suits it; rooms that a reception desk or a booking process allocates are the likeliest candidates to switch it off.
- Confirm that the consoles run app 1449/1.0.96.2026087210 or later, and ask the device maker if the update has not reached your model.

### At rollout
- Check one Pro-licensed console to see whether the **Reserve** button appears, since Microsoft does not state the default.
- Turn off **Allow ad hoc room reservation** under **Teams Admin Settings** > **Meetings** on each console where walk-in booking is not wanted.
- Tell room users and facilities staff that a free room can now be booked from its console.

### After rollout
- Book a test room from the console and check how the reservation appears on the room calendar: organiser, subject and end time.
- Confirm where the setting can be changed remotely once Teams admin center management of Teams Rooms on Android has been retired in your cloud.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Reserve button for ad-hoc room reservation appears on a Teams Rooms on Android console</strong><br><small class="controls__note">Set per device. The same page says the Teams admin center configuration profile can also set it, without giving a path; that route is being retired in favour of the Pro Management portal.</small></td><td data-label="Admin UI"><strong>Teams Rooms on Android device settings</strong><br>Teams Admin Settings › Meetings › Allow ad hoc room reservation <a href="https://learn.microsoft.com/microsoftteams/rooms/mtr-home-refresh" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The setting is per device. The feature page also says it can be set with the Teams Rooms on Android configuration profile in the Teams admin center, but gives no path, and Microsoft is retiring Teams admin center management of Teams Rooms on Android in favour of the Teams Rooms Pro Management portal. Existing Teams admin center configuration profiles can be imported there as settings templates (**Settings** > **Device settings** > **Templates (Preview)** > **Import Configuration Profiles**). The Pro Management portal's list of remotely managed settings for Teams Android devices does not include **Allow ad hoc room reservation** at the time of writing (November 2026). Access to the Pro Management portal requires a Microsoft Entra role such as Teams Administrator or Teams Device Administrator, or a Pro Management portal role; changing device settings there needs role-based access control permissions for Rooms Management. Microsoft Graph's Teams device configuration resource has no property for this setting at the time of writing.

## Open questions

- Is **Allow ad hoc room reservation** on or off when a Teams Rooms on Android console receives the April 2026 app? Watch the Teams Rooms home screen page on Microsoft Learn.
- After the Teams admin center retirement, where in the Pro Management portal is this setting changed for Teams Rooms on Android devices, and does an imported configuration profile carry it? Watch the transition page and Message center.
- How long does a console reservation last, and who appears as its organiser on the room calendar?
- Do the room mailbox's Exchange calendar processing settings apply to reservations made from the console?

<!-- rationale
risk: Low. The console books only the room it sits in, and a per-device setting, Allow ad hoc room reservation, turns the Reserve button off.
cost: None. The roadmap item and the Teams Rooms release notes place ad-hoc room reservation in Teams Rooms Pro, so rooms already on Pro get it; rooms on Teams Rooms Basic would need a Pro licence.
impact: Medium. People who use Pro-licensed Teams Rooms on Android rooms see a new Reserve button, and facilities teams see walk-in bookings on room calendars.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance controls: portal access roles / role: Portal-access guidance lists an appropriate Microsoft Entra role such as Teams Administrator or Teams Device Administrator, or a portal role, without an exception for Administrative Unit-scoped administrators. | Found: If an admin is scoped to an Administrative Unit in Entra ID, they won't be able to access the portal. In that case, have an administrator with full access create custom roles in the Pro Management Portal to delegate granular access. | Fix: Add after the access-role sentence: 'Administrators scoped to an Administrative Unit in Microsoft Entra ID cannot access the portal through that scope; an administrator with full access must create custom roles in the Pro Management portal to delegate granular access.' The qualification is at https://learn.microsoft.com/microsoftteams/rooms/aboutunifieddevicemanagement-pmp1. | Source: https://learn.microsoft.com/microsoftteams/rooms/aboutunifieddevicemanagement-pmp1
- [unsupported, blocker] Risk assessment: Autonomy & actions / role: Anyone at the console can place a room-calendar booking while the room is free. | Found: Searched: Teams Rooms on Android Reserve button anyone console user authentication sign in reservation. Opened mtr-home-refresh and rooms-release-note. They say users can book the meeting room but do not state that every person at the console is eligible without further conditions. | Fix: Replace 'Anyone at the console can place a booking on the room calendar while the room is free.' with 'Microsoft describes the feature as allowing room users to book the meeting room for immediate use when it is available.' This wording is supported by https://learn.microsoft.com/microsoftteams/rooms/mtr-home-refresh.
- [unsupported, major] Why it matters; rationale: impact / behaviour: Facilities teams will see console-created short-notice bookings alongside scheduled bookings on room calendars. | Found: Searched: "Teams Rooms on Android" "ad-hoc room reservation" organizer subject duration Exchange calendar processing. Opened mtr-home-refresh and rooms-release-note. They document room booking and the Reserve action but do not describe how these entries appear to facilities teams. | Fix: Replace 'Facilities teams that use room calendars for utilisation figures will see these short-notice bookings alongside scheduled ones.' with 'Facilities teams that use room calendars for utilisation figures should check how these short-notice reservations appear.' Replace 'and facilities teams see walk-in bookings on room calendars' in the impact rationale with 'and facilities teams should check how walk-in reservations appear'.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Scope: Not in this item / behaviour: Teams panels have separate room-reservation features and settings. | Found: Teams Panels supports the ability for users to reserve the room by scanning a QR code on the home screen. ... you can turn it off on the device by going to Settings > Device settings > Teams Admin Settings > Meetings and turning off Allow room reservations by QR code. | Fix: Add https://learn.microsoft.com/microsoftteams/devices/reserving-rooms-with-a-qr-code to sources for the sentence that Teams panels have their own reservation features and settings. | Source: https://learn.microsoft.com/microsoftteams/devices/reserving-rooms-with-a-qr-code
-->
