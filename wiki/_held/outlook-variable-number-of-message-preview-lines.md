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
  notes: "Comes with the Outlook clients it changes. New Outlook for Windows needs a plan that includes the desktop versions of the Microsoft 365 apps (Understand licensing in new Outlook for Windows). Nothing specific to this option is published."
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
version: 1
verification:
  status: "held"
  date: "2026-12-07"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 41
  confirmed: 32
  unconfirmed: 8
  contradicted: 1
  attempts: 1
  hash: "571bbe5e96dad04f5934e1bf474ce426"
---

## What's changing

Users of Outlook on the web and Outlook for Windows can choose how much preview text appears under each email in the message list. The roadmap item states that the preview text can take up two lines, one whole line, or no additional lines.

The release notes for new Outlook for Windows record the change in the July 31, 2026 release: "You can now show up to two lines of preview text in the message list." The same page says that features in these notes roll out to all versions automatically. Microsoft Learn has no page of its own for the option, so what follows about its behaviour rests on the roadmap description and that release note. Classic Outlook for Windows already has a **Message Preview** setting on the **View** tab with **Off**, **1 Line**, **2 Lines** and **3 Lines**, according to Microsoft's troubleshooting article on search results.

The roadmap item lists the change as Launched, General Availability, with a target of July CY2026, on Desktop and Web, for Worldwide, GCC, GCC High and DoD. The new Outlook release notes page states that Outlook for Windows (new) is currently not available in Azure Government, so check which client your government-cloud users run before announcing the option to them.

## Why it matters

This is a personal layout choice, not a policy. It changes how many emails fit on screen and how much of each message a user reads before opening it, and nothing about who can see what. The roadmap describes it as something users modify, so expect it to surface as helpdesk questions ("my inbox looks different", "where did the preview go") rather than as an administrative task.

It also narrows one gap between classic and new Outlook for users moving across, since classic Outlook already lets them set the number of preview lines. If your migration guidance or training screenshots for new Outlook say preview text is fixed, update them.

## Risk assessment

**Data exposure**
- No change: the option changes how much preview text appears for messages already in the user's own message list; it opens no new data source.

**Security & identity**
- No change: the option adds no permission, sign-in or sharing behaviour.

**Autonomy & actions**
- No change: the option takes no action on messages.

**Change & support**
- Users who change the setting see more or fewer emails per screen, which may prompt helpdesk calls. An existing per-mailbox switch, `ShowPreviewTextInListView` in `Set-MailboxMessageConfiguration`, turns preview text on or off in Outlook on the web but does not choose the number of lines (see the controls table).

## Cost and licensing

No licence specific to this option is published. It is a setting inside Outlook on the web and new Outlook for Windows, so users get it with the licence they already use for those clients. For new Outlook for Windows, Microsoft's page [Understand licensing in new Outlook for Windows](https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options) says that using the Outlook for Windows desktop app with a Microsoft 365 organisational email address needs a plan that includes the desktop versions of the Microsoft 365 apps, and that users with Frontline licences are required to use the web and mobile versions of Outlook.

No meter applies. The indirect cost is helpdesk time and any update to user guidance.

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
risk: Low. A personal display option for text users can already see in their own mailbox; it reaches no new data and changes no permissions.
cost: Low. No separate licence or charge is published for this option; it comes with Outlook on the web and new Outlook for Windows under the plans that already provide them. The only cost is helpdesk time.
impact: Low. Only users who open the setting and pick a different number of preview lines see a different message list.
-->

