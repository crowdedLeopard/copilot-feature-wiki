---
title: "Outlook for iOS and Android: drafts minimise automatically when closed"
slug: "outlook-automatic-draft-minimize"
roadmapId: 499901
topic: "modern-work"
products: ["Outlook"]
summary: "In Outlook for iOS and Android, closing an unfinished email draft minimises it, with a button in the message list to reopen it. It arrives with app updates and no admin setting is documented, so brief users and the helpdesk."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Android","iOS"]
targetDate: "September CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Comes with Outlook for iOS and Android. Microsoft's FAQ says commercial users need an Office 365 or Microsoft 365 subscription that includes the Office desktop apps, with a 10.1-inch screen limit for E1, F1, A1, Business Basic and Exchange Online-only licences."
audiences: ["m365-admin","service-owner","end-user","change-adoption"]
tags: ["outlook","mobile","ios","android","user-experience","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 499901"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=499901"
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
  - title: "Outlook for iOS and Android in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android"
    kind: "learn"
videos: []
related: ["outlook-save-an-event-as-a-draft-on-ios"]
controls:
  - governs: "Whether closing a draft minimises it in Outlook for iOS and Android"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin setting or app configuration key for this behaviour at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2025-10-08T23:15:04"
changes:
  - date: "2026-12-12"
    note: "New briefing: automatic draft minimising in Outlook for iOS and Android, with licensing from the app FAQ and no documented admin setting."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 41 statements contradicted, 5 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-12"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 41
  confirmed: 36
  unconfirmed: 5
  contradicted: 0
  attempts: 1
  hash: "1f78ad928e2608663085d81d2f80118a"
---

## What's changing

In Outlook for iOS and Android, a user who closes an email draft part-way through will see it minimised rather than closed. According to the roadmap item, the minimised draft can then be reopened from a button that appears in the message list.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The roadmap item names no admin or user step to switch it on. The Outlook mobile release notes for 12 March 2025 (build v4.2510.0) list an earlier, related change, **Draft Docking**: "You can now minimize drafts of messages and return to it without having to save or search for it in the draft folder." The roadmap item, created in August 2025, describes minimising happening automatically when a draft is closed. The release notes do not name a build for the automatic behaviour at the time of writing (December 2026).

The roadmap item is **Rolling out**, release phase General Availability, with a target of September CY2025. It lists Android and iOS as platforms and the Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD clouds. No Message Center post was supplied for this item.

## Why it matters

This is a small change to a habit. Users who expect a closed draft to be gone will instead see it waiting behind a button in the message list. Expect a few helpdesk questions along the lines of "where did my draft go" or "what is this button", mostly from people who do not read app update notes.

If nobody acts, the behaviour arrives with the app update: the release notes say features roll out over a period of time and "it will roll out to you eventually". There is nothing to configure, so the work is a short note to users and a line in the helpdesk knowledge base.

## Risk assessment

**Data exposure**
- No change described: the roadmap item changes how a draft is closed and reopened, not what the app can read. Outlook for iOS and Android keeps mailbox data in the Exchange Online mailbox, which Microsoft's architecture page states for the app as a whole.

**Security & identity**
- No change: the roadmap item describes no new sign-in, permission or connection.

**Autonomy & actions**
- No change: the app minimises the draft; nothing is sent or shared without the user.

**Change & support**
- A draft that seems to vanish on close, and a new button in the message list, are the likely sources of user questions. Microsoft Learn documents no setting to turn the behaviour off (see Governance controls), so the response is communication, not configuration.

## Cost and licensing

No separate licence is described for this feature; it is part of the Outlook for iOS and Android app. According to the Outlook for iOS and Android in Exchange Online FAQ, the app is free for consumer use, while commercial users require an Office 365 or Microsoft 365 subscription that includes the Office desktop applications (Microsoft 365 Apps for Business, Microsoft 365 Business Standard, Microsoft 365 Apps for enterprise, Office 365 Enterprise E3 or E5, or the Government and Education versions). Users with Office 365 Enterprise E1, Office 365 F1, Office 365 A1, Microsoft 365 Business Basic or an Exchange Online licence alone may use the app on devices with integrated screens of 10.1 inches diagonally or less. Microsoft publishes nothing on licensing specific to this feature.

There is no meter. The indirect cost is the time to brief users and the helpdesk.

## Scope

- **Users:** people using Outlook for iOS or Outlook for Android with a work account licensed for the app (see Cost and licensing).
- **Platforms:** Android and iOS, as the roadmap item lists them. Outlook for Windows, Mac and the web are not part of this item.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as listed on the roadmap item.
- **Rollout:** delivered through app updates. The release notes say updates are available weekly from the app stores and features are often rolled out over a period of time.

## Governance guidance

### Before rollout
- Tell Outlook mobile users that closing a draft now minimises it, and that a button in the message list reopens it.
- Add a line to the helpdesk knowledge base for "my draft disappeared" calls on iOS and Android, pointing to the button in the message list.

### At rollout
- Check the behaviour on a test iPhone and Android device with the current Outlook build, and note where the button appears, before answering user questions.
- Confirm on the test device whether a minimised draft also appears in the Drafts folder, so the helpdesk can answer accurately.

### After rollout
- Watch the Outlook mobile release notes and Message center for any later change to how minimised drafts behave or for a new app configuration key.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether closing a draft minimises it in Outlook for iOS and Android</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin setting or app configuration key for this behaviour at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting and no Outlook for iOS and Android app configuration key for this behaviour at the time of writing (December 2026). The app configuration page lists the in-app settings administrators can preset through Microsoft Intune or another unified endpoint management tool (for example Focused Inbox, Suggested replies, Text Predictions and Default Font), and draft minimising is not among them.

## Open questions

- Is a minimised draft also saved to the user's Drafts folder in the mailbox, and does it sync to Outlook on other devices while minimised? Watch the Outlook mobile release notes.
- How does automatic minimising relate to the Draft Docking change listed in the March 2025 release notes: is it the same feature now applied on close, or a new one?
- Will Microsoft add an app configuration key so organisations can turn automatic minimising off? Watch the Outlook for iOS and Android app configuration page.
- What happens to a minimised draft if the user signs out, the app is closed by the operating system, or Intune selectively wipes the app's data?

<!-- rationale
risk: Low. The change is to how the app closes and reopens a draft the user is already writing; the roadmap item describes no new data access, sharing or automated action.
cost: Low. No separate licence: commercial use of Outlook for iOS and Android already requires a qualifying Microsoft 365 or Office 365 subscription. The only cost is telling users and the helpdesk.
impact: Medium. Everyone who writes email in Outlook for iOS or Android sees closing a draft behave differently and a new button in the message list; desktop and web Outlook are not part of this roadmap item.
-->

<!-- verifier-findings (2026-12-12, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Why it matters / absence: There is nothing to configure for automatic draft minimising. | Found: Searched: Outlook iOS Android automatic draft minimize close admin setting configuration key Set-AppConfigPolicy Exchange PowerShell. Opened Outlook app configuration and Set-OrganizationConfig references; silence establishes no documented control, not that none exists. | Fix: Replace 'There is nothing to configure' with 'No admin setting for automatic draft minimising is documented at the time of writing (December 2026)'.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Nothing is sent without the user. | Found: Searched: Outlook mobile automatic draft minimize sending sharing without user action. Opened mobile release notes, FAQ and architecture overview; none explicitly states the claimed sending guarantee for automatic draft minimising. | Fix: Replace the Autonomy & actions bullet with 'No change described: the roadmap item describes minimising and reopening a draft, not sending or sharing it.' This also removes the unsupported sharing guarantee.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Nothing is shared without the user. | Found: Searched: Outlook mobile automatic draft minimize sending sharing without user action. Opened mobile release notes, FAQ and architecture overview; none explicitly states the claimed sharing guarantee for automatic draft minimising. | Fix: Replace the Autonomy & actions bullet with 'No change described: the roadmap item describes minimising and reopening a draft, not sending or sharing it.' This also removes the unsupported sending guarantee.
- [unsupported, blocker] Cost and licensing: 'There is no meter'; rationale: cost: 'The only cost' / cost: There is no meter, so the feature's only cost is briefing users and the helpdesk. | Found: Searched: Outlook mobile automatic draft minimize licensing price meter automatic close draft build; "Outlook" "Automatic Draft Minimize" "license" "meter". Opened Outlook mobile FAQ and release notes; neither states that this feature is unmetered. | Fix: Replace 'There is no meter' with 'No meter is documented for this feature at the time of writing (December 2026)'. Replace 'The only cost is telling users and the helpdesk' in the cost rationale with 'Plan for time to brief users and the helpdesk'.
- [unsupported, blocker] rationale: cost / licensing: No separate licence is required for automatic draft minimising. | Found: Searched: Outlook mobile automatic draft minimize licensing price meter automatic close draft build; "Outlook" "Automatic Draft Minimize" "license" "meter". Opened Outlook mobile FAQ and release notes; general app licensing is stated, but no express no-additional-licence assurance. | Fix: Replace 'No separate licence:' in the cost rationale with 'No separate licence is documented for this feature at the time of writing (December 2026);'. Keep licensing.model as included under the FAQ's general product requirements.
-->
