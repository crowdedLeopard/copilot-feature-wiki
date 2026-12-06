---
title: "Microsoft Loop: departed-user handoff for personal containers holding Copilot Pages, Copilot Notebooks and My workspace"
slug: "m365-app-microsoft-loop-departed-user-content-workflows-for-user-owned-loop-workspaces"
roadmapId: 421612
topic: "modern-work"
products: ["Microsoft 365 app"]
summary: "A departed user's Copilot Pages, Copilot Notebooks and Loop My workspace follow the OneDrive deletion schedule, but nobody is given access or told. Admins must add a custodian manually or reassign the container."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "April CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "prepare"
licensing:
  model: "unknown"
  notes: "Microsoft's workflow page lists the SharePoint Embedded administrator role and SharePoint admin center access as prerequisites and names no licence. The content it handles needs a OneDrive licence (Copilot Pages) and a Microsoft Copilot or Copilot Chat licence (Copilot Notebooks)."
audiences: ["m365-admin","compliance","service-owner"]
tags: ["microsoft-loop","copilot-pages","copilot-notebooks","onedrive","data-lifecycle-management","sharepoint-embedded"]
sources:
  - title: "Grant access to Copilot Pages, Copilot Notebooks, and Loop containers"
    url: "https://learn.microsoft.com/microsoft-365/loop/grant-access"
    kind: "learn"
  - title: "Overview of Loop storage"
    url: "https://learn.microsoft.com/microsoft-365/loop/loop-storage"
    kind: "learn"
  - title: "Overview of Copilot Pages and Copilot Notebooks storage"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-storage"
    kind: "learn"
  - title: "Summary of governance, lifecycle, and compliance capabilities for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-compliance-summary"
    kind: "learn"
  - title: "Requirements for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements"
    kind: "learn"
  - title: "OneDrive retention and deletion"
    url: "https://learn.microsoft.com/sharepoint/retention-and-deletion"
    kind: "learn"
  - title: "Manage containers with PowerShell"
    url: "https://learn.microsoft.com/sharepoint/dev/embedded/admin/manage-containers-powershell"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 421612"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=421612"
    kind: "roadmap"
  - title: "How long a deleted user's OneDrive and user-owned Loop container stay before deletion (SharePoint admin center)"
    url: "https://learn.microsoft.com/sharepoint/set-retention"
    kind: "learn"
  - title: "Custodian access to a departed user's personal container (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/add-spocontaineruser"
    kind: "learn"
  - title: "Permanent reassignment of a user-owned container to a new principal owner (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spocontainer"
    kind: "learn"
  - title: "Recovery of a deleted container during the 93-day recycle bin period (SharePoint admin center)"
    url: "https://learn.microsoft.com/sharepoint/dev/embedded/concepts/admin-exp/consuming-tenant-admin/ctaux"
    kind: "learn"
  - title: "Recovery of a deleted container during the 93-day recycle bin period (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/restore-spodeletedcontainer"
    kind: "learn"
videos: []
related: ["copilot-notebooks"]
controls:
  - governs: "How long a deleted user's OneDrive and user-owned Loop container stay before deletion"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "Settings > Retention > Days to retain files a deleted user's OneDrive"
      docs: "https://learn.microsoft.com/sharepoint/set-retention"
    api:
      kind: "powershell"
      call: "Set-SPOTenant -OrphanedPersonalSitesRetentionPeriod <int32>"
      docs: "https://learn.microsoft.com/sharepoint/retention-and-deletion"
    note: "Accepts 30 through 3650 days; default 30. Microsoft states one control governs both OneDrive and user-owned containers."
  - governs: "Custodian access to a departed user's personal container"
    scope: "other"
    ui:
      surface: "SharePoint admin center"
      path: "SharePoint Embedded > Active containers > container > Membership > Add owner"
      docs: "https://learn.microsoft.com/microsoft-365/loop/grant-access"
    api:
      kind: "powershell"
      call: "Add-SPOContainerUser -ContainerId <ContainerId> -LoginName <UserPrincipalName> -Role Owner"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/add-spocontaineruser"
    note: "SharePoint Embedded Administrator role. Filter Active containers by Application name: Loop to find the container."
  - governs: "Automatic manager access and notification when a container's owner leaves"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft states user-owned containers have no automatic delegation or notification; the OneDrive access delegation setting does not cover them."
  - governs: "Permanent reassignment of a user-owned container to a new principal owner"
    scope: "other"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOContainer -Identity <ContainerId> -CurrentPrincipalOwner <current owner> -NewPrincipalOwner <new owner>"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spocontainer"
    note: "User-owned containers only; resets the deletion schedule to the new owner. SharePoint Embedded Administrator role."
  - governs: "Recovery of a deleted container during the 93-day recycle bin period"
    scope: "other"
    ui:
      surface: "SharePoint admin center"
      path: "SharePoint Embedded > Deleted containers > container > Restore"
      docs: "https://learn.microsoft.com/sharepoint/dev/embedded/concepts/admin-exp/consuming-tenant-admin/ctaux"
    api:
      kind: "powershell"
      call: "Restore-SPODeletedContainer -Identity <ContainerId>"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/restore-spodeletedcontainer"
    note: "Admin centre: SharePoint Embedded Administrator or Global Administrator. Cmdlet: at least a SharePoint Online Administrator."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-07-06T23:00:50"