<!-- verifier-findings (2026-12-07, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: licensing.notes; Cost and licensing / licensing: Using new Outlook with a Microsoft 365 organisational email address requires a plan including desktop Microsoft 365 apps, without a secondary-account qualification. | Found: Once you add an account with a qualifying license to Outlook, you can add secondary accounts with licenses for products that don't include the desktop apps such as Business Basic or E1. | Fix: Qualify the desktop-plan requirement in the notes and licensing paragraph: 'For a single Microsoft 365 organisational account, new Outlook requires a plan including desktop Microsoft 365 apps. Once an account with a qualifying licence is added, secondary accounts may use plans without desktop apps, such as Business Basic or E1.' Retain the separately stated Frontline restriction. Source: https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options. | Source: https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options
- [unsupported, blocker] Cost and licensing: No meter applies; rationale: cost: The only cost is helpdesk time / cost: No meter applies to this option, so its only cost is helpdesk time. | Found: Searched: "Outlook" "message preview" "license" "meter"; "new Outlook" "message preview lines" "billing" "price". Read licensing-options and release-notes-outlook-new; neither states that no meter applies. | Fix: Replace 'No meter applies' with 'No meter for this option is documented at the time of writing (December 2026).' Replace 'The only cost is helpdesk time' in the cost rationale with 'The known indirect cost is helpdesk time.'
- [unsupported, major] Risk assessment: Data exposure; rationale: risk / behaviour: The option opens no new data source. | Found: Searched: "new Outlook" "preview lines" "data" "permissions". Read the roadmap description and release-notes-outlook-new; they describe displayed preview lines, not data-source boundaries. | Fix: Replace the Data exposure bullet with 'We assess low exposure because the roadmap describes a display choice for email preview text in the message list.' Remove 'it reaches no new data' from the risk rationale.
- [unsupported, major] Risk assessment: Security & identity; rationale: risk / behaviour: The option changes no permissions. | Found: Searched: "new Outlook" "preview text" "permissions" "actions"; "new Outlook" "preview lines" "data" "permissions". Read release-notes-outlook-new and the roadmap; neither states permission behaviour for this option. | Fix: Remove the assertion that the option adds or changes no permissions, including 'changes no permissions' in the risk rationale. The low-risk judgement can rest on the documented message-list display purpose.
- [unsupported, major] Risk assessment: Security & identity / behaviour: The option adds no sign-in behaviour. | Found: Searched: "new Outlook" "preview text" "permissions" "actions". Read release-notes-outlook-new and the roadmap description; no passage specifies sign-in behaviour for this option. | Fix: Remove 'sign-in' from the categorical no-change assertion; no checked source states this behaviour for the option.
- [unsupported, major] Risk assessment: Security & identity / behaviour: The option adds no sharing behaviour. | Found: Searched: "new Outlook" "preview text" "permissions" "actions"; "new Outlook" "preview lines" "data" "permissions". Read the release notes and roadmap; neither specifies this option's sharing behaviour. | Fix: Remove the categorical assertion about sharing. The Security & identity bullet may instead say 'We assess this as a low-risk display change based on the roadmap description.'
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The option takes no action on messages. | Found: Searched: "new Outlook" "preview text" "permissions" "actions". Read release-notes-outlook-new and the roadmap; they specify preview-line display, not a guarantee about all message actions. | Fix: Replace the bullet with 'The roadmap describes a message-list display choice rather than an automated message-handling capability.' This attributes the narrower observation to the checked record.
- [unsupported, blocker] rationale: impact; Open questions / default: Only users who open the setting and select a different line count see a changed message list. | Found: Searched: "Outlook" "preview lines" "default"; new Outlook variable message preview lines default two lines licensing price meter. Read the roadmap and release notes; neither states what unchanged users see. Open questions explicitly leaves that unresolved. | Fix: Replace the impact rationale with 'Low. The roadmap describes a personal choice of preview-line count; Microsoft has not stated whether the default layout changes for users who leave the setting untouched.' Keep the existing default-layout open question.
- [unsupported, major] Why it matters: nothing about who can see what / behaviour: The option changes nothing about who can see which information. | Found: Searched: "new Outlook" "preview lines" "data" "permissions". Read the roadmap and release notes; neither makes a comprehensive access or visibility guarantee for this option. | Fix: Remove 'and nothing about who can see what'. Keep the discussion of the message-list layout as the wiki's analysis, without asserting an undocumented access guarantee.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Scope: Clouds; Open questions / availability: The cited release notes state that new Outlook for Windows is currently not available in Azure Government. | Found: Outlook for Windows (new) is currently not available in Azure Government. | Fix: After this attributed statement, add: 'Microsoft's Control installing and using new Outlook guidance separately documents a Public Preview for GCC High and DoD, requiring administrative enablement; the two pages disagree about government availability.' Cite https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/control-install#how-to-enable-new-outlook-for-windows-public-preview-in-dod-and-gcc-high. Do not infer this option's availability in that preview. | Source: https://learn.microsoft.com/officeupdates/release-notes-outlook-new
- [supported, minor] front matter: licensing.model and notes; Cost and licensing; rationale: cost / licensing: The option is included under the licensing of the Outlook clients it changes. | Found: For example, a Business Standard or Business Premium plan provides access to a Microsoft 365 email address and the desktop versions of Outlook and other Microsoft 365 apps. | Fix: Keep licensing.model as included. Name a qualifying plan in the notes by adding: 'For example, Business Standard or Business Premium provides desktop Outlook; Business Basic provides Outlook on the web and mobile.' The cited licensing page states these product-level entitlements. | Source: https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options
-->
