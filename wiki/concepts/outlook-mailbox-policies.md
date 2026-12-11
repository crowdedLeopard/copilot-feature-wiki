---
kind: "concept"
title: "Outlook on the web mailbox policies: which Outlook features does each mailbox get?"
slug: "outlook-mailbox-policies"
summary: "Exchange Online policies that switch features on or off in Outlook on the web and new Outlook for Windows. One policy applies per mailbox; admins use them to restrict inbox rules, signatures, added accounts, offline use and .pst files."
created: "2026-12-11"
updated: "2026-12-11"
version: 2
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
related: ["outlook-reply-with-a-template-in-rules","outlook-import-calendars-and-contacts-from-pst-file-to-mailbox-in-new-outlook-for-w-486839","outlook-account-manager","outlook-add-attachments-while-offline-in-the-new-outlook-for-windows","cloud-policy","connected-experiences","licensing"]
controls:
  - governs: "Which mailbox policy, and so which feature settings, a mailbox gets"
    scope: "user"
    ui:
      surface: "Exchange admin center"
      path: "Recipients > Mailboxes > mailbox > Email apps & mobile devices > Manage email apps settings > Outlook web app mailbox policy"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy"
    api:
      kind: "powershell"
      call: "Set-CasMailbox -Identity <MailboxIdentity> -OwaMailboxPolicy \"<Policy Name>\""
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy"
    note: "One policy per mailbox. Organization Management, Recipient Management, an equivalent custom role group or an equivalent management role."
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
  - governs: "Whether users can create and edit inbox rules"
    scope: "user"
    ui:
      surface: "Exchange admin center"
      path: "Roles > Outlook web app policies > policy > Features > Manage features > Information management > Inbox Rules"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity \"<Policy Name>\" -RulesEnabled $false"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    note: "Default $true. Applies to every mailbox assigned the policy."
  - governs: "Whether users can create their own email signatures"
    scope: "user"
    ui:
      surface: "Exchange admin center"
      path: "Roles > Outlook web app policies > policy > Features > Manage features > User experience > Email signature"
      docs: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity \"<Policy Name>\" -SignaturesEnabled $false"
      docs: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
  - governs: "Whether users can add personal email accounts to new Outlook"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity \"<Policy Name>\" -PersonalAccountsEnabled $false"
      docs: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    note: "Personal accounts already added are disabled when the policy is detected."
  - governs: "Which domains' work or school accounts users can add in Outlook"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity \"<Policy Name>\" -AllowedOrganizationAccountDomains \"<domain1>\",\"<domain2>\""
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    note: "Blank ($null) by default, which allows any domain; an empty list blocks all."
  - governs: "Whether new Outlook for Windows can be used offline"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity \"<Policy Name>\" -OfflineEnabledWin $false"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
  - governs: "What users can do with .pst files in new Outlook for Windows"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity \"<Policy Name>\" -OutlookDataFile Deny"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    note: "Default Allow. Only the primary account's policy is enforced. Other values: NoExport, NoExportNoGrow, NoExportNoOpen, NoExportNoOpenNoGrow."
confidence: "high"
dependents: 9
changes:
  - date: "2026-12-11"
    note: "New concept page: what Outlook on the web mailbox policies are, how they reach new Outlook for Windows, their defaults and where each setting is changed."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 67 statements contradicted, 4 unconfirmed; taken offline until corrected"
  - date: "2026-12-11"
    note: "Corrected the roles (equivalent custom role groups and management roles also qualify), that a mailbox has at most one policy and app-wide settings follow the primary account, and removed unsupported claims about policy counts, new-policy settings and default fallback."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 65 statements confirmed"
verification:
  status: "verified"
  date: "2026-12-11"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 65
  confirmed: 65
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "a6af93f04b1475e744a27270481a50c9"
---

## What it is

