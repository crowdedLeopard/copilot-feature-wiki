---
title: "Outlook: import calendars and contacts from PST files into the mailbox in new Outlook for Windows (GCC)"
slug: "outlook-import-calendars-and-contacts-from-pst-file-to-mailbox-in-new-outlook-for-windows"
roadmapId: 486840
topic: "modern-work"
products: ["Outlook"]
summary: "GCC users of new Outlook for Windows can import calendars and contacts from .pst files into their mailbox. PST support is on by default; organisations that restrict PST files should set the OutlookDataFile mailbox policy."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["GCC"]
platforms: ["Desktop"]
targetDate: "July CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Comes with new Outlook for Windows, which needs a plan that includes the desktop versions of the Microsoft 365 apps; Microsoft's table lists Office 365 for government. Nothing specific to PST import is published."
audiences: ["m365-admin","compliance","end-user","change-adoption"]
tags: ["outlook","new-outlook","exchange","migration","outlook-calendar","outlook-data-files","gcc"]
sources:
  - title: "Policy Management in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    kind: "learn"
  - title: "Use a policy to control PST files in Outlook"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/configuration/control-pst-use"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
  - title: "View or configure Outlook on the web mailbox policy properties in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    kind: "learn"
  - title: "Licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Microsoft 365 Roadmap 486840"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=486840"
    kind: "roadmap"
videos: []
related: ["outlook-import-support-for-data-files-in-outlook","outlook-export-support-for-data-files-in-mac-outlook","outlook-new-cloud-policy-controls","cloud-policy"]
controls:
  - governs: "What users can do with .pst files in new Outlook, including importing from a .pst file to a mailbox"
    scope: "other"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity <MailboxPolicyIdParameter> -OutlookDataFile Deny"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    note: "Set per Outlook on the web mailbox policy; default Allow. Deny stops import. Enforced for the primary account only. Exchange Online only."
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
    note: "Makes the work mailbox's OutlookDataFile policy the one new Outlook enforces on managed devices. Uses OneAuth."
confidence: "medium"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-07-10T21:58:35"
changes:
  - date: "2026-12-10"
    note: "New briefing: PST calendar and contact import in new Outlook for Windows (GCC), with the OutlookDataFile mailbox policy and the primary-account policy that makes it hold."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 57 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-10"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 57
  confirmed: 54
  unconfirmed: 1
  contradicted: 2
  attempts: 1
  hash: "ad93e94b2d61cc5854a7983d0ee0b67e"
---

## What's changing

Users of new Outlook for Windows can import calendars and contacts from a .pst file (Outlook Data File) into their mailbox. The roadmap item describes this as part of wider .pst support in new Outlook, and says future releases will expand what can be done with .pst files.

Microsoft Learn states that Outlook Data File (.pst) support is enabled by default in new Outlook for Windows. The default value of the OutlookDataFile mailbox policy, `Allow`, lets users open .pst files, import from a .pst file to a mailbox, export to a .pst file and copy items to and from .pst files. Learn also notes that new Outlook currently relies on classic Outlook's MAPI components to work with .pst files. Microsoft Learn has no page describing the calendar and contact import itself, so what this page says about that step is the roadmap's description.

This roadmap item (486840) covers GCC and is marked Launched, with a target of July CY2026, General Availability, on Desktop. Microsoft lists the same feature for Worldwide (Standard Multi-Tenant) under roadmap item 486839, also Launched, with a target of June CY2026.

## Why it matters

Because PST support is on by default, GCC users who still keep calendars and contacts in .pst files can now bring them into their Exchange Online mailbox from new Outlook without help from IT. That makes moving off classic Outlook easier. It also means content that sat on a local disk can enter the mailbox, where it is kept, searched and shared like any other mailbox item.

If nobody acts, the tenant's Outlook on the web mailbox policies stay at `Allow` unless someone has already changed them, and imports are permitted. Organisations that have long blocked .pst files in classic Outlook through registry policy should not assume that block carries over: Microsoft says the OutlookDataFile mailbox policy is the only supported way to control .pst files in new Outlook.

## Risk assessment

**Data exposure**
- Imported calendars and contacts move from a local .pst file into the user's mailbox. Confirm with your compliance team how retention and search treat imported items before you announce the feature. The OutlookDataFile mailbox policy set to `Deny` stops imports.

**Security & identity**
- New Outlook enforces the OutlookDataFile policy of the primary account only. On a device where a user's primary account is not their work account, the work mailbox's restriction may not apply. Microsoft says administrators must set the policy that requires the primary account to match the Windows signed-in account on managed devices.

