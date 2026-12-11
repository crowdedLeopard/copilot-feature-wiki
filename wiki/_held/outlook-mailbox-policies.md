---
kind: "concept"
title: "Outlook on the web mailbox policies: which Outlook features does each mailbox get?"
slug: "outlook-mailbox-policies"
summary: "Exchange Online policies that switch features on or off in Outlook on the web and new Outlook for Windows. One policy applies per mailbox; admins use them to restrict inbox rules, signatures, added accounts, offline use and .pst files."
created: "2026-12-11"
updated: "2026-12-11"
version: 1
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
    note: "One policy per mailbox. Organization Management or Recipient Management."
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
dependents: 8
changes:
  - date: "2026-12-11"
    note: "New concept page: what Outlook on the web mailbox policies are, how they reach new Outlook for Windows, their defaults and where each setting is changed."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 67 statements contradicted, 4 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-11"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 67
  confirmed: 59
  unconfirmed: 4
  contradicted: 4
  attempts: 1
  hash: "18f2d841b6538cfade22a2dd618b0fc0"
---

## What it is

An Outlook on the web mailbox policy (formerly an Outlook Web App mailbox policy) is a named set of Exchange Online settings that decides which features a user sees in Outlook on the web and in new Outlook for Windows. Each mailbox has one policy, and the policy's settings apply wherever that mailbox is opened in those clients.

### How it works

- **One default, any number of custom policies.** Every Exchange Online organisation has a default policy named `OwaMailboxPolicy-Default`, applied to all user mailboxes. Administrators can create more policies for different groups of users.
- **One policy per mailbox.** A mailbox can have only one policy applied, so a user gets every setting of that one policy. Assignment is per mailbox, singly, by attribute filter or from a list in PowerShell.
- **Mostly on/off switches.** Most settings are Boolean feature switches (Calendar, Tasks, Inbox Rules, Email signature, Themes); some take lists or levels, such as allowed attachment file types, the domains whose work accounts can be added, or what users may do with .pst files.
- **Two clients, one policy.** Microsoft's Exchange overview says all mailbox policies set for Outlook on the web also affect new Outlook for Windows; the new Outlook policy management page says *most* apply to both, so they cannot be enabled on one client but not the other. Some parameters are client-specific by name (`OfflineEnabledWin`).
- **Not everything lives here.** Features that span several Microsoft 365 apps (Loop, in-product feedback, diagnostic data and connected experiences) are managed through [Cloud Policy](/concepts/cloud-policy/), and some Outlook features through organisation-wide cmdlets such as `Set-OrganizationConfig`.

## Why it matters

Mailbox policies are where most per-user decisions about Outlook on the web and new Outlook for Windows are made: whether people can write inbox rules, create signatures, add personal or other organisations' accounts, work offline or import and export .pst files. Several new Outlook features land inside switches that already exist here, such as [reply with a template in rules](/features/outlook-reply-with-a-template-in-rules/) under Inbox Rules, so a policy decision made earlier may decide who gets a new feature today.

The defaults are permissive. The cmdlet reference gives `$true` as the default for switches such as `RulesEnabled`, `Allow` for `OutlookDataFile`, and a blank `AllowedOrganizationAccountDomains`, which allows work or school accounts from any domain. A tenant that has never edited the default policy therefore runs with these features available to every mailbox.

## Cost and licensing

Microsoft's procedures for creating, changing and applying mailbox policies list Exchange Online permissions as the prerequisite and name no licence for the policies themselves; no meter is documented for them.

The clients they govern have their own licensing. To use new Outlook for Windows with a Microsoft 365 organisational address, Microsoft says a plan that includes the desktop versions of the Microsoft 365 apps is needed, and accounts with a Frontline licence cannot be added to new Outlook. See [Licensing](/concepts/licensing/) for how those plans are assigned.

## Risks and limits

