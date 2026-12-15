---
title: "Whiteboard: migration of existing Azure-stored boards to OneDrive"
slug: "whiteboard-existing-azure-board-migration"
roadmapId: 117394
topic: "modern-work"
products: ["Whiteboard"]
summary: "Microsoft plans to move whiteboards still held in your tenant's Azure storage into OneDrive for Business. Board owners and compliance teams are affected; admins should take stock of Azure boards and know how to check and reverse a move."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "January CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "unknown"
  notes: "Microsoft publishes no licence or charge for the migration. The Microsoft 365 suite features service description describes Whiteboard, but the platform service description's plan tables do not list Whiteboard by plan. Migrated boards take up OneDrive storage."
audiences: ["m365-admin","compliance","service-owner"]
tags: ["whiteboard","onedrive","migration","powershell","retention","ediscovery"]
sources:
  - title: "Manage data for Microsoft Whiteboard"
    url: "https://learn.microsoft.com/microsoft-365/whiteboard/manage-data-organizations"
    kind: "learn"
  - title: "Manage access to Microsoft Whiteboard for your organization"
    url: "https://learn.microsoft.com/microsoft-365/whiteboard/manage-whiteboard-access-organizations"
    kind: "learn"
  - title: "WhiteboardAdmin Module"
    url: "https://learn.microsoft.com/powershell/module/whiteboardadmin/"
    kind: "learn"
  - title: "Get-WhiteboardMigrationMapping"
    url: "https://learn.microsoft.com/powershell/module/whiteboardadmin/get-whiteboardmigrationmapping"
    kind: "learn"
  - title: "Restore-Whiteboard"
    url: "https://learn.microsoft.com/powershell/module/whiteboardadmin/restore-whiteboard"
    kind: "learn"
  - title: "Set-SPOTenant"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    kind: "learn"
  - title: "Microsoft 365 suite features"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/office-365-suite-features"
    kind: "learn"
  - title: "Microsoft 365 and Office 365 platform service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/office-365-platform-service-description"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 117394"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=117394"
    kind: "roadmap"
  - title: "Inventory of whiteboards still stored in Azure (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/whiteboardadmin/get-whiteboardsfortenant"
    kind: "learn"
  - title: "Deleting a whiteboard held in Azure (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/whiteboardadmin/remove-whiteboard"
    kind: "learn"
videos: []
related: ["ediscovery","data-residency"]
controls:
  - governs: "Whether Whiteboard is enabled for the whole organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Search > Whiteboard settings > Turn Whiteboard on or off for your entire organization"
      docs: "https://learn.microsoft.com/microsoft-365/whiteboard/manage-whiteboard-access-organizations"
    api:
      kind: "powershell"
      call: "Set-SPOTenant -IsWBFluidEnabled $true"
      docs: "https://learn.microsoft.com/microsoft-365/whiteboard/manage-whiteboard-access-organizations"
    note: "Learn lists both settings as required for Whiteboard; neither is documented as controlling the migration. Set-SPOTenant needs a SharePoint Online administrator."
  - governs: "Inventory of whiteboards still stored in Azure"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Get-WhiteboardsForTenant -Geography Worldwide"
      docs: "https://learn.microsoft.com/powershell/module/whiteboardadmin/get-whiteboardsfortenant"
    note: "Run again with Europe and Australia. Data is pre-calculated about every two weeks. Global Administrator or SharePoint Administrator."
  - governs: "Which of a user's Azure boards have a migrated copy in OneDrive"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Get-WhiteboardMigrationMapping -UserId <Guid>"
      docs: "https://learn.microsoft.com/powershell/module/whiteboardadmin/get-whiteboardmigrationmapping"
    note: "Read-only report. Needs Microsoft Graph scopes including Files.Read.All and Sites.ReadWrite.All."
  - governs: "Reversing the migration of one board"
    scope: "other"
    ui: null
    api:
      kind: "powershell"
      call: "Restore-Whiteboard -WhiteboardId <Guid>"
      docs: "https://learn.microsoft.com/powershell/module/whiteboardadmin/restore-whiteboard"
    note: "Keeps the OneDrive copy. Possible for approximately 90 days after migration, while the original board is still available."
  - governs: "Deleting a whiteboard held in Azure"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Remove-Whiteboard -UserId <Guid> -WhiteboardId <Guid>"
      docs: "https://learn.microsoft.com/powershell/module/whiteboardadmin/remove-whiteboard"
    note: "If the user owns the board, the whole board is deleted; otherwise the user is removed from it."
  - governs: "Tenant-wide opt-out or scheduling of the Azure to OneDrive migration"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting or cmdlet that starts, pauses or opts out of the migration at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2025-01-17T00:00:53"
