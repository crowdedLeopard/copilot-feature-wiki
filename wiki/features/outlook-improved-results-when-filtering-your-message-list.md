---
title: "Outlook for Android: run a search from a filtered message list to find older, unsynced messages"
slug: "outlook-improved-results-when-filtering-your-message-list"
roadmapId: 557350
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook for Android users who filter the message list can tap to run a search with the filter applied, reaching older messages not synced to the phone. Launched; no admin action is documented."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android"]
targetDate: "March CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "none"
licensing:
  model: "included"
  notes: "Comes with Outlook for iOS and Android, which the Exchange Online FAQ says commercial users are licensed for through listed Microsoft 365 and Office 365 plans, some only on devices with screens 10.1 inches or smaller. Nothing specific to this feature is published."
audiences: ["m365-admin","service-owner"]
tags: ["outlook","mobile","android"]
sources:
  - title: "Microsoft 365 Roadmap item 557350"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=557350"
    kind: "roadmap"
  - title: "Outlook for iOS and Android in Exchange Online: FAQ"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-faq"
    kind: "learn"
  - title: "Securing Outlook for iOS and Android in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/secure-outlook-for-ios-and-android"
    kind: "learn"
  - title: "Deploying Outlook for iOS and Android app configuration settings in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune"
    kind: "learn"
  - title: "Release notes for Outlook mobile"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-mobile"
    kind: "learn"
  - title: "Whether a mailbox can be used with Outlook for iOS and Android at all (existing control) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-casmailbox?view=exchange-ps"
    kind: "learn"
videos: []
related: ["outlook-filter-messages-by-events","outlook-multi-account-search"]
controls:
  - governs: "Switch to turn the filtered search option on or off in Outlook for Android"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for this feature at the time of writing (December 2026)."
  - governs: "Whether a mailbox can be used with Outlook for iOS and Android at all (existing control)"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CASMailbox -Identity <MailboxIdParameter> -OutlookMobileEnabled $false"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-casmailbox?view=exchange-ps"
    note: "Turns off the whole app for the mailbox on iOS and Android, not the filtered search alone. Exchange Online only; $true is the default."
confidence: "low"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-06-09T23:15:32"
changes:
  - date: "2026-12-10"
    note: "New briefing for the Android roadmap entry; Microsoft Learn does not yet describe the feature, and no admin setting for it is documented."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 43 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 45 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 46 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 46
  confirmed: 44
  unconfirmed: 2
  contradicted: 0
  attempts: 0
  hash: "49862511eb13ff9ce87ec718610c6d48"
---

## What's changing

When a user applies a filter to the message list in Outlook for Android, the app can now offer to search for every matching message, including older ones that are not synced to the device. If more results may be available, the user taps to run a search with the filter already applied.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The gap it closes comes from how much mail the app keeps on the phone: the Exchange Online FAQ for Outlook for iOS and Android says the app synchronises 500 items per folder at first, up to 1,000 if the user taps **Load more conversations**, and periodically trims folders back to the default. A filter applied to that local set can miss older mail.

Roadmap item 557350 lists the platform as Android, but its description text names Outlook for iOS. Microsoft lists the same title separately for iOS as item 557349. The status of 557350 is Launched, general availability, with a target of March CY2026, in the Worldwide (Standard Multi-Tenant) cloud. Microsoft has not stated whether the option is on for every user on arrival.

## Why it matters

This changes how filtered views behave for mobile users, not what they can reach. A user who filters for, say, unread mail on Android today sees only what the app has synced; with this change the app points them to a search that covers older mail in their mailbox. Expect fewer service desk calls of the "my old email is missing on my phone" kind, and a few questions from users who see the new prompt.

Microsoft has not stated whether anything happens on arrival without an administrator acting, and Microsoft Learn documents no setting for this feature. No source says the feature changes which mailbox data a user can open.

## Risk assessment

**Data exposure**
- The roadmap describes a search over the user's own mailbox, including messages not synced to the device. Microsoft has not described whether results from unsynced mail are then stored on the phone; confirm before relying on the app's sync limits to keep older mail off devices.

**Security & identity**
- The roadmap describes no new sign-in, permission or sharing behaviour for this feature. Access to the app as a whole is governed by the existing per-mailbox control in the table.

**Autonomy & actions**
- No change: the roadmap says the search runs when the user taps to run it.

**Change & support**
- Users see a new option in filtered views. The roadmap's description names iOS while the record lists Android, so service desk staff may hear about it on either platform; item 557349 covers iOS.

## Cost and licensing

