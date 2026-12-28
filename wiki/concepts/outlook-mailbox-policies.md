---
kind: "concept"
title: "Outlook on the web mailbox policies: which Outlook features does each mailbox get?"
slug: "outlook-mailbox-policies"
summary: "Exchange Online policies that switch features on or off in Outlook on the web and new Outlook for Windows. One policy applies per mailbox; admins use them to decide whether a mailbox opens in new Outlook and to restrict inbox rules, signatures, added accounts, offline use and .pst files."
created: "2026-12-11"
updated: "2026-12-15"
version: 4
tags: ["outlook-mailbox-policies","exchange","outlook","new-outlook","powershell","inbox-rules","outlook-offline","outlook-data-files","email-signatures"]
covers: ["outlook-web-app-mailbox-policy"]
sources:
  - title: "Outlook on the web in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/outlook-web-app-mailbox-policies"
    kind: "learn"
  - title: "Apply or remove mailbox policies for Outlook on the web and the new Outlook for Windows in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy"
    kind: "learn"
  - title: "Create a mailbox policy in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy"
    kind: "learn"
  - title: "View or modify policy properties in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    kind: "learn"
  - title: "Enable or disable user access to Outlook for Windows in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/enable-disable-employee-access-new-outlook"
    kind: "learn"
  - title: "Policy Management in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
  - title: "Feature permissions in Exchange Online"
    url: "https://learn.microsoft.com/exchange/permissions-exo/feature-permissions"
    kind: "learn"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Audit log activities"
    url: "https://learn.microsoft.com/purview/audit-log-activities"
    kind: "learn"
related: ["outlook-data-files","cloud-policy","shared-mailboxes","auditing","outlook-run-rule-over-a-specific-folder","outlook-account-manager","outlook-add-attachments-while-offline-in-the-new-outlook-for-windows","outlook-online-archive-for-shared-mailboxes-in-the-new-outlook-for-windows"]
controls:
  - governs: "Which mailbox policy, and so which feature settings, a mailbox gets"
    scope: "user"
    ui:
      surface: "Exchange admin center"
      path: "Recipients > Mailboxes > mailbox > Details > Email apps & mobile devices > Manage email apps settings > Outlook web app mailbox policy"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy"
    api:
      kind: "powershell"
      call: "Set-CasMailbox -Identity <MailboxIdentity> -OwaMailboxPolicy \"<Policy Name>\""
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy"
    note: "One policy per mailbox. Organization Management or Recipient Management, or an equivalent custom role group or management role."
  - governs: "Creation of a separate policy for a group of users"
    scope: "tenant"
    ui:
      surface: "Exchange admin center"
      path: "Roles > Outlook web app policies > New OWA policy"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy"
    api:
      kind: "powershell"
      call: "New-OwaMailboxPolicy -Name \"<Unique Name>\""
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy"
    note: "Settings are then changed with Set-OwaMailboxPolicy."
  - governs: "Whether mailboxes under the policy, shared mailboxes included, can be opened in new Outlook for Windows"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity <PolicyIdentity> -OneWinNativeOutlookEnabled $false"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/enable-disable-employee-access-new-outlook"
    note: "Blank ($null) by default, equivalent to $true. Set-CASMailbox has the same parameter for individual mailboxes."
  - governs: "Whether users can create and edit inbox rules"
    scope: "user"
    ui:
      surface: "Exchange admin center"
      path: "Roles > Outlook web app policies > policy > Details > Features > Manage features > Information management > Inbox Rules"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity \"<Policy Name>\" -RulesEnabled $false"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    note: "Default $true."
  - governs: "Whether users can create their own email signatures"
    scope: "user"
    ui:
      surface: "Exchange admin center"
      path: "Roles > Outlook web app policies > policy > Details > Features > Manage Features > User experience > Email signature"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity \"<Policy Name>\" -SignaturesEnabled $false"
      docs: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    note: "Default $true."
  - governs: "Whether users can add personal email accounts to new Outlook"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity \"<Policy Name>\" -PersonalAccountsEnabled $false"
      docs: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    note: "Personal accounts already added are disabled when the policy is detected."
  - governs: "Which domains' work or school accounts users can add in new Outlook"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity \"<Policy Name>\" -AllowedOrganizationAccountDomains <domains>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    note: "Blank ($null) by default, which allows any domain; an empty list blocks all."
  - governs: "Whether new Outlook for Windows can be used offline"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity \"<Policy Name>\" -OfflineEnabledWin $false"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    note: "Default $true. OfflineEnabledWeb is the equivalent for Outlook on the web."
  - governs: "What users can do with .pst files in new Outlook for Windows"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity \"<Policy Name>\" -OutlookDataFile Deny"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    note: "Default Allow. Only the primary account's policy is enforced. Other values: NoExport, NoExportNoGrow, NoExportNoOpen, NoExportNoOpenNoGrow."
  - governs: "Whether users can change the account that holds app-wide settings in new Outlook"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity \"<Policy Name>\" -ChangeSettingsAccountEnabled $false"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    note: "Default $true. The settings account is the primary account in Outlook's Email accounts settings."
