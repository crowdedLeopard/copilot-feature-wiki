---
title: "Outlook: choose how many lines of preview text each email shows in the message list"
slug: "outlook-variable-number-of-message-preview-lines"
roadmapId: 564610
topic: "modern-work"
products: ["Outlook"]
summary: "Users of Outlook on the web and new Outlook for Windows can set message preview text to two lines, one full line or none. It is a personal display choice; administrators have nothing to switch on, but the helpdesk should know."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Web"]
targetDate: "July CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "none"
licensing:
  model: "included"
  notes: "Comes with the Outlook clients it changes. For a single Microsoft 365 organisational account, new Outlook for Windows needs a plan including the desktop Microsoft 365 apps, such as Business Standard or Business Premium; once such an account is added, secondary accounts may use plans without them, such as Business Basic or E1. Nothing specific to this option is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["outlook","new-outlook","exchange","user-experience","personal-settings","gcc","gcc-high","dod"]
sources:
  - title: "Outlook: Variable number of message preview lines"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=564610"
    kind: "roadmap"
  - title: "Release notes for Outlook for Windows (new)"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new"
    kind: "learn"
  - title: "Search results are displayed without message preview in Outlook"
    url: "https://learn.microsoft.com/troubleshoot/outlook/user-interface/search-results-displayed-without-message-preview-text"
    kind: "learn"
  - title: "Set-MailboxMessageConfiguration"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxmessageconfiguration?view=exchange-ps"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Control installing and using new Outlook"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/control-install"
    kind: "learn"
videos: []
related: ["outlook-sort-by-flag","outlook-choose-to-show-unread-or-total-count-for-each-folder"]
controls:
  - governs: "Number of preview lines shown in the message list, set by an administrator"
    scope: "tenant"
    ui: null
    api: null
    note: "Each user chooses the number of lines. No tenant, policy or mailbox setting for it is documented at the time of writing (December 2026)."
  - governs: "Whether preview text appears in list view in Outlook on the web for a mailbox (existing control)"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-MailboxMessageConfiguration -Identity <MailboxIdParameter> -ShowPreviewTextInListView $false"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxmessageconfiguration?view=exchange-ps"
    note: "On or off only; does not choose the number of lines. The reference describes it for Outlook on the web; $true is the default."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-10-29T23:01:00"
changes:
  - date: "2026-12-07"
    note: "New briefing: user choice of two, one or no lines of preview text in Outlook on the web and new Outlook for Windows, with the existing per-mailbox preview text switch."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 41 statements contradicted, 8 unconfirmed; taken offline until corrected"
  - date: "2026-12-07"
    note: "Corrected after the independent check: qualified the new Outlook licence rule for secondary accounts, named example plans, narrowed meter and cost statements, replaced unsupported risk and impact assertions, and noted the GCC High and DoD Public Preview guidance."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 37 statements confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 41 statements confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 41 statements confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 43 statements confirmed"
version: 2
verification:
  status: "verified"
  date: "2026-12-26"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 43
  confirmed: 43
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "11889a70c0f866d10f1667514bf32ddf"
---

## What's changing

Users of Outlook on the web and Outlook for Windows can choose how much preview text appears under each email in the message list. The roadmap item states that the preview text can take up two lines, one whole line, or no additional lines.

The release notes for new Outlook for Windows record the change in the July 31, 2026 release: "You can now show up to two lines of preview text in the message list." The same page says that features in these notes roll out to all versions automatically. Microsoft Learn has no page of its own for the option, so what follows about its behaviour rests on the roadmap description and that release note. Classic Outlook for Windows already has a **Message Preview** setting on the **View** tab with **Off**, **1 Line**, **2 Lines** and **3 Lines**, according to Microsoft's troubleshooting article on search results.

The roadmap item lists the change as Launched, General Availability, with a target of July CY2026, on Desktop and Web, for Worldwide, GCC, GCC High and DoD. The new Outlook release notes page states that Outlook for Windows (new) is currently not available in Azure Government. Microsoft's [Control installing and using new Outlook](https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/control-install#how-to-enable-new-outlook-for-windows-public-preview-in-dod-and-gcc-high) guidance separately documents a Public Preview for GCC High and DoD, requiring administrative enablement; the two pages disagree about government availability. Check which client your government-cloud users run before announcing the option to them.

## Why it matters

This is a personal layout choice, not a policy. It changes how many emails fit on screen and how much of each message a user reads before opening it. The roadmap describes it as something users modify, so expect it to surface as helpdesk questions ("my inbox looks different", "where did the preview go") rather than as an administrative task.

It also narrows one gap between classic and new Outlook for users moving across, since classic Outlook already lets them set the number of preview lines. If your migration guidance or training screenshots for new Outlook say preview text is fixed, update them.

