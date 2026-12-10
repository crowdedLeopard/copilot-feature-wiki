---
kind: "concept"
title: "Shared mailboxes: who can read, send from and sign in to a team mailbox?"
slug: "shared-mailboxes"
summary: "A shared mailbox is an Exchange Online mailbox a team works from through Full Access, Send As and Send on Behalf permissions. Administrators use it to decide who can read and send as the team, when the mailbox needs a licence, and whether its own account can sign in."
created: "2026-12-10"
updated: "2026-12-10"
version: 2
tags: ["shared-mailboxes","exchange","outlook","delegation","licensing","unlicensed-users","auditing","least-privilege"]
covers: []
sources:
  - title: "About shared mailboxes in Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365/admin/email/about-shared-mailboxes"
    kind: "learn"
  - title: "Create a shared mailbox"
    url: "https://learn.microsoft.com/microsoft-365/admin/email/create-a-shared-mailbox"
    kind: "learn"
  - title: "Shared mailboxes in Exchange Online"
    url: "https://learn.microsoft.com/exchange/collaboration-exo/shared-mailboxes"
    kind: "learn"
  - title: "Manage permissions for recipients in Exchange Online"
    url: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients"
    kind: "learn"
  - title: "Convert a user mailbox to a shared mailbox"
    url: "https://learn.microsoft.com/microsoft-365/admin/email/convert-user-mailbox-to-shared-mailbox"
    kind: "learn"
  - title: "Convert a mailbox in Exchange Online"
    url: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-user-mailboxes/convert-a-mailbox"
    kind: "learn"
  - title: "Shared mailbox in Exchange Online is unexpectedly disconnected"
    url: "https://learn.microsoft.com/troubleshoot/exchange/user-and-shared-mailboxes/shared-mailboxes-unexpectedly-converted-to-user-mailboxes"
    kind: "learn"
  - title: "Step 1 - Prevent user sign-in and block access to Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365/admin/add-users/remove-former-employee-step-1"
    kind: "learn"
  - title: "Update-MgUser"
    url: "https://learn.microsoft.com/powershell/module/microsoft.graph.users/update-mguser"
    kind: "learn"
  - title: "Set-MgUserLicense"
    url: "https://learn.microsoft.com/powershell/module/microsoft.graph.users.actions/set-mguserlicense"
    kind: "learn"
  - title: "Manage mailbox auditing"
    url: "https://learn.microsoft.com/purview/audit-mailboxes"
    kind: "learn"
  - title: "Search the audit log for mailbox activities in specific mailboxes"
    url: "https://learn.microsoft.com/purview/audit-log-search-for-mailbox-activities"
    kind: "learn"
  - title: "Investigate shared mailbox activities using audit logs"
    url: "https://learn.microsoft.com/purview/audit-log-identify-mailboxes"
    kind: "learn"
  - title: "Audit log activities"
    url: "https://learn.microsoft.com/purview/audit-log-activities"
    kind: "learn"
  - title: "Give mailbox permissions to another Microsoft 365 user"
    url: "https://learn.microsoft.com/microsoft-365/admin/add-users/give-mailbox-permissions-to-another-user"
    kind: "learn"
  - title: "Can't assign Send on Behalf permissions for shared mailboxes in the EAC"
    url: "https://learn.microsoft.com/troubleshoot/exchange/administration/send-on-behalf-for-shared-mailbox"
    kind: "learn"
  - title: "Can't access a shared calendar for a hidden mailbox"
    url: "https://learn.microsoft.com/troubleshoot/exchange/calendars/cannot-access-shared-calendar-for-hidden-mailbox"
    kind: "learn"
  - title: "Get-MailboxPermission"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/get-mailboxpermission"
    kind: "learn"