**Autonomy & actions**
- No change: the import is a step the user starts. Nothing runs on its own.

**Change & support**
- Classic Outlook registry entries still affect new Outlook. Learn warns that `PSTDisableGrow` set to `1` can override an `Allow` policy in some situations: users can't move items to a .pst file, remove .pst files or check .pst content. Expect help-desk calls where both are deployed.

## Cost and licensing

**Licence.** The Licensing in new Outlook for Windows page says that using the Outlook for Windows desktop app with a Microsoft 365 organisational email address needs a plan that includes the desktop versions of the Microsoft 365 apps. Its government row lists Office 365. Users with Microsoft 365 frontline licences must use the web and mobile versions of Outlook, so they don't get new Outlook for Windows.

**Meter.** Microsoft documents no meter or charge for PST import at the time of writing (December 2026).

**Indirect costs.** Admin time to review each Outlook on the web mailbox policy and the classic Outlook PST registry entries, and to brief users who are moving from classic Outlook.

## Scope

- **Users:** GCC users of new Outlook for Windows whose primary account has a licence for the desktop apps. Frontline-licensed users can't use new Outlook for Windows.
- **Clouds:** GCC, as the roadmap record lists. The Worldwide release is roadmap item 486839.
- **Platform:** Desktop (new Outlook for Windows).
- **Policy scope:** the OutlookDataFile parameter is set per Outlook on the web mailbox policy and is available only in Exchange Online. Policy changes can take up to 60 minutes to take effect.
- **Out of scope:** classic Outlook for Windows, whose .pst behaviour is controlled by registry entries.

## Governance guidance

### Before rollout
- Decide whether users may import from .pst files, and agree the OutlookDataFile value (`Allow`, one of the `NoExport` values, or `Deny`) with your compliance team.
- Run `Get-OwaMailboxPolicy` to list your Outlook on the web mailbox policies and check the OutlookDataFile value on each.
- Enable **Require the Primary Account to match the Windows signed-in account** in the Microsoft Intune admin center for managed devices, so the work mailbox's policy is the one new Outlook enforces.

### At rollout
- Set `Set-OwaMailboxPolicy -OutlookDataFile` on each policy to the agreed value, allowing up to 60 minutes before testing.
- Test an import of a calendar and a contact list on a managed device with the target policy applied.
- Tell users moving from classic Outlook that calendars and contacts in .pst files can be imported from new Outlook, if you allow it.

### After rollout
- Recheck the OutlookDataFile value on any new Outlook on the web mailbox policy you create.
- Watch help-desk tickets for .pst actions that fail on devices that also carry classic Outlook PST registry entries.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>What users can do with .pst files in new Outlook, including importing from a .pst file to a mailbox</strong><br><small class="controls__note">Set per Outlook on the web mailbox policy; default Allow. Deny stops import. Enforced for the primary account only. Exchange Online only.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &lt;MailboxPolicyIdParameter&gt; -OutlookDataFile Deny</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether new Outlook's primary account must match the Windows signed-in account</strong><br><small>User</small><br><small class="controls__note">Makes the work mailbox's OutlookDataFile policy the one new Outlook enforces on managed devices. Uses OneAuth.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › Policies for Microsoft 365 apps › Require the Primary Account to match the Windows signed-in account <a href="https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry: HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\outlook, outlookforwindowsprimaryaccountmustmatchdevicesigninaccount = 1</code> <a href="https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- **No admin centre setting is documented for .pst support.** Microsoft Learn documents the OutlookDataFile parameter of `Set-OwaMailboxPolicy` as the control, and the Exchange admin center's mailbox policy page names no .pst setting at the time of writing (December 2026).
- **Choosing a value.** Of the six values, only `Deny` is described as stopping import from a .pst file to a mailbox. The `NoExport` values restrict exporting, copying to .pst files or opening new .pst files.
- **The two controls work together.** Learn calls the OutlookDataFile parameter the only supported way to control .pst files in new Outlook. New Outlook enforces it for the primary account only, so the Intune policy requiring the primary account to match the Windows signed-in account is what makes it hold on managed devices. That policy uses OneAuth and needs Microsoft Entra ID, Workplace join, or Office activation on Local Active Directory Join environments.
- **Classic Outlook registry entries.** `DisablePST` and `PSTDisableGrow` are meant for classic Outlook only, but Learn warns they can make new Outlook more restrictive than the mailbox policy. To allow full .pst use, it advises leaving `PSTDisableGrow` and `PSTDisableGrowAllowAuthenticodeOverrides` unset or at `0`.
- **Permissions.** Changing a mailbox policy needs the permissions in the "Outlook on the web mailbox policies" entry of Feature permissions in Exchange Online.

