---
title: "Outlook for iOS on iPad: expand a calendar event to a full-screen view"
slug: "outlook-expand-to-full-event-details-on-ipad"
roadmapId: 554939
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook for iOS on iPad lets users expand a calendar event to a full-screen view with more room for its details. It has launched, needs no admin action, and Microsoft documents no admin setting for it."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["iOS"]
targetDate: "March CY2026"
previewDate: null
risk: "low"
cost: "none"
impact: "low"
defaultState: "user-opt-in"
action: "none"
licensing:
  model: "included"
  notes: "Comes with the Outlook for iOS app. The Outlook for iOS and Android FAQ says commercial users need an Office 365 or Microsoft 365 subscription that includes the Office desktop applications, with smaller-screen use allowed on plans such as Business Basic and E1. Nothing specific to this view is published."
audiences: ["m365-admin","change-adoption"]
tags: ["outlook","outlook-calendar","mobile","ios","user-experience","gcc","gcc-high","dod"]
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
  - title: "Outlook: Expand to Full Event Details on iPad"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=554939"
    kind: "roadmap"
videos: []
related: ["outlook-work-week-view-for-outlook-ios-and-ipad","outlook-duplicate-events-in-outlook-mobile-apps","outlook-calendar-lock-screen-widget-for-ios"]
controls:
  - governs: "Whether users can expand calendar events to a full-screen view in Outlook for iOS on iPad"
    scope: "tenant"
    ui: null
    api: null
    note: "No admin centre setting or app configuration key for this view is documented at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-04-10T21:45:06"
changes:
  - date: "2026-12-11"
    note: "New briefing: full-screen event view in Outlook for iOS on iPad, launched in build 5.2614.0 (April 16, 2026), with no documented admin setting."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 40 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-11"
    note: "Corrected: removed the claim that users on iPhone or Android will not find the view, described expanding an event as done while viewing the calendar, and reworded the open question on editing."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 50 statements confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 52 statements confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 51 statements confirmed"
version: 2
verification:
  status: "verified"
  date: "2026-12-30"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 51
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "5f0c86b155a2593f67cd29bdd7aa9289"
---

## What's changing

Outlook for iOS on iPad lets users expand a calendar event to a full-screen view. The Outlook mobile release notes describe it as giving "more space to review details"; the roadmap item says the extra space is for reviewing information and making edits.

Users can expand an event while viewing their calendar on iPad. Beyond that release-note line, Microsoft Learn does not describe the feature at the time of writing (December 2026), so what follows about its behaviour rests on the release note and the roadmap's description. Neither describes a change to the existing calendar views or to how events open by default.

The release notes list the change for iOS in build 5.2614.0, dated April 16, 2026. The roadmap item is Launched, released as General Availability, with a target of March CY2026, for Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD. The release notes say Microsoft often rolls out features over a period of time, so the view may reach some users later than the build date.

## Why it matters

For most tenants this is a convenience that needs no decision. It is a larger way to look at a calendar event on an iPad, and Microsoft describes no new data, sharing path or setting with it.

The likely service desk question is where the expand option is. The roadmap and release note describe the full-screen event view on iPad. The two sources also differ slightly on purpose (the release note says reviewing details; the roadmap adds making edits), so describe it to users as a larger view of the event rather than promising a new editing experience.

## Risk assessment

**Data exposure**
- Microsoft describes a full-screen view of a calendar event; the release note does not describe additional data access.

**Security & identity**
- Microsoft describes no new sign-in, permission or identity for the view.

**Autonomy & actions**
- Nothing happens on its own: the user chooses to expand an event.

**Change & support**
- The roadmap and release note describe the full-screen event view on iPad; the Android entry for the same build reads "Various fixes to functionality and performance".
- Microsoft Learn documents no admin setting for the view at the time of writing (December 2026); see Governance controls.

## Cost and licensing

The view is part of the Outlook for iOS app and comes with the app's licence. The Outlook for iOS and Android in Exchange Online FAQ says the app is free for consumer usage, while commercial users require an Office 365 or Microsoft 365 subscription that includes the Office desktop applications: Microsoft 365 Apps for Business, Microsoft 365 Business Standard, Microsoft 365 Apps for enterprise, Office 365 Enterprise E3, Office 365 Enterprise E5, or the corresponding Government or Education plans.

The same FAQ allows Office 365 Enterprise E1, Office 365 F1, Office 365 A1, Microsoft 365 Business Basic and Exchange Online-only licences to use the app only on devices with integrated screens 10.1" diagonally or less. iPad users on those plans should be checked against that screen-size condition before being pointed at this feature.

- **Meter:** the FAQ and the release notes publish no separate licence, meter or charge for the full-screen event view.
- **Indirect costs:** a short note to the service desk.

## Scope

- **Users:** people using Outlook for iOS on an iPad under a licence that covers the app (see Cost and licensing).
- **Devices:** iPad, according to the release note and the roadmap item. The roadmap record lists the platform as iOS.
- **Other platforms:** the Android entry for build 5.2614.0 reads "Various fixes to functionality and performance."
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Release:** General Availability, status Launched, target March CY2026; the release notes date the iOS build that adds it, 5.2614.0, to April 16, 2026.

## Governance guidance

### Before rollout
- Tell the service desk that Outlook for iOS on iPad can expand a calendar event to a full-screen view, and that the release note describes it on iPad.
- Check whether iPad users hold one of the plans the Outlook mobile FAQ limits to devices with screens 10.1" or less.

### At rollout
- Confirm on a test iPad running build 5.2614.0 or later where the expand option appears and whether events can be edited from the full-screen view, and add the result to service desk guidance.

### After rollout
- Watch the Outlook mobile release notes and the Outlook for iOS and Android app configuration page for any change to the view or a configuration key that governs it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can expand calendar events to a full-screen view in Outlook for iOS on iPad</strong><br><small>Tenant</small><br><small class="controls__note">No admin centre setting or app configuration key for this view is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting for the full-screen event view at the time of writing (December 2026). The Outlook for iOS and Android app configuration reference, which lists the in-app settings administrators can pre-set through Microsoft Intune or another unified endpoint management tool, includes calendar settings such as Sync Calendars and calendar sharing, but no setting or key for how events are displayed on iPad.

## Open questions

- How does editing work in the full-screen view? The roadmap mentions making edits; the release note mentions reviewing details but does not discuss editing. Watch the Outlook mobile release notes.
- Will the full-screen event view come to Outlook for iOS on iPhone or to Outlook for Android? Watch the Outlook mobile release notes and the Microsoft 365 Roadmap.
- Will administrators be able to pre-set or disable the view for managed devices? Watch the Outlook for iOS and Android app configuration page.

<!-- rationale
risk: Low. A larger view of a calendar event on iPad; Microsoft describes more space to review details and no new data access, sharing or permission.
cost: None. The view is part of Outlook for iOS, which commercial users are licensed for through the subscriptions the Outlook mobile FAQ lists; no separate licence or meter is published for it.
impact: Low. The documented change concerns Outlook for iOS users on iPad who choose to expand an event; Microsoft describes no change to the existing calendar views.
-->
