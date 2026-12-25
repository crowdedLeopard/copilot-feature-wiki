---
title: "SharePoint Embedded: see each container's ownership type and principal owner in the SharePoint admin center"
slug: "sharepoint-additional-support-on-spac-to-identify-different-types-of-embedded-containers-a"
roadmapId: 472919
topic: "modern-work"
products: ["SharePoint"]
summary: "SharePoint Embedded Administrators can see whether each container is user-, tenant- or group-owned and who its principal owner is, and filter on both. Nothing to switch on; useful for offboarding and clean-up."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "The product-level customer prerequisite is an active Microsoft 365 tenant with at least one SharePoint licence; no licence specific to this view is published. SharePoint Embedded itself is billed pay-as-you-go through Azure, and admin actions in SharePoint admin center aren't charged as application transactions."
audiences: ["m365-admin","service-owner","compliance"]
tags: ["sharepoint-embedded","sharepoint","powershell","microsoft-graph","lifecycle"]
sources:
  - title: "Microsoft 365 Roadmap 472919"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=472919"
    kind: "roadmap"
  - title: "Manage containers in SharePoint admin center"
    url: "https://learn.microsoft.com/sharepoint/dev/embedded/admin/manage-containers-sharepoint-admin-center"
    kind: "learn"
  - title: "Admin overview"
    url: "https://learn.microsoft.com/sharepoint/dev/embedded/admin/admin-overview"
    kind: "learn"
  - title: "Manage containers with PowerShell"
    url: "https://learn.microsoft.com/sharepoint/dev/embedded/admin/manage-containers-powershell"
    kind: "learn"
  - title: "Billing meters"
    url: "https://learn.microsoft.com/sharepoint/dev/embedded/reference/billing-meters"
    kind: "learn"
  - title: "Grant access to Copilot Pages, Copilot Notebooks, and Loop containers"
    url: "https://learn.microsoft.com/microsoft-365/loop/grant-access"
    kind: "learn"
  - title: "Manage SharePoint Embedded containers for Copilot Notebooks, Copilot Pages, or Loop workspaces"
    url: "https://learn.microsoft.com/microsoft-365/loop/spe-management"
    kind: "learn"
  - title: "fileStorageContainer: transferPrincipalOwnership"
    url: "https://learn.microsoft.com/graph/api/filestoragecontainer-transferprincipalownership?view=graph-rest-beta"
    kind: "learn"
  - title: "Overview of Loop storage"
    url: "https://learn.microsoft.com/microsoft-365/loop/loop-storage?view=o365-worldwide"
    kind: "learn"
  - title: "Guide customers through tenant setup"
    url: "https://learn.microsoft.com/sharepoint/dev/embedded/publish/customer-tenant-setup-guide"
    kind: "learn"
  - title: "Who can view and manage SharePoint Embedded containers, including ownership type and principal owner (Microsoft Graph)"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    kind: "learn"
  - title: "Inventory of containers by ownership type (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/get-spocontainer"
    kind: "learn"
  - title: "Finding the containers a given user is principal owner of (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/filestoragecontainer-getbyuser?view=graph-rest-beta"
    kind: "learn"
  - title: "Transferring a user-owned container's principal owner to another user (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spocontainer"
    kind: "learn"
