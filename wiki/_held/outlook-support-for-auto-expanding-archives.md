---
title: "Outlook for Mac: support for auto-expanding archives"
slug: "outlook-support-for-auto-expanding-archives"
roadmapId: 395793
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook for Mac gains support for Exchange Online auto-expanding archives, which grow past the 100 GB archive quota. Administrators should check which Mac users have expanding archives and brief the helpdesk."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC High"]
platforms: ["Mac"]
targetDate: "March CY2026"
previewDate: "February CY2026"
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "The 1.5 TB auto-expanding archive quota applies to users with Exchange Online Plan 2, or with Exchange Online Plan 1 plus an Exchange Online Archiving licence (Exchange Online limits). No licence specific to the Outlook for Mac support is published."
audiences: ["m365-admin","service-owner","compliance"]
tags: ["outlook","macos","archive-mailboxes","exchange","retention","inactive-mailboxes","powershell","gcc-high"]
sources:
  - title: "Learn about auto-expanding archiving"
    url: "https://learn.microsoft.com/purview/autoexpanding-archiving"
    kind: "learn"
  - title: "Enable auto-expanding archiving"
    url: "https://learn.microsoft.com/purview/enable-autoexpanding-archiving"
    kind: "learn"
  - title: "Enable archive mailboxes for Microsoft 365"
    url: "https://learn.microsoft.com/purview/enable-archive-mailboxes"
    kind: "learn"
  - title: "Exchange Online limits"
    url: "https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits"
    kind: "learn"
  - title: "Archive, Client, and Compliance & Security feature details"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/archive-client-and-compliance-&-security-feature-details"
    kind: "learn"
  - title: "Microsoft 365 Roadmap: Outlook: Support for Auto-Expanding Archives"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=395793"
    kind: "roadmap"
videos: []
related: []
controls:
  - governs: "Whether auto-expanding archiving is turned on for every mailbox in the organisation"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-OrganizationConfig -AutoExpandingArchive"
      docs: "https://learn.microsoft.com/purview/enable-autoexpanding-archiving"
    note: "Can't be turned off once on. Global administrator or Organization Management role group. Learn states the EAC and Purview portal can't be used."
  - governs: "Whether auto-expanding archiving is turned on for one mailbox"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Enable-Mailbox <user mailbox> -AutoExpandingArchive"
      docs: "https://learn.microsoft.com/purview/enable-autoexpanding-archiving"
    note: "Role group with the Mail Recipients role. Archive must already be enabled. Not usable for on-premises primary mailboxes with cloud archives."
  - governs: "Whether a mailbox has an archive mailbox (prerequisite for auto-expanding archiving)"
    scope: "user"
    ui:
      surface: "Exchange admin center"
      path: "Recipients > Mailboxes > user > Others > Mailbox archive > Manage mailbox archive > Mailbox archive"
      docs: "https://learn.microsoft.com/purview/enable-archive-mailboxes"
    api:
      kind: "powershell"
      call: "Enable-Mailbox -Identity <username> -Archive"
      docs: "https://learn.microsoft.com/purview/enable-archive-mailboxes"
    note: "Requires the Mail Recipients role in Exchange Online."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-02-12T00:15:53"
changes:
  - date: "2026-12-07"
    note: "New briefing: Outlook for Mac support for auto-expanding archives, with the PowerShell controls, licence and the 3 TB capacity change."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 56 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-07"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 56
  confirmed: 54
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "ef4947d416bfae0e7d7a3084389fc963"
---

## What's changing

Outlook for Mac is getting support for auto-expanding archives. The roadmap item describes auto-expanding archives as a component that lets customers grow mailbox archives over the normal 100 GB quota limit, and lists Mac as the platform.

Auto-expanding archiving is an Exchange Online feature that Microsoft Learn documents in detail. It provides up to 1.5 TB of additional storage in archive mailboxes, added automatically once the archive reaches its quota. An administrator turns it on in Exchange Online PowerShell, for the whole organisation or for specific mailboxes. As storage is added, Microsoft Purview may move folders into auxiliary archives and split them into dated subfolders, which Outlook shows under the original folder.

The roadmap record gives the status as Launched, with General Availability targeted for March CY2026 after a preview in February CY2026, in the Worldwide (Standard Multi-Tenant) and GCC High clouds. Learn has not caught up: at the time of writing (December 2026), the auto-expanding archiving page states that the feature is supported by new Outlook for Windows, classic Outlook for Windows and Outlook on the web, and does not list Outlook for Mac. The minimum Outlook for Mac version and how the support reaches users are not yet published.

## Why it matters

