---
title: "Outlook: account selector in the Copilot side pane in Calendar for users with several Copilot-enabled accounts"
slug: "outlook-account-selector-in-outlook-copilot-side-pane"
roadmapId: 559991
topic: "modern-work"
products: ["Outlook"]
summary: "Users with more than one Copilot-enabled account in new Outlook get a dropdown in the Calendar Copilot pane showing which account Copilot uses, and letting them switch. No admin action is needed; review which accounts users may add."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "May CY2026"
previewDate: "April CY2026"
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "none"
licensing:
  model: "unknown"
  notes: "Copilot Chat in Outlook is part of Copilot Chat (Basic), included with eligible Microsoft 365 licences; Microsoft 365 Copilot (Premium) is the add-on licence. Microsoft publishes no licence specific to the selector and does not define a Copilot-enabled account."
audiences: ["m365-admin","change-adoption"]
tags: ["outlook","new-outlook","outlook-calendar","copilot-chat","m365-copilot","auditing"]
sources:
  - title: "Microsoft 365 Roadmap 559991"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=559991"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/copilot/release-notes"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Policy Management in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    kind: "learn"
  - title: "View or modify policy properties in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    kind: "learn"
  - title: "Audit logs for Copilot and AI applications"
    url: "https://learn.microsoft.com/purview/audit-copilot"
    kind: "learn"
  - title: "Whether users can add personal accounts to new Outlook (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
  - title: "Audit search for Copilot interactions, Outlook included (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps"
    kind: "learn"
videos: []
related: ["outlook-all-accounts-view-unified-inbox-brings-your-email-into-a-single-inbox-view","outlook-multi-account-search","m365-copilot-copilot-chat-in-outlook-expands-to-reason-over-inbox-calendar-and-ente-531910","auditing"]
controls:
  - governs: "Whether the Copilot account dropdown appears in the Calendar side pane"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin setting for the selector at the time of writing (December 2026)."
  - governs: "Whether users can add personal accounts to new Outlook"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity <MailboxPolicyIdParameter> -PersonalAccountsEnabled $false"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    note: "Exchange Online only. Default is $true. Personal accounts already added are disabled when the policy is detected. Existing control, not specific to Copilot."
  - governs: "Which domains' work or school accounts users can add to new Outlook"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity <MailboxPolicyIdParameter> -AllowedOrganizationAccountDomains <String[]>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    note: "Exchange Online only. Blank ($null) allows any domain; an empty list prevents any work or school account being added. Existing control, not specific to Copilot."
  - governs: "Audit search for Copilot interactions, Outlook included"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Activities – operation names"
      docs: "https://learn.microsoft.com/purview/audit-copilot"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog -StartDate <ExDateTime> -EndDate <ExDateTime> -Operations CopilotInteraction"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps"
    note: "Logged as part of Audit (Standard). The AppHost value Outlook marks Copilot used in Outlook."
confidence: "medium"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-06-26T22:01:51"
changes:
  - date: "2026-12-10"
    note: "New briefing: account dropdown in the Calendar Copilot side pane in new Outlook, with the mailbox policy settings that decide which accounts users can add."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 48 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-10"
    note: "Corrected the licensing model to Not yet published and reworded the cost rationale: Microsoft does not say which licences make an account Copilot-enabled for the selector."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 46 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 49 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 49 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 49
  confirmed: 49
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "6951626f96ccde16b53afedb5d06d5db"
---

## What's changing

In new Outlook, users who have more than one Copilot-enabled account added now get an account dropdown in the Copilot side pane in Calendar. The dropdown shows which Copilot-enabled account Copilot is working in and lets the user switch to another one from inside the pane, instead of Copilot following the account context of the rest of the Outlook window.

Microsoft's Microsoft 365 Copilot release notes describe the change as shipped: users with more than one Copilot-enabled account "now see an account dropdown in the Copilot side pane within Calendar", and "previously, account context depended on the broader Outlook user interface context". The release notes give no admin setting for the dropdown and do not define what makes an account Copilot-enabled.

The roadmap item is **Launched**, with a preview date of April CY2026 and a target of May CY2026, for Targeted Release and General Availability in the Worldwide (Standard Multi-Tenant) cloud on the Web platform. The release notes list it in their November 4, 2026 entry, which covers updates released between October 28, 2026 and November 3, 2026, so the two Microsoft sources give different timing.

## Why it matters

This is a clarity change rather than a new capability: Copilot in the Calendar pane now shows which account it is using, and the user can change it there. For people who keep a second work account or another Copilot-enabled mailbox in new Outlook, it lowers the chance of asking Copilot about one account's meetings while looking at another's. Microsoft gives the same reason: direct account selection "helps ensure actions are performed in the intended account context".

If nobody acts, users with more than one Copilot-enabled account see the dropdown and everyone else sees nothing new. The roadmap describes the dropdown as covering Copilot-enabled accounts added to new Outlook, and which accounts users may add is decided by existing Outlook on the web mailbox policy settings. Those settings, not the dropdown, are the thing worth checking.

## Risk assessment

**Data exposure**
- No new data access is described: the dropdown selects which Copilot-enabled account Copilot works in. The exposure that matters is the existing one of users adding accounts from other organisations or personal accounts to new Outlook, which `PersonalAccountsEnabled` and `AllowedOrganizationAccountDomains` on `Set-OwaMailboxPolicy` decide (rows 2 and 3).

**Security & identity**
- No change to sign-in is described: the release notes present the dropdown as a way to choose among Copilot-enabled accounts already in new Outlook. Which tenant's Copilot settings apply after a switch is an open question below.

**Autonomy & actions**
- No new Copilot actions are described. Microsoft frames the benefit as helping ensure actions are performed in the intended account context.

