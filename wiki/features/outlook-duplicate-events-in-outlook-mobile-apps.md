---
title: "Outlook mobile: duplicate a calendar event from its details on iOS and Android"
slug: "outlook-duplicate-events-in-outlook-mobile-apps"
roadmapId: 570666
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook for iOS and Android now has a Duplicate event option that creates a new event from an existing one. It reached users without admin action; Microsoft says no action is required and documents no setting to hide it."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High"]
platforms: ["Android","iOS"]
targetDate: "October CY2026"
previewDate: null
risk: "low"
cost: "none"
impact: "medium"
defaultState: "on"
action: "none"
licensing:
  model: "included"
  notes: "Included with the Outlook for iOS and Android app. The Outlook mobile FAQ says commercial users need an Office 365 or Microsoft 365 subscription that includes the Office desktop applications, with smaller-screen use allowed on plans such as Business Basic and E1. Nothing specific to this option is published."
audiences: ["m365-admin","change-adoption"]
tags: ["outlook","mobile","ios","android","exchange","user-experience","gcc","gcc-high"]
sources:
  - title: "MC1492166: (Updated) Microsoft Outlook: New event duplication capability"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1492166"
    kind: "message-center"
  - title: "Release notes for Outlook mobile"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-mobile"
    kind: "learn"
  - title: "Outlook for iOS and Android in Exchange Online: FAQ"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-faq"
    kind: "learn"
  - title: "Deploying Outlook for iOS and Android app configuration settings in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune"
    kind: "learn"
  - title: "Outlook: Duplicate events in Outlook mobile apps"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=570666"
    kind: "roadmap"
videos: []
related: ["outlook-calendar-support-for-copying-cutting-and-pasting-events-and-appointments","outlook-purview-data-loss-prevention-support-for-calendar-events-in-outlook-mobile-apps","outlook-keep-invitations-after-responding-in-outlook-mobile","outlook-enhanced-user-interface-updates-for-iphone-and-ipad"]
controls:
  - governs: "Whether users see the Duplicate event option in Outlook for iOS and Android"
    scope: "tenant"
    ui: null
    api: null
    note: "No admin centre setting or app configuration key for this option is documented at the time of writing (December 2026)."
confidence: "medium"
created: "2026-11-27"
updated: "2026-12-05"
roadmapModified: "2026-12-04T23:15:31"
changes:
  - date: "2026-11-27"
    note: "New briefing: Duplicate event option in Outlook for iOS and Android, rolling out to early December 2026 per MC1492166, with no documented admin setting."
  - date: "2026-11-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 37 statements confirmed"
  - date: "2026-12-05"
    note: "Status moved to Launched; added the December 04, 2026 Android release note entry and re-checked licensing and the absence of an admin setting."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 46 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 47 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 52 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 52
  confirmed: 51
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "ae6d65119355da688f294e770dc1e6ab"
---

## What's changing

Outlook for iOS and Android now has a **Duplicate event** option that creates a new calendar event from an existing one. Microsoft's notice MC1492166 says that from the event details, users can select Duplicate event "to quickly create a new event based on an existing event without re-entering the same details".

The option arrives without admin action: MC1492166 says a new Duplicate event option will appear in Outlook event details and that no action is required. The Outlook mobile release notes list it as a feature update for iOS on November 20, 2026 ("You can now duplicate an event by going to the Event Details and selecting Duplicate Event"), and for Android on both November 20, 2026 and December 04, 2026 ("Open an event and select Duplicate event from the event details"). Microsoft has not described which details the copy keeps (attendees, online meeting link, attachments, recurrence) or whether saving it invites the original attendees.

The roadmap item is Launched, released as General Availability, with a target of October CY2026, for Worldwide (Standard Multi-Tenant), GCC and GCC High. MC1492166, updated on November 6, 2026, says rollout began in late September 2026 and is expected to complete by early December 2026 (previously late October). The post sets no act-by date.

## Why it matters

For most tenants this is a convenience that needs no decision. MC1492166 describes the result as a new event based on an existing one, which a user could already produce by re-entering the details by hand, so the option saves typing rather than opening new data or permissions. If nobody acts, the option appears for Outlook mobile users as the rollout reaches them.

The point to check is what the copy carries. If a duplicated meeting keeps the original attendee list or online meeting details, a user who saves it could send a fresh invitation to the same people or reuse a meeting link meant for one occasion. Microsoft has not documented that behaviour, so the service desk should try it on a test device before users ask.

## Risk assessment

**Data exposure**
- No new data reach is described: MC1492166 describes a new event based on an existing event the user has open. Microsoft has not said which calendar the copy is saved to when the original sits in a shared or delegated calendar.

**Security & identity**
- No change: Microsoft describes no new sign-in, permission or identity for this option.

**Autonomy & actions**
- Nothing happens on its own: the user selects Duplicate event. Whether saving the copy sends invitations to the original attendees is not documented, and that is the step most likely to surprise recipients.

