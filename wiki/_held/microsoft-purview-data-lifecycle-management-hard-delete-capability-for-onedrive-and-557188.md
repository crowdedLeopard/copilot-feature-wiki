---
title: "Microsoft Purview: Priority cleanup option to permanently delete OneDrive and SharePoint files, bypassing recycle bins (Worldwide)"
slug: "microsoft-purview-data-lifecycle-management-hard-delete-capability-for-onedrive-and-557188"
roadmapId: 557188
topic: "governance"
products: ["Microsoft Purview"]
summary: "Purview Priority cleanup policies gain a Delete data permanently option that skips the OneDrive and SharePoint recycle bins after approval. Worldwide item; nothing is deleted until an admin builds such a policy, so review who can."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "medium"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "The Microsoft Purview service description lists the licences that give user rights to the Priority cleanup policy: Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW, Microsoft Defender + Purview Suite FLW, Microsoft 365 E5/A5/F5/G5 Information Protection and Governance, and Office 365 E5/A5/G5. No licence rule specific to permanent deletion is published."
audiences: ["compliance","m365-admin","security","service-owner"]
tags: ["purview","data-lifecycle-management","priority-cleanup","retention","ediscovery","sharepoint","onedrive","auditing"]
sources:
  - title: "Permanently delete files with Microsoft Purview Priority Cleanup"
    url: "https://learn.microsoft.com/purview/priority-cleanup-permanent-deletion"
    kind: "learn"
  - title: "Override holds to clean up files for Copilot and reclaim storage"
    url: "https://learn.microsoft.com/purview/priority-cleanup-onedrive-sharepoint"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "New-RetentionCompliancePolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-retentioncompliancepolicy"
    kind: "learn"
  - title: "Microsoft 365 Roadmap 557188"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=557188"
    kind: "roadmap"
  - title: "Who holds the Priority Cleanup Admin role through role-group membership (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/purview-permissions"
    kind: "learn"
  - title: "Who holds the Priority Cleanup Admin role through role-group membership (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    kind: "learn"
  - title: "Whether the unified audit log records activity for the organisation (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/audit-log-enable-disable"
    kind: "learn"
  - title: "Finding permanent deletions made by a policy (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/audit-search"
    kind: "learn"
  - title: "Finding permanent deletions made by a policy (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog"
    kind: "learn"
videos: []
related: ["microsoft-purview-data-lifecycle-management-hard-delete-capability-for-onedrive-and-sharep","microsoft-purview-data-lifecycle-management-hard-delete-capability-for-onedr-us-government","microsoft-purview-compliance-portal-data-lifecycle-management-introduction-of-secure-workf","role-groups","auditing"]
controls:
  - governs: "Creating a Priority cleanup policy that permanently deletes OneDrive and SharePoint files"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Data Lifecycle Management > Priority cleanup > + Create a priority cleanup > Choose what to do with the content > Delete data permanently"
      docs: "https://learn.microsoft.com/purview/priority-cleanup-permanent-deletion"
    api: null
    note: "Needs the Priority Cleanup Admin role. Simulation and a second Priority Cleanup admin are required before the policy is turned on."
  - governs: "Whether Priority cleanup policies can be created in the tenant"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Data Lifecycle Management > Priority cleanup settings > Configuration > control for priority cleanup"
      docs: "https://learn.microsoft.com/purview/priority-cleanup-onedrive-sharepoint"
    api: null
    note: "Enabled by default. Also applies to Exchange. Existing policies continue to function and can't be modified while it is off."
  - governs: "Separate switch for the Delete data permanently option alone"
    scope: "tenant"
    ui: null
    api: null
    note: "Not documented at the time of writing (November 2026); the documented tenant control covers all priority cleanup."
  - governs: "Who holds the Priority Cleanup Admin role through role-group membership"
    scope: "user"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and scopes > Role groups > Role groups for Microsoft Purview solutions > role group > Edit > Edit members of the role group > Choose users"
      docs: "https://learn.microsoft.com/purview/purview-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember -Identity \"<role-group>\" -Member \"<user-UPN>\""
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    note: "Priority Cleanup Admin is automatically in Organization Management. Needs the Role management role."
  - governs: "Approval of identified files before permanent deletion"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Lifecycle Management > Priority cleanup > Pending cleanups > cleanup > Approve disposal"
      docs: "https://learn.microsoft.com/purview/priority-cleanup-permanent-deletion"
    api: null
    note: "Each approver sees only items assigned to them. Relabel keeps an item instead."
  - governs: "Whether the unified audit log records activity for the organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Start recording user and admin activity"
      docs: "https://learn.microsoft.com/purview/audit-log-enable-disable"
    api:
      kind: "powershell"
      call: "Set-AdminAuditLogConfig -UnifiedAuditLogIngestionEnabled $true"
      docs: "https://learn.microsoft.com/purview/audit-log-enable-disable"
    note: "Enable at least one day before the first Priority cleanup policy. Run in Exchange Online PowerShell; needs the Audit Logs role."
  - governs: "Finding permanent deletions made by a policy"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Search"
      docs: "https://learn.microsoft.com/purview/audit-search"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog -StartDate <start> -EndDate <end> -Operations PriorityCleanupFileDeleted -FreeText <cleanup ID>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog"
    note: "Use the policy's cleanup ID as the keyword. PriorityCleanupFileDeleted indicates an item was permanently deleted."