The feature is part of Outlook for iOS and Android. The Exchange Online FAQ for the app says commercial users need an Office 365 or Microsoft 365 subscription that includes the Office desktop applications (Microsoft 365 Apps for Business, Microsoft 365 Business Standard, Microsoft 365 Apps for enterprise, Office 365 Enterprise E3, Office 365 Enterprise E5, or the Government and Education versions). Users with Office 365 Enterprise E1, Office 365 F1, Office 365 A1, Microsoft 365 Business Basic or an Exchange Online licence alone may use the app on devices with integrated screens of 10.1 inches diagonally or less.

Microsoft publishes no separate licence, price or meter for this feature at the time of writing (December 2026). Indirect cost is limited to a note for users and the service desk.

## Scope

- **Users:** Outlook for Android users whose mailboxes are licensed for the app (see Cost and licensing).
- **Platform:** Android, per the roadmap record. The description text names iOS; the iOS release is roadmap item 557349.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the record lists it.
- **Release:** general availability; status Launched; target March CY2026.
- **Rollout and prerequisites:** not stated. The Outlook mobile release notes have no entry for this feature at the time of writing (December 2026).
- **Configuration:** Microsoft Learn documents no setting or role for this feature.

## Governance guidance

### Before rollout
- Tell service desk staff that Outlook for Android users who filter the message list may see an option to search for more results, and that it reaches older mail not synced to the phone.
- Confirm which mailboxes may use Outlook for iOS and Android at all, using the OutlookMobileEnabled parameter of Set-CASMailbox listed in the table.

### At rollout
- Update service desk guidance for "older email missing in Outlook on my phone" calls to point Android users to the search option in filtered views.
- Point iOS users' questions to the separate roadmap item 557349.

### After rollout
- Watch the Release notes for Outlook mobile and Message center for a description of the feature, and add it to user guidance once Microsoft documents it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Switch to turn the filtered search option on or off in Outlook for Android</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for this feature at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a mailbox can be used with Outlook for iOS and Android at all (existing control)</strong><br><small>User</small><br><small class="controls__note">Turns off the whole app for the mailbox on iOS and Android, not the filtered search alone. Exchange Online only; $true is the default.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CASMailbox -Identity &lt;MailboxIdParameter&gt; -OutlookMobileEnabled $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-casmailbox?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no switch for this feature in the Outlook for iOS and Android app configuration settings, which is where Microsoft documents the app's managed settings, at the time of writing (December 2026).

The OutlookMobileEnabled parameter is an existing control over the whole app, not over the filtered search. Setting it to $false turns off access to the mailbox through Outlook for iOS and Android on both platforms. The Securing Outlook for iOS and Android page presents it as a mailbox-level control available with the native Microsoft sync technology, and the parameter is available only in Exchange Online.

## Open questions

- Does the filtered search prompt apply to Outlook for Android, as the record's platform says, or is the description's mention of iOS the only platform covered by this item? Watch roadmap items 557350 and 557349.
- Which message list filters does the search option appear for? Watch the Release notes for Outlook mobile.
- Are messages found by the search kept on the device afterwards, or only shown while the search is open? Watch the Outlook for iOS and Android FAQ on Microsoft Learn.
- Will Microsoft add an app configuration setting to turn the option off? Watch the Outlook for iOS and Android app configuration page.

<!-- rationale
risk: Low. The roadmap describes a search of the user's own mailbox started by a tap; nothing in the record points to new data, sharing or automated action.
cost: Low. The feature sits inside Outlook for iOS and Android, which is covered by the Microsoft 365 and Office 365 plans the app's FAQ lists; Microsoft publishes no separate licence or meter for it. The only cost is telling users and the service desk.
impact: Low. Android users notice it when they apply a filter in the message list and more results may exist; the roadmap describes it as an option they tap.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] What's changing: local-filter explanation; Why it matters: first paragraph / behaviour: Existing Android message-list filters, including unread, show only synced messages and can therefore miss older mail. | Found: Searched: Outlook Android filtered message list search older unsynced messages filter default disable licensing cache results. Read FAQ sync limits, release notes and search excerpts; none establishes the result boundary of existing Android message-list filters. | Fix: Remove 'A filter applied to that local set can miss older mail.' Replace the sentence beginning 'A user who filters for, say, unread mail on Android today' with 'The roadmap describes a search option that includes older messages not currently synced to the device.'
- [unsupported, major] Why it matters: first sentence / behaviour: The change does not alter what mailbox data users can reach. | Found: Searched: Outlook Android filtered message list search older unsynced messages filter default disable licensing cache results. Read roadmap, FAQ and securing Outlook; none explicitly establishes unchanged mailbox-data access for this feature. | Fix: Replace 'This changes how filtered views behave for mobile users, not what they can reach.' with 'This adds a search option to filtered message lists for mobile users.'
-->
