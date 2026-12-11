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
version: 1
verification:
  status: "held"
  date: "2026-12-11"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 40
  confirmed: 38
  unconfirmed: 2
  contradicted: 0
  attempts: 1
  hash: "373f71a21e2030bbf1938db6da72e9d1"
---

## What's changing

Outlook for iOS on iPad lets users expand a calendar event to a full-screen view. The Outlook mobile release notes describe it as giving "more space to review details"; the roadmap item says the extra space is for reviewing information and making edits.

The user opens an event and chooses to expand it. Beyond that release-note line, Microsoft Learn does not describe the feature at the time of writing (December 2026), so what follows about its behaviour rests on the release note and the roadmap's description. Neither describes a change to the existing calendar views or to how events open by default.

The release notes list the change for iOS in build 5.2614.0, dated April 16, 2026. The roadmap item is Launched, released as General Availability, with a target of March CY2026, for Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD. The release notes say Microsoft often rolls out features over a period of time, so the view may reach some users later than the build date.

## Why it matters

For most tenants this is a convenience that needs no decision. It is a larger way to look at an event the user has already opened on an iPad, and Microsoft describes no new data, sharing path or setting with it.

The likely service desk questions are where the expand option is, and why it does not appear on an iPhone or on Android: the roadmap and release note describe it for iPad only. The two sources also differ slightly on purpose (the release note says reviewing details; the roadmap adds making edits), so describe it to users as a larger view of the event rather than promising a new editing experience.

## Risk assessment

**Data exposure**
- Microsoft describes a full-screen view of an event the user opens; the release note does not describe additional data access.

**Security & identity**
- Microsoft describes no new sign-in, permission or identity for the view.

**Autonomy & actions**
- Nothing happens on its own: the user chooses to expand an event.

**Change & support**
- The release note lists the change for iPad; the Android entry for the same build reads "Various fixes to functionality and performance", so users on other devices will not find it.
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
- Tell the service desk that Outlook for iOS on iPad can expand a calendar event to a full-screen view, and that the release note lists it for iPad only.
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

- Can users edit an event from the full-screen view, as the roadmap item says, or only review it, as the release note says? Watch the Outlook mobile release notes.
- Will the full-screen event view come to Outlook for iOS on iPhone or to Outlook for Android? Watch the Outlook mobile release notes and the Microsoft 365 Roadmap.
- Will administrators be able to pre-set or disable the view for managed devices? Watch the Outlook for iOS and Android app configuration page.

<!-- rationale
risk: Low. A larger view of an event the user opens on iPad; Microsoft describes more space to review details and no new data access, sharing or permission.
cost: None. The view is part of Outlook for iOS, which commercial users are licensed for through the subscriptions the Outlook mobile FAQ lists; no separate licence or meter is published for it.
impact: Low. Only Outlook for iOS users on iPad who choose to expand an event notice it; Microsoft describes no change to the existing calendar views.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Why it matters: second paragraph; Risk assessment: Change & support; rationale: impact / availability: Users on iPhone, Android or other non-iPad devices will not find the full-screen event view. | Found: Searched: 'Outlook expand full event details full screen calendar iPhone Android iPad availability'. Opened mobile release notes and read roadmap record: they announce iPad support but do not state that other devices lack this view. | Fix: Remove 'why it does not appear on an iPhone or on Android' and 'so users on other devices will not find it'. Replace the availability explanation with 'The roadmap and release note describe the full-screen event view on iPad.' In the impact rationale, replace 'Only Outlook for iOS users on iPad who choose to expand an event notice it' with 'The documented change concerns Outlook for iOS users on iPad who choose to expand an event.'
- [unsupported, major] What's changing: second paragraph; Why it matters; Risk assessment: Data exposure; rationale: risk / behaviour: The user first opens an event and then chooses to expand that already-open event. | Found: Searched: 'Outlook iPad full-screen event view data access sharing sign-in permissions identity calendar views default opening'. Opened mobile release notes and read roadmap description; both say expand an event while viewing the calendar, without documenting this opening sequence. | Fix: Replace 'The user opens an event and chooses to expand it' with 'Users can expand an event while viewing their calendar on iPad.' Remove 'already opened' from Why it matters, and replace 'an event the user opens' with 'a calendar event' in Data exposure and the risk rationale. The cited sources do not document the steps preceding expansion.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Open questions: first bullet / behaviour: The release note mentions reviewing details, contrasted with the roadmap's mention of editing. | Found: When viewing your calendar on iPad, you can now expand an event to full screen view, giving you more space to review details. | Fix: Replace the first Open questions bullet with 'How does editing work in the full-screen view? The roadmap mentions making edits; the release note mentions reviewing details but does not discuss editing. Watch the Outlook mobile release notes.' The current 'only review it, as the release note says' misleadingly turns omission of editing into a review-only restriction. | Source: https://learn.microsoft.com/officeupdates/release-notes-outlook-mobile
-->