- **Changes are not instant.** Changes to a policy might take up to 60 minutes to take effect, so a block on .pst export or personal accounts is not immediate.
- **One policy per mailbox.** A user who needs one exception needs a whole separate policy, and every other setting has to be set again in it, because a new policy starts from its own default settings.
- **Editing the default reaches everyone on it.** `OwaMailboxPolicy-Default` applies to all user mailboxes, so a change made there to test a setting affects every mailbox still assigned to it.
- **The primary account decides some settings.** New Outlook for Windows enforces the `OutlookDataFile` policy of the primary account only, and app-wide settings follow the primary account. A user whose primary account is not the organisation's mailbox may escape the .pst restriction; `ChangeSettingsAccountEnabled` lets admins set the organisation account as primary.
- **Switches are feature-wide.** `RulesEnabled` controls viewing, creating and modifying server-side rules as a whole, so turning it off to stop one new rule action also stops all rule editing for those users.
- **Some parameters are on-premises only or deprecated.** `AllowOfflineOn` is functional only in on-premises Exchange, and `AdditionalAccountsEnabled` is deprecated in favour of `PersonalAccountsEnabled`.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which mailbox policy, and so which feature settings, a mailbox gets</strong><br><small>User</small><br><small class="controls__note">One policy per mailbox. Organization Management or Recipient Management.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Recipients › Mailboxes › mailbox › Email apps &amp; mobile devices › Manage email apps settings › Outlook web app mailbox policy <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CasMailbox -Identity &lt;MailboxIdentity&gt; -OwaMailboxPolicy &quot;&lt;Policy Name&gt;&quot;</code> <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Creation of a separate policy for a group of users</strong><br><small>Tenant</small><br><small class="controls__note">Settings are then changed with Set-OwaMailboxPolicy.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Roles › Outlook web app policies › New OWA policy <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-OwaMailboxPolicy -Name &quot;&lt;Unique Name&gt;&quot;</code> <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/create-outlook-web-app-mailbox-policy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can create and edit inbox rules</strong><br><small>User</small><br><small class="controls__note">Default $true. Applies to every mailbox assigned the policy.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Roles › Outlook web app policies › policy › Features › Manage features › Information management › Inbox Rules <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &quot;&lt;Policy Name&gt;&quot; -RulesEnabled $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can create their own email signatures</strong><br><small>User</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Roles › Outlook web app policies › policy › Features › Manage features › User experience › Email signature <a href="https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &quot;&lt;Policy Name&gt;&quot; -SignaturesEnabled $false</code> <a href="https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can add personal email accounts to new Outlook</strong><br><small>User</small><br><small class="controls__note">Personal accounts already added are disabled when the policy is detected.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &quot;&lt;Policy Name&gt;&quot; -PersonalAccountsEnabled $false</code> <a href="https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which domains' work or school accounts users can add in Outlook</strong><br><small>User</small><br><small class="controls__note">Blank ($null) by default, which allows any domain; an empty list blocks all.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &quot;&lt;Policy Name&gt;&quot; -AllowedOrganizationAccountDomains &quot;&lt;domain1&gt;&quot;,&quot;&lt;domain2&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether new Outlook for Windows can be used offline</strong><br><small>User</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &quot;&lt;Policy Name&gt;&quot; -OfflineEnabledWin $false</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>What users can do with .pst files in new Outlook for Windows</strong><br><small>User</small><br><small class="controls__note">Default Allow. Only the primary account's policy is enforced. Other values: NoExport, NoExportNoGrow, NoExportNoOpen, NoExportNoOpenNoGrow.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &quot;&lt;Policy Name&gt;&quot; -OutlookDataFile Deny</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Managing mailbox policies needs the Organization Management or Recipient Management role group in Exchange Online; View-Only Management members can view the configuration. Some `Set-OwaMailboxPolicy` parameters may be missing from a session if the admin's assigned permissions do not include them.

The feature rows act only through the policy assigned to a mailbox, so check the first row before changing any other. The EAC's **Edit access** flyout has an **Offline access** section; Microsoft does not document which parameter it sets. Verify assignments with `Get-CasMailbox` (property `OwaMailboxPolicy`) and settings with `Get-OwaMailboxPolicy`. For what the unified audit log records about admin activity, see [Microsoft Purview Audit](/concepts/auditing/).

## What to check

- List every policy and which mailboxes use each one with `Get-OwaMailboxPolicy` and `Get-CasMailbox`.
- Review the settings of `OwaMailboxPolicy-Default`, since every mailbox not given another policy runs on it.
- Decide whether `PersonalAccountsEnabled` and `AllowedOrganizationAccountDomains` should stop personal and other organisations' accounts being added to new Outlook.
- Set `OutlookDataFile` if .pst import or export should be limited, and confirm users' primary account is the organisation mailbox.
- Check whether `OfflineEnabledWin` matches your policy on mail stored on Windows devices.
- Confirm whether Inbox Rules and Email signature should stay enabled for each group of users.

## Open questions

