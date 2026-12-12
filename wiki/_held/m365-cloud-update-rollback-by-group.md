---
title: "Microsoft 365 Apps cloud update: roll back Monthly Enterprise devices by Microsoft Entra group"
slug: "m365-cloud-update-rollback-by-group"
roadmapId: 515151
topic: "modern-work"
products: ["Microsoft 365"]
summary: "Admins can roll back Microsoft 365 Apps to a previous version for the devices or users in chosen Microsoft Entra groups, from the Monthly Enterprise profile in cloud update. Nothing changes until an admin starts a rollback."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "November CY2025"
previewDate: "October CY2025"
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Cloud update requires users to hold Microsoft 365 A3 or A5, Microsoft 365 Business Standard or Business Premium, Office 365 E3 or E5, or Microsoft 365 E3 or E5. The requirements page names no add-on for rollback."
audiences: ["m365-admin","service-owner"]
tags: ["cloud-update","microsoft-365-apps","inventory","entra-id","auditing"]
sources:
  - title: "Pause and rollback"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-pause-rollback"
    kind: "learn"
  - title: "Requirements for cloud update"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-requirements"
    kind: "learn"
  - title: "Overview of cloud update"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update"
    kind: "learn"
  - title: "New changes coming to cloud update"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-enhancements"
    kind: "learn"
  - title: "Audit cloud update activity with Microsoft Purview"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-purview"
    kind: "learn"
  - title: "Audit log activities"
    url: "https://learn.microsoft.com/purview/audit-log-activities"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 515151"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=515151"
    kind: "roadmap"
  - title: "Who can manage cloud update, including rollback (Office Apps Administrator role) (Microsoft Entra admin center)"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    kind: "learn"
  - title: "Audit records of rollback and resume actions (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/audit-search"
    kind: "learn"
  - title: "Audit records of rollback and resume actions (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchange/search-unifiedauditlog"
    kind: "learn"
videos: []
related: ["m365-apps-cloud-update-extended-rollback-support-for-monthly-enterprise-channel","m365-apps-cloud-update-improvements-to-update-delivery-and-rollout-scheduling","m365-apps-cloud-update-enhanced-rollout-waves","m365-apps-cloud-update-update-health","auditing"]
controls:
  - governs: "Which devices or Microsoft Entra groups are rolled back to a previous version"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Cloud Update > Monthly Enterprise > Overview > Actions > Roll back devices"
      docs: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-pause-rollback"
    api: null
    note: "Monthly Enterprise profile only. Target by device names, Microsoft Entra group names or Roll back all devices."
  - governs: "Whether rolled-back devices return to the normal update process"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Cloud Update > Monthly Enterprise > Overview > Actions > Manage rolled back devices > device > Resume"
      docs: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-pause-rollback"
    api: null
    note: "To resume every device, turn on Resume updates for all rolled back devices on the same pane."
  - governs: "Whether the Monthly Enterprise profile continues deploying updates"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Cloud Update > Monthly Enterprise > Overview > Pause updates"
      docs: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-pause-rollback"
    api: null
    note: "Profile-wide. Updates already in progress on a device continue; rollback can be started while paused."
  - governs: "Who can manage cloud update, including rollback (Office Apps Administrator role)"
    scope: "user"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Identity > Roles & admins > role > Add assignments"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    api:
      kind: "graph"
      call: "POST /v1.0/roleManagement/directory/roleAssignments"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    note: "Security Administrator and Global Administrator are also supported; Office Apps Administrator is the recommended role."
  - governs: "Audit records of rollback and resume actions"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Search"
      docs: "https://learn.microsoft.com/purview/audit-search"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog -StartDate <date> -EndDate <date> -Operations <operation names>"
      docs: "https://learn.microsoft.com/powershell/module/exchange/search-unifiedauditlog"
    note: "The operation name for rollback and resume is updateddeviceconfiguration (Device configuration updated)."
confidence: "high"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2026-03-03T00:00:03"
changes:
  - date: "2026-12-12"
    note: "New briefing: rollback by Microsoft Entra group in cloud update, with the September 2026 change that devices no longer resume automatically."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 58 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-12"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 58
  confirmed: 56
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "7bde928f048e97670cc4e78370a7e507"
---

## What's changing

Cloud update in the Microsoft 365 Apps admin center can roll back Microsoft 365 Apps to a previous version for selected Microsoft Entra groups, instead of for every device in the profile. Rollback is available only for devices managed by the Monthly Enterprise profile.

An administrator starts it from the Monthly Enterprise profile (**Actions** > **Roll back devices**), picks a target version and build, and then targets the rollback by entering device names, Microsoft Entra group names, or **Roll back all devices**. Groups can hold user objects: cloud update matches each user to their devices in Inventory and rolls back each eligible device. Rollback doesn't change a device's assigned update channel, and can take up to 24 hours to complete, depending on device connectivity, content download and user postponement.