confidence: "high"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-04-08T23:00:03"
changes:
  - date: "2026-11-29"
    note: "New briefing for roadmap item 557188: the Delete data permanently option in Priority cleanup, its approval chain, licensing and audit trail, and the gap between the Launched record and Learn's preview date."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 86 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 86
  confirmed: 84
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "882cbb70fbbf21981c88af3b86b5176e"
---

## What's changing

Microsoft Purview Data Lifecycle Management adds a **Delete data permanently** option to Priority cleanup policies for OneDrive and SharePoint. Priority cleanup is the Data Lifecycle Management feature for deleting targeted content even where retention settings or eDiscovery holds would keep it. Without the new option, the standard workflow moves identified items to the second-stage Recycle Bin. With it, Microsoft's Learn page says the files bypass the SharePoint and OneDrive recycle bins and are no longer discoverable in SharePoint search, Microsoft 365 Copilot or eDiscovery.

A Priority Cleanup Admin creates the policy in the Microsoft Purview portal, selects SharePoint or OneDrive locations, writes a query for the targeted files and selects **Delete data permanently** on the **Choose what to do with the content** page. For SharePoint and OneDrive the policy must run in simulation first; a second Priority Cleanup admin reviews the results and turns it on, and the last person to edit the policy can't also turn it on. Approvers then approve disposal under **Pending cleanups**. Learn notes that deleting items subject to legal holds requires explicit administrator approval, that items already copied to an eDiscovery review set aren't deleted, and that priority cleanup can't be used for items marked as a record or regulatory record.

Recovery is limited. Learn says Microsoft can retain a protected copy of permanently deleted content for up to 90 days, solely for exceptional privacy or security incidents, and that customers, administrators included, can't access it. A recovery request can be made through a support ticket; it is subject to Microsoft review, attempted on a best-effort basis and not guaranteed.

The roadmap record for item 557188 shows the feature as Launched, in General Availability, with a target of April CY2026, for Worldwide (Standard Multi-Tenant) on the web. The Learn page asks administrators to confirm that the option is available in their tenant and says public preview rollout begins on August 24, 2026, so the record and Learn disagree on the release stage. Microsoft lists the same feature under roadmap items 557188 and 558343 for Worldwide, and under 561034 for GCC, GCC High and DoD.

## Why it matters

