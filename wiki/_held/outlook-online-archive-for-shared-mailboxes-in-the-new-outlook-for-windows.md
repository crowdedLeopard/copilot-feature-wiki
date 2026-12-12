---
title: "Outlook: online archive for shared mailboxes in the folder pane of new Outlook for Windows"
slug: "outlook-online-archive-for-shared-mailboxes-in-the-new-outlook-for-windows"
roadmapId: 473439
topic: "modern-work"
products: ["Outlook"]
summary: "New Outlook for Windows shows a shared mailbox's online archive in the folder pane alongside other accounts. Launched; no admin step is described, but check who holds Full Access and which shared mailboxes need a licence for archiving."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop"]
targetDate: "September CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "none"
licensing:
  model: "included"
  notes: "Users need an Exchange Online licence to access a shared mailbox. The shared mailbox itself needs an Exchange Online Plan 2 licence when it uses in-place archiving. No licence specific to this view is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["new-outlook","shared-mailboxes","archive-mailboxes","exchange","outlook-mailbox-policies","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 473439"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=473439"
    kind: "roadmap"
  - title: "Release notes for Outlook for Windows (new) Targeted Release"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new-targeted"
    kind: "learn"
  - title: "Archive mailbox doesn't appear in Outlook or Outlook on the web"
    url: "https://learn.microsoft.com/troubleshoot/outlook/profiles-and-accounts/archive-mailbox-not-visible"
    kind: "learn"
  - title: "Create a shared mailbox"
    url: "https://learn.microsoft.com/microsoft-365/admin/email/create-a-shared-mailbox"
    kind: "learn"
  - title: "Exchange Online limits"
    url: "https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits"
    kind: "learn"
  - title: "Configure shared mailboxes in new Outlook"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/administration/configure-shared-mailboxes-new-outlook"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "learn"
  - title: "Who can open the shared mailbox, and so its archive (Full Access) (Exchange admin center)"
    url: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients"
    kind: "learn"
  - title: "Whether a shared mailbox has an archive mailbox (Exchange admin center)"
    url: "https://learn.microsoft.com/purview/enable-archive-mailboxes"
    kind: "learn"
  - title: "Whether mailboxes under an Outlook on the web mailbox policy, shared mailboxes included, open in new Outlook (PowerShell)"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/enable-disable-employee-access-new-outlook"
    kind: "learn"
videos: []
related: ["archive-mailboxes","shared-mailboxes","outlook-remember-your-online-archive-folder-pane-state","outlook-mailbox-policies"]
controls:
  - governs: "Who can open the shared mailbox, and so its archive (Full Access)"
    scope: "user"
    ui:
      surface: "Exchange admin center"
      path: "Recipients > Mailboxes > mailbox > Mailbox Delegation > Read and manage (Full Access) > Edit > Add members"
      docs: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients"
    api:
      kind: "powershell"
      call: "Add-MailboxPermission -Identity <MailboxIdentity> -User <DelegateIdentity> -AccessRights FullAccess -InheritanceType All"
      docs: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients"
    note: "Remove-MailboxPermission takes the same syntax to withdraw access. -AutoMapping $false stops the mailbox opening automatically in Outlook."
  - governs: "Whether a shared mailbox has an archive mailbox"
    scope: "user"
    ui:
      surface: "Exchange admin center"
      path: "Recipients > Mailboxes > mailbox > Others > Mailbox archive > Manage mailbox archive > Mailbox archive"
      docs: "https://learn.microsoft.com/purview/enable-archive-mailboxes"
    api:
      kind: "powershell"
      call: "Enable-Mailbox -Identity <username> -Archive"
      docs: "https://learn.microsoft.com/purview/enable-archive-mailboxes"
    note: "Needs the Mail Recipients role. A shared mailbox using in-place archiving needs an Exchange Online Plan 2 licence. Disabled archives are deleted after 30 days."
  - governs: "Whether mailboxes under an Outlook on the web mailbox policy, shared mailboxes included, open in new Outlook"
    scope: "other"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OwaMailboxPolicy -Identity <PolicyIdentity> -OneWinNativeOutlookEnabled $false"
      docs: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/enable-disable-employee-access-new-outlook"
    note: "Blank ($null) is equivalent to $true, so access is allowed by default. It governs access to the mailbox in new Outlook, not to the archive alone."
