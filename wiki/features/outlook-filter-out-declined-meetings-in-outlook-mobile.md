---
title: "Outlook mobile: hide declined meetings from the calendar view"
slug: "outlook-filter-out-declined-meetings-in-outlook-mobile"
roadmapId: 529848
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook for iOS and Android adds a calendar filter that lets users who show declined meetings in new Outlook or Outlook on the web hide them on their phone. Users choose it; Microsoft documents no admin setting for it."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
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
  notes: "Included with Outlook for iOS and Android. The Outlook for iOS and Android FAQ says commercial users need a Microsoft 365 or Office 365 subscription that includes the Office desktop apps, or one of the listed plans for small-screen devices."
audiences: ["m365-admin","change-adoption"]
tags: ["outlook","outlook-calendar","mobile","ios","android","new-outlook","gcc","gcc-high","dod"]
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
  - title: "Microsoft 365 Roadmap item 529848"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=529848"
    kind: "roadmap"
videos: []
related: ["outlook-keep-invitations-after-responding-in-outlook-mobile","outlook-filter-messages-by-events","outlook-follow-meetings-in-outlook-mobile","outlook-duplicate-events-in-outlook-mobile-apps"]
controls:
  - governs: "Admin setting to allow, hide or force the declined-meetings filter in Outlook for iOS and Android"
    scope: "tenant"
    ui: null
    api: null
    note: "Set-MailboxCalendarConfiguration lists -PreserveDeclinedMeetings (Exchange Online) with no description at the time of writing; what it changes is not documented."
confidence: "medium"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-03-10T23:00:58"
changes:
  - date: "2026-12-11"
    note: "New briefing: user-chosen filter to hide declined meetings in Outlook mobile, listed for iOS in build 5.2605.0; no admin setting documented."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 37 statements confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 36 statements confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 41 statements confirmed"
version: 1
verification:
  status: "verified"
  date: "2026-12-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 41
  confirmed: 41
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "4a579cb2f0cb7460b95452822c8c3d24"
---

## What's changing

Outlook for iOS and Android gets a calendar filter that hides meetings the user has declined. Microsoft's Outlook mobile release notes list it for iOS in build 5.2605.0, dated 13 February 2026: if “Show declined events in your calendar” is enabled in new Outlook on the desktop, the user can use the calendar's Filter to show or hide declined events in the mobile app "without affecting their display on your desktop".

The roadmap item describes the same change for both Android and iOS, and names the desktop setting “Show declined meetings” in new Outlook or Outlook on the web. The release notes list the change under iOS, and no Android entry in them mentions declined events at the time of writing (December 2026). Microsoft Learn has no page describing the desktop setting itself.

The roadmap item's status is Launched, in General Availability, with a target of January CY2026, for Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD.

## Why it matters

For a service owner this is a support note, not a governance decision. The filter is something each user picks in the mobile calendar, and it applies only to users who already show declined meetings on the desktop or web, so nothing changes for anyone who does not use it.

The one thing to expect is a mismatch between devices: a user who hides declined meetings on their phone still sees them in new Outlook, because the release notes say the mobile filter does not affect the desktop display. Service desk staff who know the filter exists can answer a "meeting missing on my phone" call in a minute rather than escalating it as a sync fault.

## Risk assessment

**Data exposure**
- No change: the release notes describe a filter on which events the mobile calendar shows, and Microsoft describes no new access to or sharing of calendar data.

**Security & identity**
- No change: nothing in the roadmap item or the release notes touches sign-in, permissions or delegates.

**Autonomy & actions**
- No change: the filter shows or hides declined events, and Microsoft describes no action on the meeting or on the user's response.

**Change & support**
- A user who hides declined meetings on the phone still sees them on the desktop, which can be reported as a sync fault.
- The roadmap lists Android and iOS, while the release notes list the change for iOS only so far, so Android users may not see the filter yet.

## Cost and licensing

The filter is part of Outlook for iOS and Android. The [Outlook for iOS and Android FAQ](https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-faq) says commercial users require a Microsoft 365 or Office 365 subscription that includes the Office desktop applications (it names Microsoft 365 Apps for Business, Microsoft 365 Business Standard, Microsoft 365 Apps for enterprise, Office 365 Enterprise E3 and Office 365 Enterprise E5, or the corresponding Government or Education plans). It also says users with Office 365 Enterprise E1, Office 365 F1, Office 365 A1, Microsoft 365 Business Basic, or an Exchange Online licence without Office, may use the app on devices with integrated screens 10.1" diagonally or less.

Neither the roadmap item nor the release notes name a separate licence or meter for this filter. The indirect cost is a line in service desk and user guidance.

## Scope

- **Users:** people using Outlook for iOS and Android who have enabled the show-declined setting in new Outlook (the release notes) or in new Outlook or Outlook on the web (the roadmap item).
- **Platforms:** the roadmap item lists Android and iOS. The release notes list the filter for iOS in build 5.2605.0 (13 February 2026).
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap item lists them.
- **Roles:** the release notes describe the filter as each user's choice in the app's calendar.
- **Rollout:** the release notes say features may roll out over a period of time, so a user may see a release-notes item before or after a colleague does.

## Governance guidance

### Before rollout
- Tell the service desk that Outlook for iOS can hide declined meetings through the calendar's Filter, and that the desktop calendar still shows them.
- Note the build: the release notes list the filter in Outlook for iOS build 5.2605.0.

### At rollout
- Add one line to Outlook mobile user guidance: the declined-meetings filter changes the phone's view only, not new Outlook on the desktop.

### After rollout
- Watch the Outlook mobile release notes for an Android entry before telling Android users to look for the filter.
- Watch the Set-MailboxCalendarConfiguration reference for a description of -PreserveDeclinedMeetings before scripting it for any mailbox.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Admin setting to allow, hide or force the declined-meetings filter in Outlook for iOS and Android</strong><br><small>Tenant</small><br><small class="controls__note">Set-MailboxCalendarConfiguration lists -PreserveDeclinedMeetings (Exchange Online) with no description at the time of writing; what it changes is not documented.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting for this filter at the time of writing (December 2026): the Outlook for iOS and Android app configuration reference lists calendar keys for native sync, sharing and notifications, but none for declined meetings. The filter is chosen by each user.

The Exchange Online `Set-MailboxCalendarConfiguration` reference lists a `-PreserveDeclinedMeetings` Boolean parameter, marked as available only in the cloud-based service, whose description has not been written. Microsoft does not document what it changes or whether it is the setting the roadmap item calls “Show declined meetings”, so it is not given here as a control for this feature.

## Open questions

- Has the declined-meetings filter reached Outlook for Android, and in which build? Watch the Outlook mobile release notes.
- What does `-PreserveDeclinedMeetings` in Set-MailboxCalendarConfiguration set, and is it the desktop show-declined setting this filter depends on? Watch the cmdlet reference.
- Is the desktop show-declined setting stored with the mailbox, so that it applies on every device a user signs in to? Watch the Outlook support documentation.

<!-- rationale
risk: Low. The change is a view filter in the mobile calendar that each user applies, and Microsoft's release notes say it does not change how declined events display on the desktop.
cost: None. The filter is part of Outlook for iOS and Android, which Microsoft's FAQ says commercial users get with a qualifying Microsoft 365 or Office 365 subscription.
impact: Low. Only users who show declined meetings in their desktop or web calendar, and then choose to hide them on their phone, see a difference.
-->
