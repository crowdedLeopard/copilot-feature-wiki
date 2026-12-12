---
title: "Outlook mobile: users customise the order and placement of actions in the compose toolbar"
slug: "outlook-updated-compose-actions-in-outlook-mobile"
roadmapId: 525364
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook for iOS and Android gets an updated compose toolbar whose actions each user can reorder and place. No licence or setting changes; administrators only need to update user guidance and brief the service desk."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High"]
platforms: ["Android","iOS"]
targetDate: "December CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Included in the Outlook for iOS and Android app. Microsoft's FAQ says commercial users need an Office 365 or Microsoft 365 subscription that includes the Office desktop applications, with E1, F1, A1, Business Basic and Exchange Online-only licences limited to devices with screens of 10.1 inches or less."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["outlook","mobile","android","ios","gcc","gcc-high"]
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
  - title: "Microsoft 365 Roadmap: Outlook: Updated Compose Actions in Outlook Mobile"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=525364"
    kind: "roadmap"
videos: []
related: ["outlook-copilot-chat-sheet-ux-update-for-mobile","outlook-send-availability-in-outlook-mobile-apps"]
controls:
  - governs: "Organisation-wide setting to fix, lock or reset the compose toolbar layout in Outlook mobile"
    scope: "app"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin centre setting or app configuration key for the compose toolbar at the time of writing (December 2026); each user arranges it."
confidence: "medium"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2026-02-13T00:15:26"
changes:
  - date: "2026-12-12"
    note: "New briefing: launched compose toolbar customisation in Outlook mobile, with the Android release build, licensing and the absence of an admin setting."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 30 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-12"
    note: "Corrected the after-rollout checklist: it no longer calls the earlier compose toolbar fixed, since the release notes show toolbar rearranging since 2024; it now advises replacing screenshots that no longer match."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 39 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-12"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 39
  confirmed: 37
  unconfirmed: 2
  contradicted: 0
  attempts: 2
  hash: "5c8e5f1ede07f1c962e31dd543f0d9e3"
---

## What's changing

Outlook for iOS and Android is getting an updated toolbar in the email compose window, and each user can change the order and placement of the actions on it. The roadmap item states: "We are updating the toolbar when composing an email so you can customize the order and placement of the actions to suit your needs."

Microsoft's [release notes for Outlook mobile](https://learn.microsoft.com/officeupdates/release-notes-outlook-mobile) record the change for Android in build v5.2547.0 of December 2, 2025: "We updated the toolbar to allow users to customize it when composing an email." The iOS entries in those notes from October 29, 2025 to January 8, 2026 list only fixes, so the iOS release of this change is not recorded there. Microsoft Learn has no page that describes the new toolbar in more detail, so what it offers beyond reordering and placing actions is the roadmap's description.

The release notes say Outlook mobile updates arrive weekly and that features roll out over a period of time, so the toolbar reaches users with the app update rather than through an administrator setting. Customising it is each user's choice.

The roadmap item is **Launched**, General Availability, with a target of December CY2025, for Android and iOS in Worldwide (Standard Multi-Tenant), GCC and GCC High.

## Why it matters

This is a layout change: the roadmap item and the release notes describe reordering and placing compose actions, not new ones. What changes is where people find them. Because every user can arrange the toolbar differently, screenshots in internal how-to guides and service desk scripts that say "tap the third icon" stop matching what a given user sees.

If nobody acts, users receive the updated toolbar with an app update and can rearrange it or leave it as it is. Expect a short rise in "where has the attach or schedule button gone" calls on mobile, and plan guidance that names actions rather than positions.

## Risk assessment

**Data exposure**
- No change described: the roadmap item and release notes cover the order and placement of compose actions and mention no new data access.

**Security & identity**
- No change described: neither source mentions sign-in, app protection policies or Conditional Access for Outlook mobile.

**Autonomy & actions**
- No change described: the item is about where compose actions sit, not about anything the app does without the user.

**Change & support**
- Each user's layout can differ, so a support call that relies on button position can go wrong. Microsoft Learn documents no administrator setting to fix or reset the layout at the time of writing (December 2026), so guidance has to name actions rather than positions.

## Cost and licensing

