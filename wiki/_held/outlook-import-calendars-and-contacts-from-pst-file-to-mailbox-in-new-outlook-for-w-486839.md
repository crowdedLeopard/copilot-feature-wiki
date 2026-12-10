---
title: "Outlook: import calendars and contacts from .pst files into the mailbox in new Outlook for Windows (Worldwide)"
slug: "outlook-import-calendars-and-contacts-from-pst-file-to-mailbox-in-new-outlook-for-w-486839"
roadmapId: 486839
topic: "modern-work"
products: ["Outlook"]
summary: "Users of new Outlook for Windows in the Worldwide cloud can import calendars and contacts from a .pst file into their mailbox. .pst support is on by default; admins who want to block it set OutlookDataFile on the mailbox policy."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft states that to use any version of Outlook with a work or school mailbox, users need the correct Microsoft 365 or Office 365 licence. No licence or charge specific to .pst import is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["outlook","new-outlook","exchange","outlook-calendar","outlook-mailbox-policies","pst-files","migration","intune"]
sources:
  - title: "Microsoft 365 Roadmap 486839"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=486839"
    kind: "roadmap"
  - title: "Policy Management in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    kind: "learn"
  - title: "Use a policy to control PST files in Outlook"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/configuration/control-pst-use"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "docs"
  - title: "Apply or remove mailbox policies for Outlook on the web and the new Outlook for Windows in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy"
    kind: "learn"
  - title: "View or modify policy properties in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    kind: "learn"
  - title: "Enable or disable user access to Outlook for Windows in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/enable-disable-employee-access-new-outlook"
    kind: "learn"
videos: []
related: ["outlook-import-support-for-data-files-in-outlook","outlook-export-support-for-data-files-in-mac-outlook"]
controls:
  - governs: "What users can do with .pst files in new Outlook, including import to the mailbox"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity <PolicyIdentity> -OutlookDataFile Deny"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    note: "Applies to mailboxes assigned the policy; Exchange Online only. Deny blocks open, import, export and copy. Enforced for the primary account in new Outlook only."
  - governs: "Which Outlook on the web mailbox policy, and so which .pst setting, a mailbox gets"
    scope: "user"
    ui:
      surface: "Exchange admin center"
      path: "Recipients > Mailboxes > mailbox > Email apps & mobile devices > Manage email apps settings > Outlook web app mailbox policy"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy"
    api:
      kind: "powershell"
      call: "Set-CasMailbox -Identity <MailboxIdentity> -OwaMailboxPolicy \"<Policy Name>\""
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy"
    note: "In Exchange Online the default mailbox policy is named OwaMailboxPolicy-Default."
  - governs: "Whether new Outlook's primary account must match the Windows signed-in account"
    scope: "user"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > Policies for Microsoft 365 apps > Require the Primary Account to match the Windows signed-in account"
      docs: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    api:
      kind: "other"
      call: "Registry: outlookforwindowsprimaryaccountmustmatchdevicesigninaccount = 1 under HKEY_CURRENT_USER\\Software\\Policies\\Microsoft\\office\\16.0\\outlook"
      docs: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    note: "Requires OneAuth: Microsoft Entra ID, Workplace join, or Office activation on Local Active Directory Join environments."
confidence: "medium"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-07-10T21:58:35"
changes:
  - date: "2026-12-10"
    note: "New briefing: .pst calendar and contact import in new Outlook for Windows (Worldwide), with the OutlookDataFile mailbox policy and primary-account enforcement."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 57 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-10"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 57
  confirmed: 55
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "fbbf9f66b929163d0937b6928beba42e"
---

## What's changing

New Outlook for Windows can now import calendars and contacts from a .pst file (an Outlook Data File) into the user's mailbox. The roadmap item describes this as part of a wider effort, and says future releases of new Outlook will expand .pst support further.

Microsoft Learn documents the admin side of .pst support in new Outlook rather than the import steps. Microsoft's policy page for new Outlook states that Outlook Data File (.pst) support is enabled by default, and the Exchange Online reference for the `OutlookDataFile` mailbox policy setting gives `Allow` as the default value, under which users can open .pst files, import from a .pst file to a mailbox, export to a .pst file and copy items to and from .pst files. So, unless an administrator has changed that setting, users who have new Outlook get the import option without any admin action.

The roadmap item is **Launched**, with a target of June CY2026, for the Worldwide (Standard Multi-Tenant) cloud on desktop, in General Availability. Microsoft lists the same feature for GCC under a separate roadmap item, 486840, which is also Launched with a target of July CY2026.

## Why it matters

This matters most for users moving from classic Outlook who keep calendars or contacts in .pst files: they can now bring them into the Exchange Online mailbox from new Outlook, so old entries become part of the mailbox they work from every day.