videos: []
related: ["sharepoint-modifications-in-the-embedded-container-type-creation-cmdlets-in-powershell","microsoft-purview-ediscovery-select-user-owned-sharepoint-embedded-container-as-a-data-sou","copilot-notebooks"]
controls:
  - governs: "Who can view and manage SharePoint Embedded containers, including ownership type and principal owner"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Roles > Manage roles > SharePoint Embedded Administrator"
      docs: "https://learn.microsoft.com/sharepoint/dev/embedded/admin/admin-overview"
    api:
      kind: "graph"
      call: "POST /v1.0/roleManagement/directory/roleAssignments"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    note: "Assigned by a Global Administrator. The request body sets roleDefinitionId and principalId."
  - governs: "Inventory of containers by ownership type"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "SharePoint Embedded > Active containers > Ownership type"
      docs: "https://learn.microsoft.com/microsoft-365/loop/grant-access"
    api:
      kind: "powershell"
      call: "Get-SPOContainer -OwningApplicationId <OwningApplicationId>"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/get-spocontainer"
    note: "Read-only. Microsoft's Loop guidance filters the output on OwnershipType -EQ 'UserOwned'."
  - governs: "Finding the containers a given user is principal owner of"
    scope: "user"
    ui:
      surface: "SharePoint admin center"
      path: "SharePoint Embedded > Active containers > Principal owner"
      docs: "https://learn.microsoft.com/microsoft-365/loop/grant-access"
    api:
      kind: "graph"
      call: "GET /beta/storage/fileStorage/containers/getByUser(userPrincipalName='{userPrincipalName}', role='{role}')"
      docs: "https://learn.microsoft.com/graph/api/filestoragecontainer-getbyuser?view=graph-rest-beta"
    note: "Read-only. Beta; role accepts owner or principalOwner. Supported for delegated admin requests only."
  - governs: "Transferring a user-owned container's principal owner to another user"
    scope: "other"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOContainer -Identity <ContainerId> -CurrentPrincipalOwner <String> -NewPrincipalOwner <String>"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spocontainer"
    note: "User-owned containers only. Requires the SharePoint Embedded Administrator role."
  - governs: "Transferring principal ownership through Microsoft Graph"
    scope: "other"
    ui: null
    api:
      kind: "graph"
      call: "POST /beta/storage/fileStorage/containers/{fileStorageContainerId}/transferPrincipalOwnership"
      docs: "https://learn.microsoft.com/graph/api/filestoragecontainer-transferprincipalownership?view=graph-rest-beta"
    note: "Beta, global service only. The request body sets transferTo. Caller needs Global Administrator or SharePoint Embedded Administrator."
  - governs: "Additional owners on a container, to keep access without changing the principal owner"
    scope: "other"
    ui:
      surface: "SharePoint admin center"
      path: "SharePoint Embedded > Active containers > container > Membership > Add owner"
      docs: "https://learn.microsoft.com/microsoft-365/loop/grant-access"
    api:
      kind: "powershell"
      call: "Add-SPOContainerUser -ContainerId <ContainerId> -LoginName <UserPrincipalName> -Role Owner"
      docs: "https://learn.microsoft.com/sharepoint/dev/embedded/admin/manage-containers-powershell"
    note: "Grants access to all content but does not change the principal owner."
confidence: "high"
created: "2026-12-03"
updated: "2026-12-04"
roadmapModified: "2024-12-31T00:00:51"
changes:
  - date: "2026-12-03"
    note: "New briefing: ownership type and principal owner columns for SharePoint Embedded containers, with the transfer and owner controls."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 67 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Corrected: a custodian added as owner must copy content before deletion; role assignment permissions separated from container management; licensing set to included with the SharePoint licence prerequisite."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 77 statements confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 76 statements confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 83 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-25"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 83
  confirmed: 79
  unconfirmed: 1
  contradicted: 3
  attempts: 1
  hash: "d22e1880aaedee743ca4e726bf3356f3"
---

## What's changing

The **Active containers** page for SharePoint Embedded in the SharePoint admin center shows what kind of owner each container has and who that owner is. SharePoint Embedded is Microsoft's API-only file platform: apps such as Microsoft Loop, Copilot Pages and Copilot Notebooks store their files in *containers* in your tenant rather than in SharePoint sites.

Microsoft Learn documents two columns on the page. **Ownership type** is "Tenant-owned, user-owned, or group-owned", and **Principal owner** is the "User or group whose lifecycle affects the container lifecycle, when applicable". Administrators can filter the list by both, alongside application name, publisher, owner count and created date. The **Archived containers** page also lists both fields, and the **Deleted containers** page can be filtered by both. Learn describes the columns as part of the page and names no setting to enable them.

The principal owner matters because it ties the container's life to a person or group. Microsoft's Graph reference says the principal owner "is a special role whose lifecycle is tied to the container; when the principal owner is deleted from the tenant, the container is automatically deleted". Adding further owners does not change the principal owner.

The roadmap item is listed as In development with a target of January CY2025, for General Availability in the Worldwide (Standard Multi-Tenant) cloud on the web. Microsoft Learn already documents both columns as present on the Active containers page, so the roadmap status and the documentation disagree; check your own tenant.

## Why it matters

