---
title: "Microsoft 365 Backup: restore individual SharePoint and OneDrive files and folders"
slug: "m365-perform-granular-file-level-restore-using-m365-backup"
roadmapId: 464991
topic: "modern-work"
products: ["Microsoft 365"]
summary: "Backup admins can browse and search recent restore points of a protected SharePoint site or OneDrive account and restore chosen files and folders, in place or to a new folder. Optional: decide who holds the restore roles."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "April CY2026"
previewDate: "March CY2026"
risk: "medium"
cost: "variable"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "consumption"
  notes: "Microsoft 365 Backup is a pay-as-you-go consumption-based service billed through an Azure subscription, with a list price of $0.15/GiB/month of protected content. The pricing page lists no separate charge for granular restores."
audiences: ["m365-admin","service-owner","security","finops"]
tags: ["m365-backup","backup-and-recovery","restore","sharepoint","onedrive","pay-as-you-go","microsoft-graph","auditing"]
sources:
  - title: "Restore data in Microsoft 365 Backup"
    url: "https://learn.microsoft.com/microsoft-365/backup/backup-restore-data"
    kind: "learn"
  - title: "Pricing model for Microsoft 365 Backup"
    url: "https://learn.microsoft.com/microsoft-365/backup/backup-pricing"
    kind: "learn"
  - title: "Set up Microsoft 365 Backup"
    url: "https://learn.microsoft.com/microsoft-365/backup/backup-setup"
    kind: "learn"
  - title: "Privacy, security, and compliance in Microsoft 365 Backup"
    url: "https://learn.microsoft.com/microsoft-365/backup/backup-privacy-security"
    kind: "learn"
  - title: "sharePointRestoreSession resource type"
    url: "https://learn.microsoft.com/graph/api/resources/sharepointrestoresession?view=graph-rest-beta"
    kind: "docs"
  - title: "Microsoft 365 Roadmap: Perform granular file-level restore using Microsoft 365 Backup"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=464991"
    kind: "roadmap"
  - title: "Who can browse and restore protected SharePoint and OneDrive content (Microsoft 365 Backup Administrator role) (Microsoft Entra admin center)"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    kind: "learn"
  - title: "Which SharePoint files and folders are restored, from which restore point, and where (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/backuprestoreroot-post-sharepointrestoresessions?view=graph-rest-beta"
    kind: "learn"
  - title: "Viewing, filtering and exporting Microsoft 365 Backup activity logs, including restore tasks (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/backuprestoreroot-list-activitylogs?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["backup-and-recovery","m365-dedicated-backup-administrator-role-for-m365-backup","m365-backup-activity-logs","m365-long-term-retention-period-for-m365-backup","m365-create-full-workload-backup-policies-for-m365-backup"]
controls:
  - governs: "Who can browse and restore protected SharePoint and OneDrive content (Microsoft 365 Backup Administrator role)"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Identity > Roles & admins > role > Add assignments"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    api:
      kind: "graph"
      call: "POST /v1.0/roleManagement/directory/roleAssignments"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    note: "Needs at least Privileged Role Administrator. Global Administrator and SharePoint Administrator can also manage OneDrive and SharePoint backups."
  - governs: "Which SharePoint files and folders are restored, from which restore point, and where"
    scope: "site"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft 365 Backup > SharePoint > Restore > Restore specific files or folders"
      docs: "https://learn.microsoft.com/microsoft-365/backup/backup-restore-data"
    api:
      kind: "graph"
      call: "POST /beta/solutions/backupRestore/sharePointRestoreSessions"
      docs: "https://learn.microsoft.com/graph/api/backuprestoreroot-post-sharepointrestoresessions?view=graph-rest-beta"
    note: "The request body sets granularSiteRestoreArtifacts and the @microsoft.graph.conflictBehavior annotation (fail, replace or rename). Beta API. OneDrive has the same flow from its own section."
  - governs: "Viewing, filtering and exporting Microsoft 365 Backup activity logs, including restore tasks"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft 365 Backup > Reports > Recent activities > View more"
      docs: "https://learn.microsoft.com/microsoft-365/backup/backup-privacy-security"
    api:
      kind: "graph"
      call: "GET https://graph.microsoft.com/beta/solutions/backupRestore/activityLogs"
      docs: "https://learn.microsoft.com/graph/api/backuprestoreroot-list-activitylogs?view=graph-rest-beta"
    note: "Retained for 365 days. Read-only operations such as listing restore points are not included."
