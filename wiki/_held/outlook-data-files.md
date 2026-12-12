---
kind: "concept"
title: "Outlook Data Files (.pst): who can open, import and export them, and where is that set?"
slug: "outlook-data-files"
summary: "A .pst file stores Outlook items in a file outside the Exchange mailbox. Administrators decide whether users may open, import, export or add to .pst files, with a mailbox policy in new Outlook and registry policy in classic Outlook."
created: "2026-12-12"
updated: "2026-12-12"
version: 1
tags: ["outlook-data-files","outlook","new-outlook","exchange","outlook-mailbox-policies","powershell","data-export","migration"]
covers: ["pst-files"]
sources:
  - title: "Use a policy to control PST files in Outlook"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/configuration/control-pst-use"
    kind: "learn"
  - title: "Policy Management in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
  - title: "Apply or remove mailbox policies for Outlook on the web and the new Outlook for Windows in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy"
    kind: "learn"
  - title: "Learn about importing your organization's PST files"
    url: "https://learn.microsoft.com/purview/importing-pst-files-to-office-365"
    kind: "learn"
  - title: "DisablePST and PSTDisableGrow policies ignored when the DisableCrossAccountCopy policy is also used"
    url: "https://learn.microsoft.com/troubleshoot/outlook/installation/disablepst-and-pstdisablegrow-policies-are-ignored"
    kind: "learn"
  - title: "Limits to using personal folders files over LAN and WAN links"
    url: "https://learn.microsoft.com/troubleshoot/outlook/data-files/limits-using-pst-files-over-lan-wan"
    kind: "learn"
  - title: "In-Place Archiving in Exchange 2013"
    url: "https://learn.microsoft.com/exchange/in-place-archiving-in-exchange-2013-exchange-2013-help"
    kind: "learn"
related: ["outlook-mailbox-policies","archive-mailboxes","ediscovery","retention","outlook-import-emails-from-pst-file-to-mailbox-in-new-outlook-for-windows-485739","outlook-read-only-access-to-contacts-within-a-pst-file-in-new-outlook-for-windows"]
controls:
  - governs: "What users can do with .pst files in new Outlook: open, import, export and copy"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity <policy name> -OutlookDataFile <value>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    note: "Exchange Online only. Default Allow. Values: Allow, NoExport, NoExportNoGrow, NoExportNoOpen, NoExportNoOpenNoGrow, Deny. Changes can take up to 60 minutes."
  - governs: "Which Outlook on the web mailbox policy, and so which .pst setting, applies to a mailbox"
    scope: "user"
    ui:
      surface: "Exchange admin center"
      path: "Recipients > Mailboxes > select mailbox > Details > Email apps & mobile devices > Manage email apps settings > Outlook web app mailbox policy"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy"
    api:
      kind: "powershell"
      call: "Set-CasMailbox -Identity <MailboxIdentity> -OwaMailboxPolicy \"<Policy Name>\""
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy"
  - governs: "Whether new Outlook's primary account must match the Windows signed-in account"
    scope: "user"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > Policies for Microsoft 365 apps > Require the Primary Account to match the Windows signed-in account"
      docs: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    api:
      kind: "other"
      call: "Registry: HKEY_CURRENT_USER\\Software\\Policies\\Microsoft\\office\\16.0\\outlook, outlookforwindowsprimaryaccountmustmatchdevicesigninaccount = 1"
      docs: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    note: "Requires Microsoft Entra ID, Workplace join, or Office activation on Local Active Directory Join environments (uses OneAuth)."
  - governs: "Whether users of classic Outlook can connect new .pst files"
    scope: "user"
    ui: null
    api:
      kind: "other"
      call: "Registry (GPO): HKEY_CURRENT_USER\\Software\\Policies\\Microsoft\\Office\\16.0\\Outlook, DisablePST = <0 | 1 | 2>"
      docs: "https://learn.microsoft.com/microsoft-365-apps/outlook/configuration/control-pst-use"
    note: "0 allows (default), 1 blocks new files but leaves connected ones, 2 allows only sharing-exclusive files such as SharePoint PST files. Ignored when DisableCrossAccountCopy is used."
  - governs: "Whether users of classic Outlook can add content to existing .pst files"
    scope: "user"
    ui: null
    api:
      kind: "other"
      call: "Registry (GPO): HKEY_CURRENT_USER\\Software\\Policies\\Microsoft\\Office\\16.0\\Outlook\\PST, PSTDisableGrow = 1"
      docs: "https://learn.microsoft.com/microsoft-365-apps/outlook/configuration/control-pst-use"
    note: "Default 0. Can override OutlookDataFile Allow in new Outlook in some situations. Ignored when DisableCrossAccountCopy is used."
