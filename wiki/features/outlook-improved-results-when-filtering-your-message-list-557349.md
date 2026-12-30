---
title: "Outlook for iOS: run a search from a filtered message list to find older, unsynced messages"
slug: "outlook-improved-results-when-filtering-your-message-list-557349"
roadmapId: 557349
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook for iOS users who filter the message list can tap to run a search with the filter applied, reaching older messages not synced to the device. Launched; Microsoft documents no admin setting for it."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["iOS"]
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
tags: ["outlook","mobile","ios"]
sources:
  - title: "Microsoft 365 Roadmap item 557349"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=557349"
    kind: "roadmap"
  - title: "Outlook for iOS and Android in Exchange Online: FAQ"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-faq"
    kind: "learn"
  - title: "Deploying Outlook for iOS and Android app configuration settings in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune"
    kind: "learn"
  - title: "Managing email apps for user mailboxes"
    url: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-user-mailboxes/managing-email-apps-for-user-mailboxes"
    kind: "learn"
  - title: "Release notes for Outlook mobile"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-mobile"
    kind: "learn"
  - title: "Whether a mailbox can be used with Outlook for iOS and Android at all (existing control) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-casmailbox?view=exchange-ps"
    kind: "learn"
videos: []
related: ["outlook-improved-results-when-filtering-your-message-list","outlook-filter-messages-by-events","outlook-multi-account-search"]
controls:
  - governs: "Switch to turn the filtered search option on or off in Outlook for iOS"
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
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-04-14T23:00:25"
changes:
  - date: "2026-12-11"
    note: "New briefing for the iOS roadmap entry; Microsoft Learn does not yet describe the feature, and no admin setting for it is documented."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 40 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 48 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 54 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 54
  confirmed: 54
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "954445db6fb4d6d280af6db1e1917a5b"
---

## What's changing

When a user applies a filter to the message list in Outlook for iOS, the app now helps them search for all matching messages, including older ones that are not currently synced to the device. If more results may be available, the user can tap to run a search with the filter already applied.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. For context on what "not currently synced" means, the Exchange Online FAQ for Outlook for iOS and Android says that for initial folder synchronisation the app synchronises 500 items per folder, up to 1,000 items per folder if the user taps **Load more conversations**, and that it periodically trims folders back to the default number.

Roadmap item 557349 covers Outlook for iOS. Microsoft lists the same title separately for Android as item 557350. The status of 557349 is Launched, general availability, with a target of March CY2026, in the Worldwide (Standard Multi-Tenant) cloud. Microsoft has not stated whether the option is on for every user on arrival.

## Why it matters

This adds a search option to filtered message lists for iOS users. The roadmap describes a search option that includes older messages not currently synced to the device. Expect a few questions from users who see the new prompt, and an easier answer to "I can't find an old email on my phone" calls.

Microsoft has not stated whether anything happens on arrival without an administrator acting, and Microsoft Learn documents no setting for this feature. No source describes a change to which mailbox data a user can open.

## Risk assessment

**Data exposure**
- The roadmap describes a search over the user's own messages, including ones not synced to the device. Microsoft has not described whether results from unsynced mail are then kept on the device; confirm before relying on the app's per-folder sync limits to keep older mail off phones.

**Security & identity**
- The roadmap describes no new sign-in, permission or sharing behaviour for this feature. Access to the app as a whole is governed by the existing per-mailbox control in the table.

**Autonomy & actions**
- No change: the roadmap says the search runs when the user taps to run it.

**Change & support**
- iOS users see a new option in filtered views. Service desk staff may hear about it from Android users too, whose release is the separate roadmap item 557350.

## Cost and licensing

