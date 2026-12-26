---
title: "Outlook: read-only access to contacts in PST files in new Outlook for Windows (GCC)"
slug: "outlook-read-only-access-to-contacts-within-a-pst-file-in-new-outlook-for-windows"
roadmapId: 485756
topic: "modern-work"
products: ["Outlook"]
summary: "Users of new Outlook for Windows in GCC can browse and read contacts stored in .pst files. PST support is on by default; admins who restrict PST use should check the OutlookDataFile mailbox policy."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["GCC"]
platforms: ["Desktop"]
targetDate: "September CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Included with new Outlook for Windows, which Microsoft says needs a plan that includes the desktop versions of the Microsoft 365 apps (Understand licensing in new Outlook for Windows). Nothing specific to PST contacts is published."
audiences: ["m365-admin","compliance","change-adoption"]
tags: ["outlook","new-outlook","exchange","powershell","outlook-data-files","migration","gcc"]
sources:
  - title: "Policy Management in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management"
    kind: "learn"
  - title: "Use a policy to control PST files in Outlook"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/configuration/control-pst-use"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "docs"
  - title: "View or modify policy properties in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    kind: "learn"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Release notes for Outlook for Windows (new) Targeted Release"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new-targeted"
    kind: "learn"
  - title: "Release notes for Outlook for Windows (new)"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new"
    kind: "learn"
  - title: "Release notes for Outlook for Windows (New) in Government Cloud Channels"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new-gc"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 485756"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=485756"
    kind: "roadmap"
videos: []
related: ["outlook-import-support-for-data-files-in-outlook","outlook-export-support-for-data-files-in-mac-outlook"]
controls:
  - governs: "What users can do with .pst files in new Outlook: open, import, export and copy"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity <policy name> -OutlookDataFile Deny"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    note: "Exchange Online only. Default is Allow; other values: NoExport, NoExportNoGrow, NoExportNoOpen, NoExportNoOpenNoGrow. Enforced for the primary account only."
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
    note: "Microsoft says admins must set this so the organisation's mailbox policy, OutlookDataFile included, is respected in new Outlook on managed devices."
  - governs: "Separate switch for access to contacts in .pst files"
    scope: "tenant"
    ui: null
    api: null
    note: "OutlookDataFile governs .pst files as a whole; Microsoft documents no setting specific to contacts."
confidence: "medium"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-07-10T21:58:35"
changes:
  - date: "2026-12-10"
    note: "New briefing: read-only PST contacts in new Outlook for Windows (GCC), with the OutlookDataFile policy and primary-account controls."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 41 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 44 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 45 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 45 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-26"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 45
  confirmed: 44
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "1bd8763b85d9ef0d373967a43865bca2"
---

## What's changing

New Outlook for Windows lets users browse and read the contacts held in a .pst file (an Outlook Data File). The roadmap item describes the access as read-only and says future releases will expand .pst support.

This extends earlier phases. Microsoft's January 2025 release notes for new Outlook described read-only access to mail in .pst files and said that contacts saved in them could not yet be accessed. Microsoft's Targeted Release notes list "PST: Contacts (read only): Access existing contacts in a PST file" in the version released on August 22, 2025. The Government Cloud release notes separately list, for GCC and DoD, profile cards that display people details stored in PST files.

Microsoft states that Outlook Data File (.pst) support is enabled by default in new Outlook for Windows, so users who open a .pst file see its contacts with no admin action unless a mailbox policy restricts PST use.

This roadmap item (485756) covers GCC and is marked Launched, with a target of September CY2025, for Desktop, as General Availability. Microsoft lists the same feature for Worldwide under roadmap item 485755, targeted for August CY2025.

## Why it matters

Contacts kept in .pst files become visible again to users who move from classic Outlook to new Outlook, which removes one reason users give for staying on classic Outlook or asking for contacts to be exported to .csv. It also means .pst files remain in use as a store of organisational contact data outside the mailbox.

If nobody acts, the capability is available wherever PST support is at its default of Allow. Tenants that restrict PST files through classic Outlook registry keys should note that Microsoft documents those keys as classic Outlook controls and names the OutlookDataFile mailbox policy as the supported control for new Outlook.