changes:
  - date: "2026-12-07"
    note: "First briefing for this item: covers the move of Azure-stored whiteboards to OneDrive, the WhiteboardAdmin cmdlets to inventory, check, restore and delete boards, and the missing opt-out."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 70 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 74 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-15"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 74
  confirmed: 72
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "0128f1e7e11af0ae0db20f8731a8e35e"
---

## What's changing

Microsoft is moving whiteboards that are still stored in your tenant's Azure storage into OneDrive for Business. The roadmap item states that the feature "will migrate boards that exist in your tenant's Azure storage to OneDrive for Business storage". It adds that more information will follow.

The [Manage data for Microsoft Whiteboard](https://learn.microsoft.com/microsoft-365/whiteboard/manage-data-organizations) page says OneDrive is the default storage for all new whiteboards. Boards originally created in Azure, and boards started on a Surface Hub or a Microsoft Teams Rooms device, are stored in Azure. The page says that "eventually, whiteboards stored in Azure need to be migrated to OneDrive or deleted", and that Surface Hub boards will be moved to OneDrive in the future. The WhiteboardAdmin PowerShell reference describes migrated boards as Fluid boards in the owner's OneDrive. It says [Get-WhiteboardMigrationMapping](https://learn.microsoft.com/powershell/module/whiteboardadmin/get-whiteboardmigrationmapping) looks for them in the user's OneDrive Whiteboards/Migration folder.

Microsoft has not stated whether the migration runs without admin action, whether it can be scheduled or how users are told. The roadmap item and Learn do not say. [Restore-Whiteboard](https://learn.microsoft.com/powershell/module/whiteboardadmin/restore-whiteboard) reverses a migration for one board. Its reference says the migrated OneDrive board is kept, and that restoration is possible for approximately 90 days after migration, while the original board is still available.

The roadmap item is **Rolling out**, for General Availability in the Worldwide (Standard Multi-Tenant) cloud on Desktop and Web. Its target was January CY2025.

## Why it matters

This move brings legacy boards under your OneDrive compliance controls. Learn says content in Azure does not support DLP, eDiscovery, retention policies and similar features. Once boards are .whiteboard files in OneDrive, the same page lists retention policies, quota, legal hold, DLP and basic eDiscovery as supported. Expect migrated boards to start appearing in OneDrive searches, holds and DLP matches. Expect them to count against each owner's OneDrive storage too.

Microsoft has not stated what happens if nobody acts, so plan on the basis that the move will reach existing boards. The decisions to take are which Azure boards to delete rather than carry over, and how you will check that each board arrived. The restore window is about 90 days, so a board whose migration needs reversing has to be found within that time.

## Risk assessment

**Data exposure**
- Migrated boards become files in the owner's OneDrive, which Learn says are indexed for keyword and file type search in basic eDiscovery. Content that was outside eDiscovery in Azure becomes discoverable. Covered by your existing OneDrive retention, legal hold and DLP policies.
- Boards in OneDrive are located wherever your OneDrive content resides, according to Learn. For Azure, the page says data might be stored in different locations depending on the country or region and on when Whiteboard switched storage. Check the OneDrive location before assuming the two match.
- Learn lists sensitivity labels among the data controls planned for future releases of Whiteboard, not among those supported today.

**Security & identity**
- Microsoft has not said whether people who shared an Azure board keep access after it moves. Learn notes that share links and permissions might not move when Whiteboard files are moved within OneDrive, but that statement covers moves within OneDrive, not this migration.
- The WhiteboardAdmin module can only be run by Global Administrator or SharePoint Administrator holders. Get-WhiteboardMigrationMapping also needs Microsoft Graph scopes that include Files.Read.All and Sites.ReadWrite.All.

**Autonomy & actions**
- No change: the feature moves stored content and takes no actions of its own on users' behalf.

**Change & support**
- Users may not find boards they used to open from Azure. Learn documents per-user mapping statuses ("Fully Mapped", "Migrated board not found", "Azure board not found") that help support staff trace a board.
- Boards started on Surface Hub or Teams Rooms devices are still stored in Azure according to Learn, so some boards may not move.

## Cost and licensing

Microsoft publishes no licence, meter or charge specific to this migration at the time of writing (December 2026). The [Microsoft 365 suite features](https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/office-365-suite-features) service description describes Whiteboard. The [platform service description](https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/office-365-platform-service-description)'s plan tables do not list Whiteboard by plan.

The indirect costs are:
- **OneDrive storage.** [Manage data for Microsoft Whiteboard](https://learn.microsoft.com/microsoft-365/whiteboard/manage-data-organizations) says an average whiteboard might be anywhere from 50 KB to 1 MB in size. It lists quota among the OneDrive controls that apply to whiteboards.
- **Admin time.** Taking stock of Azure boards, deleting the ones not worth keeping and checking migrations is done in the WhiteboardAdmin PowerShell module.

## Scope

- **Content in scope:** boards stored in the tenant's Azure storage, per the roadmap item. Learn says boards started on a Surface Hub or Teams Rooms device are also stored in Azure. It says Surface Hub boards will be moved to OneDrive in the future, without a date.
- **Users:** owners of boards still in Azure. Learn says users without OneDrive provisioned cannot create new whiteboards, but can still edit their previously created boards.
- **Prerequisites:** Learn says Whiteboard must be enabled in the Microsoft 365 admin center and `Set-SPOTenant -IsWBFluidEnabled` must be enabled.
- **Admin roles:** Global Administrator or SharePoint Administrator for the WhiteboardAdmin module. A SharePoint Online administrator runs `Set-SPOTenant`.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Platforms:** Desktop and Web.

## Governance guidance

### Before rollout
- Run `Get-WhiteboardsForTenant` for each of the `Europe`, `Australia` and `Worldwide` geographies to list the boards still held in Azure. The reference says this data is pre-calculated about every two weeks.
- Delete Azure boards that are not worth keeping with `Remove-Whiteboard`, as a Global Administrator or SharePoint Administrator. Learn says Azure boards eventually need to be migrated or deleted.
- Confirm that the Whiteboard toggle in the Microsoft 365 admin center and `Set-SPOTenant -IsWBFluidEnabled` are both on, because Learn lists both as required for Whiteboard.
- Tell records and eDiscovery owners that migrated boards become .whiteboard files in OneDrive, where Learn lists retention policies, legal hold, DLP and basic eDiscovery as supported.

### At rollout
- Run `Get-WhiteboardMigrationMapping -UserId` for board owners from the inventory, and follow up any board reported as "Migrated board not found".
- Tell board owners that migrated boards are in their OneDrive. The mapping cmdlet reads them from the Whiteboards/Migration folder.
- Use `Restore-Whiteboard` for any board whose migration needs reversing, within the approximately 90 days the reference gives.

### After rollout
- Re-run `Get-WhiteboardsForTenant` to see which boards remain in Azure, including Surface Hub and Teams Rooms boards.
- Watch Message center for Microsoft's further information on this item and on moving Surface Hub boards.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Whiteboard is enabled for the whole organisation</strong><br><small>Tenant</small><br><small class="controls__note">Learn lists both settings as required for Whiteboard; neither is documented as controlling the migration. Set-SPOTenant needs a SharePoint Online administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Search › Whiteboard settings › Turn Whiteboard on or off for your entire organization <a href="https://learn.microsoft.com/microsoft-365/whiteboard/manage-whiteboard-access-organizations" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -IsWBFluidEnabled $true</code> <a href="https://learn.microsoft.com/microsoft-365/whiteboard/manage-whiteboard-access-organizations" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Inventory of whiteboards still stored in Azure</strong><br><small>Tenant</small><br><small class="controls__note">Run again with Europe and Australia. Data is pre-calculated about every two weeks. Global Administrator or SharePoint Administrator.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Get-WhiteboardsForTenant -Geography Worldwide</code> <a href="https://learn.microsoft.com/powershell/module/whiteboardadmin/get-whiteboardsfortenant" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which of a user's Azure boards have a migrated copy in OneDrive</strong><br><small>User</small><br><small class="controls__note">Read-only report. Needs Microsoft Graph scopes including Files.Read.All and Sites.ReadWrite.All.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Get-WhiteboardMigrationMapping -UserId &lt;Guid&gt;</code> <a href="https://learn.microsoft.com/powershell/module/whiteboardadmin/get-whiteboardmigrationmapping" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Reversing the migration of one board</strong><br><small class="controls__note">Keeps the OneDrive copy. Possible for approximately 90 days after migration, while the original board is still available.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Restore-Whiteboard -WhiteboardId &lt;Guid&gt;</code> <a href="https://learn.microsoft.com/powershell/module/whiteboardadmin/restore-whiteboard" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Deleting a whiteboard held in Azure</strong><br><small>User</small><br><small class="controls__note">If the user owns the board, the whole board is deleted; otherwise the user is removed from it.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Remove-Whiteboard -UserId &lt;Guid&gt; -WhiteboardId &lt;Guid&gt;</code> <a href="https://learn.microsoft.com/powershell/module/whiteboardadmin/remove-whiteboard" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide opt-out or scheduling of the Azure to OneDrive migration</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting or cmdlet that starts, pauses or opts out of the migration at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Learn documents the inventory, mapping, restore and delete operations for Azure boards only as WhiteboardAdmin PowerShell cmdlets, with no admin centre page at the time of writing (December 2026). The module page says the module can only be run by users with the Global Administrator or SharePoint Administrator role, and that it is for Whiteboard content stored in Azure. `Get-WhiteboardMigrationMapping` also connects to Microsoft Graph with the scopes User.Read.All, Files.Read.All, Sites.Read.All and Sites.ReadWrite.All. Learn documents the Whiteboard on/off toggle and `IsWBFluidEnabled` as settings required for Whiteboard. It does not document either as a way to control the migration.

## Open questions

- Does the migration run without admin action, and can a tenant pause, schedule or opt out of it? Watch Message center and the Manage data for Microsoft Whiteboard page.
- Do people an Azure board was shared with keep access once it moves to the owner's OneDrive?
- What happens to Azure boards whose owner has no OneDrive provisioned, or whose account has been deleted?
- When are boards started on Surface Hub and Teams Rooms devices moved, and are they part of this migration?
- What happens to the original Azure board after the approximately 90-day restore window?

<!-- rationale
risk: Medium. Boards move from Azure storage, which Learn says does not support DLP, eDiscovery or retention policies, into OneDrive, where those controls apply; Learn documents a per-board restore cmdlet but no setting to pause or opt out of the move.
cost: Low. Microsoft publishes no licence or charge for the migration. The known costs are OneDrive storage quota (Learn puts an average board at 50 KB to 1 MB) and admin time with the WhiteboardAdmin PowerShell module.
impact: Medium. Owners of boards still held in Azure are affected, along with the compliance and records teams who start to see those boards as OneDrive files. Boards already created in OneDrive are not part of this move.
-->

<!-- verifier-findings (2026-12-15, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[4].ui; Governance controls table / absence: No UI is documented for deleting a whiteboard held in Azure. | Found: To delete a whiteboard, do the following steps: 1. Select the More (...) button for the whiteboard you want to delete. 2. Select Delete. | Fix: Replace controls[4].ui with surface 'Microsoft Whiteboard', path 'whiteboard > More (...) > Delete', docs 'https://learn.microsoft.com/microsoft-365/whiteboard/gdpr-requests', and render that existing row consistently. This is the documented in-app deletion route, not a tenant administrator's route to another user's boards; retain the existing PowerShell call for administrative deletion. | Source: https://learn.microsoft.com/microsoft-365/whiteboard/gdpr-requests
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature takes no actions of its own on users' behalf. | Found: Searched: "Whiteboard" "migration" "autonomous"; Whiteboard Azure OneDrive migration shared permissions notification autonomous actions. Read roadmap, Manage data, Manage sharing, migration mapping and Restore-Whiteboard; none states this blanket assurance. | Fix: Replace the Autonomy & actions bullet with 'The roadmap describes a move of stored boards from Azure to OneDrive for Business.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model / licensing: The licensing model is unknown. | Found: Whiteboard collaboration is supported only in a Microsoft 365 commercial environment and requires Microsoft 365 with cloud-based Microsoft Entra ID. | Fix: Set licensing.model to 'included' and begin its notes with 'Whiteboard collaboration requires Microsoft 365 with cloud-based Microsoft Entra ID.' Cite https://learn.microsoft.com/surface-hub/whiteboard-collaboration. Keep the narrower statement that migration-specific licensing is not published. | Source: https://learn.microsoft.com/surface-hub/whiteboard-collaboration
- [supported, minor] What's changing; Risk assessment: Change & support; Scope; Governance guidance / behaviour: Manage data says boards started on a Surface Hub are stored in Azure. | Found: The only exception is whiteboards started from a Surface Hub will be stored in Azure, though they'll be moved to OneDrive in the future. | Fix: After the attributed Surface Hub storage statement, add: 'Microsoft's Manage sharing page instead describes boards created on a Surface Hub running Windows 10 Team edition as local until a user signs in to save and share them to OneDrive for Business; the pages disagree.' Cite https://learn.microsoft.com/microsoft-365/whiteboard/manage-sharing-organizations. | Source: https://learn.microsoft.com/microsoft-365/whiteboard/manage-data-organizations
- [supported, minor] What's changing; Risk assessment: Change & support; Scope; Governance guidance / behaviour: Manage data says boards started on Teams Rooms devices are stored in Azure. | Found: Whiteboards that were originally created in Azure, and whiteboards that were initiated on a Surface Hub or a Microsoft Teams Rooms device, are stored in Azure. | Fix: After the attributed Teams Rooms storage statement, add: 'Microsoft's Manage sharing page instead describes Teams Rooms boards as temporary local content, saved to a non-Teams-Rooms in-tenant participant's OneDrive for Business when that participant joins the meeting; the pages disagree.' Cite https://learn.microsoft.com/microsoft-365/whiteboard/manage-sharing-organizations. | Source: https://learn.microsoft.com/microsoft-365/whiteboard/manage-data-organizations
-->