confidence: "high"
dependents: 18
changes:
  - date: "2026-12-11"
    note: "New concept page: what Outlook on the web mailbox policies are, how they reach new Outlook for Windows, their defaults and where each setting is changed."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 67 statements contradicted, 4 unconfirmed; taken offline until corrected"
  - date: "2026-12-11"
    note: "Corrected the roles (equivalent custom role groups and management roles also qualify), that a mailbox has at most one policy and app-wide settings follow the primary account, and removed unsupported claims about policy counts, new-policy settings and default fallback."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 65 statements confirmed"
  - date: "2026-12-15"
    note: "Re-checked against Microsoft Learn: adds the control for whether a mailbox opens in new Outlook at all, the settings-account switch, how blocking Outlook on the web also blocks new Outlook, and where policy changes appear in the audit log."
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 87 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-15"
    note: "Corrected the Exchange admin center path for the email-signature setting, which starts at Roles > Outlook web app policies and runs through the policy's Details flyout."
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 90 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 95 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 90 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 89 statements not yet confirmed"
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 89
  confirmed: 89
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "9201d22d028cb901b67e1d93de6eaa4d"
---

## What it is

An Outlook on the web mailbox policy (formerly an Outlook Web App or OWA mailbox policy) is a named set of Exchange Online settings that controls which features and settings a user gets in Outlook on the web and in new Outlook for Windows. A mailbox can have only one policy applied to it.

### How it works

- **A default policy and custom policies.** Every Exchange Online organisation has a default policy named `OwaMailboxPolicy-Default`, applied to all user mailboxes. Administrators can create more policies for different types of users.
- **Assignment per mailbox.** A policy is applied in the Exchange admin center or with `Set-CasMailbox`, to one mailbox at a time, to mailboxes picked by a filterable attribute such as Title or Department, or to a list read from a text file.
- **Switches and values.** Most settings turn a feature on or off (Calendar, Contacts, Inbox Rules, Email signature, Themes); others take lists or levels, such as allowed and blocked attachment file types, the domains whose work or school accounts can be added, or what users may do with .pst files.
- **Two clients, one policy.** Microsoft's Exchange overview says all mailbox policies set for Outlook on the web also affect new Outlook for Windows; the new Outlook policy management page says *most* apply to both, so they cannot be enabled on one client but not the other. Some parameters name one client, such as `OfflineEnabledWin` for new Outlook and `OfflineEnabledWeb` for Outlook on the web.
- **Gate to new Outlook itself.** `OneWinNativeOutlookEnabled` in the policy decides whether the mailboxes under it can be opened in new Outlook for Windows at all; `Set-CASMailbox` has the same parameter for individual mailboxes.
- **Not everything lives here.** Features that span several Microsoft 365 experiences (Loop, in-product feedback, diagnostic data and connected experiences) are managed through [Cloud Policy](/concepts/cloud-policy/), and some Outlook features through `Set-OrganizationConfig`, such as Focused Inbox and Suggested Replies.

## Why it matters

Mailbox policies are where most per-user decisions about Outlook on the web and new Outlook for Windows are made: whether a mailbox can be opened in new Outlook, and whether people can write inbox rules, create signatures, add personal or other organisations' accounts, work offline or import and export .pst files.

The defaults are permissive. The cmdlet reference gives `$true` as the default for `RulesEnabled`, `SignaturesEnabled`, `PersonalAccountsEnabled`, `OfflineEnabledWin` and `OneWinNativeOutlookEnabled`, `Allow` for `OutlookDataFile`, and a blank `AllowedOrganizationAccountDomains`, which allows work or school accounts from any domain. A tenant that has never edited `OwaMailboxPolicy-Default` therefore runs with these features available to every mailbox on it.

## Cost and licensing

Microsoft's procedures for creating, changing and applying mailbox policies list Exchange Online permissions as the prerequisite and name no licence for the policies themselves; no meter is documented for them.