The roadmap item states that updates can then be resumed from the portal or with the next release of Monthly Enterprise Channel. Microsoft Learn now says otherwise for the second route: starting in September 2026, rolled-back devices no longer resume automatically when a new Monthly Enterprise Channel version is released, and an admin must resume them under **Actions** > **Manage rolled back devices**. That later change is covered in [extended rollback for Monthly Enterprise Channel](/features/m365-apps-cloud-update-extended-rollback-support-for-monthly-enterprise-channel/), which also lets admins choose either of the two previous versions and apply a newer security build to devices that stay rolled back.

The roadmap item lists the feature as Launched, with preview in October CY2025 and general availability targeted for November CY2025, in the worldwide cloud.

## Why it matters

This gives an incident responder a narrower tool than pausing the whole profile: when an update breaks an add-in for one department, the Entra group for that department can be rolled back while everyone else keeps updating. Rollback is an action an administrator starts, so nothing changes for any device until someone uses it.

The governance point is what happens afterwards. Because rolled-back devices now stay on their rollback target until an admin resumes them, a group rolled back during an incident and then forgotten stays on an older build. Plan an owner and a resume step for every rollback, and use the newer security build option where the investigation runs past the next release.

## Risk assessment

**Data exposure**
- No change: rollback changes the installed version of Microsoft 365 Apps and reads no new organisational data.

**Security & identity**
- A rolled-back device runs an earlier version. Learn says the available targets can include an earlier version with the latest available security update, and admins can apply a newer security build while devices stay rolled back, so the exposure is a choice the admin controls.
- Who can roll back is set by Microsoft Entra roles: Office Apps Administrator (recommended), Security Administrator or Global Administrator. Global Reader does not support cloud update.

**Autonomy & actions**
- A user-based group reaches every eligible device of each member in Inventory, so a large group can roll back more devices than the admin expects. **Roll back all devices** also stops other devices continuing with the update.

**Change & support**
- Since September 2026 devices do not resume at the next Monthly Enterprise release; the service desk needs to know which groups are rolled back and who resumes them.
- Rollback can take up to 24 hours, so users may see the old version return gradually.

## Cost and licensing

**Licence.** The [requirements for cloud update](https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-requirements) page says users must be assigned one of: Microsoft 365 A3 or A5, Microsoft 365 Business Standard or Business Premium, Office 365 E3 or E5, or Microsoft 365 E3 or E5. User objects in a targeted group must have a supported licence assigned. The page names no add-on, meter or separate charge for cloud update or rollback.

**Indirect costs.** Admin time to maintain incident groups, track rolled-back devices and resume them, and service desk time while devices change version.

## Scope

- **Profile:** devices managed by the Monthly Enterprise profile only.
- **Targets:** device names, Microsoft Entra groups or all eligible devices. Device objects must be Microsoft Entra joined or hybrid joined; user objects must be in Microsoft Entra ID with a supported licence. A single group should contain no more than 20,000 objects, and nested groups are supported up to three levels deep.
- **Platform:** the requirements page covers Microsoft 365 Apps on Windows. The roadmap record lists Desktop and Web.
- **Roles:** Office Apps Administrator (recommended), Security Administrator, Global Administrator.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant). The requirements page lists Microsoft 365 GCC, GCC High and DoD, and Microsoft 365 operated by 21Vianet, as not supported plans.

## Governance guidance

### Before rollout
- Assign the Office Apps Administrator role to the people who will run incident rollbacks, rather than Global Administrator, in the Microsoft Entra admin center.
- Create Microsoft Entra groups that match how incidents are scoped (department, add-in users, pilot ring), keeping each under 20,000 objects and nesting no more than three levels.
- Confirm that the devices concerned are in the Monthly Enterprise profile, since rollback does not reach other profiles.

### At rollout
- Start a rollback from the Monthly Enterprise profile with **Actions** > **Roll back devices**, naming the affected groups rather than **Roll back all devices** unless the whole profile should stop.
- Record each rollback, its target build and its owner, because devices stay rolled back until an admin resumes them.
- Pause the profile as well when the fault would spread to more devices before the fix arrives.

