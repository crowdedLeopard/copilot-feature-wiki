---
title: "Outlook: import email from .pst files into the mailbox in new Outlook for Windows (GCC)"
slug: "outlook-import-emails-from-pst-file-to-mailbox-in-new-outlook-for-windows"
roadmapId: 485740
topic: "modern-work"
products: ["Outlook"]
summary: "GCC users of new Outlook for Windows can import email from .pst files into their Exchange Online mailbox. It is allowed by default; admins who want to stop it set OutlookDataFile to Deny in the Outlook on the web mailbox policy."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["GCC"]
platforms: ["Desktop"]
targetDate: "April CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Included. Microsoft's licensing page for new Outlook says using it with an organisational address needs a plan that includes the desktop versions of the Microsoft 365 apps; nothing specific to .pst import is published."
audiences: ["m365-admin","service-owner","compliance","change-adoption"]
tags: ["outlook","new-outlook","exchange","migration","outlook-data-files","outlook-web-app-mailbox-policy","gcc"]
sources:
  - title: "Microsoft 365 Roadmap item 485740"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=485740"
    kind: "roadmap"
  - title: "Release notes for Outlook for Windows (New) in Government Cloud Channels"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new-gc"
    kind: "learn"
  - title: "Release notes for Outlook for Windows (new)"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new"
    kind: "learn"
  - title: "Policy Management in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    kind: "learn"
  - title: "Use a policy to control PST files in Outlook"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/configuration/control-pst-use"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
  - title: "Apply or remove mailbox policies for Outlook on the web and the new Outlook for Windows in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy"
    kind: "learn"
  - title: "View or modify policy properties in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    kind: "learn"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
videos: []
related: ["outlook-import-support-for-data-files-in-outlook","outlook-export-support-for-data-files-in-mac-outlook","outlook-new-cloud-policy-controls"]
controls:
  - governs: "Whether users can import from, open, export to and copy to or from .pst files in new Outlook"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity <policy name> -OutlookDataFile Deny"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    note: "Default is Allow. Deny is the value that removes import. Applies to mailboxes assigned the policy; new Outlook enforces it for the primary account only. Exchange Online only."
  - governs: "Which Outlook on the web mailbox policy, and so which .pst setting, applies to a mailbox"
    scope: "user"
    ui:
      surface: "Exchange admin center"
      path: "Recipients > Mailboxes > mailbox > Details > Email apps & mobile devices > Manage email apps settings > Outlook web app mailbox policy"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy"
    api:
      kind: "powershell"
      call: "Set-CasMailbox -Identity <MailboxIdentity> -OwaMailboxPolicy \"<Policy Name>\""
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy"
    note: "Needs the permissions in the \"Outlook on the web mailbox policies\" entry of Feature permissions in Exchange Online."
  - governs: "Whether new Outlook's primary account must match the Windows signed-in account, so the organisation's policy is enforced"
    scope: "user"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > Policies for Microsoft 365 apps > Require the Primary Account to match the Windows signed-in account"
      docs: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    api:
      kind: "other"
      call: "Registry: set outlookforwindowsprimaryaccountmustmatchdevicesigninaccount to 1 under HKEY_CURRENT_USER\\Software\\Policies\\Microsoft\\office\\16.0\\outlook"
      docs: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    note: "Not configured means users choose any primary account. Uses OneAuth: needs Microsoft Entra ID, Workplace join, or Office activation on Local Active Directory Join environments."
confidence: "high"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-07-10T21:58:35"
changes:
  - date: "2026-12-10"
    note: "New briefing: .pst email import in new Outlook for Windows for GCC, with the OutlookDataFile policy, policy assignment and primary-account controls."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 51 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-10"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 49
  unconfirmed: 2
  contradicted: 0
  attempts: 0
  hash: "64c5215056870235ea4547bcde537446"
---

## What's changing

New Outlook for Windows lets users import email from an Outlook Data File (.pst) into their mailbox. Microsoft's release notes for Government Cloud Channels record it on 20 March 2026: "You can now import email from PST files in Settings > Files > Import." The same notes state that Outlook for Windows (new) is currently scoped to GCC.

Import sits under the same mailbox policy as the rest of new Outlook's .pst support. Microsoft states that Outlook Data File (.pst) support is enabled by default, and the Set-OwaMailboxPolicy reference gives the **OutlookDataFile** parameter a default value of `Allow`, under which users can open .pst files, import from a .pst file to a mailbox, export to a .pst file, and copy items to and from .pst files. In a tenant that has not changed the policy, a GCC user running new Outlook can therefore move the contents of a .pst file into their Exchange Online mailbox.

The worldwide release notes for 12 June 2026 say PST import now supports all item types, including calendar events, contacts and tasks. The Government Cloud Channels notes carry no matching entry at the time of writing (December 2026), so for GCC the documented scope is email, as the roadmap item describes.

Roadmap item 485740 covers GCC, desktop, general availability. Its status is Launched, with a target of April CY2026; the GCC release notes date the import to 20 March 2026. Microsoft lists the same feature for Worldwide under roadmap item 485739 (Launched, target March CY2026).