The clients they govern have their own licensing. To use Outlook for Windows, classic or new, with a Microsoft 365 organisational address, Microsoft says a plan that includes the desktop versions of the Microsoft 365 apps is needed, and accounts with a Frontline licence cannot be added to new Outlook. See [Licensing](/concepts/licensing/) for how plans are assigned.

## Risks and limits

- **Changes are not instant.** Changes to a policy might take up to 60 minutes to take effect, so a block on .pst export or personal accounts does not apply at once.
- **One policy per mailbox.** A user who needs one exception needs a whole separate policy; a new policy's default settings have to be reviewed before it is assigned.
- **Editing the default reaches everyone on it.** `OwaMailboxPolicy-Default` applies to all user mailboxes, so a test change there affects every mailbox still assigned to it.
- **Blocking Outlook on the web blocks new Outlook.** If `OWAEnabled` is `$false` for a mailbox, it cannot be opened in new Outlook for Windows either, whatever `OneWinNativeOutlookEnabled` says.
- **Turning offline off deletes local copies.** With `OfflineEnabledWin` set to `$false`, no items are saved to the device and previously saved items are deleted; offline attachments are also disabled.
- **The primary account decides some settings.** New Outlook enforces the `OutlookDataFile` policy of the primary account only, and app-wide settings such as Theme and Connected Experiences follow the primary account. Users can change that account unless `ChangeSettingsAccountEnabled` is `$false`. See [Outlook Data Files](/concepts/outlook-data-files/) for the .pst values.
- **Switches are feature-wide.** `RulesEnabled` governs viewing, creating and modifying server-side rules as a whole, so turning it off to stop one rule action stops all rule editing for those users.
- **Some parameters do nothing in Exchange Online.** `AllowOfflineOn` is functional only in on-premises Exchange, and `AdditionalAccountsEnabled` is deprecated in favour of `PersonalAccountsEnabled`.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which mailbox policy, and so which feature settings, a mailbox gets</strong><br><small>User</small><br><small class="controls__note">One policy per mailbox. Organization Management or Recipient Management, or an equivalent custom role group or management role.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Recipients › Mailboxes › mailbox › Details › Email apps &amp; mobile devices › Manage email apps settings › Outlook web app mailbox policy <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CasMailbox -Identity &lt;MailboxIdentity&gt; -OwaMailboxPolicy &quot;&lt;Policy Name&gt;&quot;</code> <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Creation of a separate policy for a group of users</strong><br><small>Tenant</small><br><small class="controls__note">Settings are then changed with Set-OwaMailboxPolicy.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Roles › Outlook web app policies › New OWA policy <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-OwaMailboxPolicy -Name &quot;&lt;Unique Name&gt;&quot;</code> <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether mailboxes under the policy, shared mailboxes included, can be opened in new Outlook for Windows</strong><br><small>User</small><br><small class="controls__note">Blank ($null) by default, equivalent to $true. Set-CASMailbox has the same parameter for individual mailboxes.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &lt;PolicyIdentity&gt; -OneWinNativeOutlookEnabled $false</code> <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/enable-disable-employee-access-new-outlook" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can create and edit inbox rules</strong><br><small>User</small><br><small class="controls__note">Default $true.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Roles › Outlook web app policies › policy › Details › Features › Manage features › Information management › Inbox Rules <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &quot;&lt;Policy Name&gt;&quot; -RulesEnabled $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can create their own email signatures</strong><br><small>User</small><br><small class="controls__note">Default $true.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Roles › Outlook web app policies › policy › Details › Features › Manage Features › User experience › Email signature <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &quot;&lt;Policy Name&gt;&quot; -SignaturesEnabled $false</code> <a href="https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can add personal email accounts to new Outlook</strong><br><small>User</small><br><small class="controls__note">Personal accounts already added are disabled when the policy is detected.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &quot;&lt;Policy Name&gt;&quot; -PersonalAccountsEnabled $false</code> <a href="https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which domains' work or school accounts users can add in new Outlook</strong><br><small>User</small><br><small class="controls__note">Blank ($null) by default, which allows any domain; an empty list blocks all.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &quot;&lt;Policy Name&gt;&quot; -AllowedOrganizationAccountDomains &lt;domains&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether new Outlook for Windows can be used offline</strong><br><small>User</small><br><small class="controls__note">Default $true. OfflineEnabledWeb is the equivalent for Outlook on the web.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &quot;&lt;Policy Name&gt;&quot; -OfflineEnabledWin $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>What users can do with .pst files in new Outlook for Windows</strong><br><small>User</small><br><small class="controls__note">Default Allow. Only the primary account's policy is enforced. Other values: NoExport, NoExportNoGrow, NoExportNoOpen, NoExportNoOpenNoGrow.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &quot;&lt;Policy Name&gt;&quot; -OutlookDataFile Deny</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can change the account that holds app-wide settings in new Outlook</strong><br><small>User</small><br><small class="controls__note">Default $true. The settings account is the primary account in Outlook's Email accounts settings.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &quot;&lt;Policy Name&gt;&quot; -ChangeSettingsAccountEnabled $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Managing mailbox policies requires Organization Management, Recipient Management, an equivalent custom role group or an equivalent management role; View-Only Management members can view the configuration. Some `Set-OwaMailboxPolicy` parameters may be unavailable to an admin whose assigned permissions do not include them.