An Outlook on the web mailbox policy (formerly an Outlook Web App mailbox policy) is a named set of Exchange Online settings that decides which features a user sees in Outlook on the web and in new Outlook for Windows. A mailbox can have at most one policy assigned; most policies govern the mailbox account, but app-wide settings require the designated account to be primary in new Outlook.

### How it works

- **A default policy and custom policies.** Every Exchange Online organisation has a default policy named `OwaMailboxPolicy-Default`, applied to all user mailboxes. Administrators can create more policies for different groups of users.
- **One policy per mailbox.** A mailbox can have only one policy applied, so a user gets every setting of that one policy. Assignment is per mailbox, singly, by attribute filter or from a list in PowerShell.
- **Mostly on/off switches.** Most settings are Boolean feature switches (Calendar, Tasks, Inbox Rules, Email signature, Themes); some take lists or levels, such as allowed attachment file types, the domains whose work accounts can be added, or what users may do with .pst files.
- **Two clients, one policy.** Microsoft's Exchange overview says all mailbox policies set for Outlook on the web also affect new Outlook for Windows; the new Outlook policy management page says *most* apply to both, so they cannot be enabled on one client but not the other. Some parameters are client-specific by name (`OfflineEnabledWin`).
- **Not everything lives here.** Features that span several Microsoft 365 apps (Loop, in-product feedback, diagnostic data and connected experiences) are managed through [Cloud Policy](/concepts/cloud-policy/), and some Outlook features through organisation-wide cmdlets such as `Set-OrganizationConfig`.

## Why it matters

Mailbox policies are where most per-user decisions about Outlook on the web and new Outlook for Windows are made: whether people can write inbox rules, create signatures, add personal or other organisations' accounts, work offline or import and export .pst files.

The defaults are permissive. The cmdlet reference gives `$true` as the default for switches such as `RulesEnabled`, `Allow` for `OutlookDataFile`, and a blank `AllowedOrganizationAccountDomains`, which allows work or school accounts from any domain. A tenant that has never edited the default policy therefore runs with these features available to every mailbox.

## Cost and licensing

Microsoft's procedures for creating, changing and applying mailbox policies list Exchange Online permissions as the prerequisite and name no licence for the policies themselves; no meter is documented for them.

The clients they govern have their own licensing. To use new Outlook for Windows with a Microsoft 365 organisational address, Microsoft says a plan that includes the desktop versions of the Microsoft 365 apps is needed, and accounts with a Frontline licence cannot be added to new Outlook. See [Licensing](/concepts/licensing/) for how those plans are assigned.

## Risks and limits