The toolbar is part of the Outlook for iOS and Android app. The [Outlook for iOS and Android in Exchange Online FAQ](https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-faq) says commercial users require an Office 365 or Microsoft 365 subscription that includes the Office desktop applications, and that users with Office 365 Enterprise E1, Office 365 F1, Office 365 A1, Microsoft 365 Business Basic or an Exchange Online licence only may use the app on devices with integrated screens of 10.1 inches diagonally or less.

The FAQ licenses the app as a whole; Microsoft publishes no separate licence, meter or charge for this feature. The indirect cost is the time to update mobile user guides and service desk scripts.

## Scope

- **Users:** everyone who composes email in Outlook for iOS or Outlook for Android under a licence the FAQ above allows.
- **Platforms:** Android and iOS, as the roadmap record lists them. The release notes record the Android change in build v5.2547.0 (December 2, 2025); no iOS build is named for it.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC and GCC High, as the roadmap record lists them.
- **Rollout:** through Outlook mobile app updates, which the release notes say roll out to users over a period of time.
- **Roles:** none; each user customises their own toolbar.

## Governance guidance

### Before rollout
- Update mobile email user guides so that steps name each compose action (attach, schedule, format) rather than its position on the toolbar.
- Brief the service desk that each user can reorder the compose toolbar, so callers may not see buttons in the same place as the agent.

### At rollout
- Confirm on a test Android device running Outlook build v5.2547.0 or later that the compose toolbar can be customised, and capture screenshots for the guides.
- Confirm on a test iOS device which Outlook build brings the updated toolbar, since the release notes name no iOS build.

### After rollout
- Watch service desk tickets about missing compose actions in Outlook mobile for the first weeks after the app update reaches users.
- Review toolbar screenshots in internal help pages and replace those that no longer match the current app.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Organisation-wide setting to fix, lock or reset the compose toolbar layout in Outlook mobile</strong><br><small>App</small><br><small class="controls__note">Microsoft Learn documents no admin centre setting or app configuration key for the compose toolbar at the time of writing (December 2026); each user arranges it.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Outlook for iOS and Android accepts app configuration settings delivered through Microsoft Intune or another unified endpoint management tool, but the general settings Microsoft documents for it (such as Suggested replies, Text Predictions and Default Font) include none for the compose toolbar at the time of writing (December 2026). The layout is therefore each user's choice, and no administrator role is involved.

## Open questions

- Which Outlook for iOS build brings the updated compose toolbar? Watch the [Outlook mobile release notes](https://learn.microsoft.com/officeupdates/release-notes-outlook-mobile).
- Will Microsoft add an app configuration key to set or lock a default toolbar layout for managed devices? Watch the Outlook for iOS and Android app configuration page.
- Does a user's customised layout carry across devices or survive reinstalling the app?
- Can a user reset the toolbar to Microsoft's default layout, and where is that option?

<!-- rationale
risk: Low. Microsoft describes a change to the order and placement of compose toolbar actions each user already sees; no new data access or new action is described.
cost: Low. The feature is part of the Outlook mobile app, which commercial users need an eligible Microsoft 365 or Office 365 subscription to use; the only extra cost is updating guides and service desk scripts.
impact: Medium. Everyone who writes email in Outlook for iOS or Android sees the updated toolbar; administrators and desktop-only users see nothing.
-->

<!-- verifier-findings (2026-12-12, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] summary / licensing: The updated compose toolbar requires no licence changes. | Found: Searched: Outlook mobile updated compose actions toolbar license pricing meter charge. Opened Outlook mobile release notes and the Exchange Online Outlook mobile FAQ; the FAQ states app-level eligibility, not a no-licence-change guarantee for this feature. | Fix: Replace 'No licence or setting changes; administrators only need to update user guidance and brief the service desk.' with 'No feature-specific licence or admin control is documented; update user guidance and brief the service desk.'
- [unsupported, blocker] rationale: cost / cost: Updating guides and service desk scripts is the only extra cost of this feature. | Found: Searched: Outlook mobile updated compose actions toolbar license pricing meter charge. Opened the Outlook mobile FAQ and release notes; no passage states that this feature has no other extra cost. Absence of a published separate charge does not establish that guarantee. | Fix: Replace 'the only extra cost is updating guides and service desk scripts' with 'plan for time to update guides and service desk scripts; no separate feature price or meter is published'. Keep the low cost rating.
-->
