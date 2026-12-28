---
title: "Microsoft 365 Apps cloud update: roll back all Monthly Enterprise Channel devices in one action"
slug: "m365-cloud-update-rollback-all-devices"
roadmapId: 515152
topic: "modern-work"
products: ["Microsoft 365"]
summary: "Admins can return every eligible device in the cloud update Monthly Enterprise profile to an earlier Microsoft 365 Apps version in one step. Nothing happens until an admin uses it; plan who may and how devices resume."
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
  notes: "Cloud update requires users to be assigned Microsoft 365 A3 or A5, Business Standard or Business Premium, Office 365 E3 or E5, or Microsoft 365 E3 or E5 (Requirements for cloud update). No separate licence or charge for rollback is published."
audiences: ["m365-admin","service-owner","security"]
tags: ["cloud-update","microsoft-365-apps","inventory","auditing"]
sources:
  - title: "Pause and rollback"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-pause-rollback"
    kind: "learn"
  - title: "Requirements for cloud update"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-requirements"
    kind: "learn"
  - title: "Prepare to use cloud update"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-prepare"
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
  - title: "Microsoft 365 Roadmap: Microsoft 365: Cloud Update - Rollback All Devices"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=515152"
    kind: "roadmap"
  - title: "Who can roll back devices (Office Apps Administrator role) (Microsoft Entra admin center)"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    kind: "learn"
  - title: "Audit records of rollback and resume actions (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/audit-search"
    kind: "learn"
  - title: "Audit records of rollback and resume actions (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog"
    kind: "learn"
videos: []
related: ["m365-apps-cloud-update-extended-rollback-support-for-monthly-enterprise-channel","m365-apps-cloud-update-improvements-to-update-delivery-and-rollout-scheduling","m365-apps-cloud-update-update-health","m365-apps-cloud-update-enhanced-rollout-waves","auditing"]
controls:
  - governs: "Rolling back every eligible Monthly Enterprise device to an earlier version"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Cloud Update > Monthly Enterprise > Overview > Actions > Roll back devices > Roll back all devices"
      docs: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-pause-rollback"
    api: null
    note: "Target version and build are chosen in the same flyout. The option also prevents other devices from continuing with the update."
  - governs: "Returning rolled-back devices to the normal update process"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Cloud Update > Monthly Enterprise > Overview > Actions > Manage rolled back devices > Resume updates for all rolled back devices"
      docs: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-pause-rollback"
    api: null
    note: "Individual devices can be resumed from the same page. Since September 2026 rolled-back devices do not resume automatically."
  - governs: "Whether the Monthly Enterprise profile continues deploying updates"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Cloud Update > Monthly Enterprise > Overview > Pause updates"
      docs: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-pause-rollback"
    api: null
    note: "Updates already in progress on a device continue. Rollback can be started while the profile is paused."
  - governs: "Who can roll back devices (Office Apps Administrator role)"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Identity > Roles & admins > role > Add assignments"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    api:
      kind: "graph"
      call: "POST /v1.0/roleManagement/directory/roleAssignments"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    note: "Security Administrator and Global Administrator can also use cloud update; Global Reader cannot. Office Apps Administrator is the least-privilege role Microsoft recommends."
  - governs: "Audit records of rollback and resume actions"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Search"
      docs: "https://learn.microsoft.com/purview/audit-search"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog -StartDate <date> -EndDate <date> -Operations updateddeviceconfiguration"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog"
    note: "The updateddeviceconfiguration operation covers triggering a rollback, resuming a rolled-back device or changing the update channel."
confidence: "high"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2026-03-03T00:00:03"
changes:
  - date: "2026-12-12"
    note: "New briefing: tenant-wide rollback in cloud update, its admin centre paths, roles, licensing and audit, and how it now differs from the roadmap on resuming devices."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 55 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 60 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 60 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 58
  unconfirmed: 2
  contradicted: 0
  attempts: 0
  hash: "616acfc505dde68790529e909a4ae365"
---

## What's changing

Cloud update in the Microsoft 365 Apps admin center gains a **Roll back all devices** option, so an administrator can return every eligible device in the Monthly Enterprise profile to an earlier version of Microsoft 365 Apps in one action, rather than naming devices or Microsoft Entra groups. Microsoft Learn documents it on the Pause and rollback page: on the Monthly Enterprise profile's **Overview** tab, **Actions > Roll back devices** opens a flyout where the administrator picks a target version and build, then selects **Roll back all devices**. The page says this option "also prevents other devices from continuing with the update".

Rollback applies only to devices managed by the Monthly Enterprise profile. Devices can go back to either of the two previous Monthly Enterprise Channel versions; depending on the installed version, a target can be an earlier version with its latest available security update. Rollback can take up to 24 hours, depending on device connectivity, content download and user postponement, and it does not change a device's assigned update channel.