confidence: "medium"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2026-02-27T23:15:13"
changes:
  - date: "2026-12-12"
    note: "New briefing: launched folder-pane access to shared mailbox archives in new Outlook, with the Full Access, archive and mailbox policy controls and shared mailbox licensing."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 52 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-12"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 52
  confirmed: 48
  unconfirmed: 2
  contradicted: 2
  attempts: 1
  hash: "dfdb18225f0ef9030d46ddb792774ff5"
---

## What's changing

New Outlook for Windows (which Microsoft Learn now calls Outlook for Windows) shows the online archive of a shared mailbox in the folder pane. The roadmap item states that online archive mailboxes will appear in the folder pane alongside other accounts, making archived content for shared mailboxes easier to reach. Neither the roadmap item nor the release note describes an admin step to turn this on.

The online archive is the mailbox's archive mailbox, which holds older items; the default archive policy moves items there two years after delivery. The Targeted Release notes for Outlook for Windows (new) list the change on **September 5, 2025** (version 20250829003.06) as "Access online archive for shared mailboxes."

The roadmap record lists the item as **Launched**, with a target of September CY2025, for General Availability and Targeted Release, on Desktop, in Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD.

## Why it matters

For teams that work from a shared mailbox with an archive, new Outlook now offers what Microsoft's troubleshooting article describes for classic Outlook, where delegates with Full Access have the primary and archive mailboxes auto-mapped. The same article states that Full Access permission is required for a delegate to access an archive mailbox, so the people to review are those holding Full Access on each archived shared mailbox.

The practical consequences are licence and support ones. A shared mailbox that uses in-place archiving needs an Exchange Online Plan 2 licence, so archives enabled on unlicensed shared mailboxes are worth finding. Expect helpdesk calls of the form "the archive is missing", which Microsoft's troubleshooting article ties, for new Outlook, to the mailbox's `ArchiveName` value.

## Risk assessment

**Data exposure**
- No new reach: the archive is a second part of the same shared mailbox, and Full Access is the permission Microsoft names as required to reach it. Anyone with Full Access can now browse years of archived shared mail in new Outlook; review that membership (Full Access row) if it has grown by accident.

**Security & identity**
- No change to identity. Users sign in as themselves and act through their Full Access permission on the shared mailbox.

**Autonomy & actions**
- No change: the feature displays content and acts on nothing by itself.

**Change & support**
- Whether a shared mailbox opens in new Outlook at all is decided by the Outlook on the web mailbox policy applied to that shared mailbox, not by the user's settings. A shared mailbox under a policy with `OneWinNativeOutlookEnabled` set to `$false` will not open there.
- Where an archive does not show in new Outlook, Microsoft's fix is to check the mailbox's `ArchiveName` value, which should be `In-Place Archive -<display name of user mailbox>`.

## Cost and licensing

- **User licence**: the Exchange Online limits page states that to access a shared mailbox a user must have an Exchange Online licence, and that the shared mailbox doesn't require a separate licence.
- **Shared mailbox licence for archiving**: the Create a shared mailbox page states that an Exchange Online Plan 2 licence is required when the shared mailbox uses in-place archiving, has more than 50 GB in use, or is on litigation hold. The Exchange Online limits page adds that an Exchange Online Plan 1 licence with an Exchange Online Archiving add-on lets you enable auto-expanding archiving.
- **Indirect costs**: finding shared mailboxes with archives and checking their licences, and helpdesk time for archives that do not appear.
- **Not yet published**: Microsoft publishes no meter, charge or licence specific to this view at the time of writing (December 2026).

## Scope

- **Users**: people with Full Access to a shared mailbox that has an archive, using new Outlook for Windows.
- **Mailboxes**: Exchange Online shared mailboxes with an archive enabled; the shared mailbox's Outlook on the web mailbox policy must allow new Outlook.
- **Roles**: enabling or disabling an archive needs the Mail Recipients role in Exchange Online, assigned by default to the Recipient Management and Organization Management role groups.
- **Clouds**: Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Platform**: Desktop (new Outlook for Windows).
- **Rollout**: General Availability and Targeted Release; status Launched.

## Governance guidance

