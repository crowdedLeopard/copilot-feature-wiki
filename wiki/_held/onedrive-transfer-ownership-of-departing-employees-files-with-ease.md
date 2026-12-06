---
title: "OneDrive: transferring a departing employee's files, with bulk Move and keep sharing"
slug: "onedrive-transfer-ownership-of-departing-employees-files-with-ease"
roadmapId: 493946
topic: "modern-work"
products: ["OneDrive"]
summary: "Managers who inherit a departed employee's OneDrive get more prominent cleanup emails, filters to find key files and bulk Move and keep sharing. Admins should check access delegation, the secondary owner and the retention period."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "October CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "The OneDrive service description says OneDrive is included in Microsoft 365 and Office 365 plans, in SharePoint plans, and as a standalone plan. Nothing specific to this feature is published."
audiences: ["m365-admin","service-owner","compliance","change-adoption"]
tags: ["onedrive","sharepoint","offboarding","retention","sharing","entra-id","notifications","powershell","gcc","gcc-high","dod"]
sources:
  - title: "OneDrive retention and deletion"
    url: "https://learn.microsoft.com/sharepoint/retention-and-deletion"
    kind: "learn"
  - title: "Set the OneDrive retention for deleted users"
    url: "https://learn.microsoft.com/sharepoint/set-retention"
    kind: "learn"
  - title: "Step 5 - Give another employee access to OneDrive and Outlook data"
    url: "https://learn.microsoft.com/microsoft-365/admin/add-users/remove-former-employee-step-5"
    kind: "learn"
  - title: "Add or update a user's profile information and settings in the Microsoft Entra admin center"
    url: "https://learn.microsoft.com/entra/fundamentals/how-to-manage-user-profile-info"
    kind: "learn"
  - title: "OneDrive service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/onedrive-for-business-service-description"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 493946"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=493946"
    kind: "roadmap"
  - title: "Which person counts as a user's manager and inherits their OneDrive (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/user-post-manager?view=graph-rest-1.0"
    kind: "learn"
  - title: "How many days a deleted user's OneDrive is kept before it moves to the recycle bin (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant?view=sharepoint-ps"
    kind: "learn"
  - title: "Who else can open a former employee's OneDrive as site collection administrator (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spouser?view=sharepoint-ps"
    kind: "learn"
videos: []
related: ["oversharing","backup-and-recovery"]
controls:
  - governs: "Whether a deleted user's manager, or a secondary owner, is automatically given access to their OneDrive"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "More features > User profiles > Open > My Site Settings > Setup My Sites > My Site Cleanup > Enable access delegation"
      docs: "https://learn.microsoft.com/sharepoint/retention-and-deletion"
    api: null
    note: "The secondary owner account is entered in the same My Site Cleanup section and receives access and emails when no manager is set. Needs SharePoint admin permissions."
  - governs: "Which person counts as a user's manager and inherits their OneDrive"
    scope: "user"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Users > user > Edit properties > Job information"
      docs: "https://learn.microsoft.com/entra/fundamentals/how-to-manage-user-profile-info"
    api:
      kind: "graph"
      call: "PUT /v1.0/users/{id}/manager/$ref"
      docs: "https://learn.microsoft.com/graph/api/user-post-manager?view=graph-rest-1.0"
    note: "Manager is set under Job information. At least User Administrator. The request body passes an @odata.id with the manager's read URL; permission User.ReadWrite.All."
  - governs: "How many days a deleted user's OneDrive is kept before it moves to the recycle bin"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "Settings > Retention > Days to retain files a deleted user's OneDrive"
      docs: "https://learn.microsoft.com/sharepoint/set-retention"
    api:
      kind: "powershell"
      call: "Set-SPOTenant -OrphanedPersonalSitesRetentionPeriod <Int32>"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant?view=sharepoint-ps"
    note: "Value from 30 through 3650 days; default 30. Applies to the next deleted user and those already being deleted."
  - governs: "Who else can open a former employee's OneDrive as site collection administrator"
    scope: "user"
    ui:
      surface: "SharePoint admin center"
      path: "More features > User profiles > Open > People > Manage User Profiles > user > Manage site collection owners > Site collection administrators"
      docs: "https://learn.microsoft.com/microsoft-365/admin/add-users/remove-former-employee-step-5"
    api:
      kind: "powershell"
      call: "Set-SPOUser -Site <OneDrive URL> -LoginName <user> -IsSiteCollectionAdmin $true"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spouser?view=sharepoint-ps"
    note: "Today's manual route alongside access delegation; use $false to remove access. At least SharePoint administrator."
  - governs: "Tenant switch for the new filters, cleanup emails and bulk Move and keep sharing"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for this experience at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-06-09T20:46:16"