## Risk assessment

**Data exposure**
- Contacts are read from .pst files the user opens on their own device; the roadmap item describes the access as read-only. The OutlookDataFile mailbox policy decides whether users can open new .pst files at all.

**Security & identity**
- New Outlook enforces the OutlookDataFile policy of the primary account only. A user whose primary account is not the work account may not be held to the organisation's PST policy; Microsoft documents a policy that requires the primary account to match the Windows sign-in account.

**Autonomy & actions**
- No change: the feature displays contacts and performs no actions of its own.

**Change & support**
- Microsoft documents that new Outlook relies on classic Outlook's MAPI components for .pst files, and that the classic PSTDisableGrow registry entry might override the Exchange Online policy for PST actions in new Outlook in some situations. Expect support calls where registry keys and the mailbox policy disagree.

## Cost and licensing

Microsoft's page Understand licensing in new Outlook for Windows says that to use the Outlook for Windows desktop app (classic or new) with a Microsoft 365 organisational email address, you need a plan that includes the desktop versions of the Microsoft 365 apps. The same page says users with Frontline licences are required to use the web and mobile versions of Outlook.

Microsoft publishes no separate licence, meter or charge for reading .pst contacts. The indirect cost is admin time to review the OutlookDataFile setting and any classic PST registry keys, and to tell users which PST actions are allowed.

## Scope

- **Users:** users of new Outlook for Windows whose plan includes the desktop Microsoft 365 apps and who open .pst files.
- **Clouds:** this roadmap item lists GCC. Worldwide is covered by item 485755.
- **Platforms:** Desktop (new Outlook for Windows).
- **Release phase:** General Availability; status Launched.
- **Policy enforcement:** the OutlookDataFile mailbox policy is enforced for the primary account in new Outlook.
- **Configuration permissions:** listed under the "Outlook on the web mailbox policies" entry in Feature permissions in Exchange Online.

## Governance guidance

### Before rollout
- Run Get-OwaMailboxPolicy in Exchange Online PowerShell to record the OutlookDataFile value on each Outlook on the web mailbox policy.
- Decide which OutlookDataFile value each policy should carry, from Allow through Deny, based on whether users may open, import, export or copy .pst content.
- Confirm with the endpoint team whether the primary-account policy is deployed, since new Outlook enforces only the primary account's OutlookDataFile setting.

### At rollout
- Set OutlookDataFile with Set-OwaMailboxPolicy on the policies that need a restriction, allowing up to 60 minutes for changes to take effect.
- Deploy the Require the Primary Account to match the Windows signed-in account policy from the Microsoft Intune admin center on managed devices.
- Tell users moving from classic Outlook that .pst contacts are readable but not editable in new Outlook.

### After rollout
- Review helpdesk tickets about .pst contacts that fail to appear, and compare the user's mailbox policy with the classic PST registry keys on the device.
- Revisit the OutlookDataFile value when Microsoft expands .pst support beyond read-only access.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>What users can do with .pst files in new Outlook: open, import, export and copy</strong><br><small>User</small><br><small class="controls__note">Exchange Online only. Default is Allow; other values: NoExport, NoExportNoGrow, NoExportNoOpen, NoExportNoOpenNoGrow. Enforced for the primary account only.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &lt;policy name&gt; -OutlookDataFile Deny</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether new Outlook's primary account must match the Windows signed-in account</strong><br><small>User</small><br><small class="controls__note">Microsoft says admins must set this so the organisation's mailbox policy, OutlookDataFile included, is respected in new Outlook on managed devices.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › Policies for Microsoft 365 apps › Require the Primary Account to match the Windows signed-in account <a href="https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry: HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\outlook, outlookforwindowsprimaryaccountmustmatchdevicesigninaccount = 1</code> <a href="https://learn.microsoft.com/microsoft-365-apps/outlook/manage/policy-management" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for access to contacts in .pst files</strong><br><small>Tenant</small><br><small class="controls__note">OutlookDataFile governs .pst files as a whole; Microsoft documents no setting specific to contacts.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft names the OutlookDataFile parameter as the only supported way to control or restrict access to PST files in new Outlook. Its values cover opening, importing, exporting and copying .pst files; none of them distinguishes contacts from mail or calendar items. The classic Outlook registry entries PSTDisableGrow and DisablePST are documented as classic Outlook controls, but Microsoft warns that PSTDisableGrow set to 1 might override the Exchange Online policy for PST actions in new Outlook. Microsoft Learn documents no Exchange admin center setting for OutlookDataFile at the time of writing (December 2026).

