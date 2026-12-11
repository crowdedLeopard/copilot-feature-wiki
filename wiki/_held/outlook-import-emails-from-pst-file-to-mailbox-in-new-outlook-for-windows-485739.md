---
title: "Outlook: import email from .pst files into the mailbox in new Outlook for Windows (Worldwide)"
slug: "outlook-import-emails-from-pst-file-to-mailbox-in-new-outlook-for-windows-485739"
roadmapId: 485739
topic: "modern-work"
products: ["Outlook"]
summary: "Worldwide users of new Outlook for Windows can import email from .pst files into their Exchange Online mailbox. It is allowed by default; admins who want to stop it set OutlookDataFile to Deny in the Outlook on the web mailbox policy."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "March CY2026"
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
tags: ["outlook","new-outlook","exchange","migration","outlook-data-files","outlook-mailbox-policies"]
sources:
  - title: "Microsoft 365 Roadmap item 485739"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=485739"
    kind: "roadmap"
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
related: ["outlook-import-emails-from-pst-file-to-mailbox-in-new-outlook-for-windows","outlook-import-calendars-and-contacts-from-pst-file-to-mailbox-in-new-outlook-for-w-486839","outlook-mailbox-policies","outlook-import-support-for-data-files-in-outlook"]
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
      path: "Recipients > Mailboxes > mailbox > Email apps & mobile devices > Manage email apps settings > Outlook web app mailbox policy"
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
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-03-30T23:00:38"
changes:
  - date: "2026-12-11"
    note: "New briefing: .pst email import in new Outlook for Windows (Worldwide), with the OutlookDataFile policy, policy assignment and primary-account controls."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 48 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-11"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 48
  confirmed: 46
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "43b4af7b1a16878a864e10a8fd36e2a5"
---

## What's changing

New Outlook for Windows lets users import email from an Outlook Data File (.pst) into their mailbox. Microsoft's release notes for Outlook for Windows (new) record it on 20 March 2026: "You can now import email from PST files in Settings > Files > Import." The notes of 12 June 2026 add that PST import now supports all item types, including calendar events, contacts and tasks; that wider import has its own briefing at [/features/outlook-import-calendars-and-contacts-from-pst-file-to-mailbox-in-new-outlook-for-w-486839/](/features/outlook-import-calendars-and-contacts-from-pst-file-to-mailbox-in-new-outlook-for-w-486839/).

Import sits under the same mailbox policy as the rest of new Outlook's .pst support. Microsoft states that Outlook Data File (.pst) support is enabled by default, and the Set-OwaMailboxPolicy reference gives the **OutlookDataFile** parameter a default value of `Allow`, under which users can open .pst files, import from a .pst file to a mailbox, export to a .pst file, and copy items to and from .pst files. In a tenant that has not changed the policy, a user running new Outlook can therefore move email from a .pst file into their Exchange Online mailbox.

Roadmap item 485739 covers Worldwide (Standard Multi-Tenant), desktop, general availability. Its status is Launched, with a target of March CY2026, which matches the 20 March 2026 release note. Microsoft lists the same feature for GCC under roadmap item 485740 (Launched, target April CY2026), covered at [/features/outlook-import-emails-from-pst-file-to-mailbox-in-new-outlook-for-windows/](/features/outlook-import-emails-from-pst-file-to-mailbox-in-new-outlook-for-windows/).

## Why it matters

Import moves email from .pst files into the organisation's Exchange Online mailboxes. For an organisation trying to retire .pst files this is the route it wanted; for one that keeps personal archives, or mail from other organisations, out of its tenant on purpose, it is a new way in. Expect imported items to be treated as mailbox content, and confirm with your records team how they want them handled before users start bulk imports.

If nobody acts, import is available: .pst support is on by default and `Allow` is the default policy value. Organisations that relied on classic Outlook registry entries (DisablePST, PSTDisableGrow) to restrict .pst use should note that Microsoft describes those keys as intended for classic Outlook only, and calls the OutlookDataFile parameter the only supported way to control .pst access in new Outlook.