changes:
  - date: "2026-12-06"
    note: "New briefing: covers the launched departing-employee file transfer experience and the access delegation, manager, retention and site collection admin controls behind it."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 56 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 56
  confirmed: 51
  unconfirmed: 0
  contradicted: 5
  attempts: 1
  hash: "363c2cf689267411c916bfbd26c32f9e"
---

## What's changing

Microsoft has reworked the OneDrive experience for handing over a departing employee's files. The roadmap item states that account cleanup emails are now more prominent, that new filters help managers find key files, and that the enhanced **Move and keep sharing** feature supports bulk transfers with consolidated notifications. Microsoft Learn does not describe these three changes yet, so what follows about their behaviour is the roadmap's description.

The changes sit on top of the OneDrive deletion process that [OneDrive retention and deletion](https://learn.microsoft.com/sharepoint/retention-and-deletion) documents. By default, when a user is deleted, the user's manager is automatically given access to the user's OneDrive. The manager (or, where no manager is set in Microsoft Entra ID, a secondary owner named by the admin) receives an email saying they have access and that the OneDrive will be deleted at the end of the retention period, then a reminder seven days before it expires. The retention period defaults to 30 days. The cleanup starts only when the account is deleted from Microsoft Entra ID; blocking sign-in or removing the licence does not start it. The same Learn page points to a Microsoft support article, [Simplified file transfer for departing employees](https://support.microsoft.com/office/simplified-file-transfer-for-departing-employees-125a47a6-2a93-42e8-88ac-241ca5c1b118), for guidance on transferring files.

The roadmap record lists the item as **Launched**, with a target of October CY2025, in General Availability and Targeted Release, on the web, for Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD.

## Why it matters

Every leaver's OneDrive is handed to a person chosen by the tenant's settings, not by the leaver: the manager recorded in Microsoft Entra ID, or the secondary owner if none is recorded. A wrong or stale manager attribute sends the whole OneDrive, and the cleanup emails, to the wrong person; an empty one with no secondary owner means nobody is given access or warned before deletion. The new emails and bulk transfer make it more likely that managers act on the handover, which is the point, and also more likely that content moves out of the leaver's OneDrive into places where it lives on.

Microsoft has not stated whether the new experience can be switched off or reaches every tenant without admin action. No source says the underlying access delegation or retention behaviour has changed. Plan to brief managers, and check the delegation settings before the next leaver rather than after.

## Risk assessment

**Data exposure**
- Access delegation gives the manager access to the deleted user's OneDrive by default, which can include files the manager never had before. The control is **Enable access delegation** in the SharePoint admin centre (row 1).
- The roadmap says Move and keep sharing works in bulk. Microsoft Learn does not describe what happens to existing sharing links and permissions when files are moved, so confirm this before managers move files that were shared outside the team.

**Security & identity**
- The recipient is decided by the manager attribute in Microsoft Entra ID (row 2) or by the secondary owner account (row 1). An out-of-date manager or a broad secondary owner account puts every leaver's files in front of the wrong person.

**Autonomy & actions**
- No change: transfers are made by the manager or secondary owner. Microsoft documents no automatic move of the files.

**Change & support**
- More prominent cleanup emails will reach managers who may not expect them; expect questions about what to keep and by when.
- After the retention period the OneDrive goes to the site collection recycle bin for 93 days, and restoring it needs PowerShell, so a missed deadline becomes an admin task.

## Cost and licensing

- **Licence:** the [OneDrive service description](https://learn.microsoft.com/office365/servicedescriptions/onedrive-for-business-service-description) says OneDrive is included in Microsoft 365 and Office 365 plans, in SharePoint plans, and can be bought as a standalone plan, and lists IT admin, security and compliance features in every plan column. Microsoft publishes no separate licence or meter for this feature at the time of writing (December 2026).
- **Storage:** [OneDrive retention and deletion](https://learn.microsoft.com/sharepoint/retention-and-deletion) says OneDrive accounts without a valid OneDrive licence are automatically archived on their 93rd unlicensed day and calls this a paid archive state. A long retention period for deleted users can therefore keep content in that state; the page refers to [Manage unlicensed OneDrive user accounts](https://learn.microsoft.com/sharepoint/unlicensed-onedrive-accounts) for details.
- **Indirect:** admin time to check managers and the secondary owner, and to brief managers.

## Scope

- **Who receives the handover:** the deleted user's manager as set in Microsoft Entra ID, or the secondary owner named in the SharePoint admin centre when no manager is set.
- **Roles:** the delegation and retention settings need SharePoint admin permissions; setting a manager in the Microsoft Entra admin center needs at least User Administrator.
- **Trigger:** deleting the user account from Microsoft Entra ID, including through Active Directory synchronisation. Blocking sign-in or removing the licence does not start the cleanup.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, per the roadmap record.
- **Platform:** web.
- **Rollout:** General Availability and Targeted Release; status Launched, target October CY2025.

## Governance guidance

### Before rollout
- Check in the SharePoint admin centre that **Enable access delegation** is selected under **My Site Cleanup**, and name a secondary owner account that is monitored.
- Review the manager attribute in Microsoft Entra ID for staff likely to leave, since that person inherits the OneDrive.
- Decide the **Days to retain files a deleted user's OneDrive** value (30 to 3650) and set it in the SharePoint admin centre or with `Set-SPOTenant`.
- Confirm, from the support article the Learn page links to, what Move and keep sharing does to existing links before recommending it to managers.

### At rollout
- Brief managers on the cleanup email: they have access, the OneDrive will be deleted at the end of the retention period, and a reminder comes seven days before.
- Add account deletion, not just licence removal or sign-in block, to the offboarding checklist, because only deletion starts the cleanup.

### After rollout
- Remove extra site collection administrators from a former employee's OneDrive once the handover is done (row 4).
- Track leavers whose manager and secondary owner were both empty, as nobody was given access to their files.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a deleted user's manager, or a secondary owner, is automatically given access to their OneDrive</strong><br><small>Tenant</small><br><small class="controls__note">The secondary owner account is entered in the same My Site Cleanup section and receives access and emails when no manager is set. Needs SharePoint admin permissions.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>More features › User profiles › Open › My Site Settings › Setup My Sites › My Site Cleanup › Enable access delegation <a href="https://learn.microsoft.com/sharepoint/retention-and-deletion" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which person counts as a user's manager and inherits their OneDrive</strong><br><small>User</small><br><small class="controls__note">Manager is set under Job information. At least User Administrator. The request body passes an @odata.id with the manager's read URL; permission User.ReadWrite.All.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Users › user › Edit properties › Job information <a href="https://learn.microsoft.com/entra/fundamentals/how-to-manage-user-profile-info" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PUT /v1.0/users/{id}/manager/$ref</code> <a href="https://learn.microsoft.com/graph/api/user-post-manager?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>How many days a deleted user's OneDrive is kept before it moves to the recycle bin</strong><br><small>Tenant</small><br><small class="controls__note">Value from 30 through 3650 days; default 30. Applies to the next deleted user and those already being deleted.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Settings › Retention › Days to retain files a deleted user's OneDrive <a href="https://learn.microsoft.com/sharepoint/set-retention" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -OrphanedPersonalSitesRetentionPeriod &lt;Int32&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant?view=sharepoint-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who else can open a former employee's OneDrive as site collection administrator</strong><br><small>User</small><br><small class="controls__note">Today's manual route alongside access delegation; use $false to remove access. At least SharePoint administrator.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>More features › User profiles › Open › People › Manage User Profiles › user › Manage site collection owners › Site collection administrators <a href="https://learn.microsoft.com/microsoft-365/admin/add-users/remove-former-employee-step-5" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOUser -Site &lt;OneDrive URL&gt; -LoginName &lt;user&gt; -IsSiteCollectionAdmin $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spouser?view=sharepoint-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant switch for the new filters, cleanup emails and bulk Move and keep sharing</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for this experience at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- Access delegation and the secondary owner are tenant-wide; the manager attribute is per user. If delegation is disabled, or no manager or secondary owner is set, nobody gets automatic access and nobody is warned of deletion.
- Microsoft Learn documents no PowerShell or API equivalent for **Enable access delegation** or the secondary owner at the time of writing (December 2026).
- Retention policies and retention labels in Microsoft Purview take precedence over the OneDrive deletion process, and an eDiscovery hold stops the OneDrive being deleted until the hold is removed; managers still receive the deletion email.
- Microsoft Learn documents no setting that turns the new filters, emails or Move and keep sharing on or off at the time of writing (December 2026).

## Open questions

- What does Move and keep sharing do to existing sharing links, guest access and sensitivity labels when files move in bulk? Watch the support article linked from the OneDrive retention and deletion page.
- Can an admin switch off or restrict the new departing-employee experience, or is it on for every tenant? Watch Message center and the OneDrive admin documentation.
- Where do the consolidated notifications go: the original sharing recipients, the manager, or both?
- Are bulk transfers recorded in the unified audit log under a distinct activity that compliance teams can search?

<!-- rationale
risk: Medium. By default a deleted user's manager is given access to the whole OneDrive, and the roadmap describes bulk moves that keep sharing; access delegation and the retention period govern this but need checking.
cost: Low. OneDrive is included in Microsoft 365, Office 365 and SharePoint plans, and Microsoft publishes no separate licence or meter for this feature; the cost is admin time and briefing managers.
impact: Medium. The people who notice are managers and secondary owners who inherit a departed colleague's OneDrive, plus the admins who run offboarding.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].ui; Governance controls; Before rollout / admin-path: An administrator can set a user's manager in Microsoft Entra admin center > Entra ID > Users > user > Edit properties > Job information without a source-of-authority qualification. | Found: For users whose source of authority is Windows Server Active Directory, you must use Windows Server Active Directory to update their identity, contact info, or job info. | Fix: Keep the documented Entra path, but add to controls[1].note and the manager-review checklist: 'For users whose source of authority is Windows Server Active Directory, update job information there and wait for the next synchronization cycle.' | Source: https://learn.microsoft.com/entra/fundamentals/how-to-manage-user-profile-info
- [contradicted, blocker] Why it matters / behaviour: Every leaver's OneDrive is handed to a person chosen by tenant settings. | Found: If access delegation is disabled or a manager or secondary owner isn't set for a user, no one has automatic access when the user is deleted or be warned that the OneDrive will be deleted. | Fix: Replace the first sentence of Why it matters with: 'When access delegation is enabled and a manager or secondary owner is configured, the deleted user's OneDrive is handed to that person.' This also removes the conflict with the page's later no-recipient explanation. | Source: https://learn.microsoft.com/sharepoint/retention-and-deletion
- [contradicted, blocker] Governance controls: retention policies and labels / applicability: Purview retention policies and labels take precedence over OneDrive deletion without an unpaid-archive exception. | Found: After 12 month of Unpaid storage/archive the OneDrive Data might be deleted regardless of Retention settings, retention policies, eDiscovery, and all holds. | Fix: Qualify the retention-and-hold bullet with: 'The same Learn page warns that after 12 months of unpaid storage/archive, OneDrive data might be deleted regardless of retention settings, retention policies, eDiscovery or holds.' | Source: https://learn.microsoft.com/sharepoint/retention-and-deletion
- [contradicted, blocker] Governance controls: eDiscovery hold / applicability: An eDiscovery hold prevents OneDrive deletion until it is removed, without an unpaid-archive exception. | Found: After 12 month of Unpaid storage/archive the OneDrive Data might be deleted regardless of Retention settings, retention policies, eDiscovery, and all holds. | Fix: Add the same qualification to the existing retention-and-hold bullet: 'The same Learn page warns that after 12 months of unpaid storage/archive, OneDrive data might be deleted regardless of retention settings, retention policies, eDiscovery or holds.' One shared addition resolves both retention findings. | Source: https://learn.microsoft.com/sharepoint/retention-and-deletion
- [contradicted, blocker] Open questions: consolidated notifications / absence: The recipients of consolidated notifications are not documented and remain an open question. | Found: Consolidated alerts – When six or more files are moved, collaborators receive a single, streamlined notification. | Fix: Remove the question 'Where do the consolidated notifications go: the original sharing recipients, the manager, or both?' Microsoft Support identifies collaborators as recipients when six or more files are moved. | Source: https://support.microsoft.com/office/simplified-file-transfer-for-departing-employees-125a47a6-2a93-42e8-88ac-241ca5c1b118
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Cost and licensing: Storage / behaviour: The cited retention page says all accounts without a valid OneDrive licence are automatically archived on their 93rd unlicensed day. | Found: All OneDrive accounts that don't have a valid OneDrive license are automatically archived on their 93rd unlicensed day. | Fix: Add to the Storage bullet: 'The linked unlicensed-account guidance says these changes do not apply to EDU, GCC or DoD customers and describes day 93 as archive or recycle bin depending on account and retention state.' Cite https://learn.microsoft.com/sharepoint/unlicensed-onedrive-accounts alongside the retention page. | Source: https://learn.microsoft.com/sharepoint/retention-and-deletion
-->