## Why it matters

Import moves mail from files that live on a PC or a file share into the organisation's Exchange Online mailboxes. For an organisation trying to retire .pst files this is the route it wanted; for one that keeps personal archives, or mail from other organisations, out of its tenant on purpose, it is a new way in. Expect imported items to be treated as mailbox content, and confirm with your records team how they want them handled before users start bulk imports.

If nobody acts, import is available: .pst support is on by default and `Allow` is the default policy value. Organisations that relied on classic Outlook registry entries (DisablePST, PSTDisableGrow) to restrict .pst use should note that Microsoft describes those keys as intended for classic Outlook only, and calls the OutlookDataFile parameter the only supported way to control .pst access in new Outlook.

## Risk assessment

**Data exposure**
- Users can pull the contents of any .pst file they can open into their corporate mailbox, including archives exported from other mailboxes or other organisations. Setting **OutlookDataFile** to `Deny` on the user's Outlook on the web mailbox policy removes import, along with opening, exporting and copying.

**Security & identity**
- New Outlook enforces the OutlookDataFile policy of the primary account only. A user whose primary account is not the organisation's mailbox is not held to your policy unless the Intune policy **Require the Primary Account to match the Windows signed-in account** is set on managed devices, which Microsoft says administrators must do for the OwaMailboxPolicy to be respected.

**Autonomy & actions**
- No change: import is something a user starts from Settings > Files > Import. Nothing runs on its own.

**Change & support**
- Microsoft says new Outlook relies on classic Outlook's MAPI components for .pst files, and that a PSTDisableGrow registry value of 1 might override the Exchange Online policy in some situations. Expect help-desk calls where classic registry policies are still deployed.
- GCC users who read about calendar, contacts and tasks import in worldwide material will not find it documented for GCC yet.

## Cost and licensing

- **Licence:** *Understand licensing in new Outlook for Windows* says that to use the Outlook for Windows desktop app (classic or new) with a Microsoft 365 organisational email address, you need a plan that includes the desktop versions of the Microsoft 365 apps; its table lists Office 365 under Government. Users with Microsoft 365 frontline licences are required to use the web and mobile versions of Outlook.
- **Meter:** Microsoft's release notes and licensing page name no separate licence, meter or charge for .pst import.
- **Indirect costs:** admin time to review the OutlookDataFile value on each mailbox policy and assign policies, and help-desk time while users move archives across from classic Outlook.

## Scope

- **Clouds:** GCC, as the roadmap record lists it. Worldwide is covered by roadmap item 485739. The Government Cloud Channels release notes say Outlook for Windows (new) is currently scoped to GCC.
- **Platform:** desktop, new Outlook for Windows.
- **Users:** accounts licensed for the desktop Microsoft 365 apps; frontline licences are directed to web and mobile Outlook.
- **Item types:** email, per the GCC release notes and the roadmap description.
- **Configuration:** the OutlookDataFile parameter is available only in the cloud-based service and is set per Outlook on the web mailbox policy; the permissions needed are those in the "Outlook on the web mailbox policies" entry of *Feature permissions in Exchange Online*.

## Governance guidance

### Before rollout
- List the OutlookDataFile value on each Outlook on the web mailbox policy with `Get-OwaMailboxPolicy` before changing anything.
- Decide which user groups should keep .pst import: `Allow` keeps it, and `Deny` is the value whose description removes it.
- Enable **Require the Primary Account to match the Windows signed-in account** in the Microsoft Intune admin center for managed devices, so new Outlook applies the organisation's policy rather than another account's.

### At rollout
- Set `-OutlookDataFile Deny` with Set-OwaMailboxPolicy on the policies for users who must not import, accepting that this also removes opening, exporting and copying .pst items.
- Assign each mailbox the intended policy in the Exchange admin center or with `Set-CasMailbox -OwaMailboxPolicy`.
- Tell new Outlook users in GCC that import is under Settings > Files > Import and covers email.

