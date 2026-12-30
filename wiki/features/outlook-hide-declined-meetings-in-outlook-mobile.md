---
title: "Outlook mobile: hide declined meetings in the iOS and Android calendar"
slug: "outlook-hide-declined-meetings-in-outlook-mobile"
roadmapId: 526795
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook for iOS and Android users who show declined events in new Outlook can hide those events in the mobile calendar. Each user chooses; Microsoft documents no admin setting for it, so the work is helpdesk awareness."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","iOS"]
targetDate: "January CY2026"
previewDate: null
risk: "low"
cost: "none"
impact: "low"
defaultState: "user-opt-in"
action: "none"
licensing:
  model: "included"
  notes: "Part of the Outlook for iOS and Android app. The Outlook mobile FAQ says commercial users need a qualifying Office 365 or Microsoft 365 subscription; Microsoft publishes no licence or charge specific to this option."
audiences: ["end-user","change-adoption","m365-admin"]
tags: ["outlook","outlook-calendar","mobile","ios","android","new-outlook"]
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
  - title: "Set-MailboxCalendarConfiguration"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxcalendarconfiguration?view=exchange-ps"
    kind: "learn"
  - title: "Outlook: Hide Declined Meetings in Outlook Mobile"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=526795"
    kind: "roadmap"
videos: []
related: ["outlook-keep-invitations-after-responding-in-outlook-mobile","outlook-follow-meetings-in-outlook-mobile","outlook-duplicate-events-in-outlook-mobile-apps","outlook-filter-messages-by-events"]
controls:
  - governs: "Admin setting that shows or hides declined events in Outlook for iOS and Android"
    scope: "user"
    ui: null
    api: null
    note: "Microsoft documents the option as each user's choice in the app; no Intune app configuration key or Exchange Online parameter is documented for it."
confidence: "medium"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-03-10T23:00:58"
changes:
  - date: "2026-12-11"
    note: "New briefing: user option to hide declined meetings in Outlook mobile, with the roadmap and release notes differences on location and Android availability."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 33 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 36 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 33 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 33
  confirmed: 32
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "fccd0befa1eef4f73505bafe5d5f4550"
---

## What's changing

Outlook for iOS and Android gains an option to hide meetings the user has declined from the mobile calendar. The roadmap item states that it applies to people who have enabled **Show declined events** in new Outlook, and that hiding them filters declined events out of the mobile calendar while keeping them visible in new Outlook.

The Outlook mobile release notes list the feature under **iOS** in build 5.2605.0, dated 13 February 2026: if “Show declined events in your calendar” is enabled in new Outlook on the desktop, the user can use the Calendar's **Filter** to show or hide declined events in the app without affecting their display on the desktop. The two sources describe the option in different places. The roadmap gives **Settings > Calendar > Hide Declined Events**; the release notes give the Calendar's Filter. The release notes also list the feature for iOS only, while the roadmap lists both iOS and Android.

The roadmap item is **Launched**, General Availability, with a target of January CY2026, for Worldwide (Standard Multi-Tenant). The release notes say Microsoft often rolls out features over a period of time, so a user may see the release note before the option reaches their app.

## Why it matters

This is a personal view setting, not a policy. It gives users who keep declined meetings visible on the desktop a way to tidy the phone calendar, and Microsoft documents no admin setting that turns it on, off or sets its default. If nobody acts, users simply have one more calendar option to choose.

The support angle is the only real one: a user who hides declined events on the phone and forgets will see a meeting in new Outlook that is missing on mobile. Because the roadmap and the release notes point to different places for the option, helpdesk staff should check both when walking a user through it.

## Risk assessment

**Data exposure**
- No change: the option changes which events the mobile calendar displays, and Microsoft describes no new data access or sharing.

**Security & identity**
- No change: Microsoft describes no new sign-in, permission or account behaviour for this option.

**Autonomy & actions**
- No change: the user chooses whether to hide declined events; nothing acts on the calendar automatically.

**Change & support**
- A user who hides declined events on the phone sees them in new Outlook but not in Outlook mobile, which can read as a sync fault. The release notes say the mobile choice does not affect desktop display.
- The roadmap places the option at Settings > Calendar > Hide Declined Events, the release notes at the Calendar's Filter. Instructions written from one source may not match what users see.
- The release notes list the option for iOS only, although the roadmap lists Android too, so Android users may not find it.

