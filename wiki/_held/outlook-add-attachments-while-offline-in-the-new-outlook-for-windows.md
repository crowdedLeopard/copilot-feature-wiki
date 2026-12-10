---
title: "Outlook: add attachments to emails while offline in new Outlook for Windows"
slug: "outlook-add-attachments-while-offline-in-the-new-outlook-for-windows"
roadmapId: 496371
topic: "modern-work"
products: ["Outlook"]
summary: "Users of new Outlook for Windows can attach files to a draft while the app has no internet connection. It ships as part of the app; admins only need to act if their policy on offline mail use should change."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Desktop"]
targetDate: "October CY2025"
previewDate: null
risk: "low"
cost: "none"
impact: "medium"
defaultState: "on"
action: "none"
licensing:
  model: "included"
  notes: "Included with new Outlook for Windows, which needs a plan that includes the desktop versions of the Microsoft 365 apps (for example Microsoft 365 E3 or Business Standard). No licence or charge specific to this feature is published."
audiences: ["m365-admin","security","change-adoption"]
tags: ["outlook","new-outlook","outlook-offline","exchange","outlook-mailbox-policies","gcc"]
sources:
  - title: "Release notes for Outlook for Windows (new) Targeted Release"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new-targeted"
    kind: "learn"
  - title: "Release notes for Outlook for Windows (new)"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new"
    kind: "learn"
  - title: "Policy Management in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
  - title: "View or modify policy properties in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    kind: "learn"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 496371"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=496371"
    kind: "roadmap"
videos: []
related: ["outlook-offline-settings-days-of-email-to-save-admin-policy","outlook-1-year-and-2-year-options-for-email-sync-window-offline-settings","outlook-offline-support-for-calendar-create-edit-and-delete-event-support-for-gcc-m","outlook-share-word-excel-and-powerpoint-local-files-via-the-new-outlook-for-windows"]
controls:
  - governs: "Whether new Outlook for Windows can be used offline at all (existing control)"
    scope: "other"
    ui:
      surface: "Exchange admin center"
      path: "Roles > Outlook web app policies > policy > Details > Access > Manage access > Edit access > Offline access"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity <PolicyIdentity> -OfflineEnabledWin $false"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    note: "Set per Outlook on the web mailbox policy. With $false, no items are saved to the user's device and previously saved items are deleted. Default is on."
  - governs: "Whether file attachments are available offline in new Outlook for Windows"
    scope: "other"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity <PolicyIdentity> -AttachmentsOfflineEnabledWin $false"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    note: "Exchange Online only; default $true. The reference describes access to attachments offline and does not say whether it covers attaching files to drafts offline."
confidence: "medium"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-07-13T23:07:14"
changes:
  - date: "2026-12-10"
    note: "New briefing: offline attachments in new Outlook for Windows, with the OfflineEnabledWin and AttachmentsOfflineEnabledWin mailbox policy controls."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 42 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-10"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 42
  confirmed: 41
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "0b8616657ef0779edd2f1dbc266fe47f"
---

## What's changing

New Outlook for Windows lets users add attachments to an email they are drafting while the app has no internet connection. The roadmap item describes it as more functionality for offline mode: "You will now be able to add attachments while drafting your email without an internet connection."

Microsoft's release notes for new Outlook for Windows list the change in both release rings. The Targeted Release notes for November 14, 2025 (version 20251031008.24) give "add attachments when composing emails offline", and the Standard Release notes for May 29, 2026 say users "can now add attachments and inline images while composing email offline". Earlier, the Targeted Release notes for June 20, 2025 added opening and saving received attachments offline.

It arrives with the app and needs no admin action where offline use is allowed: the Set-OwaMailboxPolicy reference says that by default offline capabilities in new Outlook are turned on, and users can turn them on or off themselves at **Settings > General > Offline**.

The roadmap record shows the item as Launched, with a target of October CY2025, for General Availability and Targeted Release, on Desktop, in the Worldwide (Standard Multi-Tenant) and GCC clouds.

## Why it matters

This is a convenience for people who write mail on the move, and it extends what users can do in new Outlook while disconnected. Offline capabilities in new Outlook include saving items to the local device, according to the OfflineEnabledWin parameter reference, so an organisation that allows offline use has already accepted mail content on laptops. This change lets users prepare complete messages, attachments included, without a connection.

If nobody acts, users whose mailbox policy allows offline use get the feature as part of normal app updates. Organisations that do not want mail held on devices should already have offline use switched off; the useful step now is to confirm that each mailbox policy says what the security team expects, and to brief the service desk.

## Risk assessment

**Data exposure**
- Microsoft Learn does not describe where new Outlook keeps a draft and its attachments until the connection returns. Offline capabilities include saving items to the local device; setting OfflineEnabledWin to $false means no items are saved to the device and previously saved items are deleted (Controls, row 1).

**Security & identity**
- No change described: the release notes give no new account, permission or sign-in for this feature.

**Autonomy & actions**
- No change: adding an attachment is a user action while composing, and the release notes describe nothing that runs on its own.

**Change & support**
- Where a mailbox policy blocks offline use with OfflineEnabledWin, users cannot use offline mode at all, so a report that a file could not be attached offline should start with a check of that user's mailbox policy. Mailbox policy changes can take up to 60 minutes to take effect.

## Cost and licensing

