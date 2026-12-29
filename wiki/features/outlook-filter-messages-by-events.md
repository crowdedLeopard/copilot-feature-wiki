---
title: "Outlook mobile: filter the message list to show calendar invitations"
slug: "outlook-filter-messages-by-events"
roadmapId: 568760
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook for iOS and Android users can pick Events from the message filter to see only calendar invitations. Launched; Microsoft documents no admin setting for it, so the only work is telling users and the help desk."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High"]
platforms: ["Android","iOS"]
targetDate: "August CY2026"
previewDate: null
risk: "low"
cost: "none"
impact: "low"
defaultState: "user-opt-in"
action: "none"
licensing:
  model: "included"
  notes: "Comes with Outlook for iOS and Android. Commercial use of the app requires a Microsoft 365 or Office 365 subscription that includes the Office desktop apps, or, on devices with screens of 10.1\" or less, plans such as Office 365 E1, F1, A1 or Microsoft 365 Business Basic (Outlook mobile FAQ)."
audiences: ["m365-admin","change-adoption"]
tags: ["outlook","mobile","ios","android","gcc","gcc-high"]
sources:
  - title: "Microsoft 365 Roadmap 568760"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=568760"
    kind: "roadmap"
  - title: "Release notes for Outlook mobile"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-mobile"
    kind: "learn"
  - title: "Outlook for iOS and Android in Exchange Online: FAQ"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-faq"
    kind: "learn"
  - title: "Deploying Outlook for iOS and Android app configuration settings in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune"
    kind: "learn"
videos: []
related: ["outlook-duplicate-events-in-outlook-mobile-apps","outlook-book-a-workspace-when-creating-an-event","outlook-enhanced-user-interface-updates-for-iphone-and-ipad"]
controls:
  - governs: "Whether the Events filter is available in Outlook for iOS and Android"
    scope: "tenant"
    ui: null
    api: null
    note: "Users choose the filter themselves; the Outlook mobile app configuration settings include no key for message list filters."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-09-30T23:31:03"
changes:
  - date: "2026-12-07"
    note: "New briefing: Events filter for calendar invitations in Outlook mobile, launched; the release notes list it for iOS only so far."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 35 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 36 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 39 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 39
  confirmed: 38
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "643dca8fa566cdff32149a0e97b83cc9"
---

## What's changing

Outlook for iOS and Android adds **Events** to the message list filter, so a user can show only calendar invitations in their mail. The roadmap item and the Outlook mobile release notes describe it in the same words: go to the filter and select Events from the drop-down.

Microsoft describes nothing beyond that sentence: no change to the default message list, no new setting and no admin step. Using the filter is the user's choice each time.

The roadmap item is **Launched** (General Availability), with a target of August CY2026, for Android and iOS, in Worldwide, GCC and GCC High. The sources differ on platforms: the [Outlook mobile release notes](https://learn.microsoft.com/officeupdates/release-notes-outlook-mobile) list the Events filter under **iOS** in build 5.2631.0 (August 13, 2026), while the Android entry for that build reads "Various fixes to functionality and performance." The release notes also say features are often rolled out over a period of time, so the option may reach users after the build does.

## Why it matters

This is a convenience for people who manage meeting requests from their phone, and it gives administrators nothing to configure. Its practical effect on a tenant is support load: users who hear about it may ask why they cannot see it, and the likely answers are an older app build, the gradual rollout the release notes describe, or, on Android, that the release notes have not yet listed it for that platform.

If nobody acts, the option is simply there for users who look for it; Microsoft describes no change to the message list users see by default.

## Risk assessment

**Data exposure**
- No change: Microsoft describes the filter as narrowing the user's own messages to calendar invitations, with no new data source.

**Security & identity**
- No change: Microsoft describes no new sign-in, permission or account for this feature.

**Autonomy & actions**
- No change: the filter is described as a view of messages; Microsoft describes no action it takes on messages or meetings.

**Change & support**
- Users may report the option as missing. The release notes list it for iOS only in build 5.2631.0 and say features roll out over time, so the help desk should check the app build and platform before escalating.

## Cost and licensing

The feature sits inside Outlook for iOS and Android, so it takes that app's licence. The [Outlook for iOS and Android FAQ](https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-faq) says commercial users require an Office 365 or Microsoft 365 subscription that includes the Office desktop applications (Microsoft 365 Apps for Business, Microsoft 365 Business Standard, Microsoft 365 Apps for enterprise, Office 365 Enterprise E3, Office 365 Enterprise E5, or the corresponding Government or Education versions). Users with Office 365 Enterprise E1, Office 365 F1, Office 365 A1, Microsoft 365 Business Basic, or an Exchange Online licence without Office, may use the app on devices with integrated screens 10.1" diagonally or less.

Microsoft publishes no separate licence, meter or charge for the Events filter. The indirect cost is a line in user communications.

## Scope

- **Users:** people who use Outlook for iOS and Android with a work account licensed as described under Cost and licensing.
- **Platforms:** the roadmap lists Android and iOS; the release notes list the filter under iOS in build 5.2631.0 (August 13, 2026) and not under Android in that build.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC and GCC High, as the roadmap record lists them.
- **Rollout:** the release notes say features are often rolled out over a period of time, so the option can appear after the build is installed.
- **Admin roles:** none apply, as Microsoft documents no setting for this filter.

## Governance guidance

### Before rollout
- Record that the feature is already launched and that Microsoft documents no admin setting for it, so no configuration change is needed.
- Brief the help desk that the Events option appears in the Outlook mobile message filter and is listed for iOS from build 5.2631.0.

### At rollout
- Add one line to the next mobile tips message: open the filter in the message list and select Events to see only calendar invitations.
- Tell Android users who ask that the release notes have not yet listed the filter for their platform.

### After rollout
- Watch the Outlook mobile release notes for an Android entry for the Events filter.
- Show users who report missing mail how to clear the Events filter in the message list.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Events filter is available in Outlook for iOS and Android</strong><br><small>Tenant</small><br><small class="controls__note">Users choose the filter themselves; the Outlook mobile app configuration settings include no key for message list filters.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant, user or app configuration setting that turns the Events filter on or off at the time of writing (December 2026). The Outlook for iOS and Android app configuration settings, delivered through Microsoft Intune or another unified endpoint management tool, customise in-app defaults such as Focused Inbox and Organize mail by thread; none of them covers message list filters.

## Open questions

- When will the Events filter reach Outlook for Android, given that the release notes list it under iOS only? Watch the Outlook mobile release notes.
- Does the Events filter include meeting updates and cancellations as well as new invitations? Watch the release notes and Outlook mobile support articles.
- Does the filter work in shared and delegate mailboxes added to the app? Microsoft has not said; watch the release notes.

<!-- rationale
risk: Low. The filter narrows the user's own message list to calendar invitations; Microsoft's description adds no new data access, sharing or automated action.
cost: None. The filter is part of Outlook for iOS and Android, which commercial users already need a qualifying Microsoft 365 or Office 365 subscription to use; no separate licence or meter is published for it.
impact: Low. Mobile users notice it only if they open the filter and choose Events; Microsoft describes no change to the default message list.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] What's changing: second paragraph / behaviour: Using the filter is the user's choice each time. | Found: Searched: Outlook mobile Events filter default reset persistence; "Outlook" "Events" "filter" "persists". Read release notes: selection is documented, but Events persistence on both platforms is not; the March 2024 iOS reset entry does not establish it. | Fix: Replace 'Using the filter is the user's choice each time.' with 'Users select Events from the filter drop-down.'
-->