If nobody checks which containers belong to a departing user, deleting that user's account schedules their containers for deletion without anyone deciding whether to keep them. For Microsoft's own apps this includes the user-owned container that Copilot Pages, Copilot Notebooks and Loop My workspace share. The **Principal owner** filter lets you find a leaver's containers before the account is deleted, and the **Ownership type** filter separates personal containers from tenant- and group-owned ones that follow different lifecycles.

The columns change nothing on their own. They are useful only if your offboarding process uses them. Look up containers belonging to the departing user, then either transfer principal ownership or add a custodian as owner and have them copy or preserve required content before deletion.

## Risk assessment

**Data exposure**
- No change: the columns show metadata about containers to administrators who could already manage those containers.

**Security & identity**
- The view is limited to the **SharePoint Embedded Administrator** and Global Administrator roles. The SharePoint administrator role doesn't administer SharePoint Embedded containers, so a SharePoint admin will not see this page unless also given the SharePoint Embedded role.

**Autonomy & actions**
- No change: the feature takes no action. The lifecycle rule it exposes is documented separately: when the principal owner is deleted from the tenant, the container is automatically deleted.

**Change & support**
- Expect offboarding runbooks to change: the **Principal owner** filter makes it practical to find a leaver's containers before the account is deleted and to transfer or share them.

## Cost and licensing