Files deleted with this option skip the recycle bins and leave no customer-accessible copy, and the policy can override eDiscovery holds. A mistaken query or a rushed approval becomes a loss whose only documented remedy is a best-effort support request, which matters most to legal teams relying on holds. Learn documents the Priority cleanup tenant control as enabled by default, and the Priority Cleanup Admin role as automatically added to the Organization Management role group, so once the option reaches the tenant the people who hold that role can build such a policy.

If nobody acts, nothing is permanently deleted: the option has to be explicitly selected in a new policy, run through simulation, turned on by a second admin and approved. The decision for service owners is whether to allow the capability at all, and if so, who holds the roles and who approves. Organisations that want standard Priority cleanup but not permanent deletion should note that Microsoft Learn documents no separate switch for this option at the time of writing (November 2026).

## Risk assessment

**Data exposure**
- The risk is irreversible loss rather than exposure: approved files bypass the recycle bins and drop out of SharePoint search, Microsoft 365 Copilot and eDiscovery. Learn describes multiple approvals, specific roles and auditing as the safeguards.
- Approvers holding the Content Explorer List Viewer and Content Explorer Content Viewer roles can view item content and details in simulation and approval stages; keep those roles to the people who approve.

**Security & identity**
- The Priority Cleanup Admin role is automatically added to the Organization Management role group, so its members can create, manage, enable or disable priority cleanup unless membership is reviewed (Settings > Roles and scopes > Role groups).
- Approvers must be individual users; Learn says mail-enabled security groups aren't currently supported.

**Autonomy & actions**
- Once a policy is on and approvals are complete, items are deleted with no further step. Learn warns that deleting a policy after its approval process is complete might still let items be deleted.
- Turning off the tenant control stops new policies, but existing priority cleanup policies continue to function.

**Change & support**
- Users see identified files carry a retention label with the same name as the policy, and the policy name is visible to end users, so name policies with that in mind.
- Learn asks for auditing to be enabled at least one day before the first policy and uses the audit log, searched by cleanup ID for the PriorityCleanupFileDeleted operation, to monitor deletions; that record is what support staff will need when a user asks where a file went.

## Cost and licensing

The Microsoft Purview service description says these licences provide user rights to use the Priority cleanup policy to apply labels that bypass existing retention or eDiscovery holds: Microsoft 365 E5/A5/G5; Microsoft Purview Suite/EDU/GOV/FLW; Microsoft Defender + Purview Suite FLW; Microsoft 365 E5/A5/F5/G5 Information Protection and Governance; Office 365 E5/A5/G5. Permanent deletion is an option inside a Priority cleanup policy, and no licence rule or price specific to it is published.

Indirect costs are people's time: a second Priority Cleanup admin to review each simulation and turn the policy on, eDiscovery admins to approve items under hold, and legal or records staff to agree which content may be lost for good.

## Scope

- **Clouds and platform:** Worldwide (Standard Multi-Tenant), web, per this roadmap record. US Government clouds are covered by roadmap item 561034.
- **Content:** files in SharePoint sites and OneDrive accounts, chosen by adaptive or static scope and a KeyQL query. Learn says a cleanup policy can't cover Exchange and SharePoint/OneDrive in the same policy.
- **Roles:** Priority Cleanup Admin to create and manage policies; Priority Cleanup Viewer for read-only visibility; Content Explorer List Viewer and Content Explorer Content Viewer to see item content in simulation and approval; eDiscovery approvers need their roles assigned before the policy is created, or creation fails with an error.
- **Exclusions:** items marked as a record or regulatory record, and copies already in an eDiscovery review set.
- **Prerequisite:** auditing enabled at least one day before the first policy.

## Governance guidance

### Before rollout
- Decide with legal and records owners whether permanent deletion is acceptable, and turn off the Priority cleanup control under Priority cleanup settings > Configuration if it is not, knowing this also stops new Exchange priority cleanup policies.
- Review membership of Organization Management and any role group holding Priority Cleanup Admin, and remove people who should not create deletion policies.
- Confirm the unified audit log is recording at least one day before the first policy is created.
- Assign the required roles to named eDiscovery approvers before anyone creates a policy.