confidence: "high"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-03-25T23:15:06"
changes:
  - date: "2026-12-11"
    note: "New briefing: file and folder restore in Microsoft 365 Backup, with the 14-day limit, permission behaviour on restore, roles, pricing and the Graph restore session API."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 75 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-11"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 75
  confirmed: 70
  unconfirmed: 1
  contradicted: 4
  attempts: 1
  hash: "d85124549e3b6f716cadee7871919205"
---

## What's changing

Microsoft 365 Backup can now restore selected files and folders from a protected SharePoint site or OneDrive account, rather than only the whole site or account. Microsoft Learn states that granular restore is generally available for SharePoint sites and OneDrive accounts, and that Microsoft 365 Backup admins can browse and search restore points within the most recent 14 days to recover specific files and folders.

In the Microsoft 365 admin center, the admin opens the Microsoft 365 Backup page, selects **Restore** in the SharePoint or OneDrive section and chooses **Restore specific files or folders**. They pick a protected site or account, a date in the last 14 days, the document library, and then browse the folder tree or use the search bar, which appears only at the root of the document library. For OneDrive, files and folders can be selected from one folder at a time. The admin then chooses **Create a new folder and restore to it** (a folder named 'Restored Items - YYYY-MM-DD HH:MM', in UTC, at the root of the library) or **Restore to the original location**. In place, permissions are inherited from the destination folder and item-level permissions are not restored; where an item with the same name exists, the admin chooses how to handle it.

File and folder restore points are roughly daily within the 14-day window, and older recovery points support full site or account restore only. Configuring a longer recovery window does not extend granular restore. The roadmap item also describes filters to narrow results; the Learn restore steps describe browsing and the search bar.

The roadmap record lists the item as Launched, with a preview date of March CY2026 and a target of April CY2026, and release phases of General Availability and Preview, for the Worldwide (Standard Multi-Tenant) cloud on the web.

## Why it matters

Recovering one deleted or encrypted folder no longer means rolling back a whole site, which overwrites everyone's later edits. That makes Microsoft 365 Backup usable for everyday recovery requests, so expect the backup roles to be used more often and by more people, and plan who holds them. Nothing reaches users on its own: the option works only on sites and accounts an admin has put under a backup policy, and only when an admin with a backup role starts a restore.

The flow gives a backup admin a view of file and folder names in any protected site or OneDrive and the ability to write restored copies back into it. An in-place restore does not bring back item-level permissions, so a file that was shared narrowly can come back with the wider permissions of its folder. Make restore-to-new-folder the default practice unless the requester confirms the original location.

## Risk assessment

**Data exposure**
- An in-place restore inherits permissions from the destination folder and does not restore item-level permissions, so a restored file can become visible to everyone with access to that folder. Restoring to a new folder puts the content in a new folder at the root of the same document library.
- Restoring data reverts its sensitivity labels to their state at the restore point, so a label applied since then is lost on the restored copy.
- Backup admins can browse and search file and folder names in any protected site or OneDrive account. Role assignment in Microsoft Entra ID is the control (first row of the table).

**Security & identity**
- Learn names the role required for this feature differently on two pages: the restore page says users must be assigned the SharePoint Backup Admin role, while the setup page lists Global Administrator, SharePoint Administrator and Microsoft 365 Backup Administrator as able to manage OneDrive and SharePoint backups.
- The Graph restore API accepts the BackupRestore-Restore.ReadWrite.All application permission, so an app granted it can create restore sessions through Graph; review such grants as you would the admin roles.

**Autonomy & actions**
- No automatic action: every restore is started by an admin. Through Graph, a granular session defaults to `fail` on a name conflict; `replace` overwrites the existing item.

**Change & support**
- Restores are limited to the last 14 days, and granular restore does not support IRM-enabled document libraries or locked SharePoint sites. Microsoft asks that restores for testing be limited to no more than twice a month per protection unit.

## Cost and licensing