Check which policy a mailbox has (the first row) before changing any setting. Access to shared mailboxes and public folders in new Outlook is controlled by the mailbox policy, not by CAS mailbox settings. The EAC's **Edit access** flyout has an **Offline access** section; Microsoft does not document which parameter it sets. Verify assignments with `Get-CasMailbox` (property `OwaMailboxPolicy`) and settings with `Get-OwaMailboxPolicy`. Policy changes made with Exchange cmdlets can be found with `Search-UnifiedAuditLog -RecordType ExchangeAdmin`, up to 30 minutes after the cmdlet runs; see [Microsoft Purview Audit](/concepts/auditing/).

## What to check

- List every policy and the mailboxes using each one with `Get-OwaMailboxPolicy` and `Get-CasMailbox`.
- Review the settings of `OwaMailboxPolicy-Default` and identify the mailboxes still assigned to it.
- Confirm `OneWinNativeOutlookEnabled` in each policy matches who should use new Outlook for Windows, shared mailboxes included.
- Decide whether `PersonalAccountsEnabled` and `AllowedOrganizationAccountDomains` should stop personal and other organisations' accounts being added.
- Set `OutlookDataFile` if .pst import or export should be limited, and `ChangeSettingsAccountEnabled` if users should not move app-wide settings to another account.
- Check whether `OfflineEnabledWin` matches your policy on mail stored on Windows devices.
- Confirm whether Inbox Rules and Email signature should stay enabled for each group of users.

## Open questions

- What happens to a mailbox whose policy assignment is removed (`-OwaMailboxPolicy $null`): does it fall back to the default policy's settings?
- When `OneWinNativeOutlookEnabled` is set differently on a mailbox with `Set-CASMailbox` and in its policy, which value wins?
- Which parameter does the EAC's Offline access section set, and does it cover new Outlook for Windows as well as Outlook on the web?
- Which settings apply to only one of the two clients, given Microsoft's pages say all in one place and most in another?

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui / admin-path: EAC Recipients > Mailboxes > mailbox > Details > Email apps & mobile devices > Manage email apps settings > Outlook web app mailbox policy reaches policy assignment. | Found: In the Manage settings for email apps flyout that opens, delete the existing value OwaMailboxPolicy-Default from the Outlook web app mailbox policy box. | Fix: Use 'Recipients > Mailboxes > Manage mailboxes > mailbox > Details > Email apps & mobile devices > Manage email apps settings > Manage settings for email apps > Outlook web app mailbox policy' in controls[0].ui.path and the rendered table. The omitted labels are page and flyout headings. | Source: https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy
- [supported, minor] controls[3].ui / admin-path: EAC Roles > Outlook web app policies > policy > Details > Features > Manage features > Information management > Inbox Rules reaches the rules setting. | Found: Inbox Rules: If set to Enabled, a user can create and edit custom rules in Outlook on the web and the new Outlook for Windows. | Fix: Use 'Roles > Outlook web app policies > policy > Details > Features > Manage features > Edit features > Information management > Inbox Rules' in controls[3].ui.path and the rendered table. The cited properties procedure supplies the omitted Edit features flyout heading; the already-cited create-policy page supplies Information management > Inbox Rules. | Source: https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy
- [supported, minor] controls[4].ui / admin-path: EAC Roles > Outlook web app policies > policy > Details > Features > Manage Features > User experience > Email signature reaches the signature setting. | Found: click on the name of the policy > select Manage Features in the Features section > expand the User experience section > uncheck Email signature, and then select Save changes. | Fix: Use 'Roles > Outlook web app policies > policy > Details > Features > Manage Features > Edit features > User experience > Email signature' in controls[4].ui.path and the rendered table. Set this side's docs URL to https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management, which explicitly names Email signature. The already-cited properties procedure supplies the omitted flyout heading. | Source: https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management
-->