## Risk assessment

**Data exposure**
- Users can import email from .pst files into their corporate mailbox. Setting **OutlookDataFile** to `Deny` on the user's Outlook on the web mailbox policy removes import, along with opening new .pst files, exporting and copying.

**Security & identity**
- New Outlook enforces the OutlookDataFile policy of the primary account only. Microsoft says administrators must set the policy requiring new Outlook's primary account to match the account used to sign in to Windows for the OwaMailboxPolicy to be respected on managed devices; in the Microsoft Intune admin center that is **Require the Primary Account to match the Windows signed-in account**.

**Autonomy & actions**
- No change: the release notes describe import as something the user starts from Settings. Nothing is documented as running on its own.

**Change & support**
- Microsoft says new Outlook relies on classic Outlook's MAPI components for .pst files, and that a PSTDisableGrow registry value of 1 might override the Exchange Online policy for .pst actions in some situations. Expect help-desk calls where classic registry policies are still deployed.

## Cost and licensing

- **Licence:** *Understand licensing in new Outlook for Windows* says that to use the Outlook for Windows desktop app (classic or new) with a Microsoft 365 organisational email address, you need a plan that includes the desktop versions of the Microsoft 365 apps. Users with Microsoft 365 frontline licences are required to use the web and mobile versions of Outlook.
- **Meter:** Microsoft's release notes and licensing page name no separate licence, meter or charge for .pst import.
- **Indirect costs:** admin time to review the OutlookDataFile value on each mailbox policy and assign policies, and help-desk time while users move archives across from classic Outlook.

## Scope

- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it. GCC is covered by roadmap item 485740.
- **Platform:** desktop, new Outlook for Windows.
- **Users:** accounts licensed for the desktop Microsoft 365 apps; frontline licences are directed to web and mobile Outlook.
- **Item types:** email, per the roadmap description and the 20 March 2026 release note; the 12 June 2026 note extends import to calendar events, contacts and tasks.
- **Configuration:** the OutlookDataFile parameter is available only in the cloud-based service and is set per Outlook on the web mailbox policy; the permissions needed to apply policies are those in the "Outlook on the web mailbox policies" entry of *Feature permissions in Exchange Online*.

## Governance guidance

### Before rollout
- List the OutlookDataFile value on each Outlook on the web mailbox policy with `Get-OwaMailboxPolicy` before changing anything.
- Decide which user groups should keep .pst import: `Allow` keeps it, and `Deny` is the value whose description removes it.
- Enable **Require the Primary Account to match the Windows signed-in account** in the Microsoft Intune admin center for managed devices, so new Outlook applies the organisation's policy.

### At rollout
- Set `-OutlookDataFile Deny` with Set-OwaMailboxPolicy on the policies for users who must not import, accepting that this also removes opening, exporting and copying .pst items.
- Assign each mailbox the intended policy in the Exchange admin center or with `Set-CasMailbox -OwaMailboxPolicy`.
- Check managed devices for PSTDisableGrow set to 1 where you intend to allow .pst use, since Microsoft says it might override the Exchange Online policy in new Outlook.