### At rollout
- Check that **Delete data permanently** appears on the Choose what to do with the content page before planning work around it, as Learn asks.
- Run each policy in simulation and have a second Priority Cleanup admin review the samples before turning it on.
- Record each policy's cleanup ID from the policy details for audit searches.

### After rollout
- Search the audit log for the PriorityCleanupFileDeleted operation with the cleanup ID to confirm what was deleted.
- Have approvers work Pending cleanups promptly and select Relabel for any item that should be kept.
- Remove Priority Cleanup Admin from people who no longer run cleanups.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Creating a Priority cleanup policy that permanently deletes OneDrive and SharePoint files</strong><br><small>Tenant</small><br><small class="controls__note">Needs the Priority Cleanup Admin role. Simulation and a second Priority Cleanup admin are required before the policy is turned on.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Data Lifecycle Management › Priority cleanup › + Create a priority cleanup › Choose what to do with the content › Delete data permanently <a href="https://learn.microsoft.com/purview/priority-cleanup-permanent-deletion" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Priority cleanup policies can be created in the tenant</strong><br><small>Tenant</small><br><small class="controls__note">Enabled by default. Also applies to Exchange. Existing policies continue to function and can't be modified while it is off.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Data Lifecycle Management › Priority cleanup settings › Configuration › control for priority cleanup <a href="https://learn.microsoft.com/purview/priority-cleanup-onedrive-sharepoint" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Separate switch for the Delete data permanently option alone</strong><br><small>Tenant</small><br><small class="controls__note">Not documented at the time of writing (November 2026); the documented tenant control covers all priority cleanup.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who holds the Priority Cleanup Admin role through role-group membership</strong><br><small>User</small><br><small class="controls__note">Priority Cleanup Admin is automatically in Organization Management. Needs the Role management role.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and scopes › Role groups › Role groups for Microsoft Purview solutions › role group › Edit › Edit members of the role group › Choose users <a href="https://learn.microsoft.com/purview/purview-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &quot;&lt;role-group&gt;&quot; -Member &quot;&lt;user-UPN&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Approval of identified files before permanent deletion</strong><br><small>Tenant</small><br><small class="controls__note">Each approver sees only items assigned to them. Relabel keeps an item instead.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Lifecycle Management › Priority cleanup › Pending cleanups › cleanup › Approve disposal <a href="https://learn.microsoft.com/purview/priority-cleanup-permanent-deletion" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the unified audit log records activity for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Enable at least one day before the first Priority cleanup policy. Run in Exchange Online PowerShell; needs the Audit Logs role.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Start recording user and admin activity <a href="https://learn.microsoft.com/purview/audit-log-enable-disable" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-AdminAuditLogConfig -UnifiedAuditLogIngestionEnabled $true</code> <a href="https://learn.microsoft.com/purview/audit-log-enable-disable" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Finding permanent deletions made by a policy</strong><br><small>Tenant</small><br><small class="controls__note">Use the policy's cleanup ID as the keyword. PriorityCleanupFileDeleted indicates an item was permanently deleted.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Search <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -StartDate &lt;start&gt; -EndDate &lt;end&gt; -Operations PriorityCleanupFileDeleted -FreeText &lt;cleanup ID&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The Priority Cleanup Admin role is required to create and manage priority cleanup policies and to enable or disable the feature for SharePoint and OneDrive; Priority Cleanup Viewer gives visibility without changes. The tenant control turns off the ability to create priority cleanup policies for Exchange as well as SharePoint and OneDrive; existing policies continue to function, can be deleted and can't be modified.