Granular restore is part of Microsoft 365 Backup, which the [pricing page](https://learn.microsoft.com/microsoft-365/backup/backup-pricing) describes as a pay-as-you-go consumption-based service with a list price of $0.15/GiB/month of protected content. The charge is based on the size of protected sites, OneDrive accounts and mailboxes plus deleted and versioned data held for recovery, and Azure is used as the payment processor. The [setup page](https://learn.microsoft.com/microsoft-365/backup/backup-setup) requires a valid Azure subscription for pay-as-you-go billing.

The pricing page states that restore point frequency does not materially affect cost, and it lists no separate charge for restores, granular or full. Content restored into a site adds to that site's live size, which is what the pricing page counts for protected sites, so large restores to a new folder can raise the bill while both copies exist.

## Scope

- **Content:** SharePoint sites and OneDrive accounts protected by a Microsoft 365 Backup policy; restore points within the most recent 14 days. Not IRM-enabled document libraries or locked SharePoint sites. Exchange has its own selected-content restore, outside this item.
- **Roles:** see Security & identity above; the restore page names the SharePoint Backup Admin role, the setup page names Global Administrator, SharePoint Administrator and Microsoft 365 Backup Administrator.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant). The setup page says Microsoft 365 Backup is now available to GCC customers; the Graph create-restore-session reference lists the global service only.
- **Platform:** web (Microsoft 365 admin center); the Graph API is in `/beta`.
- **Prerequisites:** Microsoft 365 Backup set up with pay-as-you-go billing and a backup policy covering the site or account.

## Governance guidance

### Before rollout
- Review who holds Global Administrator, SharePoint Administrator and Microsoft 365 Backup Administrator in the Microsoft Entra admin center, since each can browse and restore protected OneDrive and SharePoint content.
- Agree a restore procedure that defaults to **Create a new folder and restore to it**, and records the requester's approval before any **Restore to the original location**.

### At rollout
- Tell help-desk staff that file and folder restore covers only the last 14 days and that older points need a full site or account restore.
- Warn site owners that restored files take the destination folder's permissions and the labels they had at the restore point.

### After rollout
- Review restore task creation and completion in the Microsoft 365 Backup activity logs, filtered by service and performed by.
- Remove restored copies in 'Restored Items' folders once the requester has recovered what they need, since they add to the protected site's size.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can browse and restore protected SharePoint and OneDrive content (Microsoft 365 Backup Administrator role)</strong><br><small>Tenant</small><br><small class="controls__note">Needs at least Privileged Role Administrator. Global Administrator and SharePoint Administrator can also manage OneDrive and SharePoint backups.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Identity › Roles &amp; admins › role › Add assignments <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/roleManagement/directory/roleAssignments</code> <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which SharePoint files and folders are restored, from which restore point, and where</strong><br><small>Site</small><br><small class="controls__note">The request body sets granularSiteRestoreArtifacts and the @microsoft.graph.conflictBehavior annotation (fail, replace or rename). Beta API. OneDrive has the same flow from its own section.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft 365 Backup › SharePoint › Restore › Restore specific files or folders <a href="https://learn.microsoft.com/microsoft-365/backup/backup-restore-data" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/solutions/backupRestore/sharePointRestoreSessions</code> <a href="https://learn.microsoft.com/graph/api/backuprestoreroot-post-sharepointrestoresessions?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Viewing, filtering and exporting Microsoft 365 Backup activity logs, including restore tasks</strong><br><small>Tenant</small><br><small class="controls__note">Retained for 365 days. Read-only operations such as listing restore points are not included.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft 365 Backup › Reports › Recent activities › View more <a href="https://learn.microsoft.com/microsoft-365/backup/backup-privacy-security" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>GET https://graph.microsoft.com/beta/solutions/backupRestore/activityLogs</code> <a href="https://learn.microsoft.com/graph/api/backuprestoreroot-list-activitylogs?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no switch that turns granular restore off while leaving full restore available; the restore options are governed by who holds a backup role. The Entra role assignment needs at least Privileged Role Administrator. Activity logs are retained for 365 days and record restore task creation and completion, but not read-only operations such as viewing policies or listing restore points. Microsoft Purview Audit records Backup activities such as restore ([audit search](https://learn.microsoft.com/purview/audit-search)). Microsoft 365 Backup email notifications can include restores as routine events, which recipients must opt in to.

## Open questions

- Which role does granular restore actually require: the SharePoint Backup Admin role named on the restore page, or the roles in the setup page's table? Watch the Learn restore page.
- Will the filters the roadmap item describes appear in the admin centre restore steps, and what will they filter on?
- Is granular restore available in GCC, given that the setup page lists Backup for GCC but the roadmap record lists Worldwide only?
- When will the OneDrive and SharePoint granular restore Graph operations move from `/beta` to v1.0?