### After rollout
- Check with `Get-CasMailbox` that mailboxes carry the intended OwaMailboxPolicy after joiners and moves.
- Watch the Outlook for Windows (new) release notes for further .pst changes.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can import from, open, export to and copy to or from .pst files in new Outlook</strong><br><small>User</small><br><small class="controls__note">Default is Allow. Deny is the value that removes import. Applies to mailboxes assigned the policy; new Outlook enforces it for the primary account only. Exchange Online only.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &lt;policy name&gt; -OutlookDataFile Deny</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which Outlook on the web mailbox policy, and so which .pst setting, applies to a mailbox</strong><br><small>User</small><br><small class="controls__note">Needs the permissions in the &quot;Outlook on the web mailbox policies&quot; entry of Feature permissions in Exchange Online.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Recipients › Mailboxes › mailbox › Email apps &amp; mobile devices › Manage email apps settings › Outlook web app mailbox policy <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CasMailbox -Identity &lt;MailboxIdentity&gt; -OwaMailboxPolicy &quot;&lt;Policy Name&gt;&quot;</code> <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/apply-or-remove-outlook-web-app-mailbox-policy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether new Outlook's primary account must match the Windows signed-in account, so the organisation's policy is enforced</strong><br><small>User</small><br><small class="controls__note">Not configured means users choose any primary account. Uses OneAuth: needs Microsoft Entra ID, Workplace join, or Office activation on Local Active Directory Join environments.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › Policies for Microsoft 365 apps › Require the Primary Account to match the Windows signed-in account <a href="https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry: set outlookforwindowsprimaryaccountmustmatchdevicesigninaccount to 1 under HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\outlook</code> <a href="https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- The OutlookDataFile values are all-or-nothing for import: of the six values in the reference (`Allow`, `NoExport`, `NoExportNoGrow`, `NoExportNoOpen`, `NoExportNoOpenNoGrow`, `Deny`), `Deny` is the one whose description includes import, and it also stops opening new .pst files, exporting and copying.
- Microsoft Learn documents no Exchange admin center setting for OutlookDataFile at the time of writing (December 2026); the policy properties page lists the admin centre's feature and access sections without it.
- Most mailbox policies apply to both Outlook on the web and new Outlook for Windows, so a policy change reaches both clients.
- Classic Outlook registry entries are not a supported control for new Outlook. If you intend to allow full .pst use, Microsoft's guidance is to leave `PSTDisableGrow` and `PSTDisableGrowAllowAuthenticodeOverrides` unset or at 0.
- The primary-account policy uses OneAuth, so Microsoft Entra ID, Workplace join, or Office activation on Local Active Directory Join environments is required.

## Open questions

- Will Microsoft add an OutlookDataFile value that blocks import while still letting users open .pst files? Watch the Set-OwaMailboxPolicy reference.
- Which mailbox audit records, if any, show that items arrived through a .pst import from new Outlook?
- How do imported items count against mailbox quotas, and what does new Outlook do when an import would exceed them?
- Will the OutlookDataFile setting appear in the Exchange admin center's Outlook web app policies? Watch the policy properties page.

<!-- rationale
risk: Medium. Import is allowed by default and moves content from .pst files into Exchange Online mailboxes; the supported control, the OutlookDataFile mailbox policy, needs configuring and new Outlook enforces it for the primary account only.
cost: Low. New Outlook needs a plan that includes the desktop Microsoft 365 apps, and Microsoft names no separate licence or charge for .pst import; the cost is admin time to review mailbox policies and support users.
impact: Medium. Users of new Outlook who keep .pst archives, and the help desk supporting their move from classic Outlook, notice it; for others it is a new option in Settings.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Scope: Users; Cost and licensing: Licence; front matter: licensing.notes; rationale: cost / licensing: The accounts in scope are accounts licensed for the desktop Microsoft 365 apps, without the secondary-account qualification. | Found: Once you add an account with a qualifying license to Outlook, you can add secondary accounts with licenses for products that don't include the desktop apps such as Business Basic or E1. | Fix: Qualify the desktop-app entitlement statements in Scope, Cost and licensing, licensing.notes and the cost rationale: 'New Outlook requires a qualifying desktop-app licence on at least one added account. Once such an account is added, secondary accounts with licences such as Business Basic or E1 can also be added.' Retain the separate frontline restriction. Source: https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options. | Source: https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance: At rollout; controls / consistency: The checklist tells administrators to check PSTDisableGrow, but that registry control has no controls-table row. | Found: Check managed devices for PSTDisableGrow set to 1 where you intend to allow .pst use. The three controls rows cover OutlookDataFile, mailbox-policy assignment and primary-account matching, not PSTDisableGrow. | Fix: Remove the At rollout checklist bullet beginning 'Check managed devices for PSTDisableGrow set to 1'. The documented registry interaction can remain in Risk assessment and Governance controls without adding a control row.
-->