**Licence.** The Learn page [Manage containers in SharePoint admin center](https://learn.microsoft.com/sharepoint/dev/embedded/admin/manage-containers-sharepoint-admin-center) lists the SharePoint Embedded Administrator or Global Administrator role, an installed SharePoint Embedded app and existing containers as prerequisites, and names no licence. The product-level customer prerequisite, in Microsoft's [customer tenant setup guide](https://learn.microsoft.com/sharepoint/dev/embedded/publish/customer-tenant-setup-guide), is an active Microsoft 365 tenant with at least one SharePoint licence; no licence specific to this view is published.

**Meter.** SharePoint Embedded uses pay-as-you-go billing through an Azure subscription, with Storage, Archived storage, API transactions and Egress meters. Microsoft's [billing meters](https://learn.microsoft.com/sharepoint/dev/embedded/reference/billing-meters) page states that "admin actions in SharePoint admin center or SharePoint PowerShell aren't charged as application transactions". Using the new columns and filters is therefore not billed as a transaction.

**Indirect costs.** Admin time to add a container check to offboarding. A container kept after its user leaves keeps its storage; for Copilot Notebooks, Copilot Pages and Loop workspaces, Microsoft says storage and quota are combined with SharePoint in your organisation.

## Scope

- **Who sees it:** accounts with the SharePoint Embedded Administrator or Global Administrator role, in the consuming tenant (the tenant that uses the SharePoint Embedded app).
- **Which containers:** the active containers in the tenant, including those of Microsoft Loop, Copilot Pages and Copilot Notebooks, which appear under **Application name: Loop**.
- **Cloud and platform:** the roadmap item lists Worldwide (Standard Multi-Tenant) and Web.
- **Prerequisite:** at least one SharePoint Embedded app installed, with containers.
- **Principal owner transfer** is supported only for user-owned containers; Microsoft's Graph reference lists the beta transfer action for the global service only.

## Governance guidance

### Before rollout
- Confirm who holds the SharePoint Embedded Administrator role, and assign it to the people who handle offboarding rather than relying on Global Administrators.
- Open SharePoint admin center > SharePoint Embedded > Active containers and check whether the **Ownership type** and **Principal owner** columns appear in your tenant.
- Filter by **Ownership type** and note how many user-owned containers exist, and which applications they belong to.

### At rollout
- Add a step to the leaver process: filter Active containers by **Principal owner** for the departing user before their account is deleted.
- Decide, per application, whether to transfer principal ownership with `Set-SPOContainer` or add a custodian as owner, notify them, and have them copy or preserve required content before deletion. Adding a custodian alone does not keep the container.
- Brief the SharePoint and identity teams that deleting a principal owner's account deletes their user-owned containers.

### After rollout
- Export the container inventory with `Get-SPOContainer` on a schedule and review user-owned containers whose principal owner has left.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can view and manage SharePoint Embedded containers, including ownership type and principal owner</strong><br><small>User</small><br><small class="controls__note">Assigned by a Global Administrator. The request body sets roleDefinitionId and principalId.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Roles › Manage roles › SharePoint Embedded Administrator <a href="https://learn.microsoft.com/sharepoint/dev/embedded/admin/admin-overview" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/roleManagement/directory/roleAssignments</code> <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Inventory of containers by ownership type</strong><br><small>Tenant</small><br><small class="controls__note">Read-only. Microsoft's Loop guidance filters the output on OwnershipType -EQ 'UserOwned'.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>SharePoint Embedded › Active containers › Ownership type <a href="https://learn.microsoft.com/microsoft-365/loop/grant-access" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Get-SPOContainer -OwningApplicationId &lt;OwningApplicationId&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/get-spocontainer" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Finding the containers a given user is principal owner of</strong><br><small>User</small><br><small class="controls__note">Read-only. Beta; role accepts owner or principalOwner. Supported for delegated admin requests only.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>SharePoint Embedded › Active containers › Principal owner <a href="https://learn.microsoft.com/microsoft-365/loop/grant-access" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>GET /beta/storage/fileStorage/containers/getByUser(userPrincipalName='{userPrincipalName}', role='{role}')</code> <a href="https://learn.microsoft.com/graph/api/filestoragecontainer-getbyuser?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Transferring a user-owned container's principal owner to another user</strong><br><small class="controls__note">User-owned containers only. Requires the SharePoint Embedded Administrator role.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOContainer -Identity &lt;ContainerId&gt; -CurrentPrincipalOwner &lt;String&gt; -NewPrincipalOwner &lt;String&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spocontainer" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Transferring principal ownership through Microsoft Graph</strong><br><small class="controls__note">Beta, global service only. The request body sets transferTo. Caller needs Global Administrator or SharePoint Embedded Administrator.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/storage/fileStorage/containers/{fileStorageContainerId}/transferPrincipalOwnership</code> <a href="https://learn.microsoft.com/graph/api/filestoragecontainer-transferprincipalownership?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Additional owners on a container, to keep access without changing the principal owner</strong><br><small class="controls__note">Grants access to all content but does not change the principal owner.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>SharePoint Embedded › Active containers › container › Membership › Add owner <a href="https://learn.microsoft.com/microsoft-365/loop/grant-access" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-SPOContainerUser -ContainerId &lt;ContainerId&gt; -LoginName &lt;UserPrincipalName&gt; -Role Owner</code> <a href="https://learn.microsoft.com/sharepoint/dev/embedded/admin/manage-containers-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- Container-management controls require the **SharePoint Embedded Administrator** or Global Administrator role. Role assignment has separate permissions: the Microsoft 365 admin center procedure uses a Global Administrator; the cited Graph role-assignment guide requires at least a Privileged Role Administrator. The SharePoint administrator role does not administer SharePoint Embedded containers.
- Adding an owner grants access to all content in the container but does not change the principal owner, so the container is still deleted when the principal owner's account is deleted. Transfer is the control that changes the lifecycle.
- Principal owner transfer works only on user-owned containers; the cmdlet returns an error for others, and Microsoft asks you to wait for one transfer to finish before running the cmdlet again.
- Microsoft Learn documents no admin centre action for principal owner transfer at the time of writing (December 2026); use PowerShell or the beta Graph action.

## Open questions

- Has this item shipped? The roadmap still shows In development with a January CY2025 target while Learn documents the columns; watch the roadmap entry and Message center.
- Does the **Principal owner** filter show group principal owners for group-owned containers in the same way as users? Learn says "User or group ... when applicable" without detail.
- What happens to a group-owned container when its group is deleted? Learn documents the automatic deletion for a deleted principal owner but not group-specific behaviour.
- Will principal owner transfer be added to the SharePoint admin center? Watch the [Manage containers in SharePoint admin center](https://learn.microsoft.com/sharepoint/dev/embedded/admin/manage-containers-sharepoint-admin-center) page.

<!-- rationale
risk: Low. The change adds two read-only columns and filters to an admin page that only SharePoint Embedded Administrators and Global Administrators use; it moves no data and grants no new access.
cost: Low. Microsoft's billing meters page says admin actions in SharePoint admin center or SharePoint PowerShell aren't charged as SharePoint Embedded application transactions, so the cost is admin time. No licence for the view itself is published.
impact: Low. Only SharePoint Embedded Administrators and Global Administrators see the new columns; end users and app owners see no change.
-->

<!-- verifier-findings (2026-12-25, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Data exposure / behaviour: The administrators who receive the columns could already manage those containers before this change. | Found: Searched: SharePoint Embedded ownership type principal owner columns existing administrator permissions metadata roadmap 472919; opened Admin overview and Manage containers in SharePoint admin center. Current roles are documented, but not their history before this update. | Fix: Replace the bullet with 'The columns show container metadata to SharePoint Embedded Administrators and Global Administrators.' The cited current role documentation supports this without claiming historical behaviour.
- [contradicted, blocker] controls[4].note; Scope: Principal owner transfer / availability: The beta Graph principal ownership transfer action is available only in the global service. | Found: | Global service | US Government L4 | US Government L5 (DOD) | China operated by 21Vianet | | ✅ | ✅ | ✅ | ✅ | | Fix: Remove 'global service only' from controls[4].note and the rendered note. Remove 'for the global service only' from Scope; the cited transfer-action reference lists support in all four national cloud deployments. | Source: https://learn.microsoft.com/graph/api/filestoragecontainer-transferprincipalownership?view=graph-rest-beta
- [contradicted, blocker] controls[5].ui / admin-path: SharePoint admin center > SharePoint Embedded > Active containers > container > Membership > Add owner manages additional owners without an age qualification for tenant-owned Loop workspaces. | Found: Tenant-owned Loop workspaces created before April 2025: A legacy roster still controls membership. ... Owners and Editors (Manager in admin center) can manage membership in the Loop app. ... SharePoint admin center changes apply only to workspaces created on or after April 2025. | Fix: Keep the documented path, but add to controls[5].note and its rendered note: 'For tenant-owned Loop workspaces created before April 2025, a legacy roster still controls membership; until it is retired, Owners and Editors manage membership in the Loop app, and SharePoint admin center changes apply only to workspaces created on or after April 2025.' Cite the already-listed https://learn.microsoft.com/microsoft-365/loop/spe-management. | Source: https://learn.microsoft.com/microsoft-365/loop/spe-management
- [contradicted, blocker] Open questions: group-owned container lifecycle / absence: Learn documents no group-specific container lifecycle behaviour. | Found: The Microsoft 365 Group permissions and manages the lifetime of group-owned shared Loop workspaces, similar to the management of SharePoint Team sites. | Fix: Replace the third Open questions bullet with: 'What is the deletion and recovery timeline for a group-owned container after its group is deleted? Learn says the Microsoft 365 Group manages the lifetime of group-owned shared Loop workspaces, but does not give that timeline.' Cite https://learn.microsoft.com/microsoft-365/loop/loop-storage?view=o365-worldwide. | Source: https://learn.microsoft.com/microsoft-365/loop/loop-storage?view=o365-worldwide
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing / behaviour: SharePoint Embedded app content is stored in containers in the consuming tenant rather than ordinary SharePoint sites. | Found: SharePoint Embedded isn't the same as SharePoint Online sites or document libraries, the SharePoint Framework (SPFx), OneDrive APIs, or blob storage. It's an API-only storage platform whose content lives in the customer's Microsoft 365 tenant. | Fix: Add https://learn.microsoft.com/sharepoint/dev/embedded/overview to sources; it supports the distinction from ordinary SharePoint sites. | Source: https://learn.microsoft.com/sharepoint/dev/embedded/overview
- [supported, minor] What's changing; Risk assessment; Governance guidance; Governance controls / behaviour: When the principal owner is deleted from the tenant, the container is automatically deleted. | Found: when the principal owner is deleted from the tenant, the container is automatically deleted. | Fix: Keep the attributed Graph quote, but add: 'For user-owned Loop, Copilot Pages and Copilot Notebooks containers, the offboarding guidance says account deletion schedules deletion: the container stays active for the configured retention period, then moves to the recycle bin before permanent deletion.' Cite https://learn.microsoft.com/microsoft-365/loop/grant-access#options-when-a-user-leaves-the-organization. Use 'schedules their user-owned containers for deletion' instead of 'deletes their user-owned containers' in Governance guidance, and 'still scheduled for deletion' in Governance controls. | Source: https://learn.microsoft.com/graph/api/filestoragecontainer-transferprincipalownership?view=graph-rest-beta
-->