changes:
  - date: "2026-12-06"
    note: "New briefing: departed-user handoff for user-owned Loop containers, with retention, custodian, transfer and restore controls."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 68 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 68
  confirmed: 63
  unconfirmed: 1
  contradicted: 4
  attempts: 1
  hash: "578b351373482440e6941271549c371b"
---

## What's changing

Microsoft documents how to handle the personal (user-owned) Loop container of someone who leaves the organisation. Each user has one SharePoint Embedded container (Microsoft's file storage used by apps rather than sites) that holds their Copilot Pages, Copilot Notebooks and Loop My workspace content. When the user leaves, that container follows the same OneDrive deletion lifecycle: after the account is deleted it stays active for the configurable retention period, moves to the recycle bin, and is then permanently deleted.

The handoff is not automatic. OneDrive automatically delegates access to the user's manager and emails them; a user-owned container has no automatic delegation or notification, so an IT admin must add a custodian as an owner in the SharePoint admin center and send them the container link. The custodian then copies what needs keeping before deletion. Alternatively, an admin can permanently reassign the whole container to another user with PowerShell, which OneDrive does not support.

The roadmap item describes notifying and giving temporary access to other employees or administrators before deletion policies take effect. Microsoft Learn describes that access and notification as manual admin steps, not something the service does on its own. The item is **Launched** (General Availability) on the web, with a target of April CY2026, for Worldwide (Standard Multi-Tenant).

## Why it matters

Copilot Pages and Copilot Notebooks are where users keep AI-generated work, and that content sits on the same deletion clock as OneDrive but without OneDrive's safety net of automatic manager access and reminder emails. An offboarding process built around OneDrive will miss it: Microsoft warns that if nobody is granted access and notified before the retention period ends, the content is permanently deleted, and links to the container stop working.

If nobody acts, nothing is handed over. Expect the gap to surface weeks after a departure, when a colleague finds a shared page or notebook link broken. The fix is procedural: add the container step to the offboarding checklist, or script it, and agree who acts as custodian.

## Risk assessment

**Data exposure**
- Adding a custodian as an owner grants access to all content in the container, which Microsoft describes as private by default. Choose custodians deliberately and remove the extra owners once copying is done; Microsoft notes access can be revoked by removing them.
- Copilot Notebook chat conversations are not stored in the container and cannot be preserved or copied, so they are lost whatever the custodian does.

**Security & identity**
- Container owner changes and principal owner transfer need the SharePoint Embedded Administrator role (Global Administrator can also manage containers in the admin centre). Decide who holds that role before departures start depending on it.

**Autonomy & actions**
- Deletion runs on its own once the account is deleted, and Microsoft states the container gets no automatic delegation or notification first. The grant-access page describes keeping content by a custodian copying it, by a principal owner transfer, or by restoring the deleted container during the recycle bin period.

**Change & support**
- Content must be copied, not moved, and there is no bulk workflow for a Copilot Notebook: the custodian rebuilds it by hand, re-adding references, sharing and custom instructions. Expect help-desk requests from managers handed this task.
- Links to the original container stop working after deletion, so pages shared from a departed user's container break for everyone.

## Cost and licensing

**Licence.** Microsoft's grant-access page lists the SharePoint Embedded administrator role and access to the SharePoint admin center as its prerequisites and names no licence for the workflow. The content involved carries its own requirements: Copilot Pages need a OneDrive licence and an active OneDrive site, and Copilot Notebooks need a Microsoft Copilot or Copilot Chat licence (Copilot Pages and Copilot Notebooks requirements page).

**Meter.** None is documented for this workflow at the time of writing (December 2026).

**Indirect costs.** The container's storage counts against the organisation's SharePoint quota, so a longer retention period keeps departed users' content on that quota for longer. The main cost is admin time for one manual step per departure, or the effort to automate it with PowerShell and Power Automate as Microsoft suggests for large organisations.

## Scope

- **Content covered:** each user's single user-owned container holding Copilot Pages, Copilot Notebooks and Loop My workspace. It appears in admin tools under **Application name: Loop**, named "Pages" or "My workspace" depending on which app the user opened first.
- **Not covered:** shared Loop workspaces (tenant-owned or group-owned) follow their own rules; files referenced from a notebook stay in their original location and are not deleted with the container.
- **Roles:** SharePoint Embedded Administrator for the container steps; the restore cmdlet's reference says at least a SharePoint Online Administrator.
- **Clouds:** the roadmap item lists Worldwide (Standard Multi-Tenant).
- **Platform:** web, per the roadmap item.
- **Trigger:** the retention period starts when the user account is deleted.

## Governance guidance

### Before rollout
- Check the tenant's retention value in SharePoint admin center > Settings > Retention, knowing it sets how long departed users' Copilot Pages and Copilot Notebooks survive as well as their OneDrive.
- Assign the SharePoint Embedded Administrator role to the people who run offboarding, so they can add custodians and transfer containers.
- Add a container step to the offboarding checklist: find the user's container under SharePoint Embedded > Active containers and add a custodian as owner.
- Decide per role whether a departure gets a custodian copy or a full principal owner transfer with Set-SPOContainer.

### At rollout
- Script the custodian grant with Add-SPOContainerUser and send the Container Redirect URL with Microsoft's departure template, if departures are frequent enough to justify automation.
- Brief managers that chat conversations in Copilot Notebooks cannot be kept and that notebooks must be rebuilt by hand.

### After rollout
- Remove custodian owners from containers once copying is finished, using the Membership tab or Remove-SPOContainerUser.
- Review SharePoint Embedded > Deleted containers for departed users' containers that still need recovery, and restore them before the 93-day purge.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>How long a deleted user's OneDrive and user-owned Loop container stay before deletion</strong><br><small>Tenant</small><br><small class="controls__note">Accepts 30 through 3650 days; default 30. Microsoft states one control governs both OneDrive and user-owned containers.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Settings › Retention › Days to retain files a deleted user's OneDrive <a href="https://learn.microsoft.com/sharepoint/set-retention" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -OrphanedPersonalSitesRetentionPeriod &lt;int32&gt;</code> <a href="https://learn.microsoft.com/sharepoint/retention-and-deletion" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Custodian access to a departed user's personal container</strong><br><small class="controls__note">SharePoint Embedded Administrator role. Filter Active containers by Application name: Loop to find the container.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>SharePoint Embedded › Active containers › container › Membership › Add owner <a href="https://learn.microsoft.com/microsoft-365/loop/grant-access" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-SPOContainerUser -ContainerId &lt;ContainerId&gt; -LoginName &lt;UserPrincipalName&gt; -Role Owner</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/add-spocontaineruser" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Automatic manager access and notification when a container's owner leaves</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft states user-owned containers have no automatic delegation or notification; the OneDrive access delegation setting does not cover them.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Permanent reassignment of a user-owned container to a new principal owner</strong><br><small class="controls__note">User-owned containers only; resets the deletion schedule to the new owner. SharePoint Embedded Administrator role.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOContainer -Identity &lt;ContainerId&gt; -CurrentPrincipalOwner &lt;current owner&gt; -NewPrincipalOwner &lt;new owner&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spocontainer" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Recovery of a deleted container during the 93-day recycle bin period</strong><br><small class="controls__note">Admin centre: SharePoint Embedded Administrator or Global Administrator. Cmdlet: at least a SharePoint Online Administrator.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>SharePoint Embedded › Deleted containers › container › Restore <a href="https://learn.microsoft.com/sharepoint/dev/embedded/concepts/admin-exp/consuming-tenant-admin/ctaux" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Restore-SPODeletedContainer -Identity &lt;ContainerId&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/restore-spodeletedcontainer" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The OneDrive **Enable access delegation** setting and secondary owner do not reach these containers: Microsoft states a user-owned container has no automatic delegation or notification, which is why the table shows that row as Not yet documented on both sides. Adding an owner does not change the principal owner, so the container stays on the departed user's deletion schedule; a principal owner transfer, supported only for user-owned containers, resets the schedule to the new owner's account. Microsoft's Copilot Pages compliance summary also lists exporting with Purview or the Graph API, or adding the container to a retention policy, as ways to preserve content before departure; deleted containers are purged after 93 days unless a retention policy changes the outcome.

## Open questions

- Will Microsoft add automatic manager access and notification for user-owned containers, as the roadmap description implies and OneDrive already does? Watch the grant-access page on Microsoft Learn and Message center.
- Which Purview retention policy location covers a user-owned Loop container, and does a policy on a user's OneDrive extend to it? Check the Copilot Pages and Copilot Notebooks compliance summary.
- Which audit events record a custodian being added to, or a principal owner transfer on, a user-owned container? Check Microsoft Purview Audit documentation.
- Does a principal owner transfer change who is charged against which quota or licence for the transferred content? Watch the grant-access page.

<!-- rationale
risk: Medium. Left alone, a departed user's personal container is permanently deleted at the end of the OneDrive retention period with no automatic manager access or notification, so work kept only there is lost.
cost: Low. The cost shown is admin time for a manual offboarding step, and retained containers count against the organisation's SharePoint storage quota. No licence for the workflow itself is published.
impact: Low. SharePoint Embedded administrators and the custodians they nominate (typically a departed user's manager) are the people who notice.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Data exposure: 'lost whatever the custodian does' / behaviour: Notebook chat conversations are inevitably lost regardless of what the custodian does. | Found: Searched: 'Copilot Notebook chat conversations departed user principal owner transfer preserved retention'. Read grant-access and Purview retention-policies-copilot excerpts; inability to copy through this workflow does not establish inevitable loss under every preservation mechanism. | Fix: Remove 'so they are lost whatever the custodian does'. Use 'Copilot Notebook chat conversations are not stored in the container and cannot be preserved or copied through this custodian workflow.' In the manager guidance, replace 'cannot be kept' with 'cannot be copied through this workflow'.
- [contradicted, blocker] front matter: licensing.notes; Cost and licensing: Licence / licensing: Copilot Pages require a OneDrive licence and an active OneDrive site. | Found: Users need a OneDrive license and an active OneDrive site. If a OneDrive site exists and the license is later removed, Copilot Pages continue to work. | Fix: Append the source's qualification in licensing notes and the licence paragraph: 'If a OneDrive site exists and the licence is later removed, Copilot Pages continue to work.' | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements
- [contradicted, blocker] rationale: risk; Why it matters; What's changing; Governance controls / consistency: The page says permanent deletion occurs at the end of the initial OneDrive retention period while also describing a subsequent recoverable recycle-bin period. | Found: rationale: 'permanently deleted at the end of the OneDrive retention period'; What's changing: 'moves to the recycle bin, and is then permanently deleted'; Governance controls: 'deleted containers are purged after 93 days unless a retention policy changes the outcome'. | Fix: Replace the risk rationale with 'Medium. A departed user's personal container has no automatic manager access or notification. Without preservation or reassignment, it moves to the recycle bin after the configured retention period and is permanently purged after 93 days unless a retention policy changes the outcome.' In Why it matters, replace the permanent-deletion-at-retention-expiry wording with 'Microsoft warns that the manual handoff is easy to miss. After the configured retention period the container enters the recycle bin; it is permanently purged after 93 days unless a retention policy changes the outcome.' These stages are documented at https://learn.microsoft.com/microsoft-365/loop/grant-access and https://learn.microsoft.com/sharepoint/dev/embedded/concepts/admin-exp/consuming-tenant-admin/ctaux.
- [contradicted, blocker] Open questions: Purview retention-policy location / absence: Which Purview retention-policy location covers a user-owned Loop container remains an open documentation question. | Found: Retention policies from Microsoft Purview Data Lifecycle Management configured for all SharePoint sites are enforced for all Copilot Pages and Copilot Notebooks. | Fix: Replace the retention-location question with 'Microsoft documents retention policies configured for All SharePoint Sites as covering these containers.' Remove the question about whether a OneDrive-only policy extends to a SharePoint Embedded container; the documented scope for containers is SharePoint sites, not the user's OneDrive. The already-cited https://learn.microsoft.com/microsoft-365/loop/cpcn-compliance-summary states the scope, and https://learn.microsoft.com/microsoft-365/loop/purview-management explicitly includes user-, group- and tenant-owned containers. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-compliance-summary
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] title; summary; What's changing; Scope: Content covered / behaviour: A user's single user-owned SharePoint Embedded container holds their Copilot Pages, Copilot Notebooks and Loop My workspace. | Found: User-owned: A single container per user that holds their Copilot Pages, Copilot Notebooks, and Loop My workspace content. | Fix: Add this qualification to Scope and narrow the title, summary and storage references to content in user-owned containers: 'Microsoft's grant-access and Loop storage pages describe the shared container without a legacy qualification. Its Copilot Pages and Notebooks storage page instead says content created before November 2025 remains in SharePoint Embedded, while newer content is stored in OneDrive for Business. This briefing covers the SharePoint Embedded container workflow.' Cite https://learn.microsoft.com/microsoft-365/loop/cpcn-storage alongside https://learn.microsoft.com/microsoft-365/loop/grant-access; do not silently choose between them. | Source: https://learn.microsoft.com/microsoft-365/loop/grant-access
- [supported, minor] What's changing: SharePoint Embedded explanation / behaviour: SharePoint Embedded provides app-managed file storage rather than a conventional site experience. | Found: Think of a container as an API-only document library. | Fix: Add https://learn.microsoft.com/sharepoint/dev/embedded/overview to sources for the parenthetical explanation of SharePoint Embedded. | Source: https://learn.microsoft.com/sharepoint/dev/embedded/overview#key-concepts-in-60-seconds
- [supported, minor] What's changing: OneDrive comparison; Why it matters / behaviour: OneDrive automatically delegates access to a departed user's manager. | Found: OneDrive automatically delegates access to the user's manager and emails them. | Fix: Qualify the comparison: 'By default, OneDrive delegates access and sends notification emails to the configured manager; if access delegation is disabled or neither a manager nor secondary owner is configured, nobody receives automatic access or notification.' The detailed conditions are in the already-cited https://learn.microsoft.com/sharepoint/retention-and-deletion. | Source: https://learn.microsoft.com/microsoft-365/loop/grant-access
- [supported, minor] front matter: licensing.model; rationale: cost / licensing: Licensing is unknown for this workflow, although the content's product-level requirements are published. | Found: Users need a OneDrive license and an active OneDrive site. Users need the Microsoft Copilot or Copilot Chat license. | Fix: Set licensing.model to 'included' under the standard's rule for a new control inside licensed products. Keep the published OneDrive and Microsoft Copilot or Copilot Chat content requirements, and narrow the gap to 'The grant-access prerequisites do not name a workflow-specific licence.' Use that narrower sentence in the cost rationale too; do not claim that administrators require the content creators' licences. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The checklist tells administrators to remove custodian owners, but the controls table has no removal row. | Found: After rollout: 'Remove custodian owners from containers once copying is finished, using the Membership tab or Remove-SPOContainerUser.' The table documents custodian grants, not removal. | Fix: The After rollout custodian-removal step has no corresponding table row. Do not add a new row during correction; remove this checklist bullet, leaving the already-supported revocation advice in Risk assessment.
- [supported, minor] Why it matters: AI-generated work / behaviour: Users can keep Copilot-generated work in Copilot Pages. | Found: With Pages, users can turn Copilot responses into something durable with a side-by-side page where users can edit and share with others to collaborate. | Fix: Add https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes to sources for the statement about keeping AI-generated work in Copilot Pages. | Source: https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes#may-13,-2025
- [supported, minor] Why it matters: AI-generated work / behaviour: Users can organise generated content in Copilot Notebooks. | Found: Copilot Notebooks in the Microsoft Copilot app (iOS) now lets users organize related chats, output creations, and references into a persistent AI workspace. | Fix: Add https://learn.microsoft.com/microsoft-365/copilot/release-notes to sources for the statement about keeping AI-generated work in Copilot Notebooks. | Source: https://learn.microsoft.com/microsoft-365/copilot/release-notes#october-27,-2026
-->