<!-- rationale
risk: Medium. Backup admins can browse files in any protected site or OneDrive, and an in-place restore can overwrite current files and does not bring back item-level permissions. Role assignment governs who can do this.
cost: Variable. Granular restore works only on content protected by Microsoft 365 Backup, which is billed pay-as-you-go at a list price of $0.15/GiB/month of protected content. Microsoft publishes no separate charge for restores.
impact: Low. Only administrators holding a backup role use the restore flow; end users notice only when files are restored into their site or OneDrive.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters; Risk assessment: Autonomy & actions; rationale: impact / consistency: Every restore requires an administrator holding a backup role to start it, despite the page also documenting application access. | Found: only when an admin with a backup role starts a restore; No automatic action: every restore is started by an admin; an app granted it can create restore sessions through Graph | Fix: Replace the administrator-only assertions in Why it matters and Autonomy & actions with 'The admin-center restore flow is initiated by a backup administrator; Graph also supports application permissions for creating restore sessions.' In the impact rationale, change 'Only administrators holding a backup role use the restore flow' to 'The admin-center restore flow is used by backup administrators'. The application permission is documented at https://learn.microsoft.com/graph/api/backuprestoreroot-post-sharepointrestoresessions?view=graph-rest-beta.
- [contradicted, blocker] Open questions: final question; Scope / absence: SharePoint granular restore operations are still waiting to move from beta to Microsoft Graph v1.0. | Found: Example 2: Create an in-place granular restore session POST https://graph.microsoft.com/v1.0/solutions/backupRestore/sharePointRestoreSessions | Fix: Remove the final Open questions bullet. Replace the API clause in Scope with 'Granular restore is documented in Microsoft Graph v1.0 as well as beta.' Cite https://learn.microsoft.com/graph/api/backuprestoreroot-post-sharepointrestoresessions?view=graph-rest-1.0 and the OneDrive v1.0 reference identified in the corresponding finding. The existing beta call remains valid as a beta call. | Source: https://learn.microsoft.com/graph/api/backuprestoreroot-post-sharepointrestoresessions?view=graph-rest-1.0
- [contradicted, blocker] Governance controls: final sentence / role: Recipients themselves must opt in to receive routine restore-event notifications. | Found: Global admins and Microsoft 365 Backup admins can turn on this feature and update the notification list at any time. (Optional) Select the checkbox to also receive routine event notifications. | Fix: Replace the final sentence with 'Microsoft 365 Backup administrators can opt the Backup Notification List into routine events, including initiating or completing restores.' The opt-in is an administrative notification setting, not a requirement for each recipient to subscribe; see https://learn.microsoft.com/microsoft-365/backup/backup-setup#enable-email-notifications. | Source: https://learn.microsoft.com/microsoft-365/backup/backup-setup
- [unsupported, major] Why it matters: opening sentence; What's changing: opening sentence / behaviour: Before this enhancement, recovering one folder meant rolling back the whole original site and overwriting everyone's later edits. | Found: Searched: Microsoft 365 Backup granular restore previously entire site account restore files folders before; opened backup-restore-data and read backup-overview search excerpts. No historical requirement to overwrite the original site was stated. | Fix: Replace the opening sentence of Why it matters with 'Granular restore recovers selected files and folders without restoring the whole site.' In What's changing, remove 'rather than only the whole site or account'. The current restore page supports the narrower present-tense comparison and also documents full restores to a new URL.
- [contradicted, blocker] Open questions: final question; Scope / absence: OneDrive granular restore operations are still waiting to move from beta to Microsoft Graph v1.0. | Found: Example 2: Create an in-place granular restore session POST https://graph.microsoft.com/v1.0/solutions/backupRestore/oneDriveForBusinessRestoreSessions | Fix: Remove the final Open questions bullet as specified in the SharePoint finding. Cite https://learn.microsoft.com/graph/api/backuprestoreroot-post-onedriveforbusinessrestoresessions?view=graph-rest-1.0 alongside the SharePoint v1.0 reference for the replacement Scope sentence: 'Granular restore is documented in Microsoft Graph v1.0 as well as beta.' | Source: https://learn.microsoft.com/graph/api/backuprestoreroot-post-onedriveforbusinessrestoresessions?view=graph-rest-1.0
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].api; Governance controls table / command: POST /v1.0/roleManagement/directory/roleAssignments assigns the directory role. | Found: POST https://graph.microsoft.com/v1.0/roleManagement/directory/roleAssignments | Fix: Keep the call. Add to controls[0].note and the rendered note: 'The request body sets roleDefinitionId to the role definition, principalId to the assignee, and directoryScopeId to / for tenant scope.' The cited page documents all three properties. | Source: https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal
-->
