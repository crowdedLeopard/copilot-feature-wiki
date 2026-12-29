---
title: "Outlook for iOS and Android: long-press quick actions for calendar events"
slug: "outlook-quick-actions-for-calendar-events"
roadmapId: 582580
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook for iOS and Android is planned to gain a long-press menu to edit, duplicate and RSVP to calendar events from the grid, targeted for January CY2027. No admin setting is documented; the main task is telling users and the service desk."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High"]
platforms: ["Android","iOS"]
targetDate: "January CY2027"
previewDate: null
risk: "low"
cost: "none"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Included with the Outlook for iOS and Android app. The Outlook mobile FAQ says commercial users need an Office 365 or Microsoft 365 subscription that includes the Office desktop applications, with smaller-screen use on plans such as E1 and Business Basic. Nothing specific to quick actions is published."
audiences: ["m365-admin","change-adoption"]
tags: ["outlook","outlook-calendar","mobile","ios","android","user-experience","gcc","gcc-high"]
sources:
  - title: "Outlook: Quick Actions for Calendar Events"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582580"
    kind: "roadmap"
  - title: "Outlook for iOS and Android in Exchange Online: FAQ"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-faq"
    kind: "learn"
  - title: "Release notes for Outlook mobile"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-mobile"
    kind: "learn"
  - title: "Deploying Outlook for iOS and Android app configuration settings in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune"
    kind: "learn"
videos: []
related: ["outlook-duplicate-events-in-outlook-mobile-apps","outlook-drag-and-drop","outlook-hide-declined-meetings-in-outlook-mobile"]
controls:
  - governs: "Whether users get the long-press quick actions menu on calendar events in Outlook for iOS and Android"
    scope: "tenant"
    ui: null
    api: null
    note: "No admin centre setting or app configuration key for this menu is documented at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-29"
updated: "2026-12-29"
roadmapModified: "2026-12-29T00:05:34"
changes:
  - date: "2026-12-29"
    note: "New briefing: long-press quick actions for calendar events in Outlook for iOS and Android, targeted for January CY2027, with no documented admin setting."
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 40 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 40
  confirmed: 39
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "52036487029d3e891366fa5584d3e731"
---

## What's changing

Microsoft plans to let users act on a calendar event in Outlook for iOS and Android straight from the calendar grid, without opening the event. The roadmap item states that users will be able to "quickly edit, duplicate, RSVP to, and manage events" by long-pressing an event while viewing their calendar and choosing the action from a context menu.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The roadmap does not list the full set of actions behind "manage", and Microsoft has not stated whether the menu appears for every user automatically or how it is switched on. One of the actions already exists inside an event: the Outlook mobile release notes list a Duplicate Event option in event details for iOS (November 20, 2026) and for Android (November 20 and December 04, 2026). The change is a quicker way in, from the grid.

The roadmap item is In development, released as General Availability, with a target of January CY2027 for Worldwide (Standard Multi-Tenant), GCC and GCC High, on Android and iOS. No Message center post has been supplied for it.

## Why it matters

For most tenants this is a convenience that needs no decision: the roadmap describes shortcuts to edits and replies that users can already make once they open an event. Microsoft has not stated what happens on arrival, and no source says existing calendar behaviour changes, so the practical effect is a new menu that some users will find before the service desk has heard of it.

The thing to watch is speed without a second look. The roadmap describes replying to or editing an event from the grid without opening its details, so users act with less of the event in front of them. Expect a few accidental declines or edits on shared meetings, and decide whether a short note to users is worth sending when the menu appears.

## Risk assessment

**Data exposure**
- No new data reach is described: the roadmap describes actions on events already shown in the user's calendar grid.

**Security & identity**
- No change described. The Outlook mobile FAQ says users can add another person's mailbox when they have been granted FullAccess permissions to it; Microsoft has not said whether quick actions work on events in such added calendars. Existing mailbox permissions decide who can change those events today.

**Autonomy & actions**
- Nothing happens on its own: the user long-presses an event and chooses the action. Microsoft has not described whether an RSVP or edit from the menu notifies the organiser or attendees straight away; if it does, a mis-tap reaches other people.

**Change & support**
- A new gesture and menu in the iOS and Android calendar, with no admin setting documented to hold it back (see Governance controls). Expect questions about accidental replies and about how the menu differs from the Duplicate Event option already in event details.

## Cost and licensing