confidence: "medium"
dependents: 5
changes:
  - date: "2026-12-12"
    note: "New page explaining .pst files, the OutlookDataFile mailbox policy in new Outlook, the classic Outlook registry controls and how they interact."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 78 statements contradicted, 0 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-12"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 78
  confirmed: 75
  unconfirmed: 0
  contradicted: 3
  attempts: 1
  hash: "f87317f62bc55bea3197a549ef0331e1"
---

## What it is

An Outlook Data File (.pst) is a file in which Outlook stores mail and other items locally on a user's computer or on a network share, outside the Exchange mailbox. Unlike the offline store (.ost) file that Cached Exchange Mode keeps as a copy of the mailbox, a .pst file is not synchronised with the mailbox: messages a user moves into one are removed from the mailbox.

### How it works

Users can create .pst files, connect existing ones to Outlook, add items to them, and import from or export to them. Which of those actions are allowed is set in a different place for each Windows client:

| Client | Where .pst behaviour is set |
|---|---|
| Classic Outlook for Windows | Registry values `DisablePST` and `PSTDisableGrow`, deployed through Group Policy or the Office Customization Tool |
| New Outlook for Windows | The `OutlookDataFile` parameter of the Outlook on the web mailbox policy (Exchange Online only) |

`OutlookDataFile` takes six values: `Allow` (the default: open, import, export and copy), `NoExport`, `NoExportNoGrow`, `NoExportNoOpen`, `NoExportNoOpenNoGrow` and `Deny` (no opening new files, importing, exporting or copying). New Outlook relies on classic Outlook's MAPI components to work with .pst files, which is why the two sets of controls interact.

Separately, administrators can bulk-import .pst files into Exchange Online mailboxes with the Import service in the Microsoft Purview portal, by network upload or drive shipping. How mailbox policies are created and assigned is explained in [Outlook on the web mailbox policies](/concepts/outlook-mailbox-policies/).

## Why it matters

Outlook Data File (.pst) support in new Outlook is enabled by default, and the default `OutlookDataFile` value lets users export mailbox content to a file. Microsoft's Exchange Server 2013 guidance sets out what follows from that: .pst files are not managed by the organisation, can be duplicated across locations, are costly to locate for discovery, cannot have messaging retention policies applied, and are exposed to theft on laptops and removable media.

The decision is therefore per mailbox policy: whether to block export while still allowing users to bring old .pst data into the mailbox (`NoExport` and its variants), or to block .pst use altogether (`Deny`). Microsoft presents importing .pst data into Exchange Online mailboxes as a way to bring it under [retention](/concepts/retention/), Litigation Hold and [eDiscovery](/concepts/ediscovery/); data left in .pst files cannot have messaging retention policies applied and may be undiscoverable.

## Cost and licensing

- **Client-side .pst use**: a licence or charge specific to opening or creating .pst files in Outlook is not documented. `OutlookDataFile` is available only in the cloud-based service (Exchange Online).
- **Purview bulk import, network upload**: free, under all commercial licensing agreements. No separate Azure subscription is needed.
- **Purview bulk import, drive shipping**: costs apply, as set out in the Microsoft Purview service description; Enterprise Agreement only, not available through MPSA. Up to 10 TB per drive and 10 drives per import job.

## Risks and limits

