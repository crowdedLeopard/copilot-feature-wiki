---
title: "Outlook for Android: save a meeting as a draft on the calendar and send the invitation later"
slug: "outlook-save-an-event-as-a-draft-on-android"
roadmapId: 496595
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook for Android lets users save a meeting they are composing as a draft, shown on their calendar as [Draft], and send the invitations later. It is rolling out; Microsoft documents no admin setting for it, so no admin action is needed."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android"]
targetDate: "August CY2025"
previewDate: null
risk: "low"
cost: "none"
impact: "low"
defaultState: "user-opt-in"
action: "none"
licensing:
  model: "included"
  notes: "Comes with the Outlook for iOS and Android app. The Outlook mobile FAQ says commercial users need an Office 365 or Microsoft 365 subscription that includes the Office desktop applications, with smaller-screen use allowed on plans such as Business Basic and E1. Nothing specific to draft events is published."
audiences: ["m365-admin","change-adoption"]
tags: ["outlook","outlook-calendar","mobile","android","user-experience"]
sources:
  - title: "Release notes for Outlook mobile"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-mobile"
    kind: "learn"
  - title: "Outlook for iOS and Android in Exchange Online: FAQ"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-faq"
    kind: "learn"
  - title: "Deploying Outlook for iOS and Android app configuration settings in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune"
    kind: "learn"
  - title: "Outlook: Save an Event as a Draft on Android"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=496595"
    kind: "roadmap"
videos: []
related: ["outlook-save-an-event-as-a-draft-on-ios","outlook-duplicate-events-in-outlook-mobile-apps","outlook-purview-data-loss-prevention-support-for-calendar-events-in-outlook-mobile-apps","outlook-drag-and-drop"]
controls:
  - governs: "Whether users can save events as drafts in Outlook for Android"
    scope: "tenant"
    ui: null
    api: null
    note: "No admin centre setting or app configuration key for this option is documented at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2025-08-25T23:15:14"
changes:
  - date: "2026-12-12"
    note: "New briefing: Outlook for Android can save a meeting with attendees as a [Draft] on the calendar and send it later; no admin setting is documented."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 36 statements confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 42 statements confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 53 statements confirmed"
version: 1
verification:
  status: "verified"
  date: "2026-12-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 53
  confirmed: 53
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "e167414fdc92ed025e4191ee5e8dad37"
---

## What's changing

Outlook for Android lets a user save a meeting as a draft on their calendar when they are not ready to send the invitations. The roadmap item describes the steps: when composing an event with at least one attendee added, the user selects dismiss and then **Save as a Draft**. The draft shows on the user's calendar as [Draft] together with the event's title.

Microsoft Learn does not describe this option for Android yet, so what follows about its behaviour is the roadmap's description. The Outlook mobile release notes list the same option for iOS on February 13, 2026 (Build 5.2605.0): "You can now save an event as a draft so you can make edits and send it when you are ready." At the time of writing (December 2026) they carry no matching entry under Android. The iOS version has its own briefing: [Outlook for iOS: save a calendar event as a draft](/features/outlook-save-an-event-as-a-draft-on-ios/).

The roadmap item is Rolling out, released as General Availability, for Worldwide (Standard Multi-Tenant) on Android, with a target of August CY2025. That target is now well past while the status still reads Rolling out, so some users may already have the option and others not yet.

## Why it matters

For most tenants this is a convenience that needs no decision. The user chooses to save a draft and chooses when to send it; the roadmap describes the point of the feature as holding back the invitations until the user is ready. If nobody acts, the option is simply there for Outlook for Android users once the rollout reaches them.

The practical questions are for the service desk. A user who sees a [Draft] meeting on their calendar may assume the invitations have gone out, or may look for the draft in Outlook on a desktop. Microsoft has not documented whether a draft is visible on other Outlook clients or to people who share the calendar, so test it before users ask.

## Risk assessment

