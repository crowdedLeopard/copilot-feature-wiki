---
title: "Outlook for iOS and Android: reschedule calendar events by dragging them in day and multi-day views"
slug: "outlook-drag-and-drop"
roadmapId: 568367
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook mobile users can move a calendar event to a new time slot by dragging it in day and multi-day views. The roadmap lists it as launched. Microsoft documents no admin switch, so the only action is to brief the helpdesk."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High"]
platforms: ["Android","iOS"]
targetDate: "August CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "none"
licensing:
  model: "included"
  notes: "Comes with the Outlook for iOS and Android app. Commercial users of the app need an Office 365 or Microsoft 365 subscription that includes the Office desktop applications, or one of the plans limited to screens of 10.1 inches or less. Nothing specific to this feature is published."
audiences: ["m365-admin","end-user","change-adoption"]
tags: ["outlook","mobile","ios","android","user-experience","gcc","gcc-high"]
sources:
  - title: "Outlook for iOS and Android in Exchange Online: FAQ"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-faq"
    kind: "learn"
  - title: "Deploying Outlook for iOS and Android app configuration settings in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune"
    kind: "learn"
  - title: "Outlook: Drag and Drop"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=568367"
    kind: "roadmap"
videos: []
related: ["outlook-duplicate-events-in-outlook-mobile-apps","outlook-book-a-workspace-when-creating-an-event","outlook-calendar-lock-screen-widget-for-ios"]
controls:
  - governs: "Whether users can reschedule calendar events by dragging them in Outlook for iOS and Android"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft documents no switch for this gesture at the time of writing (December 2026). The app configuration reference lists calendar keys for sync, sharing and notifications only."
confidence: "low"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-09-30T23:31:03"
changes:
  - date: "2026-12-07"
    note: "New briefing: Outlook for iOS and Android adds drag-to-reschedule in calendar day and multi-day views, listed as launched."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 33 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-07"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 33
  confirmed: 32
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "10b08701f3ef25c9d542b73d943179a6"
---

## What's changing

Outlook for iOS and Android lets users reschedule a calendar event by dragging it to a new time slot. The roadmap item states that this works in the calendar's day and multi-day views.

Microsoft Learn does not describe this feature yet (December 2026), so what this page says about its behaviour comes from the roadmap description. That description does not say how the drag starts, whether the user is asked to confirm, or whether moving a meeting the user organises sends an update to attendees.

The roadmap item lists the feature as **Launched**, in General Availability, with a target of August CY2026. It covers Android and iOS in the Worldwide (Standard Multi-Tenant), GCC and GCC High clouds. No Message Center post was supplied for this item.

## Why it matters

This is a convenience for users, not a governance change. The roadmap describes it as something users can now do, and Microsoft Learn documents no admin setting for it at the time of writing (December 2026), so each user decides whether to use it. Users who never drag an event see no difference.

The likely support issue is a meeting moved by mistake on a small screen, or a meeting moved without the attendees being told. Microsoft has not said whether a drag sends a meeting update, so the helpdesk should confirm this on a test device before users start asking.

## Risk assessment

**Data exposure**
- No change documented: the roadmap describes the gesture as rescheduling events in the user's calendar, and Microsoft documents no new data access for it.

**Security & identity**
- No change: Microsoft documents no new permission, sign-in or connection for this gesture.

**Autonomy & actions**
- A drag changes an event's time directly from the calendar view. Microsoft has not said whether moving a meeting the user organises notifies attendees, or what happens when an attendee drags a meeting they did not organise. Confirm both on a test device before you tell users what to expect.

**Change & support**
- Expect some questions from users who move an event by accident. The Outlook for iOS and Android app configuration reference lists no key for this gesture at the time of writing (December 2026), so the helpdesk answer is how to move the event back, not a policy change.

## Cost and licensing

The gesture is part of the Outlook for iOS and Android app. According to the Outlook for iOS and Android FAQ on Microsoft Learn, the app is free for consumer use, but commercial users need an Office 365 or Microsoft 365 subscription that includes the Office desktop applications. The same page says users with Office 365 Enterprise E1, Office 365 F1, Office 365 A1, Microsoft 365 Business Basic or an Exchange Online licence alone may use the app only on devices with integrated screens of 10.1 inches diagonally or less.