### Before rollout
- List shared mailboxes with an archive enabled and confirm each has an Exchange Online Plan 2 licence, or Plan 1 with the Exchange Online Archiving add-on where auto-expanding archiving is used.
- Review Full Access on those shared mailboxes in the Exchange admin center, and remove members who should not browse the archive.
- Check the Outlook on the web mailbox policy applied to each shared mailbox that teams open in new Outlook, and confirm `OneWinNativeOutlookEnabled` is not `$false`.

### At rollout
- Tell shared mailbox members that the archive now appears as its own entry in the folder pane of new Outlook.
- Route reports of a missing archive to the helpdesk, so the `ArchiveName` check below is run rather than archives being disabled and re-enabled.

### After rollout
- Fix archives that do not appear by checking and correcting the `ArchiveName` value, as Microsoft's troubleshooting article sets out.
- Re-check Full Access membership on archived shared mailboxes when teams change.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can open the shared mailbox, and so its archive (Full Access)</strong><br><small>User</small><br><small class="controls__note">Remove-MailboxPermission takes the same syntax to withdraw access. -AutoMapping $false stops the mailbox opening automatically in Outlook.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Recipients › Mailboxes › mailbox › Mailbox Delegation › Read and manage (Full Access) › Edit › Add members <a href="https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-MailboxPermission -Identity &lt;MailboxIdentity&gt; -User &lt;DelegateIdentity&gt; -AccessRights FullAccess -InheritanceType All</code> <a href="https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a shared mailbox has an archive mailbox</strong><br><small>User</small><br><small class="controls__note">Needs the Mail Recipients role. A shared mailbox using in-place archiving needs an Exchange Online Plan 2 licence. Disabled archives are deleted after 30 days.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Recipients › Mailboxes › mailbox › Others › Mailbox archive › Manage mailbox archive › Mailbox archive <a href="https://learn.microsoft.com/purview/enable-archive-mailboxes" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Enable-Mailbox -Identity &lt;username&gt; -Archive</code> <a href="https://learn.microsoft.com/purview/enable-archive-mailboxes" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether mailboxes under an Outlook on the web mailbox policy, shared mailboxes included, open in new Outlook</strong><br><small class="controls__note">Blank ($null) is equivalent to $true, so access is allowed by default. It governs access to the mailbox in new Outlook, not to the archive alone.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OwaMailboxPolicy -Identity &lt;PolicyIdentity&gt; -OneWinNativeOutlookEnabled $false</code> <a href="https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/enable-disable-employee-access-new-outlook" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- The archive is governed through the shared mailbox: who holds Full Access, whether the mailbox has an archive, and whether its mailbox policy lets it open in new Outlook. Microsoft Learn documents no setting described as hiding a shared mailbox's archive in new Outlook while leaving the mailbox itself available, at the time of writing (December 2026). The Set-OwaMailboxPolicy reference lists a Boolean `ShowOnlineArchiveEnabled` parameter but gives no description of what it does.
- Access to shared mailboxes and public folders in new Outlook is controlled by Outlook on the web mailbox policy settings, not by CAS mailbox settings. Changing a policy affects every mailbox it is applied to; Microsoft's guide to configuring shared mailboxes in new Outlook shows creating a separate policy and applying it to the shared mailbox.
- Disabling an archive is not a way to hide it: after 30 days the archive's contents are permanently deleted.

## Open questions

- What does the `ShowOnlineArchiveEnabled` parameter of Set-OwaMailboxPolicy do, and does it hide shared mailbox archives in new Outlook? Watch the Set-OwaMailboxPolicy reference.
- Does the archive appear only for shared mailboxes that are auto-mapped, or also for shared mailboxes a user adds by hand in new Outlook? Watch the Outlook for Windows release notes and the troubleshooting article.
- Does the archive entry follow the shared mailbox's Outlook on the web mailbox policy in every respect, for example offline settings? Watch Microsoft Learn's new Outlook admin pages.

<!-- rationale
risk: Low. Microsoft states Full Access permission is required to reach an archive mailbox, so the people exposed are those who already hold Full Access to the shared mailbox; no new permission is described.
cost: Low. Nothing new is charged for the view itself; Microsoft already requires an Exchange Online Plan 2 licence on a shared mailbox that uses in-place archiving, so the cost is licence hygiene and support time.
impact: Medium. Members of shared mailboxes that have an archive, working in new Outlook for Windows, see an extra archive entry in the folder pane.
-->