related: ["outlook-copilot-chat-available-in-shared-and-delegate-mailboxes","outlook-automatically-display-auto-mapped-calendars","microsoft-teams-shared-and-delegate-mailbox-scheduling-for-events","archive-mailboxes","auditing","licensing"]
controls:
  - governs: "Who can open the shared mailbox and read, change and delete its contents (Full Access)"
    scope: "other"
    ui:
      surface: "Exchange admin center"
      path: "Recipients > Mailboxes > shared mailbox > Manage mailbox delegation > Full Access (Read and manage) > Edit > Add permissions"
      docs: "https://learn.microsoft.com/exchange/collaboration-exo/shared-mailboxes"
    api:
      kind: "powershell"
      call: "Add-MailboxPermission -Identity <MailboxIdentity> -User <DelegateIdentity> -AccessRights FullAccess -InheritanceType All"
      docs: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients"
    note: "Remove with Remove-MailboxPermission. Delegates must be inside the organisation and need their own licensed Exchange Online mailbox."
  - governs: "Who can send mail that appears to come from the shared mailbox (Send As)"
    scope: "other"
    ui:
      surface: "Exchange admin center"
      path: "Recipients > Mailboxes > shared mailbox > Manage mailbox delegation > Send As > Edit > Add permissions"
      docs: "https://learn.microsoft.com/exchange/collaboration-exo/shared-mailboxes"
    api:
      kind: "powershell"
      call: "Add-RecipientPermission -Identity <MailboxOrGroupIdentity> -Trustee <DelegateIdentity> -AccessRights SendAs"
      docs: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients"
    note: "Send As does not let the delegate read the mailbox."
  - governs: "Who can send on behalf of the shared mailbox (Send on Behalf)"
    scope: "other"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > shared mailbox > Mail > Send on behalf of permissions > Add permissions"
      docs: "https://learn.microsoft.com/microsoft-365/admin/add-users/give-mailbox-permissions-to-another-user"
    api:
      kind: "powershell"
      call: "Set-Mailbox -Identity <MailboxOrGroupIdentity> -GrantSendOnBehalfTo <Delegates>"
      docs: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients"
    note: "Microsoft's pages differ on whether the EAC can grant this on a shared mailbox; see the notes below."
  - governs: "Whether a Full Access grant opens the mailbox automatically in the delegate's Outlook (auto-mapping)"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Add-MailboxPermission -Identity <MailboxIdentity> -User <DelegateIdentity> -AccessRights FullAccess -InheritanceType All -AutoMapping $false"
      docs: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients"
    note: "Grants to a mail-enabled security group are not auto-mapped."
  - governs: "Whether the shared mailbox's own user account can sign in"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Block sign-in > Block this user from signing in"
      docs: "https://learn.microsoft.com/microsoft-365/admin/add-users/remove-former-employee-step-1"
    api:
      kind: "powershell"
      call: "Update-MgUser -UserId <UserId> -AccountEnabled:$false"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.graph.users/update-mguser"
    note: "Blocking can take up to 24 hours to take effect. Microsoft says to always block sign-in for shared mailbox accounts."
  - governs: "Which licence, if any, the shared mailbox carries"
    scope: "other"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > shared mailbox > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/email/create-a-shared-mailbox"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId <UserId> -AddLicenses <IMicrosoftGraphAssignedLicense[]> -RemoveLicenses <String[]>"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.graph.users.actions/set-mguserlicense"
    note: "Licences are user settings and can't be changed from the Shared mailboxes page."
  - governs: "Converting a user mailbox into a shared mailbox"
    scope: "other"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Mail > Convert to shared mailbox"
      docs: "https://learn.microsoft.com/microsoft-365/admin/email/convert-user-mailbox-to-shared-mailbox"
    api:
      kind: "powershell"
      call: "Set-Mailbox -Identity <MailboxIdentity> -Type Shared"
      docs: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-user-mailboxes/convert-a-mailbox"
    note: "The mailbox needs a licence to be converted. Reset the password: otherwise the original sign-in keeps working."
  - governs: "Creating a shared mailbox"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Teams & Groups > Shared mailboxes > + Add a shared mailbox"
      docs: "https://learn.microsoft.com/microsoft-365/admin/email/create-a-shared-mailbox"
    api:
      kind: "powershell"
      call: "New-Mailbox -Shared -Name <Name>"
      docs: "https://learn.microsoft.com/exchange/collaboration-exo/shared-mailboxes"
    note: "Users with Exchange admin roles can create shared mailboxes. In hybrid organisations, create them in the on-premises EAC."