Microsoft documents no meter for this feature, and no licence or price specific to it is published. The only indirect cost is the time it takes to tell users and the helpdesk.

## Scope

- **Users:** commercial users of Outlook for iOS and Android who hold a subscription that licenses the app (see Cost and licensing).
- **Views:** day and multi-day views of the calendar, according to the roadmap item.
- **Platforms:** Android and iOS, as the roadmap record lists them.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC and GCC High, as the roadmap record lists them.
- **Roles:** Microsoft documents no admin role or setting for the feature.
- **Rollout:** the roadmap item lists it as Launched, General Availability, with a target of August CY2026. Microsoft has not published a minimum app version.

## Governance guidance

### Before rollout
- Test on an iOS and an Android device whether dragging a meeting you organise sends an update to attendees, and whether attendees can drag meetings they did not organise.
- Add a short helpdesk note on moving an event back after an accidental drag in day or multi-day view.

### At rollout
- Tell Outlook mobile users, in your usual app update channel, that events can now be moved by dragging in day and multi-day views, and include what you found about meeting updates.

### After rollout
- Track helpdesk tickets about meetings moved by mistake from Outlook mobile, and raise them with Microsoft if they become a pattern.
- Check the Outlook for iOS and Android app configuration reference for a new key covering this gesture.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can reschedule calendar events by dragging them in Outlook for iOS and Android</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft documents no switch for this gesture at the time of writing (December 2026). The app configuration reference lists calendar keys for sync, sharing and notifications only.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin control for this gesture at the time of writing (December 2026). The Outlook for iOS and Android app configuration reference, which lists the keys Microsoft Intune can push to the app, includes calendar keys for native calendar sync, calendar sharing and calendar notifications, but none for rescheduling events by dragging. The table records that gap.

## Open questions

- Does dragging a meeting that the user organises send an update to attendees automatically, or does Outlook ask first? Watch the Outlook for iOS and Android support pages.
- Can an attendee drag a meeting they did not organise, and if so, does the change stay on their own calendar only?
- Which minimum versions of Outlook for iOS and Outlook for Android include the gesture?
- Will Microsoft add an app configuration key to turn the gesture off for managed users? Watch the Outlook for iOS and Android app configuration reference.

<!-- rationale
risk: Low. The roadmap describes moving events within the user's calendar view, and Microsoft documents no new data access, permission or connection for it.
cost: Low. It is part of the Outlook for iOS and Android app, which needs a qualifying Microsoft 365 or Office 365 subscription for commercial use; the only cost is telling users and the helpdesk.
impact: Low. Only Outlook mobile users who choose to drag an event in day or multi-day view notice it; nothing changes for users who keep editing events the existing way.
-->

<!-- verifier-findings (2026-12-07, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing: Microsoft Learn does not describe this feature yet / absence: Microsoft Learn does not describe drag-to-reschedule as of December 2026, so feature behaviour is documented only by the roadmap. | Found: ## August 21, 2026 *Build 5.2632.0* ### Feature updates ### iOS - You can now reschedule events by dragging them to a new time slot in your calendar. This feature is available in single- and multi-day views. | Fix: Replace the first sentence of that paragraph with: 'Microsoft Learn documents drag-to-reschedule in single- and multi-day views for iOS in the August 21, 2026 release notes for build 5.2632.0.' Add https://learn.microsoft.com/officeupdates/release-notes-outlook-mobile#august-21,-2026 to sources. Retain the following sentence about what the roadmap description does not specify. | Source: https://learn.microsoft.com/officeupdates/release-notes-outlook-mobile#august-21,-2026
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Scope: Rollout; Open questions: minimum versions / absence: Microsoft has not published an explicit minimum app version for the gesture. | Found: Searched: 'Outlook iOS Android drag drop reschedule calendar day multi day meeting update attendees minimum version'. Read mobile release notes: no explicit minimum stated, but the August 21, 2026 iOS feature update identifies build 5.2632.0. | Fix: Replace 'Microsoft has not published a minimum app version' with 'The August 21, 2026 iOS release notes list the gesture under build 5.2632.0; this is a documented release build, not an explicit minimum-version guarantee.' Cite https://learn.microsoft.com/officeupdates/release-notes-outlook-mobile#august-21,-2026.
-->