In Security & Compliance PowerShell, New-RetentionCompliancePolicy has a PriorityCleanup switch that creates a Priority cleanup policy, but its reference names no parameter for permanent deletion at the time of writing (November 2026), so the option is shown as a portal setting only. Turning auditing on needs the Audit Logs role in Exchange Online, and Set-AdminAuditLogConfig is run in Exchange Online PowerShell.

## Open questions

- Is Delete data permanently generally available in Worldwide tenants now, given that this roadmap record shows Launched (April CY2026) while the Learn page says public preview rollout begins on August 24, 2026? Watch the Learn page and Message center.
- Will Security & Compliance PowerShell gain a parameter to create a Priority cleanup policy with permanent deletion? Watch the New-RetentionCompliancePolicy reference.
- Will Microsoft add a setting that disables permanent deletion while leaving standard Priority cleanup available? Watch the Priority cleanup Learn pages.
- Will the Purview service description name a licence specifically for permanent deletion, or keep it under the Priority cleanup entitlement?

<!-- rationale
risk: Low. Nothing is permanently deleted until a Priority Cleanup Admin creates a policy with Delete data permanently, a second admin turns it on after simulation, and approvers approve disposal.
cost: Medium. The Purview service description gives Priority cleanup user rights to E5-level suites and add-ons such as Microsoft 365 E5 Information Protection and Governance; nothing specific to permanent deletion is published.
impact: Low. Compliance and eDiscovery administrators notice; users see a retention label named after the policy on files a policy identifies.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0].ui; Governance controls: creation row / admin-path: The creation path reaches Delete data permanently without including the wizard's policy-type choices. | Found: For Choose the type of priority cleanup, select Adaptive or Static then select Next. For Static scope, select Policy for SharePoint/OneDrive and then select one or more of the locations for sites and OneDrive accounts. | Fix: Use a complete static-policy route: 'Solutions > Data Lifecycle Management > Priority cleanup > + Create a priority cleanup > Choose the type of priority cleanup > Static > Policy for SharePoint/OneDrive > Choose what to do with the content > Delete data permanently'. Keep https://learn.microsoft.com/purview/priority-cleanup-permanent-deletion as docs; the already-cited https://learn.microsoft.com/purview/priority-cleanup-onedrive-sharepoint supplies the intervening choices. Describe this route as the static-policy route. | Source: https://learn.microsoft.com/purview/priority-cleanup-onedrive-sharepoint
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: roadmap paragraph / record: Microsoft also lists the same Worldwide capability under roadmap item 558343. | Found: 558343: Ability to select hard delete configuration for a Priority cleanup policy for OneDrive and SharePoint content and skip recycle bins. Worldwide (Standard Multi-Tenant); In development; December CY2026; preview August CY2026. | Fix: Cite https://www.microsoft.com/microsoft-365/roadmap?id=558343 for this statement. Add: 'Item 558343 remains In development, targeted for December CY2026, with a preview date of August CY2026.' This makes the other roadmap record's conflicting stage explicit.
- [supported, minor] What's changing: roadmap paragraph; Scope: Clouds and platform / record: Roadmap item 561034 covers the capability for GCC, GCC High and DoD. | Found: 561034: Ability to select hard delete configuration for a Priority cleanup policy for OneDrive and SharePoint content and skip recycle bins. "clouds": ["GCC", "GCC High", "DoD"] | Fix: Add https://www.microsoft.com/microsoft-365/roadmap?id=561034 to sources for the Government-cloud roadmap statement.
- [contradicted, minor] Governance guidance: Before rollout; Governance controls / consistency: The checklist asks administrators to assign eDiscovery approver roles, but no control row describes that role assignment. | Found: Assign the required roles to named eDiscovery approvers before anyone creates a policy. The role-group row governs only 'Who holds the Priority Cleanup Admin role through role-group membership'. | Fix: Remove the standalone checklist bullet 'Assign the required roles to named eDiscovery approvers before anyone creates a policy.' The prerequisite remains correctly stated in Scope and What's changing; do not add a control row.
-->