confidence: "high"
dependents: 4
changes:
  - date: "2026-12-10"
    note: "New concept page: the three shared mailbox permissions, auto-mapping, when a shared mailbox needs a licence, sign-in blocking and audit coverage."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 95 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-10"
    note: "Corrected: Send on Behalf can be granted in the Microsoft 365 admin center (path added); removed an unsupported auto-mapped calendars example; reworded the hidden-mailbox warning; trimmed a checklist item."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 105 statements not yet confirmed"
verification:
  status: "verified-with-gaps"
  date: "2026-12-10"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 105
  confirmed: 105
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "9d4ed3292aabaa054816e9dad568924d"
---

## What it is

A shared mailbox is an Exchange Online mailbox that a group of people in the organisation use to monitor and send email from a common address, such as info@contoso.com. People do not sign in to it: they open it from their own mailbox using permissions an administrator grants them, and a reply they send looks as if it came from the shared mailbox, not from them.

### How access works

Every shared mailbox has a corresponding user account with a system-generated password that is not meant to be used. What each person can do is set by three permissions, and the people who hold them are called *delegates*:

| Permission | What the delegate can do |
| --- | --- |
| Full Access | Open the mailbox and view, add and remove its contents; does not allow sending from it |
| Send As | Send mail as if it came directly from the mailbox, with no sign of who sent it; does not allow reading it |
| Send on Behalf | Send mail shown as "*delegate* on behalf of *mailbox*"; does not allow reading it |

If a delegate holds both Send As and Send on Behalf, Send As is always used. Microsoft's page says Full Access and Send As are both required for a working shared mailbox. Each shared mailbox includes a shared calendar, in which any member can create, view and manage appointments.

### Auto-mapping

When Full Access is granted, auto-mapping by default uses Autodiscover to open the mailbox in the delegate's Outlook profile alongside their own. It works only for individual users, not for any kind of group. A user mailbox can also be converted into a shared mailbox, which keeps its existing email and calendar.

## Why it matters

The Full Access list is the boundary around everything in a shared mailbox: anyone on it can read, change and delete the mail and calendar. It is set mailbox by mailbox, and several changes in this wiki, such as [Copilot Chat in shared and delegate mailboxes](/features/outlook-copilot-chat-available-in-shared-and-delegate-mailboxes/), depend on who holds it.

The mailbox's own account is the second exposure. Microsoft says to always block sign-in for it and keep it blocked. When a user mailbox is converted, the original username and password continue to work on the shared mailbox unless the password is reset, so converting a leaver's mailbox to save a licence can leave a working sign-in behind.

## Cost and licensing

**The shared mailbox.** A shared mailbox can store up to 50 GB of data without a licence assigned to it; unlicensed shared mailboxes created before July 2018 have a size of 100 GB. Creating one needs a Microsoft 365 for business plan that includes Exchange Online; Microsoft 365 Apps for business does not include email.

**The people who use it.** To access a shared mailbox, a user must have a licensed Exchange Online mailbox; the shared mailbox does not need a separate licence for that.

**When the shared mailbox needs its own licence.** Microsoft's pages give these cases:

- More than 50 GB: an Exchange Online Plan 2 licence raises the limit to 100 GB.
- In-place archiving or litigation hold: About shared mailboxes accepts Exchange Online Plan 2, or Exchange Online Plan 1 with the Exchange Online Archiving add-on; Create a shared mailbox lists Exchange Online Plan 2 for both.
- Microsoft Defender for Office 365, Microsoft Purview eDiscovery (Premium) or retention policies: licences "might be required", per Microsoft's security and compliance licensing guidance.

**Converting a leaver’s mailbox.** The mailbox needs a licence to be converted, which can then be removed if it is under 50 GB; the charge stops only when the licence is also removed from the subscription. See [Licensing and licence assignment](/concepts/licensing/).

## Risks and limits

