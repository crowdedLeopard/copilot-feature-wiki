---
title: "Microsoft Teams panels: book future meetings from the panel, with an optional guest"
slug: "microsoft-teams-book-future-meetings-directly-from-teams-panels"
roadmapId: 557168
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams panels with a Teams Rooms Pro or Teams Shared Space licence can book the room for a later slot up to midnight the next day. Future booking is on by default; adding a guest is off until an admin enables it."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High"]
platforms: ["Android"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's feature page says it is available for Teams panels with Teams Rooms Pro or Teams Shared Space licences; each panel already needs a Teams Rooms Pro or Teams Shared Device licence. Teams Rooms Basic cannot license panels."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams-panels","teams","teams-rooms","teams-shared-space","licensing","room-booking","gcc","gcc-high"]
sources:
  - title: "Microsoft Teams: Book future meetings directly from Teams panels"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=557168"
    kind: "roadmap"
  - title: "Book future meetings directly from Teams panels"
    url: "https://learn.microsoft.com/microsoftteams/devices/book-future-meetings-from-panel-device"
    kind: "learn"
  - title: "What's new in Microsoft Teams devices"
    url: "https://learn.microsoft.com/microsoftteams/devices/devices-release-notes"
    kind: "learn"
  - title: "How to use Microsoft Teams panels"
    url: "https://learn.microsoft.com/microsoftteams/devices/use-teams-panels"
    kind: "learn"
  - title: "Reserving a room using a QR code on a Teams Panel"
    url: "https://learn.microsoft.com/microsoftteams/devices/reserving-rooms-with-a-qr-code"
    kind: "learn"
  - title: "Microsoft Teams panels"
    url: "https://learn.microsoft.com/microsoftteams/devices/teams-panels"
    kind: "learn"
  - title: "Microsoft Teams Rooms licenses"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing"
    kind: "learn"
  - title: "Microsoft Teams Shared Space licensing"
    url: "https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/teams-shared-device-license"
    kind: "learn"
  - title: "teamworkDeviceConfiguration resource type"
    url: "https://learn.microsoft.com/graph/api/resources/teamworkdeviceconfiguration?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["microsoft-teams-hide-organizer-name-in-calendar-view-on-teams-panels","microsoft-teams-enhanced-bookable-desk-experience-with-teams-panel-based-desk-dock-devices","microsoft-teams-digital-signage-support-for-teams-panels","licensing"]
controls:
  - governs: "Whether panels under a configuration profile can book future meetings"
    scope: "other"
    ui:
      surface: "Teams admin center"
      path: "Teams devices > Panels > Configuration profiles > profile > Meeting settings > Enable future reservations from device"
      docs: "https://learn.microsoft.com/microsoftteams/devices/book-future-meetings-from-panel-device"
    api: null
    note: "On by default. Applies to the panels assigned the configuration profile."
  - governs: "Whether users can add a guest when booking a future meeting from a panel"
    scope: "other"
    ui:
      surface: "Teams admin center"
      path: "Teams devices > Panels > Configuration profiles > profile > Meeting settings > Enable guest name entry"
      docs: "https://learn.microsoft.com/microsoftteams/devices/book-future-meetings-from-panel-device"
    api: null
    note: "Off by default. Becomes available once future booking is enabled."
  - governs: "Whether a single panel can book future meetings"
    scope: "other"
    ui:
      surface: "Teams panel (on-device settings)"
      path: "Admin settings > Meetings > Allow future reservations"
      docs: "https://learn.microsoft.com/microsoftteams/devices/book-future-meetings-from-panel-device"
    api: null
    note: "Per device. The on-device guest setting is Allow guest attendee."
confidence: "high"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-05-20T23:15:13"
changes:
  - date: "2026-12-06"
    note: "New briefing: future booking from Teams panels, on by default, with guest entry off until an admin enables it in the panels configuration profile."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 51 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 45
  unconfirmed: 1
  contradicted: 5
  attempts: 1
  hash: "4d2cca86f8b03138b7f471b98d28bebb"
---

## What's changing

Teams panels (the touchscreens mounted outside meeting rooms) can now reserve the room for a later time, not only from now. A user browses the panel's availability timeline, taps the chevron next to a free slot, picks a start and end time and taps **Reserve**. Slots run from the current time through midnight the next day, and a Teams meeting is created automatically for every future reservation.

Users can optionally add a guest while booking. The guest receives a calendar invitation for the Teams meeting. Microsoft's feature page states that future booking is on by default, but that allowing a guest attendee is off by default and must be enabled by an admin. Both settings are available on the device and in a Teams admin center configuration profile. The panel needs Teams app version 1449/1.0.97.2026164101 or higher.

The roadmap item is **Rolling out**, General Availability, with a target of May CY2026, for Android, in Worldwide, GCC and GCC High. Microsoft's devices release notes list the feature under May 2026. One older answer on Microsoft's "How to use Microsoft Teams panels" page still says a meeting space can't be reserved for a future time from panels; the newer feature page and the same page's ad hoc section describe future booking, so treat the old answer as out of date.

## Why it matters

Until a configuration profile says otherwise, anyone standing at a panel can now hold the room for later today or tomorrow, not just for an immediate meeting. Microsoft's FAQ says the room is the organiser of these meetings, and that the reservation stays on the room calendar even if the guest declines, so it is not automatically released. Expect rooms with panels to show more bookings that nobody turns up for, and expect facilities or room owners to be asked who made them.

The guest option is the part that reaches beyond the room: it sends a calendar invitation from a shared device. Because it is off by default, nothing is sent to anyone else until an admin turns on **Enable guest name entry**. Decide before then whether walk-up guest invitations suit your rooms.

## Risk assessment

**Data exposure**
- No new data is read: the panel already shows the room's availability through midnight the next day. With guest entry on, the panel adds a named guest to a meeting invitation; guest entry is off by default and governed by **Enable guest name entry**.

**Security & identity**
- Microsoft's FAQ states that the room is the organiser of a meeting booked from the panel. Microsoft does not say whether the room calendar records who stood at the panel, so confirm this before relying on calendars to trace misuse.

**Autonomy & actions**
- Each future reservation books the room and creates a Teams meeting automatically. For ad hoc meetings booked from panels, Microsoft's panels guide says the space can't be released through panels once reserved and that only admins of the device's resource account can cancel the meeting in Outlook or Teams calendar.

**Change & support**
- Future booking is on by default, so room users see a new option without notice. Expect questions about unused bookings, because a reservation whose guest declines stays on the room calendar.
- Panels below app version 1449/1.0.97.2026164101, or without a supported licence, do not show the option.

## Cost and licensing

Microsoft's feature page says the feature is available for Teams panels with **Teams Rooms Pro** or **Teams Shared Space** licences. The roadmap item calls the second licence "Shared Device", and the Teams panels deployment page says each panel needs a Microsoft Teams Rooms Pro licence or a Teams Shared Device licence. The Teams Shared Space licensing page lists "Teams panels for BYOD rooms" among the devices the licence covers. The Teams Rooms licences page states that Teams Rooms Basic licences can license Teams Rooms systems only and not Teams panels.

So a panel that is already licensed to run gets the feature with that licence. Microsoft publishes no meter or separate charge for future booking. The indirect cost is admin time: editing panel configuration profiles, deciding on guest entry and handling questions about unused bookings.

## Scope

- **Devices:** Teams panels signed in with a room resource account and licensed with Teams Rooms Pro or Teams Shared Space (Teams Shared Device in the roadmap and deployment page wording), running Teams app version 1449/1.0.97.2026164101 or higher. The roadmap lists Android as the platform.
- **Users:** anyone at the panel; the guest option appears only once an admin enables it.
- **Clouds:** Worldwide, GCC and GCC High, as the roadmap record lists them.
- **Booking window:** from the current time through midnight the next day.
- **Configuration:** on the device or centrally in a Teams admin center configuration profile for panels.

## Governance guidance

### Before rollout
- Check which Teams panels configuration profiles in Teams admin center cover your panels, and decide per profile whether **Enable future reservations from device** should stay on.
- Decide whether walk-up guest invitations suit each room type before anyone turns on **Enable guest name entry**.
- Confirm each panel's resource account holds Teams Rooms Pro or Teams Shared Space (Shared Device), since Teams Rooms Basic does not license panels.
- Tell facilities and room owners that panel bookings show the room as organiser and are not released when the guest declines.

### At rollout
- Set **Enable future reservations from device** and **Enable guest name entry** in the panels configuration profile rather than on each device, so the settings are consistent.
- Check that panels report app version 1449/1.0.97.2026164101 or higher before telling users the option exists.
- Book a test reservation from one panel and confirm the Teams meeting and any guest invitation arrive as expected.

### After rollout
- Review room calendars for future bookings made from panels that nobody used, and decide whether to turn future booking off in busy rooms.
- Agree who can cancel unwanted panel bookings, since Microsoft's panels guide gives that to admins of the room's resource account.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether panels under a configuration profile can book future meetings</strong><br><small class="controls__note">On by default. Applies to the panels assigned the configuration profile.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams devices › Panels › Configuration profiles › profile › Meeting settings › Enable future reservations from device <a href="https://learn.microsoft.com/microsoftteams/devices/book-future-meetings-from-panel-device" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users can add a guest when booking a future meeting from a panel</strong><br><small class="controls__note">Off by default. Becomes available once future booking is enabled.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams devices › Panels › Configuration profiles › profile › Meeting settings › Enable guest name entry <a href="https://learn.microsoft.com/microsoftteams/devices/book-future-meetings-from-panel-device" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a single panel can book future meetings</strong><br><small class="controls__note">Per device. The on-device guest setting is Allow guest attendee.</small></td><td data-label="Admin UI"><strong>Teams panel (on-device settings)</strong><br>Admin settings › Meetings › Allow future reservations <a href="https://learn.microsoft.com/microsoftteams/devices/book-future-meetings-from-panel-device" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Each setting exists twice: on the device (**Allow future reservations**, **Allow guest attendee**) and in a Teams admin center configuration profile (**Enable future reservations from device**, **Enable guest name entry**). Microsoft's feature page says the guest setting becomes available only once future booking is enabled. Microsoft Learn does not say which value wins when a device setting and its configuration profile disagree.

Microsoft Graph's teamworkDeviceConfiguration resource documents only a Get method, and that beta device API is marked for deprecation; Microsoft Learn documents no PowerShell or Graph operation that sets these panel settings at the time of writing (December 2026).

## Open questions

- Does check-in and auto release on Teams panels free a future booking made from the panel when nobody checks in, given the FAQ says these bookings are not automatically released? Watch the Check-in and auto release page.
- Can the guest be someone outside the organisation, or only a person in the directory? Watch the feature page.
- Does the room calendar or the audit log record who made a booking at the panel, when the room is the organiser?
- Which value applies when a panel's on-device setting differs from its Teams admin center configuration profile?

<!-- rationale
risk: Low. Bookings stay on the room's own calendar, and the one setting that sends invitations to another person (guest entry) is off by default.
cost: Low. The feature comes with the Teams Rooms Pro or Teams Shared Space licence a panel needs anyway; the cost is admin time to set the configuration profile and tell room users.
impact: Medium. People who book or use rooms fitted with panels, and the facilities team that manages them, notice new future bookings appearing on room calendars.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0].ui; Governance controls table / admin-path: The future-reservations profile path is Teams devices > Panels > Configuration profiles > profile > Meeting settings > Enable future reservations from device. | Found: Teams Admin Center > go to Teams devices > Panels > select Configuration profiles > Add or Edit > Meeting settings | Fix: Replace controls[0].ui.path and the rendered path with 'Teams devices > Panels > Configuration profiles > profile > Edit > Meeting settings > Enable future reservations from device'. The QR-code page supplies the Edit step; the cited future-booking page supplies the final setting. | Source: https://learn.microsoft.com/microsoftteams/devices/reserving-rooms-with-a-qr-code
- [contradicted, blocker] controls[1].ui; Governance controls table / admin-path: The guest-entry profile path is Teams devices > Panels > Configuration profiles > profile > Meeting settings > Enable guest name entry. | Found: Teams Admin Center > go to Teams devices > Panels > select Configuration profiles > Add or Edit > Meeting settings | Fix: Replace controls[1].ui.path and the rendered path with 'Teams devices > Panels > Configuration profiles > profile > Edit > Meeting settings > Enable guest name entry'. The QR-code page supplies the Edit step; the cited future-booking page names Enable guest name entry. | Source: https://learn.microsoft.com/microsoftteams/devices/reserving-rooms-with-a-qr-code
- [contradicted, blocker] controls[2].ui; Governance controls table / admin-path: The on-device route starts at Admin settings > Meetings > Allow future reservations. | Found: Tap the Settings icon on the Home screen. On the Settings screen, tap Device settings. Scroll down to find the Teams admin settings option. Tap it. | Fix: Replace controls[2].ui.path and the rendered path with 'Settings > Device settings > Teams admin settings > Meetings > Allow future reservations'. Add to its note: 'Access to Teams admin settings can differ by device manufacturer; consult the device documentation if that option is absent.' The use-teams-panels page documents access; the future-booking page documents Meetings > Allow future reservations. | Source: https://learn.microsoft.com/microsoftteams/devices/use-teams-panels
- [unsupported, major] Risk assessment: Data exposure / behaviour: No new data is read by the feature. | Found: Searched: Teams panels future reservation guest booking audit identity who booked calendar data read. Read future-booking, usage and deployment pages; they describe availability and guest entry, not an exhaustive account of data read. | Fix: Remove 'No new data is read:' and retain the narrower supported statement, 'The panel already shows the room's availability through midnight the next day.'
- [contradicted, blocker] Open questions: check-in and auto release / absence: Whether check-in and auto release frees an unused future booking made from a panel is an unanswered question. | Found: When the room is the organizer of the meeting (such as when the reservation was made on the panel device), the room doesn't auto release. | Fix: Remove this open question. The feature FAQ already supplies the supported statement in the body; the check-in and auto-release page explicitly confirms that panel-originated reservations with the room as organiser do not auto release. | Source: https://learn.microsoft.com/microsoftteams/devices/check-in-and-auto-release
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Autonomy & actions / behaviour: The panels usage guide says an ad hoc reservation cannot be released or unreserved through panels. | Found: However, once reserved, you can't release or unreserve that meeting space through panels. | Fix: Append: 'The same guide also documents Allow early check-out, which lets users manually release a room when enabled; it does not reconcile that statement with its ad hoc reservation restriction.' | Source: https://learn.microsoft.com/microsoftteams/devices/use-teams-panels
- [contradicted, minor] Governance guidance: Before rollout; Governance controls table / consistency: Every control the governance checklist tells the reader to check has a controls-table row. | Found: Confirm each panel's resource account holds Teams Rooms Pro or Teams Shared Space (Shared Device). The table contains only future-reservation and guest-entry settings. | Fix: The checklist's resource-account licence check has no controls-table row. Remove that checklist bullet; retain the verified licensing requirements in Cost and licensing and Scope. Do not add a new control row.
-->