**Change & support**
- Users with several accounts may see different Copilot answers after switching accounts in the Calendar pane. Expect a few help-desk questions from people who did not notice which account was selected.

## Cost and licensing

- **Licence.** The Microsoft Copilot overview lists Copilot Chat in Outlook among the ways to reach Copilot Chat (Basic), which it describes as "the standalone baseline experience included with eligible Microsoft 365 licenses". Microsoft 365 Copilot (Premium) is "the full add-on licensed experience". The release notes do not say which of these makes an account Copilot-enabled for the dropdown.
- **Meter.** Microsoft documents no meter or charge for the account selector at the time of writing (December 2026).
- **Indirect cost.** Help-desk time for users with several accounts, and admin time to review the mailbox policy settings in the controls table.
- **Not yet published.** A licence or price specific to the account selector.

## Scope

- **Users:** people who have more than one Copilot-enabled account added to new Outlook, per the roadmap description.
- **Where:** the Copilot side pane in Calendar.
- **Platform:** the roadmap lists Web; its description and the release notes refer to new Outlook. Microsoft's policy documentation states that most mailbox policies apply to both Outlook on the web and new Outlook for Windows.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant).
- **Release phase:** Targeted Release and General Availability, per the roadmap.
- **Licences:** see Cost and licensing.

## Governance guidance

### Before rollout
- Check which Outlook on the web mailbox policy applies to each group of users, since it decides which other accounts they can add to new Outlook.
- Decide whether users may add personal accounts, and set `PersonalAccountsEnabled` with `Set-OwaMailboxPolicy` to match.
- Decide which organisations' work or school accounts users may add, and set `AllowedOrganizationAccountDomains` (blank allows any domain).

### At rollout
- Tell users who keep several accounts in new Outlook to check the account shown in the Calendar Copilot pane before asking about a meeting.
- Brief the help desk that the dropdown appears for users with more than one Copilot-enabled account.

### After rollout
- Search the audit log for `CopilotInteraction` records (Microsoft Purview portal > Audit) and filter on the AppHost value Outlook to see Copilot use in Outlook.
- Revisit `AllowedOrganizationAccountDomains` when your organisation starts working with a new tenant whose accounts users want in new Outlook.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Copilot account dropdown appears in the Calendar side pane</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin setting for the selector at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users can add personal accounts to new Outlook</strong><br><small>User</small><br><small class="controls__note">Exchange Online only. Default is $true. Personal accounts already added are disabled when the policy is detected. Existing control, not specific to Copilot.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &lt;MailboxPolicyIdParameter&gt; -PersonalAccountsEnabled $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which domains' work or school accounts users can add to new Outlook</strong><br><small>User</small><br><small class="controls__note">Exchange Online only. Blank ($null) allows any domain; an empty list prevents any work or school account being added. Existing control, not specific to Copilot.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &lt;MailboxPolicyIdParameter&gt; -AllowedOrganizationAccountDomains &lt;String[]&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Audit search for Copilot interactions, Outlook included</strong><br><small>Tenant</small><br><small class="controls__note">Logged as part of Audit (Standard). The AppHost value Outlook marks Copilot used in Outlook.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Activities – operation names <a href="https://learn.microsoft.com/purview/audit-copilot" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -StartDate &lt;ExDateTime&gt; -EndDate &lt;ExDateTime&gt; -Operations CopilotInteraction</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting for the account selector itself at the time of writing (December 2026); the first row records that. The controls that shape which accounts can be in new Outlook are existing Outlook on the web mailbox policy settings, documented in Exchange Online PowerShell: `PersonalAccountsEnabled` (default `$true`) and `AllowedOrganizationAccountDomains` (default blank, which allows work or school accounts from any domain; an empty list prevents any from being added). If users added personal accounts before `PersonalAccountsEnabled` is set to `$false`, Microsoft says those accounts are disabled when the policy is detected. Microsoft does not say whether a personal account can be Copilot-enabled for this dropdown.

Copilot interactions are logged as part of Audit (Standard), with no extra configuration needed where auditing is enabled.

## Open questions

- What makes an account Copilot-enabled for the dropdown: a Microsoft 365 Copilot (Premium) licence, Copilot Chat (Basic), or either? Watch the Microsoft 365 Copilot release notes.
- Can a personal account added to new Outlook appear in the dropdown?
- After a user switches account, whose tenant's Copilot settings and audit log apply to the prompt?
- Will Microsoft add an admin setting for the selector, or extend it beyond the Calendar Copilot pane?
- Why do the roadmap (target May CY2026) and the release notes (November 4, 2026 entry) give different timing?

<!-- rationale
risk: Low. The dropdown chooses among Copilot-enabled accounts already added to new Outlook and describes no new data access; which accounts can be added is governed by existing mailbox policy settings.
cost: Low. Microsoft publishes no licence or charge specific to the selector; the release notes do not identify which licences make an account Copilot-enabled for the dropdown. The known cost is help-desk and admin time.
impact: Low. Only users who have more than one Copilot-enabled account added to new Outlook see the dropdown, and only in the Copilot side pane in Calendar.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model / licensing: The licensing model is unknown because Microsoft has not published a selector-specific entitlement. | Found: **Copilot Chat (Basic)** is the standalone baseline experience included with eligible Microsoft 365 licenses. | Fix: Set licensing.model to included under the standard's product-level entitlement rule. Keep the notes naming Copilot Chat (Basic) and Microsoft 365 Copilot (Premium), and retain the qualification that Microsoft has not defined which accounts qualify for this selector; do not imply that every Basic account qualifies. | Source: https://learn.microsoft.com/copilot/plan/copilot-overview
-->