## Open questions

- Do the Deny and NoExportNoOpen values close .pst files a user already has open in new Outlook, or only stop new ones being opened? Watch the Set-OwaMailboxPolicy reference.
- Will later releases let users edit .pst contacts or copy them into the mailbox, and will OutlookDataFile govern that? Watch Message center and the new Outlook release notes.
- Which build first delivered read-only .pst contacts in the GCC channel? The Government Cloud release notes do not list it at the time of writing.
- Will Microsoft add an Exchange admin center setting for OutlookDataFile? Watch the Outlook on the web mailbox policy pages.

<!-- rationale
risk: Low. Access is read-only and limited to .pst files the user already holds, and PST use in new Outlook is governed by the existing OutlookDataFile mailbox policy.
cost: Low. New Outlook needs a plan that includes the desktop Microsoft 365 apps, and Microsoft publishes no separate charge for this capability; the cost is admin time to review the PST policy.
impact: Low. Only users who open .pst files in new Outlook for Windows notice the change, typically people moving from classic Outlook with local archives.
-->

<!-- verifier-findings (2026-12-26, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Scope: Clouds / record: Roadmap item 485755 covers the same read-only PST contact feature for Worldwide. | Found: "id": 485755; "title": "Outlook: Read-only access to contacts within a PST file in new Outlook for Windows"; "clouds": ["Worldwide (Standard Multi-Tenant)"] | Fix: Add https://www.microsoft.com/microsoft-365/roadmap?id=485755 to sources for the Worldwide comparison; the local record for that item supports it.
- [supported, minor] What's changing: Worldwide comparison / record: The Worldwide roadmap item 485755 is targeted for August CY2025. | Found: "id": 485755; "targetDate": "August CY2025" | Fix: Add https://www.microsoft.com/microsoft-365/roadmap?id=485755 to sources for the August CY2025 comparison; the local record for that item supports it.
- [supported, minor] Why it matters; Risk assessment: Data exposure; rationale: risk and impact / behaviour: PST files provide a local store outside the server mailbox that users can hold on their own devices. | Found: The Microsoft Exchange Server 4.0 team created .pst files to let users maintain a copy of their messages on their local computers. The .pst files also serve as a message store for users who don't have access to an Exchange Server computer | Fix: Add https://learn.microsoft.com/troubleshoot/outlook/data-files/limits-using-pst-files-over-lan-wan to sources for the local-storage premise. | Source: https://learn.microsoft.com/troubleshoot/outlook/data-files/limits-using-pst-files-over-lan-wan
- [supported, minor] Open questions: first GCC build / absence: The Government Cloud release notes do not identify the first build delivering read-only PST contact access. | Found: Searched: Government Cloud release notes for PST, pst and contacts. June 6, 2025 lists PST profile cards; December 5, 2025, version 20251128003.09, lists contacts in the People Hub. Neither explicitly identifies the first read-only contact-access build. | Fix: Replace 'The Government Cloud release notes do not list it at the time of writing.' with 'The Government Cloud release notes list PST contacts in the People Hub on December 5, 2025 (version 20251128003.09), but do not identify the first build for read-only contact access.'
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The checklist directs readers to review classic PST registry controls that have no corresponding controls-table row. | Found: Checklist: 'compare the user's mailbox policy with the classic PST registry keys on the device.' Table: OutlookDataFile, the primary-account requirement and a separate PST-contact-switch gap; no classic PST registry control row. | Fix: Replace the first After rollout bullet with 'Review helpdesk tickets about .pst contacts that fail to appear, and compare the user's mailbox policy with the intended OutlookDataFile value.'
-->