- **Only the primary account's policy counts.** New Outlook enforces only the `OutlookDataFile` policy of the primary account. If users can choose another account as primary, the organisation's setting may not apply; Microsoft says the primary-account match policy must be set for the mailbox policy to be respected on managed devices.
- **Classic registry keys leak into new Outlook.** With `OutlookDataFile` at `Allow`, `PSTDisableGrow` set to 1 can override it in some situations: users cannot move mailbox items to a .pst, remove .pst files or check .pst content.
- **`DisablePST` does not disconnect existing files.** A .pst connected before the value was set stays connected; only new files are blocked.
- **`DisableCrossAccountCopy` cancels the PST policies.** When it is used, classic Outlook ignores `DisablePST` and `PSTDisableGrow` by design.
- **Policy changes are not instant.** Changes to Outlook on the web mailbox policies can take up to 60 minutes to take effect.
- **Networked .pst files are unsupported except in one scenario.** .pst files are not an enterprise network solution and can be corrupted if the connection degrades; the supported exception is Outlook on an RDSH or VDI host with one client per file.
- **Purview import limits.** Items over 150 MB are skipped, files with 300 or more levels of nested folders cannot be imported, files should be no larger than 20 GB, and the import rate is about 24 GB per mailbox per day, not guaranteed.
- **Import turns on retention hold.** After a Purview import, the mailbox's retention hold is on indefinitely, so its retention policy is not processed until the hold is turned off.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>What users can do with .pst files in new Outlook: open, import, export and copy</strong><br><small>User</small><br><small class="controls__note">Exchange Online only. Default Allow. Values: Allow, NoExport, NoExportNoGrow, NoExportNoOpen, NoExportNoOpenNoGrow, Deny. Changes can take up to 60 minutes.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &lt;policy name&gt; -OutlookDataFile &lt;value&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which Outlook on the web mailbox policy, and so which .pst setting, applies to a mailbox</strong><br><small>User</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Recipients › Mailboxes › select mailbox › Details › Email apps &amp; mobile devices › Manage email apps settings › Outlook web app mailbox policy <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CasMailbox -Identity &lt;MailboxIdentity&gt; -OwaMailboxPolicy &quot;&lt;Policy Name&gt;&quot;</code> <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether new Outlook's primary account must match the Windows signed-in account</strong><br><small>User</small><br><small class="controls__note">Requires Microsoft Entra ID, Workplace join, or Office activation on Local Active Directory Join environments (uses OneAuth).</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › Policies for Microsoft 365 apps › Require the Primary Account to match the Windows signed-in account <a href="https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry: HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\outlook, outlookforwindowsprimaryaccountmustmatchdevicesigninaccount = 1</code> <a href="https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users of classic Outlook can connect new .pst files</strong><br><small>User</small><br><small class="controls__note">0 allows (default), 1 blocks new files but leaves connected ones, 2 allows only sharing-exclusive files such as SharePoint PST files. Ignored when DisableCrossAccountCopy is used.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>API</strong><br><code>Registry (GPO): HKEY_CURRENT_USER\Software\Policies\Microsoft\Office\16.0\Outlook, DisablePST = &lt;0 | 1 | 2&gt;</code> <a href="https://learn.microsoft.com/microsoft-365-apps/outlook/configuration/control-pst-use" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users of classic Outlook can add content to existing .pst files</strong><br><small>User</small><br><small class="controls__note">Default 0. Can override OutlookDataFile Allow in new Outlook in some situations. Ignored when DisableCrossAccountCopy is used.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>API</strong><br><code>Registry (GPO): HKEY_CURRENT_USER\Software\Policies\Microsoft\Office\16.0\Outlook\PST, PSTDisableGrow = 1</code> <a href="https://learn.microsoft.com/microsoft-365-apps/outlook/configuration/control-pst-use" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

**Roles.** Creating Purview import jobs needs the Mailbox Import Export role, which no role group has by default, plus Mail Recipients; or Global Administrator. Permissions for Outlook on the web mailbox policies are listed under "Outlook on the web mailbox policies" in Feature permissions in Exchange Online.