## Open questions

- Does the import into the mailbox need classic Outlook installed on the device, given that new Outlook relies on classic Outlook's MAPI components for .pst files? Watch the Policy Management in new Outlook for Windows page.
- Do the `NoExportNoOpen` and `NoExportNoOpenNoGrow` values also stop users from importing calendars and contacts from a .pst file they open? Check the Set-OwaMailboxPolicy reference.
- Will the Exchange admin center get a setting for .pst support, as it has for other mailbox policy features? Watch Message center.
- Which further .pst capabilities does Microsoft plan for new Outlook, as the roadmap item says future releases will add? Watch the Microsoft 365 roadmap.

<!-- rationale
risk: Low. Data moves from a user's own .pst file into that user's mailbox, and the OutlookDataFile mailbox policy can stop imports (Deny) for organisations that do not want them.
cost: Low. The feature is part of new Outlook for Windows, which needs a plan that includes the desktop Microsoft 365 apps; the cost is admin time to review the mailbox policy and brief users.
impact: Low. Only users who keep calendars or contacts in .pst files, typically people moving from classic Outlook, will use or notice it.
-->

<!-- verifier-findings (2026-12-10, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing / absence: Microsoft Learn has no page describing calendar and contact import itself, so the feature description rests only on the roadmap. | Found: June 12, 2026 ... PST import now supports all item types, including calendar events, contacts, and tasks. | Fix: Replace the final sentence of the second paragraph with: "Microsoft's June 12, 2026 release notes also state that PST import supports all item types, including calendar events, contacts and tasks." Add https://learn.microsoft.com/officeupdates/release-notes-outlook-new to sources. | Source: https://learn.microsoft.com/officeupdates/release-notes-outlook-new
- [unsupported, major] Why it matters / behaviour: Imported calendar and contact content is shared like any other mailbox item. | Found: Searched: 'new Outlook imported contacts share search' and 'imported PST retention calendar contacts'; read the import procedure, PST import overview and Share calendar and contacts in Microsoft 365. None establishes equivalent sharing for this import. | Fix: Remove "and shared" from "where it is kept, searched and shared like any other mailbox item".
- [contradicted, blocker] Scope: Users / licensing: The primary account must have a licence for desktop apps to use this feature. | Found: Beginning from July 2024, Outlook checks the license of all accounts added to the app. Therefore, if any account logged into the app has a license to use the desktop applications, you can add other types of accounts to the app. | Fix: Replace the Users bullet with: "**Users:** GCC users of new Outlook for Windows with a qualifying desktop-app licence on at least one signed-in account. Frontline-licensed accounts cannot be added to new Outlook for Windows." The existing licensing source states this rule. | Source: https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters / behaviour: Users can perform the mailbox import themselves without an IT-run migration. | Found: In new Outlook, select Settings, Data files, and then Import. ... Under Choose a destination folder, select the mailbox from the Account list. ... Select Import. | Fix: Add the user import procedure to sources: https://support.microsoft.com/en-us/office/import-email-contacts-and-calendar-from-an-outlook-pst-file-431a8e9a-f99f-4d5f-ae48-ded54b3440ac. | Source: https://support.microsoft.com/en-us/office/import-email-contacts-and-calendar-from-an-outlook-pst-file-431a8e9a-f99f-4d5f-ae48-ded54b3440ac
- [supported, minor] Why it matters / behaviour: Calendar and contact content placed in the mailbox can be searched as mailbox content. | Found: One advantage of storing data in a mailbox is that you can use the search tools in eDiscovery to find, view, and export the data ... Outlook/Exchange Online | Email messages, calendar items, contacts (People), notes, and tasks are stored in a user's mailbox. | Fix: Add https://learn.microsoft.com/purview/edisc-search-mailboxes to sources for the statement about searching mailbox content. | Source: https://learn.microsoft.com/purview/edisc-search-mailboxes#content-stored-in-exchange-online-mailboxes-for-ediscovery
- [supported, minor] Risk assessment: Autonomy & actions / behaviour: The import is initiated by the user rather than running autonomously. | Found: Under Folders to import from, select the folder that contains the items you want to import, then select Next. ... Select Import. | Fix: Add https://support.microsoft.com/en-us/office/import-email-contacts-and-calendar-from-an-outlook-pst-file-431a8e9a-f99f-4d5f-ae48-ded54b3440ac to sources for the user-initiated import workflow. | Source: https://support.microsoft.com/en-us/office/import-email-contacts-and-calendar-from-an-outlook-pst-file-431a8e9a-f99f-4d5f-ae48-ded54b3440ac
-->