The roadmap item says updates can be resumed from the portal or with the next Monthly Enterprise Channel release. Microsoft Learn now says otherwise: starting in September 2026, rolled-back devices no longer resume automatically when a new version is released, and stay on their rollback target until an admin resumes them through **Actions > Manage rolled back devices**. That later behaviour is covered in [the extended rollback briefing](/features/m365-apps-cloud-update-extended-rollback-support-for-monthly-enterprise-channel/).

The roadmap item is Launched, with a preview target of October CY2025 and a general availability target of November CY2025, for the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

This gives the service owner a tenant-wide undo for a bad monthly release: when an update breaks an add-in or a line-of-business integration for everyone, one action reverses it, instead of building a group or a device list under pressure. Because the same action holds back devices that have not yet updated, it works as a pause and a rollback together.

The cost of that reach is a state someone has to end. Since September 2026, Learn says devices stay rolled back until an admin resumes them, so a rollback that nobody owns leaves the whole Monthly Enterprise population on an older build and off the normal update schedule. Microsoft documents a way to install a newer security build while devices stay rolled back, but someone has to choose to do it. If nobody uses the option, Learn describes nothing that rolls devices back on its own.

## Risk assessment

**Data exposure**
- No change: rollback changes the installed Office version and reads no new data. It matches users in targeted groups to their devices in Inventory, which cloud update already holds.

**Security & identity**
- Devices left rolled back miss later releases until resumed. Apply a newer security build to rolled-back devices with another **Roll back devices** action, which keeps them rolled back, or resume them through **Manage rolled back devices**.
- The action reaches every eligible device in the profile, so the roles that can use cloud update matter: Office Apps Administrator (recommended), Security Administrator and Global Administrator. Global Reader does not support cloud update.

**Autonomy & actions**
- One administrator action changes the Office version on every eligible Monthly Enterprise Channel device and stops other devices continuing with the update. No approval step for rollback is documented on the Pause and rollback page.

**Change & support**
- Users may see Office features disappear after rollback, and rollback can take up to 24 hours to reach devices. Tell the service desk before starting one.
- Rollback activity is recorded in the Microsoft 365 audit log as **Device configuration updated** (`updateddeviceconfiguration`), which covers triggering a rollback and resuming a rolled-back device.

## Cost and licensing

Cloud update requires each user to be assigned one of these plans, according to Requirements for cloud update: Microsoft 365 A3 or A5; Microsoft 365 Business Standard or Business Premium; Office 365 E3 or E5; or Microsoft 365 E3 or E5. The same page lists Microsoft 365 operated by 21Vianet, Microsoft 365 GCC, and Microsoft 365 GCC High and DoD as not supported.

Microsoft publishes no separate licence, meter or charge for rollback on the cloud update requirements or Pause and rollback pages at the time of writing (December 2026). The real cost is admin time, plus network load: rolled-back devices download content, and the Prepare to use cloud update page notes that managed devices download updates from the Office Content Delivery Network (CDN).

## Scope

- **Devices:** only devices managed by the cloud update Monthly Enterprise profile. Requirements for cloud update covers Microsoft 365 Apps on Windows, with supported versions of Windows 10 or 11 and Windows Server.
- **Users:** users assigned one of the plans under Cost and licensing.
- **Roles:** Office Apps Administrator (recommended for least privilege), Security Administrator or Global Administrator.
- **Clouds:** Worldwide (Standard Multi-Tenant) on the roadmap item. Requirements for cloud update lists GCC, GCC High, DoD and 21Vianet as not supported.
- **Targets:** either of the two previous Monthly Enterprise Channel versions; rollback does not change a device's channel.

## Governance guidance

### Before rollout
- Assign the Office Apps Administrator role in Microsoft Entra to the people who will decide on a tenant-wide rollback, and check who else holds Security Administrator or Global Administrator.
- Write a runbook that says when to pause the Monthly Enterprise profile, when to roll back a group and when to use **Roll back all devices**.
- Name an owner for every rollback who will resume devices, because they no longer resume automatically.
- Run a test audit search for the `updateddeviceconfiguration` operation in Microsoft Purview so rollback actions can be traced.

### At rollout
- Pause the Monthly Enterprise profile with **Pause updates** if the issue is still spreading; Learn says rollback can be started while the profile is paused.
- Select the target version and build in the **Roll back devices** flyout, then **Roll back all devices**.
- Tell the service desk and users that rollback can take up to 24 hours and that recent Office features may disappear.