**How the controls interact.** `OutlookDataFile` is the only supported way to control .pst access in new Outlook; the registry values are intended for classic Outlook. To let users manage .pst files fully in new Outlook, leave `PSTDisableGrow` and `PSTDisableGrowAllowAuthenticodeOverrides` unset or at 0. `OutlookDataFile` has no documented setting in the Exchange admin center.

**Watching it.** Purview import job status, per file, appears on the **Import PST files** page in the Microsoft Purview portal. An audit event or report for users opening, exporting or importing .pst files in Outlook: not yet documented.

## What to check

- Review the `OutlookDataFile` value of each Outlook on the web mailbox policy, remembering that `Allow` is the default.
- Confirm which mailbox policy each mailbox is assigned, especially for staff handling regulated data.
- Check whether the Intune policy requiring the primary account to match the Windows signed-in account is deployed to devices running new Outlook.
- Review Group Policy for `DisablePST`, `PSTDisableGrow` and `DisableCrossAccountCopy`, and remove values that conflict with the new Outlook setting you intend.
- Check which role groups hold the Mailbox Import Export role.

## Open questions

- Does `OutlookDataFile` have any effect on classic Outlook for Windows or Outlook for Mac, or only on new Outlook?
- Is there a separate setting for read-only access to contacts or calendars in .pst files, or do these follow `OutlookDataFile`?
- Will Microsoft add an audit event for .pst export from new Outlook?

<!-- verifier-findings (2026-12-12, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Cost and licensing: Client-side .pst use / absence: A licence or charge specific to opening or creating PST files in Outlook is not documented. | Found: The account you're using in new Outlook must have a Microsoft 365 subscription. | Fix: Replace the first sentence of the Client-side .pst use bullet with: 'To open .pst files in new Outlook, the account being used must have a Microsoft 365 subscription.' Add https://support.microsoft.com/office/open-and-find-items-in-an-outlook-data-file-pst-2e2b55a4-f681-4b93-90cb-31d39349fb95 to sources. | Source: https://support.microsoft.com/office/open-and-find-items-in-an-outlook-data-file-pst-2e2b55a4-f681-4b93-90cb-31d39349fb95
- [contradicted, blocker] Risks and limits: Networked .pst files / applicability: The supported networked-PST exception is Outlook on an RDSH or VDI host with one client per file. | Found: Outlook 2010 or later versions functionality is supported when networked .pst or .ost files are used under the following conditions: - A high bandwidth/low latency network connection is used. | Fix: Replace the final clause with: 'the supported exception requires Outlook 2010 or later running remotely on Windows Server 2008 R2 or later RDSH or VDI, a high-bandwidth/low-latency network connection, and one Outlook client per file.' These are the conditions at https://learn.microsoft.com/troubleshoot/outlook/data-files/limits-using-pst-files-over-lan-wan. | Source: https://learn.microsoft.com/troubleshoot/outlook/data-files/limits-using-pst-files-over-lan-wan
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui / admin-path: The Exchange admin center mailbox-policy assignment path goes through Recipients, Mailboxes and Manage email apps settings. | Found: In the Details flyout that opens, select Manage email apps settings under Email apps & mobile devices section. | Fix: Include the omitted page and flyout headings: Recipients > Mailboxes > Manage mailboxes > mailbox > Details > Email apps & mobile devices > Manage email apps settings > Manage settings for email apps > Outlook web app mailbox policy. The missing phrase 'select mailbox' in the pre-check is only a placeholder difference, not a wrong step. | Source: https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy
- [contradicted, minor] What to check: final two bullets / consistency: The checklist asks readers to review DisableCrossAccountCopy and Mailbox Import Export role-group assignments without corresponding control rows. | Found: Review Group Policy for DisablePST, PSTDisableGrow and DisableCrossAccountCopy; Check which role groups hold the Mailbox Import Export role. The table contains neither DisableCrossAccountCopy nor role-group assignment controls. | Fix: Remove 'and DisableCrossAccountCopy' from the Group Policy checklist bullet and remove the final checklist bullet, 'Check which role groups hold the Mailbox Import Export role.' Keep the existing explanatory risk and roles notes; no new control rows are needed.
-->