If nobody acts, the import is available, because .pst support is on by default. Organisations that restrict .pst files in classic Outlook through Group Policy should not assume those registry keys govern new Outlook: Microsoft says the supported control for new Outlook is the `OutlookDataFile` setting on the Outlook on the web mailbox policy, and that it is enforced only for the primary account in the app.

## Risk assessment

**Data exposure**
- The import writes calendar and contact items from a local file into the user's own mailbox. Data comes in rather than going out, but the same `Allow` default also lets users export from a mailbox to a .pst file; the `NoExport` value blocks export, and the reference does not list import among what it blocks.

**Security & identity**
- New Outlook enforces only the primary account's `OutlookDataFile` policy. If a user's primary account is not the organisation mailbox, the organisation's .pst setting may not be the one applied. Microsoft says administrators must set the policy that requires the primary account to match the Windows sign-in account for the mailbox policy to be respected on managed devices.

**Autonomy & actions**
- No change: the import runs only when a user starts it.

**Change & support**
- New Outlook uses classic Outlook's MAPI components for .pst files, so classic Outlook registry keys can make .pst behaviour more restrictive than the mailbox policy intends. With `PSTDisableGrow` set to 1, Microsoft lists cases where users can't move items to a .pst, remove a .pst or check its content in new Outlook.
- Microsoft does not describe how the import treats items already in the mailbox, so test it before advising users who have both a .pst and an existing mailbox calendar.

## Cost and licensing

Microsoft's page on enabling new Outlook says that to use any version of Outlook with a work or school mailbox, users need the correct Microsoft 365 or Office 365 licence. The .pst import comes with new Outlook under that licence. No licence, meter or charge specific to .pst import is published at the time of writing (December 2026).

The indirect costs are admin time to choose an `OutlookDataFile` value and, where needed, a separate mailbox policy for a group of users, plus communication to users moving off classic Outlook.

## Scope

- **Users:** people who use new Outlook for Windows with an Exchange Online mailbox whose mailbox policy leaves `OutlookDataFile` at `Allow` (the default) or at another value other than `Deny`.
- **Clouds:** Worldwide (Standard Multi-Tenant) on this roadmap item; GCC is covered by roadmap item 486840.
- **Platforms:** Desktop (new Outlook for Windows).
- **Admin permissions:** changing the policy needs the permissions listed for the "Outlook on the web mailbox policies" entry in Feature permissions in Exchange Online.
- **Prerequisites for enforcement:** the primary-account policy uses OneAuth, so Microsoft Entra ID, Workplace join, or Office activation on Local Active Directory Join environments is required.

## Governance guidance

### Before rollout
- Decide whether users may import from .pst files in new Outlook, and set `OutlookDataFile` on the relevant Outlook on the web mailbox policy with Set-OwaMailboxPolicy (the value `Deny` is the one that blocks import).
- Assign a separate mailbox policy to the mailboxes that need a different .pst setting, in the Exchange admin center or with Set-CasMailbox.
- Configure **Require the Primary Account to match the Windows signed-in account** in the Microsoft Intune admin center so that the organisation's policy is the one new Outlook enforces.

### At rollout
- Check managed devices for the classic Outlook `PSTDisableGrow` and `PSTDisableGrowAllowAuthenticodeOverrides` registry entries if you intend to allow .pst use in new Outlook.
- Tell users moving from classic Outlook that calendars and contacts in .pst files can be imported, and that imported items go into their mailbox.
- Allow up to 60 minutes for a mailbox policy change to take effect before testing it.
- Test an import with a pilot user whose mailbox already holds some of the same calendar items and contacts, before advising other users.