- **Licence:** using new Outlook for Windows with a Microsoft 365 organisational email address needs a plan that includes the desktop versions of the Microsoft 365 apps, according to [Understand licensing in new Outlook for Windows](https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options). The page lists, among others, Microsoft 365 Business Standard, Microsoft 365 Business Premium, Office 365 E3, Microsoft 365 E3 and Microsoft 365 E5 as subscriptions that include the desktop apps. Users with Frontline licences are required to use the web and mobile versions of Outlook, per the same page.
- **Meter:** Microsoft publishes no separate licence, meter or charge for adding attachments offline.
- **Indirect cost:** admin time to review mailbox policies and update user guidance and service desk scripts.

## Scope

- **Users:** people using new Outlook for Windows with an account licensed as above, whose Outlook on the web mailbox policy allows offline use.
- **Clouds:** Worldwide (Standard Multi-Tenant) and GCC, as the roadmap record lists them.
- **Platform:** Desktop (new Outlook for Windows).
- **Rollout:** listed in the Targeted Release notes on November 14, 2025 and in the Standard Release notes on May 29, 2026.
- **Who configures it:** the permissions needed to change mailbox policies are given under the "Outlook on the web mailbox policies" entry in Feature permissions in Exchange Online.

## Governance guidance

### Before rollout
- Run Get-OwaMailboxPolicy against each Outlook on the web mailbox policy, starting with OwaMailboxPolicy-Default, and note the OfflineEnabledWin and AttachmentsOfflineEnabledWin values.
- Agree with the security team which groups may hold mail offline on their devices in new Outlook, and set OfflineEnabledWin to $false on the policies for any that may not (Controls, row 1).
- Tell users of new Outlook that files can now be attached to drafts while offline.

### At rollout
- Allow up to 60 minutes after changing a mailbox policy before testing the result.
- Test on one device: switch off the network, draft a message with an attachment in new Outlook, reconnect, and record how and when the message is sent.

### After rollout
- Add a check of the user's mailbox policy to the service desk script for reports that a file could not be attached offline.
- Watch the new Outlook release notes and the Set-OwaMailboxPolicy reference for a setting specific to attaching files while offline.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether new Outlook for Windows can be used offline at all (existing control)</strong><br><small class="controls__note">Set per Outlook on the web mailbox policy. With $false, no items are saved to the user's device and previously saved items are deleted. Default is on.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Roles › Outlook web app policies › policy › Details › Access › Manage access › Edit access › Offline access <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &lt;PolicyIdentity&gt; -OfflineEnabledWin $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether file attachments are available offline in new Outlook for Windows</strong><br><small class="controls__note">Exchange Online only; default $true. The reference describes access to attachments offline and does not say whether it covers attaching files to drafts offline.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &lt;PolicyIdentity&gt; -AttachmentsOfflineEnabledWin $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Both rows are parameters of an Outlook on the web mailbox policy; in Exchange Online the default policy is named OwaMailboxPolicy-Default, and changes can take up to 60 minutes to take effect.

The two settings interact: AttachmentsOfflineEnabledWin only applies when offline capabilities are enabled, and if OfflineEnabledWin is $false, offline file attachments are disabled even if AttachmentsOfflineEnabledWin is $true. The reference describes AttachmentsOfflineEnabledWin as whether users can access file attachments while working offline; it does not say whether it also governs attaching files to a draft offline.

The Exchange admin center page lists **Offline access** as a section of the **Edit access** flyout without naming its settings, and Microsoft Learn documents no admin centre option for offline attachments at the time of writing (December 2026).

## Open questions

- Does setting AttachmentsOfflineEnabledWin to $false also stop users attaching files to a draft while offline, or only opening received attachments offline? Watch the Set-OwaMailboxPolicy reference.
- Is there a size or number limit on files attached while offline, and what does new Outlook show the user if the message is too large when it is sent? Watch the new Outlook release notes.
- When the connection returns, are messages composed offline with attachments checked against Microsoft Purview data loss prevention policies before they leave? Watch Message center and the Purview DLP documentation.
- Where does new Outlook keep a file attached offline until the draft syncs, and is it removed when OfflineEnabledWin is set to $false?

<!-- rationale
risk: Low. The change works inside new Outlook's existing offline mode, which administrators can already turn off per mailbox policy with OfflineEnabledWin.
cost: None. It is part of new Outlook for Windows, which needs a plan with the desktop Microsoft 365 apps; Microsoft publishes no separate licence or charge for it.
impact: Medium. People who write mail in new Outlook without a connection, such as travelling staff, notice it; others see no difference.
-->

<!-- verifier-findings (2026-12-10, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Cost and licensing: Licence; Scope: Users / licensing: Using an organisational email account in new Outlook requires that account to have a plan including desktop Microsoft 365 apps. | Found: Once you add an account with a qualifying license to Outlook, you can add secondary accounts with licenses for products that don't include the desktop apps such as Business Basic or E1. | Fix: After the first Licence sentence, add: 'For multiple-account use, once an account with a qualifying desktop-app licence is added, secondary accounts can use plans without desktop apps, such as Business Basic or E1.' In Scope, replace 'with an account licensed as above' with 'with a qualifying desktop-app licence on at least one account, including eligible secondary accounts'. Keep the Frontline restriction. Source: https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options. | Source: https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options
-->