## Risk assessment

**Data exposure**
- We assess low exposure because the roadmap describes a display choice for email preview text in the message list.

**Security & identity**
- We assess this as a low-risk display change based on the roadmap description.

**Autonomy & actions**
- The roadmap describes a message-list display choice rather than an automated message-handling capability.

**Change & support**
- Users who change the setting see more or fewer emails per screen, which may prompt helpdesk calls. An existing per-mailbox switch, `ShowPreviewTextInListView` in `Set-MailboxMessageConfiguration`, turns preview text on or off in Outlook on the web but does not choose the number of lines (see the controls table).

## Cost and licensing

No licence specific to this option is published. It is a setting inside Outlook on the web and new Outlook for Windows, so users get it with the licence they already use for those clients. For new Outlook for Windows, Microsoft's page [Understand licensing in new Outlook for Windows](https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options) says that, for a single Microsoft 365 organisational account, new Outlook requires a plan including the desktop Microsoft 365 apps; for example, Business Standard or Business Premium provides desktop Outlook, and Business Basic provides Outlook on the web and mobile. Once an account with a qualifying licence is added, secondary accounts may use plans without desktop apps, such as Business Basic or E1. The same page says that users with Frontline licences are required to use the web and mobile versions of Outlook.

No meter for this option is documented at the time of writing (December 2026). The indirect cost is helpdesk time and any update to user guidance.

## Scope

- **Users:** people using Outlook on the web or new Outlook for Windows, per the roadmap item. Classic Outlook for Windows already has its own **Message Preview** setting.
- **Who configures it:** each user, for their own message list. Microsoft Learn documents no administrator setting for the number of preview lines at the time of writing (December 2026).
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them. The new Outlook release notes state that Outlook for Windows (new) is currently not available in Azure Government.
- **Platforms:** Desktop and Web.
- **Rollout:** the record shows Launched, General Availability, target July CY2026; the new Outlook release notes list it under July 31, 2026.

## Governance guidance

### Before rollout
- Tell the helpdesk that users can now set preview text in new Outlook for Windows and Outlook on the web to two lines, one line or none, so that calls about a changed inbox layout are resolved quickly.
- Confirm with the Exchange team whether any mailboxes were set to `ShowPreviewTextInListView $false` with `Set-MailboxMessageConfiguration`, so you know which users start from a list without preview text in Outlook on the web.

### At rollout
- Update new Outlook training material and migration guides to show where users choose the number of preview lines.
- Point users moving from classic Outlook to the new option as the equivalent of **View** > **Message Preview**.

### After rollout
- Watch Message center and the new Outlook release notes for an administrator setting for the number of preview lines.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Number of preview lines shown in the message list, set by an administrator</strong><br><small>Tenant</small><br><small class="controls__note">Each user chooses the number of lines. No tenant, policy or mailbox setting for it is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether preview text appears in list view in Outlook on the web for a mailbox (existing control)</strong><br><small>User</small><br><small class="controls__note">On or off only; does not choose the number of lines. The reference describes it for Outlook on the web; $true is the default.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MailboxMessageConfiguration -Identity &lt;MailboxIdParameter&gt; -ShowPreviewTextInListView $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxmessageconfiguration?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The nearest documented administrator control is the per-mailbox `ShowPreviewTextInListView` parameter of `Set-MailboxMessageConfiguration`. Its reference describes it as showing or hiding preview text in list view in Outlook on the web, with `$true` as the default; the cmdlet reference says that some of its settings also apply to the new Outlook client, without listing this one. It does not set the number of lines. Running it needs the Exchange permissions the cmdlet reference links to. The Outlook on the web mailbox policy cmdlet `Set-OwaMailboxPolicy` documents no parameter for the number of preview lines.

## Open questions

- Does the default message list layout change for users who never open the setting, or does it stay at today's preview length? Watch the new Outlook release notes and Message center.
- Does `ShowPreviewTextInListView $false` also hide preview text in new Outlook for Windows, and how does it interact with the new line choices? Watch the `Set-MailboxMessageConfiguration` reference.
- Which client do GCC High and DoD users get the option in, given that the release notes say new Outlook for Windows is not available in Azure Government? Watch the roadmap item and the government cloud release notes.

<!-- rationale
risk: Low. A personal display option for text users can already see in their own mailbox.
cost: Low. No separate licence or charge is published for this option; it comes with Outlook on the web and new Outlook for Windows under the plans that already provide them. The known indirect cost is helpdesk time.
impact: Low. The roadmap describes a personal choice of preview-line count; Microsoft has not stated whether the default layout changes for users who leave the setting untouched.
-->