### After rollout
- Confirm with Get-OwaMailboxPolicy that the `OutlookDataFile` value is still what you set after any policy changes.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>What users can do with .pst files in new Outlook, including import to the mailbox</strong><br><small>User</small><br><small class="controls__note">Applies to mailboxes assigned the policy; Exchange Online only. Deny blocks open, import, export and copy. Enforced for the primary account in new Outlook only.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &lt;PolicyIdentity&gt; -OutlookDataFile Deny</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which Outlook on the web mailbox policy, and so which .pst setting, a mailbox gets</strong><br><small>User</small><br><small class="controls__note">In Exchange Online the default mailbox policy is named OwaMailboxPolicy-Default.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Recipients › Mailboxes › mailbox › Email apps &amp; mobile devices › Manage email apps settings › Outlook web app mailbox policy <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CasMailbox -Identity &lt;MailboxIdentity&gt; -OwaMailboxPolicy &quot;&lt;Policy Name&gt;&quot;</code> <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether new Outlook's primary account must match the Windows signed-in account</strong><br><small>User</small><br><small class="controls__note">Requires OneAuth: Microsoft Entra ID, Workplace join, or Office activation on Local Active Directory Join environments.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › Policies for Microsoft 365 apps › Require the Primary Account to match the Windows signed-in account <a href="https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry: outlookforwindowsprimaryaccountmustmatchdevicesigninaccount = 1 under HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\outlook</code> <a href="https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- `OutlookDataFile` is the control Microsoft names as the only supported way to control or restrict .pst files in new Outlook. Its values are `Allow`, `NoExport`, `NoExportNoGrow`, `NoExportNoOpen`, `NoExportNoOpenNoGrow` and `Deny`; of these, the reference lists import among the blocked actions only for `Deny`, which also blocks opening, exporting and copying. A setting that blocks import alone is not documented at the time of writing (December 2026).
- The setting is enforced for the primary account in new Outlook only, which is why the Intune primary-account policy matters. If that policy is disabled or not configured, users aren't restricted in their choice of primary account.
- Classic Outlook Group Policy and Office Customization Tool keys (`DisablePST`, `PSTDisableGrow`) are intended for classic Outlook only, but can make .pst behaviour in new Outlook more restrictive.
- Microsoft Learn documents `OutlookDataFile` as a Set-OwaMailboxPolicy parameter; the Exchange admin center page for mailbox policy properties gives no .pst option at the time of writing.

## Open questions

- Will Microsoft add an `OutlookDataFile` value that blocks .pst import while allowing users to open .pst files? Watch the Set-OwaMailboxPolicy reference.
- Does .pst import in new Outlook need classic Outlook's MAPI components on the device, given that Microsoft says new Outlook relies on them for .pst files? Watch the new Outlook policy management page.
- How does the import treat calendar items and contacts already in the mailbox? Watch the new Outlook support articles.
- Will the further .pst capabilities the roadmap item promises arrive under the existing `Allow` default, so that they reach users without admin action? Watch Message center and the roadmap.

<!-- rationale
risk: Low. Data moves from a local file into the user's own mailbox, and the OutlookDataFile mailbox policy can deny .pst import; the main gap is that new Outlook enforces only the primary account's policy.
cost: Low. The feature comes with new Outlook, which needs the correct Microsoft 365 or Office 365 licence; the only cost shown is admin time to decide the .pst policy and tell users.
impact: Medium. Users moving to new Outlook for Windows who keep calendars or contacts in .pst files will notice; others see no change.
-->

<!-- verifier-findings (2026-12-10, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Change & support; Open questions / absence: Microsoft does not describe how .pst import in new Outlook treats items already in the mailbox. | Found: Under How do you want to handle duplicate items? select one of the options, then select Next. | Fix: Replace the Risk assessment bullet with 'Microsoft Support documents a duplicate-handling choice during import. Test the available options with a pilot mailbox before advising users who already have some of the same calendar items and contacts.' Remove the Open questions bullet asking how existing items are treated, and cite https://go.microsoft.com/fwlink/p/?LinkID=785075. | Source: https://go.microsoft.com/fwlink/p/?LinkID=785075
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Autonomy & actions / behaviour: Import is a user-started operation, rather than an automatic action. | Found: Under Choose a destination folder, select the mailbox from the Account list. Select Import. | Fix: Add the Microsoft Support article 'Import email, contacts, and calendar from an Outlook .pst file' at https://go.microsoft.com/fwlink/p/?LinkID=785075 to sources; its new Outlook section documents the user-started import procedure. | Source: https://go.microsoft.com/fwlink/p/?LinkID=785075
- [supported, minor] controls[1].ui; Governance controls table / admin-path: The printed Exchange admin center path reaches the mailbox's Outlook web app mailbox policy selector. | Found: In the EAC, go to Recipients > Mailboxes. In the Details flyout that opens, select Manage email apps settings under Email apps & mobile devices section. In the Outlook web app mailbox policy box, start typing the name of the policy, and then select it from the results. | Fix: Include the omitted page and flyout headings: 'Recipients > Mailboxes > Manage mailboxes > mailbox > Details > Email apps & mobile devices > Manage email apps settings > Manage settings for email apps > Outlook web app mailbox policy'. No different navigation choice is required. | Source: https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy
- [contradicted, minor] Governance guidance: At rollout; controls / consistency: The checklist asks administrators to check the classic Outlook PST registry controls, but the controls table has no corresponding row. | Found: Check managed devices for the classic Outlook PSTDisableGrow and PSTDisableGrowAllowAuthenticodeOverrides registry entries if you intend to allow .pst use in new Outlook. The table covers OutlookDataFile, mailbox-policy assignment and the primary-account policy only. | Fix: Remove the At rollout bullet beginning 'Check managed devices for the classic Outlook' from the checklist; the registry interaction is already explained in Risk assessment. Do not add a control row.
-->