<!-- verifier-findings (2026-12-12, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters: classic Outlook automapping / behaviour: In classic Outlook, delegates with Full Access have the primary and archive mailboxes automatically mapped. | Found: Don't assign Full Access permission on the mailbox through a security group because Outlook won't automap the primary and archive mailboxes to the Outlook profile of each group member. | Fix: Replace the classic Outlook clause with: 'where delegates granted Full Access individually have the primary and archive mailboxes auto-mapped; Full Access granted through a security group does not automap those mailboxes.' | Source: https://learn.microsoft.com/troubleshoot/outlook/profiles-and-accounts/archive-mailbox-not-visible
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature acts on nothing by itself. | Found: Searched: '"online archive" "shared mailboxes" "autonomous" actions'; read roadmap 473439 and the shared-archive release note. They describe folder-pane access but do not state a guarantee about autonomous actions. | Fix: Replace 'No change: the feature displays content and acts on nothing by itself.' with 'The documented change is folder-pane access to the shared mailbox archive.'
- [unsupported, blocker] rationale: cost / cost: Nothing new is charged for the view itself. | Found: Searched: '"online archive" "shared mailboxes" "no additional"', '"new Outlook" "shared mailboxes" "online archive" "license" "charge"'; read release notes and shared mailbox licensing pages. None states that this view has no additional charge. | Fix: Replace 'Nothing new is charged for the view itself' with 'Microsoft has not published a charge specific to this view'.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.notes; Why it matters; Cost and licensing; controls[1].note; rationale: cost / licensing: The Create a shared mailbox page requires Exchange Online Plan 2 for a shared mailbox using in-place archiving. | Found: An Exchange Online Plan 2 license is required in the following scenarios: The shared mailbox uses in-place archiving. | Fix: Qualify the Plan 2 requirement consistently in the licensing notes, prose, control note and rationale: 'The Create a shared mailbox page specifies Exchange Online Plan 2 for in-place archiving; the Exchange Online limits page also documents Exchange Online Plan 1 with the Exchange Online Archiving add-on for shared mailbox archive storage and auto-expanding archiving.' The limits URL is https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits. | Source: https://learn.microsoft.com/microsoft-365/admin/email/create-a-shared-mailbox
- [supported, minor] Cost and licensing: Shared mailbox licence for archiving / licensing: The Create a shared mailbox page requires Exchange Online Plan 2 for litigation hold. | Found: An Exchange Online Plan 2 license is required in the following scenarios: The shared mailbox is placed in litigation hold. | Fix: Remove ', or is on litigation hold' from the Plan 2-only list. The cited Exchange Online limits page also permits Exchange Online Plan 1 with the Exchange Online Archiving add-on for litigation hold. | Source: https://learn.microsoft.com/microsoft-365/admin/email/create-a-shared-mailbox
- [supported, minor] controls[0].ui / admin-path: Full Access is assigned in EAC at Recipients > Mailboxes > mailbox > Mailbox Delegation > Read and manage (Full Access) > Edit > Add members. | Found: Click Mailbox Delegation and configure one or more of the following permissions: Read and manage (Full Access) To assign permissions to delegates, click Edit under the appropriate permission, and then click Add members. | Fix: Add the qualification: 'The Create a shared mailbox article gives a different route: Recipients > Mailboxes > shared mailbox > Edit > Mailbox permissions > Manage mailbox delegation > Add.' That article is already cited at https://learn.microsoft.com/microsoft-365/admin/email/create-a-shared-mailbox. | Source: https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The checklist's ArchiveName configuration check has a corresponding control row. | Found: After rollout: 'Fix archives that do not appear by checking and correcting the ArchiveName value'; the controls table covers only Full Access, archive enablement and OneWinNativeOutlookEnabled. | Fix: Remove the 'After rollout' bullet directing readers to check and correct ArchiveName; its setting has no row in the controls table. Replace the 'At rollout' missing-archive bullet with 'Route reports of a missing archive to the helpdesk using Microsoft's troubleshooting article.'
-->