### After rollout
- Check with `Get-CasMailbox` that mailboxes carry the intended OwaMailboxPolicy after joiners and moves.
- Watch the Government Cloud Channels release notes for the calendar, contacts and tasks import that the worldwide notes list from 12 June 2026.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can import from, open, export to and copy to or from .pst files in new Outlook</strong><br><small>User</small><br><small class="controls__note">Default is Allow. Deny is the value that removes import. Applies to mailboxes assigned the policy; new Outlook enforces it for the primary account only. Exchange Online only.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &lt;policy name&gt; -OutlookDataFile Deny</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which Outlook on the web mailbox policy, and so which .pst setting, applies to a mailbox</strong><br><small>User</small><br><small class="controls__note">Needs the permissions in the &quot;Outlook on the web mailbox policies&quot; entry of Feature permissions in Exchange Online.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Recipients › Mailboxes › mailbox › Details › Email apps &amp; mobile devices › Manage email apps settings › Outlook web app mailbox policy <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CasMailbox -Identity &lt;MailboxIdentity&gt; -OwaMailboxPolicy &quot;&lt;Policy Name&gt;&quot;</code> <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether new Outlook's primary account must match the Windows signed-in account, so the organisation's policy is enforced</strong><br><small>User</small><br><small class="controls__note">Not configured means users choose any primary account. Uses OneAuth: needs Microsoft Entra ID, Workplace join, or Office activation on Local Active Directory Join environments.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › Policies for Microsoft 365 apps › Require the Primary Account to match the Windows signed-in account <a href="https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry: set outlookforwindowsprimaryaccountmustmatchdevicesigninaccount to 1 under HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\outlook</code> <a href="https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- The OutlookDataFile values are all-or-nothing for import: of the six values in the reference (`Allow`, `NoExport`, `NoExportNoGrow`, `NoExportNoOpen`, `NoExportNoOpenNoGrow`, `Deny`), `Deny` is the one whose description includes import, and it also stops opening new .pst files, exporting and copying.
- Mailbox policies for Outlook on the web also apply to new Outlook for Windows, so a policy change reaches both clients.
- Classic Outlook registry entries are not a supported control for new Outlook. Where `PSTDisableGrow` is set to 1, Microsoft says it might override the Exchange Online policy for .pst actions in new Outlook; if you intend to allow full .pst use, its guidance is to leave `PSTDisableGrow` and `PSTDisableGrowAllowAuthenticodeOverrides` unset or at 0.
- The primary-account policy needs Microsoft Entra ID, Workplace join, or Office activation on Local Active Directory Join environments, because it uses OneAuth.

## Open questions

- When will new Outlook in GCC import calendar events, contacts and tasks from .pst files, as the worldwide release notes list from 12 June 2026? Watch the Government Cloud Channels release notes.
- Will Microsoft add an OutlookDataFile value that blocks import while still letting users open .pst files? Watch the Set-OwaMailboxPolicy reference.
- Which mailbox audit records, if any, show that items arrived through a .pst import from new Outlook?
- How do imported items count against mailbox quotas, and what does new Outlook do when an import would exceed them?

<!-- rationale
risk: Medium. Import is allowed by default and moves content from local .pst files into Exchange Online mailboxes; the one supported control, the OutlookDataFile mailbox policy, needs configuration and is enforced only for the primary account in new Outlook.
cost: Low. New Outlook needs a plan that includes the desktop Microsoft 365 apps, and Microsoft names no separate licence or charge for .pst import; the cost is admin time to review mailbox policies and support users.
impact: Medium. GCC users on new Outlook who keep .pst archives, and the help desk supporting their move from classic Outlook, are the ones who notice; for everyone else it is a new option under Settings > Files.
-->

<!-- verifier-findings (2026-12-10, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters / behaviour: This new Outlook import feature moves mail directly from PST files living on either a PC or a file share into Exchange Online. | Found: Searched: 'new Outlook PST import network' and 'new Outlook PST network share'. Opened the cited release notes and Microsoft's Import email, contacts, and calendar instructions. They support local-file import, but do not establish direct file-share import for new Outlook. | Fix: Replace the first sentence of Why it matters with: 'Import moves email from .pst files into the organisation's Exchange Online mailboxes.' Remove 'on a PC or a file share'; no source read establishes the file-share case for this feature.
- [unsupported, major] Risk assessment: Data exposure / behaviour: Users can import the contents of any PST file they can open, including other organisations' archives. | Found: Searched: 'new Outlook import PST Settings Files Import user choose file mailbox restrictions'. Read GCC release notes, OutlookDataFile reference and Microsoft Support's import instructions. These describe selected-item import, not a guarantee for every file that can be opened. | Fix: Replace only the first sentence of the Data exposure bullet with: 'Users can import email from .pst files into their corporate mailbox.' This retains the verified exposure without guaranteeing import compatibility for every openable archive.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Risk assessment: Autonomy & actions; Governance guidance: At rollout / admin-path: The release notes give Settings > Files > Import as the route to import. | Found: You can now import email from PST files in Settings > Files > Import. | Fix: Keep the March release-note quotation, but replace present-tense navigation advice with: 'The March GCC release notes call the route Settings > Files > Import; Microsoft's current import instructions call it Settings > Data files > Import.' Cite https://support.microsoft.com/en-us/office/import-email-contacts-and-calendar-from-an-outlook-pst-file-431a8e9a-f99f-4d5f-ae48-ded54b3440ac, which says 'select Settings, Data files, and then Import.' | Source: https://learn.microsoft.com/officeupdates/release-notes-outlook-new-gc
- [supported, minor] Risk assessment: Autonomy & actions / behaviour: PST import is initiated by the user rather than occurring autonomously. | Found: Under Choose a destination folder, select the mailbox from the Account list. In the folder list, select the folder where you want the imported items to be placed. Select Import. | Fix: Add https://support.microsoft.com/en-us/office/import-email-contacts-and-calendar-from-an-outlook-pst-file-431a8e9a-f99f-4d5f-ae48-ded54b3440ac to sources to substantiate the user-initiated import procedure. | Source: https://support.microsoft.com/en-us/office/import-email-contacts-and-calendar-from-an-outlook-pst-file-431a8e9a-f99f-4d5f-ae48-ded54b3440ac
-->