Quick actions are part of the Outlook for iOS and Android app, so they come with the app's licence. The Outlook for iOS and Android in Exchange Online FAQ says the app is free for consumer use, while commercial users require an Office 365 or Microsoft 365 subscription that includes the Office desktop applications: Microsoft 365 Apps for Business, Microsoft 365 Business Standard, Microsoft 365 Apps for enterprise, Office 365 Enterprise E3, Office 365 Enterprise E5, or the corresponding Government or Education plans. The same FAQ allows Office 365 Enterprise E1, Office 365 F1, Office 365 A1, Microsoft 365 Business Basic and Exchange Online-only licences on devices with integrated screens 10.1" diagonally or less.

- **Meter:** the FAQ and the roadmap item publish no separate licence, meter or charge for quick actions.
- **Indirect costs:** a note to the service desk and, if wanted, to users.

## Scope

- **Users:** people who use the calendar in Outlook for iOS or Outlook for Android under a licence that covers the app (see Cost and licensing).
- **Platforms:** Android and iOS, as the roadmap record lists them. The record names no other Outlook client.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC and GCC High, as the roadmap record lists them.
- **Rollout:** General Availability, targeted for January CY2027.
- **Prerequisites and roles:** none stated by Microsoft for this feature.

## Governance guidance

### Before rollout
- Tell the service desk that Outlook for iOS and Android is planned to gain a long-press menu on calendar events for editing, duplicating and replying, targeted for January CY2027.
- Decide whether users need a short note warning that a reply chosen from the menu is sent without opening the meeting.

### At rollout
- Watch the Outlook mobile release notes for the build that adds quick actions on iOS and on Android.
- Test the menu on a test iOS device and a test Android device, including on an event in a delegated calendar, and record which actions appear and whether a reply notifies the organiser.

### After rollout
- Add the test findings to service desk guidance on accidental declines and edits.
- Check the Outlook for iOS and Android app configuration reference for any new key that governs the menu.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users get the long-press quick actions menu on calendar events in Outlook for iOS and Android</strong><br><small>Tenant</small><br><small class="controls__note">No admin centre setting or app configuration key for this menu is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin centre setting or app configuration key for the quick actions menu at the time of writing (December 2026). The Outlook for iOS and Android app configuration reference, which lists the settings administrators can deliver through Microsoft Intune or another unified endpoint management tool, includes calendar keys for native calendar sync and calendar notifications, but none for event actions. Existing mailbox and calendar permissions continue to decide which events a user can change.

## Open questions

- Does the menu reach all users automatically when the app updates, or is it rolled out gradually or switched on per tenant? Watch the Outlook mobile release notes and Message center.
- Which actions sit behind "manage" (for example delete, cancel or categorise), and do they differ between iOS and Android?
- Does choosing an RSVP from the menu send a response to the organiser straight away, or offer the choice to edit or skip the response first?
- Do quick actions work on events in shared or delegated calendars added to the app?

<!-- rationale
risk: Low. The roadmap describes a shortcut to actions users already take on their own events (edit, duplicate, RSVP), with no new data access or permissions described.
cost: None. The menu is part of the Outlook for iOS and Android app, which the Outlook mobile FAQ licenses through the Microsoft 365 and Office 365 plans it lists; no separate charge is published.
impact: Medium. Everyone who uses the calendar in Outlook for iOS or Android may meet the new menu, but it appears only when they long-press an event.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters / behaviour: Users can already make the edits and replies in question by opening an event in Outlook mobile. | Found: Searched: Outlook iOS Android mobile edit event details RSVP calendar meeting accept decline. Read mobile release notes and Outlook calendar API overview. They establish existing editing and response capabilities, but not this asserted mobile event-details route for both. | Fix: Replace the first sentence of Why it matters with: "For most tenants this looks like a convenience: the mobile release notes already document duplicating an event from its details."
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Security & identity; Governance controls / applicability: Existing mailbox and calendar permissions determine users' ability to change existing calendar events. | Found: In Outlook, customers can share calendars with one another and give permissions to read, write, or delete calendar contents. Or, they can delegate a calendar to let another customer respond to meeting requests on their behalf. | Fix: Cite https://learn.microsoft.com/graph/outlook-calendar-concept-overview for the existing calendar-permissions statement and add it to sources. | Source: https://learn.microsoft.com/graph/outlook-calendar-concept-overview
-->
