---
title: "Outlook for iOS: save a calendar event as a draft and send it later"
slug: "outlook-save-an-event-as-a-draft-on-ios"
roadmapId: 545895
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook for iOS lets users save a meeting they are composing as a draft and send the invitation later. It is launched and needs no admin action; Microsoft documents no setting to turn it off."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["iOS"]
targetDate: "January CY2026"
previewDate: null
risk: "low"
cost: "none"
impact: "low"
defaultState: "user-opt-in"
action: "none"
licensing:
  model: "included"
  notes: "Included with the Outlook for iOS and Android app. The Outlook mobile FAQ says commercial users need an Office 365 or Microsoft 365 subscription that includes the Office desktop applications, with smaller-screen use allowed on plans such as Business Basic and E1. Nothing specific to drafts is published."
audiences: ["m365-admin","change-adoption"]
tags: ["outlook","outlook-calendar","mobile","ios","user-experience"]
sources:
  - title: "Release notes for Outlook Mobile"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-mobile"
    kind: "learn"
  - title: "Outlook for iOS and Android in Exchange Online: FAQ"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-faq"
    kind: "learn"
  - title: "Deploying Outlook for iOS and Android app configuration settings in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune"
    kind: "learn"
  - title: "Outlook: Save an Event as a Draft on iOS"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=545895"
    kind: "roadmap"
videos: []
related: ["outlook-duplicate-events-in-outlook-mobile-apps","outlook-book-a-workspace-when-creating-an-event","outlook-drag-and-drop","outlook-purview-data-loss-prevention-support-for-calendar-events-in-outlook-mobile-apps"]
controls:
  - governs: "Whether users can save events as drafts in Outlook for iOS"
    scope: "tenant"
    ui: null
    api: null
    note: "No admin centre setting or app configuration key for this option is documented at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-03-16T23:00:10"
changes:
  - date: "2026-12-11"
    note: "New briefing: Outlook for iOS can save a meeting as a draft and send it later, listed in the February 13, 2026 release notes, with no documented admin setting."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 39 statements confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 38 statements confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 46 statements confirmed"
version: 1
verification:
  status: "verified"
  date: "2026-12-31"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 46
  confirmed: 46
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "4ca7b92621beb926b8c00f4902a047e5"
---

## What's changing

Outlook for iOS can now save a meeting as a draft, so a user can start composing an invitation and come back to it later without sending it. The roadmap item describes the ability to "save meeting invites as drafts on mobile", so users can "begin composing a meeting and return to it later without sending the invite immediately".

The Outlook mobile release notes list it as an iOS feature update on February 13, 2026 (Build 5.2605.0): "You can now save an event as a draft so you can make edits and send it when you are ready." Microsoft Learn says nothing more about it: not where the draft appears, whether it syncs to Outlook on other devices, or whether attendees can see it before it is sent. What follows about its behaviour rests on those two sentences.

The roadmap item is Launched, released as General Availability, with a target of January CY2026, for Worldwide (Standard Multi-Tenant) on iOS. Its description was updated on February 13, 2026 to say the item "is still rolling and has not completed yet". The release notes say Microsoft often rolls features out over a period of time, so some users may get the option later than others.

## Why it matters

For most tenants this is a convenience that needs no decision. The user chooses to save a draft and chooses when to send it, and the roadmap describes the point of the feature as not sending the invite immediately. If nobody acts, the option is simply there for Outlook for iOS users once the rollout reaches them.

The practical questions are for the service desk. A user who saves a draft on an iPhone and then looks for it in Outlook on a desktop, or who assumes a draft meeting has already gone out, may raise a ticket. Microsoft has not documented where the draft is kept or how it shows on other clients, so test it before users ask.

## Risk assessment

**Data exposure**
- No new data reach is described: the draft is a meeting the user is composing in Outlook for iOS. Microsoft has not said whether a draft is stored in the mailbox and visible on other Outlook clients or to delegates of the calendar.

**Security & identity**
- No change: Microsoft describes no new sign-in, permission or identity for this option.

**Autonomy & actions**
- Nothing is sent on its own: the release notes describe the user editing the draft and sending it "when you are ready".

**Change & support**
- A new choice when composing an event on iOS, rolling out over time, so colleagues may see it at different times. Expect questions about where drafts are found and whether attendees received anything.
- Microsoft Learn documents no admin setting for the option at the time of writing (December 2026); see Governance controls.

## Cost and licensing

The option is part of the Outlook for iOS and Android app, so it comes with the app's licence. The Outlook for iOS and Android in Exchange Online FAQ says the app is free for consumer use, while commercial users require an Office 365 or Microsoft 365 subscription that includes the Office desktop applications: Microsoft 365 Apps for Business, Microsoft 365 Business Standard, Microsoft 365 Apps for enterprise, Office 365 Enterprise E3, Office 365 Enterprise E5, or the corresponding Government or Education plans. The same FAQ allows Office 365 Enterprise E1, Office 365 F1, Office 365 A1, Microsoft 365 Business Basic and Exchange Online-only licences on devices with integrated screens 10.1" diagonally or less.

- **Meter:** the FAQ and the release notes publish no separate licence, meter or charge for saving events as drafts.
- **Indirect costs:** a short note to the service desk.

## Scope

- **Users:** people who create events in Outlook for iOS under a licence that covers the app (see Cost and licensing).
- **Platforms:** iOS, as the roadmap record lists it; the release notes list the update under iOS only.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Rollout:** general availability. The release notes say Outlook mobile updates are available from Microsoft on a weekly basis and that features are often rolled out over a period of time, so the option may appear some time after the app update.
- **Other Outlook clients:** the roadmap item covers iOS only and says nothing about Android, Windows, Mac or the web.

## Governance guidance

### Before rollout
- Tell the service desk that Outlook for iOS can save a meeting as a draft and send it later (release notes, February 13, 2026).
- Test saving a meeting with attendees as a draft on a test iPhone, then check whether the draft shows in Outlook on the web or on a desktop, and whether attendees receive anything before it is sent.

### At rollout
- Add the test findings to service desk guidance, so staff can answer where drafts are found and when invitations go out.

### After rollout
- Watch the Outlook mobile release notes and the Outlook for iOS and Android app configuration page for changes to the option or for a key that governs it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can save events as drafts in Outlook for iOS</strong><br><small>Tenant</small><br><small class="controls__note">No admin centre setting or app configuration key for this option is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting for saving events as drafts in Outlook for iOS at the time of writing (December 2026). The Outlook for iOS and Android app configuration reference, which lists the app settings administrators can deliver through Microsoft Intune, includes calendar settings such as Sync Calendars, Calendar Notifications and Allow Calendar Sync, but no setting for draft events. The option is used at each user's choice.

## Open questions

- Where is a draft event kept: in the user's mailbox, so it shows in Outlook on the web and desktop, or only on the device? Watch the Outlook mobile release notes.
- Can delegates or people with access to the calendar see a draft meeting before it is sent?
- Will the option come to Outlook for Android, which the roadmap item does not list?
- Will Microsoft add an app configuration key to hide the option in managed apps? Watch the Outlook for iOS and Android app configuration page.

<!-- rationale
risk: Low. The draft is a meeting the user is already composing in their own calendar; Microsoft describes no new data access, permission or automatic action.
cost: None. It is part of the Outlook for iOS and Android app, which commercial users already need a qualifying Microsoft 365 or Office 365 subscription to use; no separate charge is published.
impact: Low. Only Outlook for iOS users who choose to save a meeting as a draft notice it; invitations are still sent only when the user sends them.
-->
