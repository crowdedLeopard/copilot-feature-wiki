---
title: "Outlook: expand and collapse folders in the move or copy email dialog"
slug: "outlook-expand-and-collapse-folders-when-moving-emails"
roadmapId: 497418
topic: "modern-work"
products: ["Outlook"]
summary: "The move/copy email dialog in new Outlook for Windows and Outlook on the web now shows folder trees that users can expand and collapse. Launched in November CY2025; no administrator action is needed beyond telling users."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Web"]
targetDate: "November CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "none"
licensing:
  model: "included"
  notes: "Comes with the Outlook apps it changes. New Outlook for Windows needs a plan that includes the desktop Microsoft 365 apps; Business Basic gives web and mobile Outlook. Nothing specific to this feature is published."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["outlook","new-outlook","user-experience","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap: Outlook: Expand and collapse folders when moving emails"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=497418"
    kind: "roadmap"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Policy Management in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    kind: "learn"
  - title: "View or modify policy properties in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    kind: "learn"
  - title: "Whether mailboxes under an Outlook on the web mailbox policy can be opened in new Outlook for Windows (PowerShell)"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/enable-disable-employee-access-new-outlook"
    kind: "learn"
videos: []
related: ["outlook-keep-folders-expanded-when-you-restart-outlook","outlook-expand-or-collapse-all-accounts-at-once","outlook-choose-to-show-unread-or-total-count-for-each-folder"]
controls:
  - governs: "Setting to turn folder expand and collapse in the move/copy dialog on or off"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for this dialog behaviour in new Outlook or Outlook on the web at the time of writing (December 2026)."
  - governs: "Whether mailboxes under an Outlook on the web mailbox policy can be opened in new Outlook for Windows"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity <PolicyIdentity> -OneWinNativeOutlookEnabled $false"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/enable-disable-employee-access-new-outlook"
    note: "Decides access to mailboxes in new Outlook for Windows as a whole; it is not a control over this dialog."
confidence: "low"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-04-10T21:45:06"
changes:
  - date: "2026-12-07"
    note: "New briefing: folder trees that expand and collapse in the move/copy email dialog, launched November CY2025."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 34 statements contradicted, 6 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-07"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 34
  confirmed: 28
  unconfirmed: 6
  contradicted: 0
  attempts: 1
  hash: "a0851d67c035ca0a2fce6c4361ca9f7c"
---

## What's changing

The dialog Outlook opens when a user moves or copies an email now shows the mailbox's folders as a tree that the user can expand and collapse. The roadmap item says this makes it easier to navigate large folder structures and find the destination folder faster during email triage.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The item is tagged for new Outlook for Windows and lists Desktop and Web as platforms. It says users "can now" expand and collapse folder trees in the dialog and describes no setting that an administrator or user turns on first.

The roadmap item is marked **Launched**, in General Availability, with a target date of November CY2025. It lists Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD.

## Why it matters

This is a usability change in a dialog that users who file mail by hand open many times a day. The roadmap describes a change to how folders are shown, not to what can be moved or where. On arrival users see the new folder tree without any administrator action, so the only work for a service owner is to make sure helpdesk staff and any training material show the dialog as it now looks.

Users with deep folder hierarchies are the ones most likely to notice. The roadmap item is tagged for new Outlook for Windows and does not mention classic Outlook for Windows.

## Risk assessment

**Data exposure**
- No change: the roadmap describes a change to how the folder list is displayed, not to which folders or mailboxes a user can reach.

**Security & identity**
- No change: the roadmap describes no new sign-in, permission or sharing behaviour.

**Autonomy & actions**
- No change: moving or copying still happens only when the user chooses a destination folder.

**Change & support**
- Users moving mail in new Outlook or Outlook on the web see collapsed or expandable folder trees where the dialog used to look different, which may prompt a few helpdesk questions. Microsoft Learn documents no setting to turn this dialog behaviour off at the time of writing (December 2026); see the controls table.

## Cost and licensing

**Licence.** The feature is part of the Outlook apps it changes. According to *Understand licensing in new Outlook for Windows*, using the Outlook for Windows desktop app (classic or new) with a Microsoft 365 work email address needs a plan that includes the desktop versions of the Microsoft 365 apps; the page gives Business Standard and Business Premium as examples. The same page says Business Basic gives access through the web and mobile versions of Outlook, and that users with Frontline licences are required to use the web and mobile versions.

**Meter.** No meter is published for this feature, and the roadmap item names no licence or charge of its own.

**Indirect costs.** Updating screenshots in training material and briefing the helpdesk.

## Scope

- **Users:** people using new Outlook for Windows or Outlook on the web with a work or school mailbox, under the licences described in Cost and licensing.
- **Platforms:** Desktop and Web, as the roadmap item lists them; the item is tagged for new Outlook for Windows.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, per the roadmap record.
- **Rollout:** Launched, General Availability, target November CY2025.
- **Prerequisites:** none beyond access to new Outlook for Windows or Outlook on the web. By default, users in Microsoft 365 can open their work or school mailboxes in Outlook for Windows.

## Governance guidance

### Before rollout
- Confirm which users reach their mailboxes through new Outlook for Windows or Outlook on the web, since they are the ones who see the new dialog.

### At rollout
- Update helpdesk scripts and training screenshots that show the move/copy email dialog.
- Tell users with large folder hierarchies that they can now expand and collapse folders when moving mail.

### After rollout
- Watch helpdesk tickets about moving or copying mail in new Outlook and Outlook on the web for confusion about the folder tree.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Setting to turn folder expand and collapse in the move/copy dialog on or off</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for this dialog behaviour in new Outlook or Outlook on the web at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether mailboxes under an Outlook on the web mailbox policy can be opened in new Outlook for Windows</strong><br><small>User</small><br><small class="controls__note">Decides access to mailboxes in new Outlook for Windows as a whole; it is not a control over this dialog.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &lt;PolicyIdentity&gt; -OneWinNativeOutlookEnabled $false</code> <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/enable-disable-employee-access-new-outlook" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting for this dialog behaviour in new Outlook for Windows or Outlook on the web at the time of writing (December 2026), either in the Exchange admin center's Outlook web app policies or in Set-OwaMailboxPolicy. The second row is a much broader existing control: it decides whether mailboxes can be opened in new Outlook for Windows at all, which is far too blunt to use for a dialog change. Changing an Outlook on the web mailbox policy needs the permissions listed under the "Outlook on the web mailbox policies" entry in *Feature permissions in Exchange Online*.

## Open questions

- Will classic Outlook for Windows get the same expand and collapse behaviour in its move/copy dialog? Watch the Microsoft 365 Roadmap.
- Does the dialog remember which folders a user expanded between uses, or does it start collapsed each time? The Outlook support pages are where this would appear.
- Will Microsoft add an Outlook on the web mailbox policy setting for the move/copy dialog? Watch the Set-OwaMailboxPolicy reference.

<!-- rationale
risk: Low. The change is to how folders are shown in an existing dialog; the roadmap describes no new data access, sharing or automated action.
cost: Low. It comes with new Outlook for Windows and Outlook on the web under the licences those apps already need; the only cost is telling users and answering helpdesk questions.
impact: Medium. Users who file mail through the move/copy dialog in new Outlook or Outlook on the web see a different folder list; the roadmap item is tagged for new Outlook for Windows and does not mention classic Outlook.
-->

<!-- verifier-findings (2026-12-07, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] summary; front matter: changes / date: The feature launched in November CY2025. | Found: Searched: 'Outlook expand collapse folder trees move copy dialog 497418 default setting prerequisites licensing meter'; read roadmap record and cited Outlook policy and licensing pages. The record gives November CY2025 as targetDate, not an actual launch date. | Fix: Replace 'Launched in November CY2025' in the summary with 'Marked Launched on the roadmap, with a target of November CY2025'. Replace 'launched November CY2025' in the change note with 'marked Launched, with a roadmap target of November CY2025'.
- [unsupported, blocker] front matter: defaultState; summary; Why it matters / default: The folder-tree change is on by default and users see it without administrator action. | Found: Searched: '"expand and collapse" "move/copy" Outlook default prerequisites'; read roadmap record, Policy Management in new Outlook and the mailbox-access page. 'Users can now' states capability availability; none states this dialog change's automatic default. | Fix: Set defaultState to 'unknown'. Replace 'On arrival users see the new folder tree without any administrator action' with 'Microsoft has not stated the arrival default for this dialog change'. Replace the summary's 'no administrator action is needed beyond telling users' with 'no feature-specific control is documented'.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Moving or copying still happens only when the user chooses a destination folder. | Found: Searched: 'Outlook move copy dialog destination folder user select moving copying email new Outlook' and '"new Outlook" "move" "copy" "dialog" user folder select'; read roadmap and returned MAPI and Graph excerpts. None states this dialog's exclusive execution behaviour. | Fix: Replace the bullet with 'The roadmap describes users expanding and collapsing folder trees in the move/copy dialog; it describes no new automated action.'
- [unsupported, major] Risk assessment: Change & support / behaviour: The move/copy dialog previously looked different from its current collapsed or expandable folder-tree presentation. | Found: Searched: '"expand and collapse" "move/copy" Outlook default prerequisites' and '"new Outlook" "move" "copy" "dialog" user folder select'; read roadmap and policy-management. No passage describes the previous dialog or its initial collapsed state. | Fix: Replace the first sentence with 'Users can now expand and collapse folder trees in the move/copy email dialog, which may prompt a few helpdesk questions.'
- [unsupported, blocker] Scope: Prerequisites / availability: There are no prerequisites beyond access to new Outlook for Windows or Outlook on the web. | Found: Searched: 'Outlook expand collapse folder trees move copy dialog 497418 default setting prerequisites licensing meter' and '"expand and collapse" "move/copy" Outlook default prerequisites'; read roadmap, licensing-options and mailbox-access documentation. No feature prerequisites passage states this | Fix: Replace 'Prerequisites: none beyond access to new Outlook for Windows or Outlook on the web' with 'Prerequisites: Microsoft has not published prerequisites specific to this dialog change'.
- [unsupported, blocker] rationale: cost / cost: The only cost of the feature is telling users and answering helpdesk questions. | Found: Searched: 'Outlook folder expand collapse move copy dialog feature license billing price meter'; read licensing-options and roadmap. Product-level licensing is documented and no feature meter was found, but no passage states that communications and helpdesk time are the only costs. | Fix: Replace the cost rationale with 'Low. Plan for updating training material and briefing the helpdesk. The feature takes Outlook app entitlement; no meter specific to this dialog change is published.'
-->