**Data exposure**
- No new data reach is described: the draft is a meeting the user is composing on their own calendar. Microsoft has not said whether people with access to that calendar, such as delegates, can see a [Draft] event before it is sent.

**Security & identity**
- No change: the roadmap item describes no new sign-in, permission or identity for this option.

**Autonomy & actions**
- Nothing is sent on its own: the roadmap item describes saving the meeting instead of sending the invitations, at the user's choice.

**Change & support**
- A new choice when dismissing a meeting with attendees on Android, still rolling out, so colleagues may see it at different times. Expect questions about whether attendees received anything and where drafts appear.
- Microsoft Learn documents no admin setting for the option at the time of writing (December 2026); see Governance controls.

## Cost and licensing

The option is part of the Outlook for iOS and Android app, so it comes with the app's licence. The Outlook for iOS and Android in Exchange Online FAQ says the app is free for consumer use, while commercial users require an Office 365 or Microsoft 365 subscription that includes the Office desktop applications: Microsoft 365 Apps for Business, Microsoft 365 Business Standard, Microsoft 365 Apps for enterprise, Office 365 Enterprise E3, Office 365 Enterprise E5, or the corresponding versions of those plans for Government or Education. The same FAQ allows Office 365 Enterprise E1, Office 365 F1, Office 365 A1, Microsoft 365 Business Basic and Exchange Online-only licences on devices with integrated screens 10.1" diagonally or less.

- **Meter:** the FAQ and the roadmap item publish no separate licence, meter or charge for saving events as drafts.
- **Indirect costs:** a short note to the service desk.

## Scope

- **Users:** people who create meetings in Outlook for Android under a licence that covers the app (see Cost and licensing). The roadmap describes the option for events with at least one attendee added.
- **Platforms:** Android, as the roadmap record lists it. The iOS equivalent is a separate roadmap item.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Rollout:** General Availability, status Rolling out, target August CY2025. The Outlook mobile release notes say Microsoft often rolls features out over a period of time, so the option may reach some users later than others.

## Governance guidance

### Before rollout
- Tell the service desk that Outlook for Android can save a meeting with attendees as a draft, shown on the calendar as [Draft], for when the user is not ready to send the invitations.
- Test saving a meeting with an attendee as a draft on a test Android device, then check whether the [Draft] event shows in Outlook on the web or on a desktop, and whether the attendee receives anything before it is sent.

### At rollout
- Add the test findings to service desk guidance, so staff can answer where drafts appear and when invitations are sent.

### After rollout
- Watch the Outlook mobile release notes and the Outlook for iOS and Android app configuration page for an Android entry for the option or a key that governs it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can save events as drafts in Outlook for Android</strong><br><small>Tenant</small><br><small class="controls__note">No admin centre setting or app configuration key for this option is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting for saving events as drafts in Outlook for Android at the time of writing (December 2026). The Outlook for iOS and Android app configuration reference, which lists the app settings administrators can deliver through Microsoft Intune, includes calendar settings such as Sync Calendars, Calendar Notifications and Allow Calendar Sync, but no setting for draft events. The option is used at each user's choice.

## Open questions

- Is a draft event kept in the user's mailbox, so it shows as [Draft] in Outlook on the web and on desktop, or only on the device? Watch the Outlook mobile release notes.
- Can delegates or people with access to the calendar see a [Draft] meeting before the invitations are sent?
- When will the Android rollout complete, given the August CY2025 target has passed and the roadmap item still reads Rolling out?
- Will Microsoft add an app configuration key to hide the option in managed apps? Watch the Outlook for iOS and Android app configuration page.

<!-- rationale
risk: Low. The draft is a meeting the user is composing in their own calendar, and the roadmap item describes no new data access, permission or automatic sending.
cost: None. It is part of the Outlook for iOS and Android app, which commercial users already need a qualifying Microsoft 365 or Office 365 subscription to use; no separate charge is published.
impact: Low. Only Outlook for Android users who choose Save as a Draft while composing a meeting notice it; nothing changes for users who do not.
-->