- What happens to a mailbox whose policy assignment is removed (`-OwaMailboxPolicy $null`): does it fall back to the default policy's settings?
- Which parameter does the EAC's Offline access section set, and does it cover new Outlook for Windows as well as Outlook on the web?
- Which settings apply to only one of the two clients, given Microsoft's pages say "all" in one place and "most" in another?
- Do restrictions on adding accounts in new Outlook also govern the Account Manager in Outlook on the web?

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0].note; Governance controls: permissions paragraph / role: Managing mailbox policies needs membership of Organization Management or Recipient Management. | Found: You must be assigned one of those role groups, an equivalent custom role group, or an equivalent management role. | Fix: Replace the permissions sentence with 'Managing mailbox policies requires Organization Management, Recipient Management, an equivalent custom role group, or an equivalent management role.' Add the equivalent-role qualification to controls[0].note as well. Source: https://learn.microsoft.com/exchange/permissions-exo/feature-permissions. | Source: https://learn.microsoft.com/exchange/permissions-exo/feature-permissions
- [contradicted, blocker] What it is: 'Each mailbox has one policy' / behaviour: Every mailbox has a mailbox policy assigned. | Found: To verify that you've removed an Outlook on the web mailbox policy assignment ... verify that the OwaMailboxPolicy property is blank | Fix: Replace 'Each mailbox has one policy' with 'A mailbox can have at most one policy assigned'. Microsoft documents removing the assignment and verifying that it is blank at https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy. | Source: https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy
- [contradicted, blocker] What it is: 'settings apply wherever that mailbox is opened'; Governance controls: feature rows / applicability: All of a mailbox's policy settings apply wherever that mailbox is opened in the two clients. | Found: While policies can be applied to any organization account in new Outlook, management of app-wide settings requires the designated account to be set as primary. | Fix: Replace 'the policy's settings apply wherever that mailbox is opened in those clients' with 'most policies govern the mailbox account, but app-wide settings require the designated account to be primary in new Outlook'. Qualify the Governance controls statement likewise: 'Check the assigned policy first; OutlookDataFile is enforced only from the primary account.' Source: https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management. | Source: https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management
- [unsupported, blocker] What it is: 'any number of custom policies' / behaviour: Exchange Online permits an unlimited number of custom mailbox policies. | Found: Searched: "Outlook on the web" "mailbox policies" "maximum". Opened the Exchange Online overview, create procedure and New-OwaMailboxPolicy reference; they permit additional policies but do not state an unlimited policy count. | Fix: Change the bold label 'One default, any number of custom policies' to 'A default policy and custom policies'. The cited overview permits additional policies as necessary but does not state that their number is unlimited.
- [unsupported, blocker] Why it matters: reply with a template in rules / applicability: The linked new Outlook reply-with-a-template-in-rules feature is governed by the existing Inbox Rules switch. | Found: Searched: Outlook reply template inbox rules RulesEnabled; "new Outlook" "reply with a template" "rules". Read policy-management and RulesEnabled documentation and Microsoft release-note excerpts; none identified this new template-reply feature as server-side Inbox Rules. | Fix: Remove 'Several new Outlook features land inside switches that already exist here, such as [reply with a template in rules](/features/outlook-reply-with-a-template-in-rules/) under Inbox Rules, so a policy decision made earlier may decide who gets a new feature today.' The linked wiki briefing is not Microsoft evidence for that feature's policy applicability.
- [unsupported, major] Risks and limits: 'every other setting has to be set again' / behaviour: Every other setting must be explicitly set again when a separate policy is created for one exception. | Found: Searched: "New-OwaMailboxPolicy" "inherit" "settings". Opened the Exchange Online create procedure and New-OwaMailboxPolicy reference; they say to modify default settings, not that every setting must be explicitly set again. | Fix: Replace 'and every other setting has to be set again in it, because a new policy starts from its own default settings' with 'and its default settings should be reviewed before it is assigned'. The creation procedure documents modifying the new policy's default settings.
- [unsupported, blocker] What to check: 'every mailbox not given another policy runs on it'; Open questions: fallback / default: Every mailbox not assigned another policy runs on OwaMailboxPolicy-Default, including a mailbox with no assignment. | Found: Searched: OwaMailboxPolicy null no policy default settings mailbox; "OwaMailboxPolicy" "null" "default" "Exchange Online". Opened the Exchange Online overview and apply/remove procedure; neither states the fallback after removal. The page itself lists that fallback as unknown. | Fix: Replace the second What to check bullet with 'Review the settings of OwaMailboxPolicy-Default and identify the mailboxes assigned to it.' Keep the question about removed assignments open; do not state that an unassigned mailbox uses the default policy.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risks and limits: ChangeSettingsAccountEnabled / behaviour: ChangeSettingsAccountEnabled lets administrators set the organisation account as primary. | Found: The ChangeSettingsAccountEnabled parameter on the Set-OwaMailboxPolicy cmdlet allows admins to set the organization account as primary to ensure their policies are applied. | Fix: Replace the clause with 'The policy-management page describes ChangeSettingsAccountEnabled as allowing admins to set the organisation account as primary, but its cmdlet reference describes it as allowing or preventing users from changing the settings account.' Cite the already-listed reference https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps#-changesettingsaccountenabled, which says '$false: Users can't change their settings account in Outlook.' | Source: https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management
- [contradicted, minor] What to check: confirm the organisation mailbox is primary / consistency: The checklist asks readers to check primary-account selection, but the controls table has no corresponding row. | Found: What to check: 'confirm users' primary account is the organisation mailbox'. The eight control rows cover assignment, creation, rules, signatures, personal accounts, domains, offline use and .pst operations, but not primary-account selection. | Fix: The checklist's instruction to confirm primary-account selection has no control row. Remove 'and confirm users' primary account is the organisation mailbox' from that bullet; retain the explanation of primary-account limitations in Risks and limits.
-->