The auto-expanding archiving page names only the Windows clients and Outlook on the web as supported. Where a tenant already uses auto-expanding archives, expect this change to bring Mac users into contact with expanded archive storage, and with the helpdesk calls its documented behaviour causes.

Microsoft has not stated what Mac users see on arrival. No source says existing archive behaviour changes: archives still expand only where an administrator has turned the feature on. The service owner's job is to know which Mac users that covers and to brief support on the documented limitations of auto-expanded archives before those users run into them.

## Risk assessment

**Data exposure**
- No change to where mail is held: the archive and its auxiliary storage stay in Exchange Online, and the Mac client gains a way to reach content the user already owns.
- eDiscovery and holds already cover the expanded storage: Learn states that Content Search also searches the additional storage areas, and that holds place content in the auto-expanded archive on hold.

**Security & identity**
- No change described: the feature concerns archive capacity in Outlook for Mac, not who can open a mailbox.

**Autonomy & actions**
- Microsoft Purview decides which folders move to auxiliary archives and may split them into subfolders named **<folder name>_yyyy (Created on mmm dd, yyyy h_mm)**. Expect Mac users to see that structure.
- Once an auxiliary archive exists, users can't delete folders from the archive, and they can't use Recover Deleted Items after auto-expanding archiving is enabled.

**Change & support**
- Learn warns that item counts and read/unread counts in an auto-expanded archive might not be accurate. Whether this and the other documented limitations apply in Outlook for Mac is not stated.
- The Exchange Online Archiving client page notes that Outlook for Mac can't move or copy folders, calendar items, contacts, tasks or notes to the archive, or view them there, if another version of Outlook moved them there first. Expect Mac users to report archive content they cannot see.

## Cost and licensing

**Licence.** The Exchange Online limits page states that with auto-expanding archiving enabled, the archive quota (Recoverable Items included) is 1.5 TB for users with an Exchange Online Plan 2 licence, or with both Exchange Online Plan 1 and an Exchange Online Archiving licence. No licence specific to the Outlook for Mac support is published.

**Larger archives for some licences.** Learn states that Microsoft is increasing the maximum auto-expanding archive capacity for eligible mailboxes from 1.5 TB to 3 TB, with rollout beginning in mid-October 2026 and expected to complete by late October. Eligible licences include Office 365 E5, A5 or G5 and Microsoft 365 E5, A5 or G5, with further Purview suites listed on the page; for all other licences the 1.5 TB limit remains unchanged. Where auto-expanding archiving is already enabled, the page says no additional configuration or per-GB charge applies.

**Indirect costs.** Helpdesk time for the folder and count behaviour described under Risk, and admin time to check which Mac users have expanded archives.

## Scope

- **Clients:** Outlook for Mac, per the roadmap record. Minimum version not yet published.
- **Clouds:** Worldwide (Standard Multi-Tenant) and GCC High, as the record lists them.
- **Mailboxes:** user and shared mailboxes in Exchange Online whose archive is enabled and has auto-expanding archiving turned on. Learn states it supports mailboxes with a growth rate of no more than 1 GB per day.
- **Prerequisite:** the mailbox must already be enabled for archive before auto-expanding archiving can be turned on.
- **Roles:** to enable it organisation-wide, a global administrator or a member of the Organization Management role group; for specific users, a member of a role group that includes the Mail Recipients role.
- **Hybrid:** for a user with an on-premises primary mailbox and a cloud archive, Learn says the per-mailbox command can't be used; the organisation-wide setting is needed.

## Governance guidance

### Before rollout
- Run Get-OrganizationConfig | FL AutoExpandingArchiveEnabled, and Get-Mailbox for key users, to see whether auto-expanding archiving is on and for whom.
- Identify Outlook for Mac users among those mailboxes, so support knows who will see expanded archive folders on a Mac.
- Read the irreversibility notes before enabling it for more mailboxes: it can't be turned off, and it prevents recovering or restoring a mailbox that later becomes inactive.

### At rollout
- Brief the helpdesk on dated archive subfolders, inaccurate item counts, and folders that can't be deleted once an auxiliary archive exists.
- Tell Mac users that items moved to the archive by another version of Outlook may not show in Outlook for Mac, and point them to Outlook on the web for those.