### After rollout
- Review the **Devices** tab or **Actions** > **Manage rolled back devices** to confirm rollback completed within 24 hours.
- Apply a newer security build with another rollback action if the investigation outlasts a security release.
- Resume the devices from **Manage rolled back devices** once the issue is resolved.
- Search the audit log in the Microsoft Purview portal for the operation updateddeviceconfiguration to see who triggered or resumed a rollback.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which devices or Microsoft Entra groups are rolled back to a previous version</strong><br><small>Group</small><br><small class="controls__note">Monthly Enterprise profile only. Target by device names, Microsoft Entra group names or Roll back all devices.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Cloud Update › Monthly Enterprise › Overview › Actions › Roll back devices <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-pause-rollback" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether rolled-back devices return to the normal update process</strong><br><small>Group</small><br><small class="controls__note">To resume every device, turn on Resume updates for all rolled back devices on the same pane.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Cloud Update › Monthly Enterprise › Overview › Actions › Manage rolled back devices › device › Resume <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-pause-rollback" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the Monthly Enterprise profile continues deploying updates</strong><br><small>Tenant</small><br><small class="controls__note">Profile-wide. Updates already in progress on a device continue; rollback can be started while paused.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Cloud Update › Monthly Enterprise › Overview › Pause updates <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-pause-rollback" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can manage cloud update, including rollback (Office Apps Administrator role)</strong><br><small>User</small><br><small class="controls__note">Security Administrator and Global Administrator are also supported; Office Apps Administrator is the recommended role.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Identity › Roles &amp; admins › role › Add assignments <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/roleManagement/directory/roleAssignments</code> <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Audit records of rollback and resume actions</strong><br><small>Tenant</small><br><small class="controls__note">The operation name for rollback and resume is updateddeviceconfiguration (Device configuration updated).</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Search <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -StartDate &lt;date&gt; -EndDate &lt;date&gt; -Operations &lt;operation names&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchange/search-unifiedauditlog" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Rollback and resume are actions on the Monthly Enterprise profile, not settings with a default. Microsoft Learn documents no PowerShell cmdlet or Microsoft Graph operation to start or resume a cloud update rollback at the time of writing (December 2026), so incident runbooks rely on the admin centre. Pause stops the remaining deployments for the whole profile, while rollback targets selected devices or groups; rollback can be started while the profile is paused. Each rollback or resume is recorded in the audit log as Device configuration updated (updateddeviceconfiguration). Global Reader can open the Microsoft 365 Apps admin center but does not support cloud update.

## Open questions

- Will Microsoft publish an API or PowerShell cmdlet to start and resume a rollback by group, so incident runbooks can be scripted? Watch the Pause and rollback page.
- When a user or device joins a targeted group after the rollback started, is the new member rolled back too? The Pause and rollback page does not say.
- What happens to a member of a targeted group whose device is outside the Monthly Enterprise profile: is it skipped and reported? Watch the Devices tab documentation.
- Will cloud update alert admins about devices that have stayed rolled back for a long time, now that they no longer resume at the next release? Watch Message center.

<!-- rationale
risk: Low. Nothing happens to any device until an administrator starts a rollback; the exposure is rolled-back groups left on an older build, since devices now stay rolled back until an admin resumes them.
cost: Low. Cloud update needs users on one of the Microsoft 365 or Office 365 plans its requirements page lists, such as Microsoft 365 E3; Microsoft publishes no separate charge, so the cost is admin time.
impact: Low. Only users and devices in the groups an administrator targets see their Microsoft 365 Apps version change, and only during an incident.
-->

<!-- verifier-findings (2026-12-12, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance controls: paragraph after table / behaviour: Each rollback or resume is recorded in the audit log, without qualification. | Found: When auditing is enabled for Microsoft 365, cloud update audit records are generated for profile configuration changes, tenant-wide setting changes, and device actions that admins trigger. | Fix: Replace 'Each rollback or resume is recorded in the audit log as Device configuration updated (updateddeviceconfiguration).' with 'When auditing is enabled for Microsoft 365, rollback and resume actions are recorded in the audit log as Device configuration updated (updateddeviceconfiguration).' The condition is stated at https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-purview. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-purview
- [unsupported, major] Risk assessment: Data exposure / behaviour: Rollback reads no new organisational data. | Found: Searched: '"cloud update" "rollback" "data" "privacy"'; opened Pause and rollback, Requirements for cloud update, Overview of cloud update and New changes coming to cloud update. They describe version changes and targeting, but do not state that no new organisational data is read. | Fix: Replace 'No change: rollback changes the installed version of Microsoft 365 Apps and reads no new organisational data.' with 'Rollback changes the installed version of Microsoft 365 Apps.' The narrower statement is supported by https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-pause-rollback.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[3].api; Governance controls table / command: POST /v1.0/roleManagement/directory/roleAssignments assigns the Entra role that controls cloud update access. | Found: POST https://graph.microsoft.com/v1.0/roleManagement/directory/roleAssignments { "@odata.type": "#microsoft.graph.unifiedRoleAssignment", "principalId": "<Object ID of user or group>", "roleDefinitionId": "<ID of role definition>", "directoryScopeId": "/" } | Fix: Keep the call unchanged. Append to controls[3].note and the rendered row note: 'The request body sets roleDefinitionId for the role, principalId for the recipient and directoryScopeId for the scope; use / for tenant scope.' The cited role-assignment page documents these properties. | Source: https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal
-->