### After rollout
- Watch rollback progress on the profile's **Devices** tab or under **Actions > Manage rolled back devices**.
- Apply a newer security build with another **Roll back devices** action if devices must stay rolled back.
- Resume devices with **Resume updates for all rolled back devices** once the issue is fixed, and resume the profile if it was paused.
- Review the audit records for who started and ended the rollback.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Rolling back every eligible Monthly Enterprise device to an earlier version</strong><br><small>Tenant</small><br><small class="controls__note">Target version and build are chosen in the same flyout. The option also prevents other devices from continuing with the update.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Cloud Update › Monthly Enterprise › Overview › Actions › Roll back devices › Roll back all devices <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-pause-rollback" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Returning rolled-back devices to the normal update process</strong><br><small>Tenant</small><br><small class="controls__note">Individual devices can be resumed from the same page. Since September 2026 rolled-back devices do not resume automatically.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Cloud Update › Monthly Enterprise › Overview › Actions › Manage rolled back devices › Resume updates for all rolled back devices <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-pause-rollback" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the Monthly Enterprise profile continues deploying updates</strong><br><small>Tenant</small><br><small class="controls__note">Updates already in progress on a device continue. Rollback can be started while the profile is paused.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Cloud Update › Monthly Enterprise › Overview › Pause updates <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-pause-rollback" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can roll back devices (Office Apps Administrator role)</strong><br><small>Tenant</small><br><small class="controls__note">Security Administrator and Global Administrator can also use cloud update; Global Reader cannot. Office Apps Administrator is the least-privilege role Microsoft recommends.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Identity › Roles &amp; admins › role › Add assignments <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/roleManagement/directory/roleAssignments</code> <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Audit records of rollback and resume actions</strong><br><small>Tenant</small><br><small class="controls__note">The updateddeviceconfiguration operation covers triggering a rollback, resuming a rolled-back device or changing the update channel.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Search <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -StartDate &lt;date&gt; -EndDate &lt;date&gt; -Operations updateddeviceconfiguration</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Rollback, resume and pause are documented only as Microsoft 365 Apps admin center actions; Microsoft Learn documents no Microsoft Graph or PowerShell operation for them at the time of writing (December 2026). Who can use them follows the Microsoft Entra role: an administrator with a supported role can roll back every eligible device. Pause and rollback work together: pausing stops remaining deployments, but an update already in progress on a device continues, and rollback can be started while the profile is paused. Audit records need Microsoft 365 auditing to be enabled.

## Open questions

- Which devices count as "eligible" for **Roll back all devices**: only devices on the latest Monthly Enterprise Channel release, as the roadmap's "N-0" wording suggests, or any device the profile manages? Watch the Pause and rollback page.
- When **Roll back all devices** prevents other devices from continuing with the update, how do those devices pick it up again: through **Manage rolled back devices**, **Resume updates**, or the next release?
- Will Microsoft publish a Microsoft Graph API for rollback and resume, so a tenant-wide rollback can be scripted or triggered from monitoring? Watch Message center and the Microsoft Graph changelog.
- Does a tenant-wide rollback affect devices that join the Monthly Enterprise profile after it starts?

<!-- rationale
risk: Low. Rollback is an action an administrator starts from the Monthly Enterprise profile, so nothing changes until someone uses it; the exposure is devices left on an older version if nobody resumes them.
cost: Low. Rollback is part of cloud update, which needs one of the plans on its requirements page; Microsoft publishes no separate charge for it, so the cost is admin time to plan and run it.
impact: Low. Only cloud update administrators see the option. When one of them uses it, every eligible Monthly Enterprise Channel user gets an older version of their Office apps.
-->

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Data exposure / behaviour: Rollback reads no new data, so data exposure does not change. | Found: Searched: '"cloud update" rollback "reads" "data"'; '"cloud update" rollback "no new data" features removed licence price approval'. Read Pause and rollback, Prepare to use cloud update and cloud update overview excerpts; none states that rollback reads no new data. | Fix: Replace 'No change: rollback changes the installed Office version and reads no new data.' with 'Rollback changes the installed Office version.' Keep the following Inventory-matching sentence.
- [unsupported, major] Risk assessment: Change & support; Governance guidance: At rollout / behaviour: Users may see Office features disappear following this rollback. | Found: Searched: '"cloud update" "rollback" "features"'; '"cloud update" rollback "no new data" features removed licence price approval'. Read Pause and rollback, cloud-update-enhancements and overview excerpts; no passage states this user-visible consequence. | Fix: Replace 'Users may see Office features disappear after rollback, and rollback can take up to 24 hours to reach devices.' with 'Rollback can take up to 24 hours to reach devices.' Remove 'and that recent Office features may disappear' from Governance guidance: At rollout.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[3].api; controls[3].note; Governance controls / command: POST /v1.0/roleManagement/directory/roleAssignments assigns the directory role governing cloud update access. | Found: Use the [Create unifiedRoleAssignment] ... API to assign the role. ... POST https://graph.microsoft.com/v1.0/roleManagement/directory/roleAssignments ... "roleDefinitionId": "<ID of role definition>" | Fix: Keep the call unchanged. Add to controls[3].note and the rendered table note: 'The request body sets roleDefinitionId to the Office Apps Administrator role definition ID.' | Source: https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal
-->