## Cost and licensing

**Licence.** The option is part of Outlook for iOS and Android. The Outlook mobile FAQ on Microsoft Learn says commercial users require an Office 365 or Microsoft 365 subscription that includes the Office desktop applications (for example Microsoft 365 Apps for enterprise, Office 365 Enterprise E3 or E5), and that users with subscriptions such as Office 365 Enterprise E1, Office 365 F1, Microsoft 365 Business Basic or an Exchange Online licence alone may use the app on devices with integrated screens of 10.1 inches diagonally or less.

**Meter and caps.** Microsoft publishes no separate licence, price or meter for this option.

**Indirect cost.** Helpdesk time to explain why a declined meeting shows on the desktop but not on the phone.

## Scope

- **Users:** Outlook for iOS and Android users with work or school accounts who have turned on Show declined events in new Outlook, according to the roadmap item and the release notes.
- **Platforms:** iOS and Android on the roadmap record; the release notes list the feature for iOS in build 5.2605.0 (13 February 2026).
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Release phase:** General Availability; status Launched.
- **Admin roles:** Microsoft documents no admin setting, and so no admin role, for this option at the time of writing (December 2026).
- **Rollout:** through app updates; the release notes say features often roll out over a period of time.

## Governance guidance

### Before rollout
- Tell helpdesk staff that users can hide declined meetings in Outlook mobile, and that hidden events stay visible in new Outlook.
- Give helpdesk both documented locations for the option: Settings > Calendar > Hide Declined Events (roadmap) and the Calendar's Filter (release notes).

### At rollout
- Check that managed iPhones and iPads run Outlook for iOS build 5.2605.0 or later before pointing users to the option.
- Confirm on an Android test device whether the option is present, since the release notes list it for iOS only.
- Add one line to user guidance for people who keep declined events visible in new Outlook, explaining how to hide them on the phone.

### After rollout
- Check the mobile declined-events filter first when a user reports a meeting that appears in new Outlook but not on their phone.
- Watch the Outlook mobile release notes for an Android entry for this option.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Admin setting that shows or hides declined events in Outlook for iOS and Android</strong><br><small>User</small><br><small class="controls__note">Microsoft documents the option as each user's choice in the app; no Intune app configuration key or Exchange Online parameter is documented for it.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft documents this as a choice each user makes in the app. The Intune app configuration keys for Outlook for iOS and Android include calendar settings such as calendar sync and calendar sharing, but none for declined events at the time of writing (December 2026). The Exchange Online reference for Set-MailboxCalendarConfiguration lists a Boolean -PreserveDeclinedMeetings parameter with no description; Microsoft does not say whether it relates to Show declined events or to Outlook mobile, so it is not given as a control here.

## Open questions

- Is the option available in Outlook for Android, and from which build? The roadmap lists Android but the release notes list only iOS; watch the Outlook mobile release notes.
- Where does the option sit in the app: Settings > Calendar > Hide Declined Events, as the roadmap says, or the Calendar's Filter, as the release notes say?
- Will Microsoft add an Intune app configuration key so organisations can set the default for managed users? Watch the Outlook for iOS and Android app configuration page.
- What does the Exchange Online -PreserveDeclinedMeetings parameter of Set-MailboxCalendarConfiguration do, and does it affect which declined events reach Outlook mobile?

<!-- rationale
risk: Low. Each user decides whether declined events appear in the mobile calendar, and the release notes say the choice does not change what the desktop shows. Microsoft describes no change to data or access.
cost: None. The option sits inside Outlook for iOS and Android, which the Outlook mobile FAQ says commercial users are licensed for through qualifying Microsoft 365 or Office 365 subscriptions; no separate charge is published.
impact: Low. The roadmap and release notes describe the option for users who have turned on Show declined events in new Outlook; only those who then hide them on their phone see a difference.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: Every control the governance checklist tells readers to check has a corresponding controls-table row. | Found: Check the mobile declined-events filter first when a user reports a meeting that appears in new Outlook but not on their phone. | The table lists only: Admin setting that shows or hides declined events in Outlook for iOS and Android. | Fix: Remove the After rollout bullet 'Check the mobile declined-events filter first when a user reports a meeting that appears in new Outlook but not on their phone.' It names a user control absent from the table; Why it matters already explains the support scenario.
-->