- **A full mailbox stops sending, then receiving.** At its storage limit a shared mailbox can receive mail for some time but cannot send; later it stops receiving and senders get a non-delivery receipt.
- **25 users.** Microsoft gives a maximum of 25 users; with too many people in it at once, users may see connection failures or duplicated messages. Microsoft points to a Microsoft 365 group beyond that.
- **Deletion cannot be restricted.** Microsoft says you can't prevent users from deleting messages in a shared mailbox.
- **No encryption from the mailbox.** Mail sent from a shared mailbox can't be encrypted because it has no security context of its own; messages members encrypt with their own keys may be unreadable to other members.
- **Group grants hide who has access.** Full Access granted to a mail-enabled security group is not auto-mapped, and the mailbox's permission list then shows the group, so the group's membership becomes the access list to review.
- **Hidden mailboxes break delegation.** Microsoft's recipient-permissions guidance warns that Full Access delegates cannot open mailboxes hidden from address lists; Microsoft's hidden-calendar troubleshooting guidance also documents Full Access as a workaround for accessing the calendar. Send As and Send on Behalf don't work in Outlook desktop when HiddenFromAddressListsEnabled is True.
- **Hybrid conversions can revert.** A mailbox converted to shared in Exchange Online but not on-premises can be reverted to a regular mailbox by synchronisation, and an unlicensed regular mailbox with no hold may be disconnected; contents can be permanently lost if not recovered within 30 days.
- **Cross-geo delegates are not audited.** In a multi-geo tenant, actions by a delegate in a different geo aren't logged in the shared mailbox's audit log.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can open the shared mailbox and read, change and delete its contents (Full Access)</strong><br><small class="controls__note">Remove with Remove-MailboxPermission. Delegates must be inside the organisation and need their own licensed Exchange Online mailbox.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Recipients › Mailboxes › shared mailbox › Manage mailbox delegation › Full Access (Read and manage) › Edit › Add permissions <a href="https://learn.microsoft.com/exchange/collaboration-exo/shared-mailboxes" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-MailboxPermission -Identity &lt;MailboxIdentity&gt; -User &lt;DelegateIdentity&gt; -AccessRights FullAccess -InheritanceType All</code> <a href="https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can send mail that appears to come from the shared mailbox (Send As)</strong><br><small class="controls__note">Send As does not let the delegate read the mailbox.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Recipients › Mailboxes › shared mailbox › Manage mailbox delegation › Send As › Edit › Add permissions <a href="https://learn.microsoft.com/exchange/collaboration-exo/shared-mailboxes" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RecipientPermission -Identity &lt;MailboxOrGroupIdentity&gt; -Trustee &lt;DelegateIdentity&gt; -AccessRights SendAs</code> <a href="https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can send on behalf of the shared mailbox (Send on Behalf)</strong><br><small class="controls__note">Microsoft's pages differ on whether the EAC can grant this on a shared mailbox; see the notes below.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › shared mailbox › Mail › Send on behalf of permissions › Add permissions <a href="https://learn.microsoft.com/microsoft-365/admin/add-users/give-mailbox-permissions-to-another-user" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Mailbox -Identity &lt;MailboxOrGroupIdentity&gt; -GrantSendOnBehalfTo &lt;Delegates&gt;</code> <a href="https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a Full Access grant opens the mailbox automatically in the delegate's Outlook (auto-mapping)</strong><br><small>User</small><br><small class="controls__note">Grants to a mail-enabled security group are not auto-mapped.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-MailboxPermission -Identity &lt;MailboxIdentity&gt; -User &lt;DelegateIdentity&gt; -AccessRights FullAccess -InheritanceType All -AutoMapping $false</code> <a href="https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the shared mailbox's own user account can sign in</strong><br><small>User</small><br><small class="controls__note">Blocking can take up to 24 hours to take effect. Microsoft says to always block sign-in for shared mailbox accounts.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Block sign-in › Block this user from signing in <a href="https://learn.microsoft.com/microsoft-365/admin/add-users/remove-former-employee-step-1" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-MgUser -UserId &lt;UserId&gt; -AccountEnabled:$false</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.graph.users/update-mguser" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which licence, if any, the shared mailbox carries</strong><br><small class="controls__note">Licences are user settings and can't be changed from the Shared mailboxes page.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › shared mailbox › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/email/create-a-shared-mailbox" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId &lt;UserId&gt; -AddLicenses &lt;IMicrosoftGraphAssignedLicense[]&gt; -RemoveLicenses &lt;String[]&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.graph.users.actions/set-mguserlicense" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Converting a user mailbox into a shared mailbox</strong><br><small class="controls__note">The mailbox needs a licence to be converted. Reset the password: otherwise the original sign-in keeps working.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Mail › Convert to shared mailbox <a href="https://learn.microsoft.com/microsoft-365/admin/email/convert-user-mailbox-to-shared-mailbox" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Mailbox -Identity &lt;MailboxIdentity&gt; -Type Shared</code> <a href="https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-user-mailboxes/convert-a-mailbox" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Creating a shared mailbox</strong><br><small>Tenant</small><br><small class="controls__note">Users with Exchange admin roles can create shared mailboxes. In hybrid organisations, create them in the on-premises EAC.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Teams &amp; Groups › Shared mailboxes › + Add a shared mailbox <a href="https://learn.microsoft.com/microsoft-365/admin/email/create-a-shared-mailbox" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-Mailbox -Shared -Name &lt;Name&gt;</code> <a href="https://learn.microsoft.com/exchange/collaboration-exo/shared-mailboxes" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

