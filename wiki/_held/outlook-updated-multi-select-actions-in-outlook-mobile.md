---
title: "Outlook for iOS: customisable toolbar when several emails are selected"
slug: "outlook-updated-multi-select-actions-in-outlook-mobile"
roadmapId: 525365
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook for iOS users get an updated toolbar when they select several emails, and can change the order and placement of its actions. Launched; no admin setting is documented, so the work is telling users and the service desk."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["GCC","GCC High","DoD"]
platforms: ["iOS"]
targetDate: "December CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Part of the Outlook for iOS app. The Outlook mobile FAQ says commercial users need an Office 365 or Microsoft 365 subscription that includes the Office desktop applications, with some plans limited to devices of 10.1 inches or less. Nothing specific to this toolbar is published."
audiences: ["service-owner","end-user","change-adoption"]
tags: ["outlook","mobile","ios","user-experience","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap: Outlook: Updated Multi-Select Actions in Outlook Mobile"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=525365"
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
related: ["outlook-filter-messages-by-events","outlook-drag-and-drop","outlook-duplicate-events-in-outlook-mobile-apps"]
controls:
  - governs: "Admin setting that fixes or presets the actions on the multi-email selection toolbar"
    scope: "user"
    ui: null
    api: null
    note: "Not among the published Outlook for iOS and Android app configuration keys at the time of writing (December 2026); the layout is each user's choice."
confidence: "low"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2026-02-13T00:15:26"
changes:
  - date: "2026-12-12"
    note: "New briefing: launched update to the Outlook for iOS multi-select toolbar, with licensing from the Outlook mobile FAQ and no documented admin setting."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 33 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 39 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 43 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-31"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 43
  confirmed: 40
  unconfirmed: 3
  contradicted: 0
  attempts: 1
  hash: "a9664e9c1f3f8b01eefd222c005eaeb5"
---

## What's changing

Outlook for iOS has an updated toolbar for when a user selects several emails at once, and each user can change the order and placement of the actions on it. The roadmap item describes it as an update to the toolbar shown when selecting multiple emails, "so you can customize the order and placement of the actions to suit your needs".

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. Microsoft has not published which actions the toolbar carries, what order it starts in, or where a user makes the change.

The roadmap item lists the change as **Launched**, General Availability, with a target of December CY2025, for iOS, and lists the GCC, GCC High and DoD clouds. Outlook for iOS is updated through the App Store, and the Outlook mobile release notes say Microsoft often rolls features out over a period of time, so users on the same build may not all see it at once.

## Why it matters

This is a change to something users touch every day: selecting a batch of emails to delete, move, archive or mark. Microsoft has not stated whether every iOS user gets the updated toolbar automatically, but the roadmap describes it as an update to the existing toolbar, so expect users to notice that the actions they use on a selection have moved, and expect some of them to rearrange the toolbar so that it differs from colleagues' and from your guides.

The roadmap item describes no change to what data Outlook reaches or who can act on a mailbox. The practical exposure is support load: screenshots in training material go out of date, and service desk staff cannot assume where a user's bulk-action buttons sit.

## Risk assessment

**Data exposure**
- No change: the roadmap item describes a rearrangement of the actions on selected emails, not new access to mail or new places to send it.

**Security & identity**
- No change: the item names no new sign-in, permission or account behaviour.

**Autonomy & actions**
- A user who moves a destructive action, such as delete, to a more prominent spot may act on a whole selection by mistake. Microsoft documents no admin setting to fix the toolbar's layout (see the controls table).

**Change & support**
- Because each user can reorder the toolbar, two users on the same build can see different layouts, which makes step-by-step guidance and remote support harder.
- The Outlook mobile release notes record related iOS fixes: on 13 November 2026, "Fixed an issue where Delete could be hidden when selecting multiple messages on iPhone", and on 20 November 2026, that selecting multiple messages is faster and selections stay intact after returning to Outlook. Users reporting a missing button on a selection may be on an older build.

## Cost and licensing

**Licence.** The toolbar is part of the Outlook for iOS app. The [Outlook for iOS and Android FAQ](https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-faq) says commercial users require an Office 365 or Microsoft 365 subscription that includes the Office desktop applications (it lists Microsoft 365 Apps for Business, Microsoft 365 Business Standard, Microsoft 365 Apps for enterprise, Office 365 Enterprise E3 and E5, and the corresponding Government and Education plans). Users with Office 365 Enterprise E1, Office 365 F1, Office 365 A1, Microsoft 365 Business Basic, or only an Exchange Online licence may use the app on devices with integrated screens of 10.1 inches diagonally or less.

**Meter.** The roadmap item and the FAQ name no separate licence, meter or charge for this toolbar.

**Indirect costs.** Service desk time and updates to user guides and screenshots for Outlook for iOS.

## Scope

- **Users:** people using Outlook for iOS who select several emails at once. The roadmap item lists iOS as the only platform.
- **Licences:** those the Outlook mobile FAQ requires for commercial use of the app (see Cost and licensing).
- **Clouds:** the roadmap item lists GCC, GCC High and DoD.
- **Rollout:** delivered in app updates from the App Store; the release notes say Microsoft publishes updates weekly and often rolls features out over a period of time.
- **Admin roles:** none, as Microsoft documents no admin setting for this toolbar.

## Governance guidance

### Before rollout
- Confirm with your mobile team which Outlook for iOS build your managed devices run, since the roadmap lists the change as launched.
- Update the Outlook for iOS sections of user guides that show bulk delete, move or archive, and remove screenshots of a fixed toolbar order.
- Brief the service desk that each iOS user can now reorder the actions shown when several emails are selected.

### At rollout
- Tell iOS users, in the channel you use for Outlook changes, that the actions on a multi-email selection can be rearranged and that colleagues' layouts may differ.
- Ask users who report a missing Delete button on a selection to update Outlook from the App Store before escalating.

### After rollout
- Track service desk tickets about bulk-deleted or misfiled mail from iOS devices for the first weeks.
- Check the Outlook mobile release notes for further fixes to multi-select on iOS.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Admin setting that fixes or presets the actions on the multi-email selection toolbar</strong><br><small>User</small><br><small class="controls__note">Not among the published Outlook for iOS and Android app configuration keys at the time of writing (December 2026); the layout is each user's choice.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft documents no tenant, device or app setting for this toolbar at the time of writing (December 2026). The general app configuration settings that administrators can push to Outlook for iOS and Android through Microsoft Intune or another unified endpoint management tool cover items such as Focused Inbox, Organize mail by thread and suggested replies; none of the published keys sets the actions or their order on a multi-email selection. The roadmap item describes the layout as something each user customises.

## Open questions

- Do all Outlook for iOS users get the updated multi-select toolbar automatically, and which build introduced it? Watch the Outlook mobile release notes.
- Which actions appear on the toolbar by default, and in what order?
- Will Microsoft add an app configuration key so organisations can set or lock the toolbar layout? Watch the Outlook for iOS and Android app configuration page.
- Does a user's customised layout carry across devices or reinstalls of the app?
- Will the same customisable toolbar come to Outlook for Android? Watch the roadmap and Message center.

<!-- rationale
risk: Low. The change rearranges actions users already have on selected emails; the roadmap item describes no new data access, sharing or automation.
cost: Low. The toolbar comes with the Outlook for iOS app under the subscription the Outlook mobile FAQ requires for commercial users; the only cost shown is service desk and communications time.
impact: Medium. Outlook for iOS users who select several emails at once see a changed toolbar; Android, desktop and web users are not named in the roadmap item.
-->

<!-- verifier-findings (2026-12-31, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: opening sentence; Governance guidance: Before rollout / behaviour: The existing Outlook for iOS batch-selection experience lets users move the selected emails. | Found: Searched: 'Outlook iOS select multiple messages delete move archive mark read'; 'Outlook iOS "multiple messages" "move"'. Read FAQ and release-note selection passages; results about desktop MAPI or individual-message moves do not establish this iOS batch action. | Fix: Replace the opening sentence of Why it matters with 'This changes the toolbar users see when selecting several emails at once.' In Governance guidance, replace 'bulk delete, move or archive' with 'multi-email selection'.
- [unsupported, major] Why it matters: opening sentence; Governance guidance: Before rollout / behaviour: The existing Outlook for iOS batch-selection experience lets users archive the selected emails. | Found: Searched: 'Outlook iOS "multiple" "archive"'; 'Outlook iOS "select multiple" "move" "archive" "mark" -site:learn.microsoft.com/answers'. Read FAQ and release notes; general mobile archiving documentation does not establish an archive action on a multi-email selection. | Fix: Replace the opening sentence of Why it matters with 'This changes the toolbar users see when selecting several emails at once.' In Governance guidance, replace 'bulk delete, move or archive' with 'multi-email selection'.
- [unsupported, major] Why it matters: opening sentence / behaviour: The existing Outlook for iOS batch-selection experience lets users mark the selected emails. | Found: Searched: 'Outlook iOS "multiple" "mark as read"'; 'Outlook iOS select multiple messages delete move archive mark read'. Read FAQ and release notes; desktop marking instructions and an Android single-message fix do not establish marking an iOS batch. | Fix: Replace the opening sentence of Why it matters with 'This changes the toolbar users see when selecting several emails at once.'
-->