### After rollout
- Watch Message center and the auto-expanding archiving page for Outlook for Mac to be added to the supported clients list.
- Check licence assignments for mailboxes nearing 1.5 TB, since the 3 TB capacity depends on the licence the mailbox holds.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether auto-expanding archiving is turned on for every mailbox in the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Can't be turned off once on. Global administrator or Organization Management role group. Learn states the EAC and Purview portal can't be used.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-OrganizationConfig -AutoExpandingArchive</code> <a href="https://learn.microsoft.com/purview/enable-autoexpanding-archiving" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether auto-expanding archiving is turned on for one mailbox</strong><br><small>User</small><br><small class="controls__note">Role group with the Mail Recipients role. Archive must already be enabled. Not usable for on-premises primary mailboxes with cloud archives.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Enable-Mailbox &lt;user mailbox&gt; -AutoExpandingArchive</code> <a href="https://learn.microsoft.com/purview/enable-autoexpanding-archiving" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a mailbox has an archive mailbox (prerequisite for auto-expanding archiving)</strong><br><small>User</small><br><small class="controls__note">Requires the Mail Recipients role in Exchange Online.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Recipients › Mailboxes › user › Others › Mailbox archive › Manage mailbox archive › Mailbox archive <a href="https://learn.microsoft.com/purview/enable-archive-mailboxes" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Enable-Mailbox -Identity &lt;username&gt; -Archive</code> <a href="https://learn.microsoft.com/purview/enable-archive-mailboxes" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn states that the Exchange admin center and the Microsoft Purview portal can't be used to enable auto-expanding archiving; it is done in Exchange Online PowerShell. Once turned on, for the organisation or a mailbox, it can't be turned off, and administrators can't adjust its storage quota. Enabling it for the organisation doesn't set the AutoExpandingArchiveEnabled property on each mailbox, so check the organisation setting as well as the mailbox. Enabling it per mailbox adds 10 GB of interim archive quota where the mailbox is on hold or under a retention policy; the organisation-wide command does not.

## Open questions

- Which Outlook for Mac version is needed to open auto-expanded archive storage? Watch the Office for Mac release notes.
- Do the documented limitations (folder deletion, Recover Deleted Items, inaccurate counts, search scope) apply in Outlook for Mac as on Windows? Watch the auto-expanding archiving page.
- Does the restriction on viewing items moved to the archive by other Outlook versions still apply to Outlook for Mac with auto-expanded archives?
- Will Microsoft add Outlook for Mac to the supported clients list on the auto-expanding archiving page, given the roadmap item is Launched?

<!-- rationale
risk: Low. Client support for archive storage that already sits in Exchange Online: no new data leaves the mailbox, and the archive growth itself only starts after an administrator enables auto-expanding archiving in PowerShell.
cost: Low. Auto-expanding archive storage comes with Exchange Online Plan 2, or Plan 1 with an Exchange Online Archiving licence; the visible cost is helpdesk and admin time. Microsoft publishes no separate charge for the Mac support.
impact: Low. Only Outlook for Mac users whose archive mailboxes have auto-expanding archiving turned on, typically a small group with very large archives, notice the change.
-->

<!-- verifier-findings (2026-12-07, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Cost and licensing: Larger archives for some licences; Governance guidance: After rollout / licensing: Office 365 E5, A5 or G5 and Microsoft 365 E5, A5 or G5 qualify for 3 TB based on the assigned licence, without a service-plan qualification. | Found: For E5 licenses, verify that **Records Management** is selected and remains enabled in the user's license settings. | Fix: After the eligible-licences sentence, add: 'For E5 licences, verify that Records Management is selected and remains enabled in the user's licence settings.' This qualification is stated at https://learn.microsoft.com/purview/autoexpanding-archiving. | Source: https://learn.microsoft.com/purview/autoexpanding-archiving
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing / behaviour: Additional archive storage is added automatically once the archive reaches its quota. | Found: When the storage quota in the archive mailbox is reached, Microsoft Purview automatically (and incrementally) increases the size of the archive until the archive mailbox reaches 1.5 TB. | Fix: Replace 'added automatically once the archive reaches its quota' with 'added automatically as the archive approaches capacity'. The cited overview says 'gets close to its storage limit'; https://learn.microsoft.com/purview/enable-autoexpanding-archiving instead specifies conversion at 90 GB, while the overview also describes conversion at the quota. | Source: https://learn.microsoft.com/purview/autoexpanding-archiving
- [contradicted, minor] Governance guidance: After rollout; controls / consistency: The checklist's instruction to check licence assignments has a corresponding control row. | Found: Check licence assignments for mailboxes nearing 1.5 TB ... Controls list only organisation-wide auto-expanding archiving, per-mailbox auto-expanding archiving, and archive-mailbox enablement. | Fix: The After rollout step 'Check licence assignments for mailboxes nearing 1.5 TB' has no controls-table row. Remove this checklist bullet rather than adding an unverified control row; retain the licensing information and the Records Management qualification in Cost and licensing.
-->