**Roles.** Users with Exchange admin roles can create shared mailboxes. The permissions needed to assign delegates are listed under the "Mailbox settings" entry in Feature permissions in Exchange Online. Microsoft's leaver guidance gives User Administrator or Helpdesk Administrator as roles that can block a standard user's sign-in.

**Where Microsoft's pages differ.** Create a shared mailbox says every new shared mailbox has sign-in blocked by default; Shared mailboxes in Exchange Online says creating one also creates an active user account. Manage permissions for recipients says Send on Behalf isn't available in the EAC for shared mailboxes, while Create a shared mailbox says the EAC can grant it; the table gives the Microsoft 365 admin center and PowerShell routes.

**Watching it.** Mailbox audit logging is on by default in all organisations, but by default not all actions are audited for shared mailboxes: what is recorded depends on whether the person is the owner, a delegate or an admin. The audited actions per sign-in type are changed with the AuditAdmin, AuditDelegate and AuditOwner parameters of Set-Mailbox. A Full Access grant appears in the audit log as "Added delegate mailbox permissions" (Add-MailboxPermission). Microsoft's shared mailbox investigation guide says capturing MailItemsAccessed operations requires Microsoft 365 E5 licensing. See [Microsoft Purview Audit](/concepts/auditing/).

## What to check

- List the Full Access holders on each shared mailbox with Get-MailboxPermission and remove anyone who no longer needs to read it.
- Check that sign-in is blocked on every shared mailbox account.
- Review who holds Send As and Send on Behalf, since either lets a person send as the team.
- Find shared mailboxes approaching 50 GB before they stop sending, and decide between clearing them and an Exchange Online Plan 2 licence.
- Decide per mailbox whether Full Access goes to named users (auto-mapped) or a mail-enabled security group (not auto-mapped), and use -AutoMapping $false where it should not appear automatically.

## Open questions

- Does a newly created shared mailbox's account have sign-in blocked by default, given that two Microsoft pages describe it differently?
- Why do Microsoft pages disagree about granting Send on Behalf in the Exchange admin center?
- For archiving and litigation hold, is Exchange Online Plan 1 with Exchange Online Archiving enough, or is Plan 2 required, as the Create a shared mailbox page lists?
- Is the 25-user maximum enforced, or only the point beyond which Microsoft expects connection failures?

<!-- verifier-findings (2026-12-10, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters: Copilot Chat example / applicability: Copilot access to shared and delegate mailbox content depends on the user's mailbox permissions. | Found: Users with shared mailbox permissions can ground Copilot responses in shared mail content, just like their own emails. | Fix: Add https://learn.microsoft.com/copilot/previous-year-release-notes#november-25,-2025 and https://support.microsoft.com/topic/use-copilot-in-shared-mailboxes-and-delegate-mailboxes-3e7e5130-eabe-4c19-94ea-117b2a4c14d6 to sources for the Copilot example. These support the shared mailbox permission dependency and the requirement for full delegate access rather than shared-folder permissions. | Source: https://learn.microsoft.com/copilot/previous-year-release-notes#november-25,-2025
-->