**Change & support**
- A new option in event details on iOS and Android, rolling out from late September 2026 with completion expected by early December 2026, so some users will have seen it before colleagues did. Expect occasional questions about duplicated meetings and repeated invitations.
- Microsoft Learn documents no admin setting for the option at the time of writing (December 2026); see Governance controls.

## Cost and licensing

The option is part of the Outlook for iOS and Android app, so it comes with the app's licence. The Outlook for iOS and Android in Exchange Online FAQ says the app is free for consumer use, while commercial users require an Office 365 or Microsoft 365 subscription that includes the Office desktop applications: Microsoft 365 Apps for Business, Microsoft 365 Business Standard, Microsoft 365 Apps for enterprise, Office 365 Enterprise E3, Office 365 Enterprise E5, or the corresponding Government or Education plans. The same FAQ allows Office 365 Enterprise E1, Office 365 F1, Office 365 A1, Microsoft 365 Business Basic and Exchange Online-only licences on devices with integrated screens 10.1" diagonally or less.

- **Meter:** the FAQ and MC1492166 publish no separate licence, meter or charge for Duplicate event.
- **Indirect costs:** a short note to the service desk and, if wanted, to users.

## Scope

- **Users:** people who create events in Outlook (MC1492166), using Outlook for iOS or Outlook for Android under a licence that covers the app (see Cost and licensing).
- **Platforms:** Android and iOS, as the roadmap record lists them; the release notes list the option under both.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC and GCC High, as the roadmap record and MC1492166 list them.
- **Rollout:** general availability, rolling out from late September 2026 and expected to complete by early December 2026 (MC1492166). The release notes say Outlook mobile updates are available from Microsoft on a weekly basis and that Microsoft often rolls features out over a period of time, so the option may appear some time after the app update.
- **Other Outlook clients:** the roadmap item covers the mobile apps and says nothing about Outlook for Windows, Mac or the web.

## Governance guidance

### Before rollout
- Tell the service desk that Outlook for iOS and Android now has a Duplicate event option in event details (MC1492166), with rollout expected to complete by early December 2026.
- Test duplicating a meeting that has attendees and a Teams meeting link on a test iOS device and a test Android device, and record what the copy keeps and whether saving it sends invitations.

### At rollout
- Add the test findings to service desk guidance, so staff can answer questions about repeated invitations or reused meeting links.

### After rollout
- Watch MC1492166 and the Outlook mobile release notes for changes to the option or for a new app configuration key that governs it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users see the Duplicate event option in Outlook for iOS and Android</strong><br><small>Tenant</small><br><small class="controls__note">No admin centre setting or app configuration key for this option is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting for the Duplicate event option at the time of writing (December 2026). The Outlook for iOS and Android app configuration reference, which lists the app settings administrators can deliver through Microsoft Intune or another unified endpoint management tool, includes calendar keys such as calendar sync and calendar sharing, but no key for duplicating events. MC1492166 states that no action is required.

## Open questions

- Which details does Duplicate event copy into the new event: attendees, the online meeting link, attachments, recurrence? Watch the Outlook mobile release notes and MC1492166.
- Does saving a duplicated meeting send invitations to the original attendees, or does the user add them again?
- Will Microsoft add an app configuration key to hide the option in managed apps? Watch the Outlook for iOS and Android app configuration page.
- Does the option work on shared or delegated calendars, and in which calendar is the copy saved?

<!-- rationale
risk: Low. The user chooses to duplicate an event they already have open, and Microsoft describes the result as a new event based on an existing one, which saves retyping rather than reaching new data.
cost: None. Duplicate event is an option inside Outlook for iOS and Android, which commercial users are licensed to use through the Microsoft 365 and Office 365 subscriptions the Outlook mobile FAQ lists; no separate licence or meter is published for it.
impact: Medium. Outlook mobile users who open event details see a new option as the rollout reaches them; nothing they already use changes.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: Android release-note dates and quotation / date: The Android notes list duplication on November 20 and December 04, 2026, quoted together as opening an event and selecting Duplicate event from its details. | Found: November 20, 2026: You can now duplicate an event in the event details. December 04, 2026: You can now duplicate calendar events. Open an event and select Duplicate event from the event details. | Fix: Replace the combined Android dates and quotation with: 'For Android, the November 20, 2026 entry says "You can now duplicate an event in the event details", and the December 04, 2026 entry says "Open an event and select Duplicate event from the event details".' | Source: https://learn.microsoft.com/officeupdates/release-notes-outlook-mobile
- [unsupported, minor] rationale: impact / behaviour: Nothing users already use changes. | Found: Searched: "Outlook mobile" "duplicate" "unchanged" permissions sign-in behaviour. Read MC1492166 and mobile duplication release notes; they announce an added option but do not guarantee that all existing behaviour is unchanged. | Fix: Replace the impact rationale with: 'Medium. Outlook mobile users who open event details see a new option as the rollout reaches them.'
-->