The feature is part of Outlook for iOS and Android. The Exchange Online FAQ for the app says commercial users require an Office 365 or Microsoft 365 subscription that includes the Office desktop applications (Microsoft 365 Apps for Business, Microsoft 365 Business Standard, Microsoft 365 Apps for enterprise, Office 365 Enterprise E3, Office 365 Enterprise E5, or the corresponding Government or Education plans). Users with Office 365 Enterprise E1, Office 365 F1, Office 365 A1, Microsoft 365 Business Basic or only an Exchange Online licence may use the app on devices with integrated screens 10.1 inches diagonally or less. The FAQ says an Exchange on-premises (Exchange Server) licence alone does not license the app.

Microsoft publishes no separate licence, price or meter for this feature at the time of writing (December 2026). The indirect cost is a note to users and the service desk.

## Scope

- **Users:** Outlook for iOS users whose accounts are licensed for the app (see Cost and licensing).
- **Platform:** iOS, per the roadmap record. The Android release is roadmap item 557350.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the record lists it.
- **Release:** general availability; status Launched; target March CY2026.
- **Rollout and prerequisites:** not stated by Microsoft.
- **Configuration:** Microsoft Learn documents no setting or role for this feature.

## Governance guidance

### Before rollout
- Tell service desk staff that Outlook for iOS users who filter the message list may see an option to run a search for more results, covering older mail not synced to the device.
- Confirm which mailboxes may use Outlook for iOS and Android at all, using the OutlookMobileEnabled parameter of Set-CASMailbox listed in the table.

### At rollout
- Update service desk guidance for "older email missing in Outlook on my iPhone" calls to point iOS users to the search option in filtered views.
- Route Android users' questions to the separate roadmap item 557350.

### After rollout
- Watch the Release notes for Outlook mobile and Message center for a description of the feature, and add it to user guidance once Microsoft documents it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Switch to turn the filtered search option on or off in Outlook for iOS</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for this feature at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a mailbox can be used with Outlook for iOS and Android at all (existing control)</strong><br><small>User</small><br><small class="controls__note">Turns off the whole app for the mailbox on iOS and Android, not the filtered search alone. Exchange Online only; $true is the default.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CASMailbox -Identity &lt;MailboxIdParameter&gt; -OutlookMobileEnabled $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-casmailbox?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no switch for this feature among the Outlook for iOS and Android app configuration settings, which is where Microsoft documents the app's managed settings, at the time of writing (December 2026).

The OutlookMobileEnabled parameter is an existing control over the whole app, not over the filtered search. Setting it to $false disables access to the mailbox using Outlook for iOS and Android, on both platforms; $true is the default, and the parameter is available only in the cloud-based service. The Exchange admin center's **Manage settings for email apps** pane lists Outlook desktop (MAPI), Mobile (Exchange ActiveSync), IMAP, POP3 and Outlook on the web, but not Outlook for iOS and Android.

## Open questions

- Which message list filters does the search option appear for in Outlook for iOS? Watch the Release notes for Outlook mobile.
- Are messages found by the search kept on the device afterwards, or only shown while the search is open? Watch the Outlook for iOS and Android FAQ on Microsoft Learn.
- Will Microsoft add an app configuration setting to turn the option off? Watch the Outlook for iOS and Android app configuration page.
- Is the option available to every iOS user on arrival, or rolled out gradually? Watch Message center and the Release notes for Outlook mobile.

<!-- rationale
risk: Low. The roadmap describes a search of the user's own mailbox that runs when the user taps to run it; the record describes no new sharing, permission or automated action.
cost: Low. The feature is part of Outlook for iOS and Android, which the app's FAQ says commercial users are licensed for through listed Microsoft 365 and Office 365 plans; no separate licence or meter is published. The cost is telling users and the service desk.
impact: Low. iOS users notice it only when they apply a filter in the message list and more results may be available; the roadmap describes it as an option they tap.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Risk assessment: Change & support; Scope; Governance guidance / record: Microsoft lists the same title separately for Android as roadmap item 557350. | Found: "id": 557350; "title": "Outlook: Improved results when filtering your message list"; "platforms": ["Android"] | Fix: Add https://www.microsoft.com/microsoft-365/roadmap?id=557350 to sources as the roadmap source for the separate Android listing.
-->