- **Changes are not instant.** Changes to a policy might take up to 60 minutes to take effect, so a block on .pst export or personal accounts is not immediate.
- **One policy per mailbox.** A user who needs one exception needs a whole separate policy, and its default settings should be reviewed before it is assigned.
- **Editing the default reaches everyone on it.** `OwaMailboxPolicy-Default` applies to all user mailboxes, so a change made there to test a setting affects every mailbox still assigned to it.
- **The primary account decides some settings.** New Outlook for Windows enforces the `OutlookDataFile` policy of the primary account only, and app-wide settings follow the primary account. A user whose primary account is not the organisation's mailbox may escape the .pst restriction. The policy-management page describes `ChangeSettingsAccountEnabled` as allowing admins to set the organisation account as primary, but its cmdlet reference describes it as allowing or preventing users from changing the settings account.
- **Switches are feature-wide.** `RulesEnabled` controls viewing, creating and modifying server-side rules as a whole, so turning it off to stop one new rule action also stops all rule editing for those users.
- **Some parameters are on-premises only or deprecated.** `AllowOfflineOn` is functional only in on-premises Exchange, and `AdditionalAccountsEnabled` is deprecated in favour of `PersonalAccountsEnabled`.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which mailbox policy, and so which feature settings, a mailbox gets</strong><br><small>User</small><br><small class="controls__note">One policy per mailbox. Organization Management, Recipient Management, an equivalent custom role group or an equivalent management role.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Recipients › Mailboxes › mailbox › Email apps &amp; mobile devices › Manage email apps settings › Outlook web app mailbox policy <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CasMailbox -Identity &lt;MailboxIdentity&gt; -OwaMailboxPolicy &quot;&lt;Policy Name&gt;&quot;</code> <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Creation of a separate policy for a group of users</strong><br><small>Tenant</small><br><small class="controls__note">Settings are then changed with Set-OwaMailboxPolicy.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Roles › Outlook web app policies › New OWA policy <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-OwaMailboxPolicy -Name &quot;&lt;Unique Name&gt;&quot;</code> <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can create and edit inbox rules</strong><br><small>User</small><br><small class="controls__note">Default $true. Applies to every mailbox assigned the policy.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Roles › Outlook web app policies › policy › Features › Manage features › Information management › Inbox Rules <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &quot;&lt;Policy Name&gt;&quot; -RulesEnabled $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can create their own email signatures</strong><br><small>User</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Roles › Outlook web app policies › policy › Features › Manage features › User experience › Email signature <a href="https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &quot;&lt;Policy Name&gt;&quot; -SignaturesEnabled $false</code> <a href="https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can add personal email accounts to new Outlook</strong><br><small>User</small><br><small class="controls__note">Personal accounts already added are disabled when the policy is detected.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &quot;&lt;Policy Name&gt;&quot; -PersonalAccountsEnabled $false</code> <a href="https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which domains' work or school accounts users can add in Outlook</strong><br><small>User</small><br><small class="controls__note">Blank ($null) by default, which allows any domain; an empty list blocks all.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &quot;&lt;Policy Name&gt;&quot; -AllowedOrganizationAccountDomains &quot;&lt;domain1&gt;&quot;,&quot;&lt;domain2&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether new Outlook for Windows can be used offline</strong><br><small>User</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &quot;&lt;Policy Name&gt;&quot; -OfflineEnabledWin $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>What users can do with .pst files in new Outlook for Windows</strong><br><small>User</small><br><small class="controls__note">Default Allow. Only the primary account's policy is enforced. Other values: NoExport, NoExportNoGrow, NoExportNoOpen, NoExportNoOpenNoGrow.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &quot;&lt;Policy Name&gt;&quot; -OutlookDataFile Deny</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Managing mailbox policies requires Organization Management, Recipient Management, an equivalent custom role group, or an equivalent management role; View-Only Management members can view the configuration. Some `Set-OwaMailboxPolicy` parameters may be missing from a session if the admin's assigned permissions do not include them.

Check the assigned policy (the first row) before changing any other; `OutlookDataFile` is enforced only from the primary account. The EAC's **Edit access** flyout has an **Offline access** section; Microsoft does not document which parameter it sets. Verify assignments with `Get-CasMailbox` (property `OwaMailboxPolicy`) and settings with `Get-OwaMailboxPolicy`. For what the unified audit log records about admin activity, see [Microsoft Purview Audit](/concepts/auditing/).

## What to check

- List every policy and which mailboxes use each one with `Get-OwaMailboxPolicy` and `Get-CasMailbox`.
- Review the settings of `OwaMailboxPolicy-Default` and identify the mailboxes assigned to it.
- Decide whether `PersonalAccountsEnabled` and `AllowedOrganizationAccountDomains` should stop personal and other organisations' accounts being added to new Outlook.
- Set `OutlookDataFile` if .pst import or export should be limited.
- Check whether `OfflineEnabledWin` matches your policy on mail stored on Windows devices.
- Confirm whether Inbox Rules and Email signature should stay enabled for each group of users.

## Open questions

- What happens to a mailbox whose policy assignment is removed (`-OwaMailboxPolicy $null`): does it fall back to the default policy's settings?
- Which parameter does the EAC's Offline access section set, and does it cover new Outlook for Windows as well as Outlook on the web?
- Which settings apply to only one of the two clients, given Microsoft's pages say "all" in one place and "most" in another?
- Do restrictions on adding accounts in new Outlook also govern the Account Manager in Outlook on the web?
