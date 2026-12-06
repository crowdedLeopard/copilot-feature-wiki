---
title: "Microsoft 365 Apps cloud update: update health groups failed updates by error code"
slug: "m365-apps-cloud-update-update-health"
roadmapId: 558249
topic: "modern-work"
products: ["Microsoft 365","Microsoft 365 app"]
summary: "Cloud update profiles in the Microsoft 365 Apps admin center gain an update health card, an Issues tab grouping failed devices by error code, and a filterable Devices tab. Admins only; nothing to switch on."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "May CY2026"
previewDate: "April CY2026"
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "none"
licensing:
  model: "included"
  notes: "Cloud update requires users to hold Microsoft 365 A3 or A5, Microsoft 365 Business Standard or Business Premium, Office 365 E3 or E5, or Microsoft 365 E3 or E5. No separate licence for update health is published."
audiences: ["m365-admin","service-owner"]
tags: ["cloud-update","microsoft-365-apps","monitoring"]
sources:
  - title: "Update progress and health"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-progress-health"
    kind: "learn"
  - title: "New changes coming to cloud update"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-enhancements"
    kind: "learn"
  - title: "Requirements for cloud update"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-requirements"
    kind: "learn"
  - title: "Profile and channel assignment"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-profiles-channels"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 558249"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=558249"
    kind: "roadmap"
  - title: "Which administrators can open cloud update and its health views (Microsoft Entra admin center)"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    kind: "learn"
videos: []
related: ["m365-app-inventory-update-repair","m365-apps-cloud-update-export-improvements","m365-apps-cloud-update-simplified-channel-management","m365-apps-cloud-update-enhanced-rollout-waves","m365-apps-cloud-update-extended-rollback-support-for-monthly-enterprise-channel"]
controls:
  - governs: "Viewing update issues by error code and exporting affected device lists for a profile"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Cloud Update > profile > Issues"
      docs: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-progress-health"
    api: null
    note: "Selecting an issue opens a details pane with the impacted devices and an export option."
  - governs: "Which administrators can open cloud update and its health views"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Identity > Roles & admins > role > Add assignments"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    api:
      kind: "graph"
      call: "POST /v1.0/roleManagement/directory/roleAssignments"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    note: "Office Apps Administrator is the recommended role for cloud update; Global Reader does not support cloud update."
  - governs: "Which devices a cloud update profile manages, and so which appear in update health"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Cloud Update > profile > Settings > Device selection criteria"
      docs: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-profiles-channels"
    api: null
    note: "Assign Microsoft Entra groups or built-in channel groups; assignment also sets the device's update channel."
confidence: "high"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-06-15T23:00:45"
changes:
  - date: "2026-12-06"
    note: "New briefing: update health card, Issues and Devices tabs in cloud update, with roles, licensing and access controls."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 50 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 50
  confirmed: 46
  unconfirmed: 3
  contradicted: 1
  attempts: 1
  hash: "8771ef61ac557db5e8643b6f0bfc8f56"
---

## What's changing

Cloud update in the Microsoft 365 Apps admin center now explains why Microsoft 365 Apps updates fail. Microsoft Learn describes three views for each cloud update profile: an **update health card** on the Overview tab that summarises active update issues, the number of affected devices and the top issue; an **Issues** tab that groups devices by issue and shows the number of affected devices, the error code and a description of the issue; and a **Devices** tab with status summaries, filters and sortable columns for update status, version, update channel, rollout wave, error code and last contact time.

Selecting an issue opens a details pane that lists the impacted devices, offers an export of that device list and links to Microsoft's troubleshooting article for Office updates. Microsoft notes that many update issues are temporary and resolve after the device retries, so the view is aimed at devices that fail repeatedly.

The roadmap item is **Launched**, with a preview date of April CY2026 and a target of May CY2026, listed for General Availability and Preview, for the Worldwide (Standard Multi-Tenant) cloud on Desktop and Web. Microsoft's "New changes coming to cloud update" page lists the feature as rolling out May 2026 and cites Message center post MC1289720, added April 23, 2026.

## Why it matters

The roadmap item describes update health as expanding the existing update progress insights by grouping issues by error code with plain descriptions. For service owners measuring Microsoft 365 Apps currency, the Issues tab is the place to see whether a compliance gap is one widespread error affecting many devices or many unrelated ones, and the export gives a device list to hand to whoever fixes them.

The card and tabs appear on each cloud update profile without configuration, so there is nothing to switch on. The value depends on someone reviewing them after each release.

## Risk assessment

**Data exposure**
- The Devices tab shows device name, last user and last user email for each managed device, and the Issues pane exports device lists. Who sees this is governed by the admin roles cloud update supports (controls table, row 2).

**Security & identity**
- No new identity or permission model. Cloud update supports Office Apps Administrator (recommended), Security Administrator and Global Administrator; Global Reader is not supported for cloud update.

**Autonomy & actions**
- No new automated action: Microsoft describes the card and the Issues and Devices tabs as views for reviewing update issues and device status.

**Change & support**
- Exported device lists leave the admin centre; handle them like other device inventory exports that carry user names and email addresses.

## Cost and licensing

The "Requirements for cloud update" page states that users must be assigned one of: Microsoft 365 A3 or A5; Microsoft 365 Business Standard or Business Premium; Office 365 E3 or E5; or Microsoft 365 E3 or E5. Update health is part of cloud update and Microsoft publishes no separate licence, meter or price for it.

The indirect cost is admin time to work through the Issues tab each release cycle.

## Scope

- **Who sees it:** administrators of cloud update in the Microsoft 365 Apps admin center, for each cloud update profile (Current Channel and Monthly Enterprise Channel).
- **Devices covered:** devices managed by a cloud update profile, as set by the profile's **Device selection criteria**.
- **Roles:** Office Apps Administrator (recommended), Security Administrator or Global Administrator. Global Reader does not support cloud update.
- **Clouds:** the roadmap lists Worldwide (Standard Multi-Tenant). The requirements page lists Microsoft 365 operated by 21Vianet, Microsoft 365 GCC and Microsoft 365 GCC High and DoD as not supported plans for cloud update.
- **Platforms:** the roadmap lists Desktop and Web; cloud update manages Microsoft 365 Apps on Windows.

## Governance guidance

### Before rollout
- Confirm which administrators hold Office Apps Administrator, the role Microsoft recommends for cloud update, in the Microsoft Entra admin center.
- Check each profile's Device selection criteria so the devices you expect to monitor are the ones cloud update manages.

### At rollout
- Open the Issues tab for each cloud update profile and note the top error codes and how many devices each affects.
- Agree where exported device lists from the Issues pane are stored, since they identify devices and their last users.

### After rollout
- Review the Issues tab after each monthly release and work the error codes affecting the most devices first.
- Use the Devices tab filters by rollout wave and error code to see whether failures cluster in one wave or channel.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Viewing update issues by error code and exporting affected device lists for a profile</strong><br><small>Tenant</small><br><small class="controls__note">Selecting an issue opens a details pane with the impacted devices and an export option.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Cloud Update › profile › Issues <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-progress-health" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which administrators can open cloud update and its health views</strong><br><small>Tenant</small><br><small class="controls__note">Office Apps Administrator is the recommended role for cloud update; Global Reader does not support cloud update.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Identity › Roles &amp; admins › role › Add assignments <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/roleManagement/directory/roleAssignments</code> <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which devices a cloud update profile manages, and so which appear in update health</strong><br><small>Group</small><br><small class="controls__note">Assign Microsoft Entra groups or built-in channel groups; assignment also sets the device's update channel.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Cloud Update › profile › Settings › Device selection criteria <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-profiles-channels" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The update health card and the Issues and Devices tabs appear on each cloud update profile. Access follows the Microsoft Entra roles cloud update supports; Global Reader is listed as not supporting cloud update. Device selection criteria decides which devices cloud update manages, and therefore which appear in update health. Microsoft Learn documents no API for reading update health issues or setting profile assignment at the time of writing (December 2026).

## Open questions

- Is there, or will there be, a read-only role that can view update health without the rights to change cloud update settings? Watch the cloud update requirements page.
- Will update health data be available through Microsoft Graph or another API for reporting outside the admin centre? Watch the "New changes coming to cloud update" page.
- How long does an issue stay listed after the affected devices recover or leave the profile? Watch the Update progress and health page.

<!-- rationale
risk: Low. Update health is a reporting view inside cloud update, open only to the admin roles that cloud update already supports.
cost: Low. It comes with cloud update, which needs one of the Microsoft 365 or Office 365 plans on the requirements page; the cost is admin time to work through issues.
impact: Low. Administrators who use cloud update see the new card and tabs in the Microsoft 365 Apps admin center.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Security & identity / behaviour: Update health introduces no new identity or permission model. | Found: Searched: "cloud update" "update health" "permissions" "automatic". Read Requirements for cloud update, Update progress and health and New changes coming to cloud update; these document roles and reporting, but do not state that the identity or permission model is unchanged. | Fix: Remove 'No new identity or permission model.' Keep the following supported sentence listing the cloud update roles.
- [unsupported, major] Risk assessment: Change & support; Governance guidance: At rollout / behaviour: Exported Issues device lists contain user names and email addresses and identify devices' last users. | Found: Searched: "cloud update" "update health" "export" "email". Read Update progress and health and New changes coming to cloud update. They describe an impacted-device export and show user fields in views, but do not specify the exported columns. | Fix: Replace the Change & support bullet with 'Handle exported device lists like other device inventory exports.' Replace the At rollout storage bullet with 'Agree where exported device lists from the Issues pane are stored.' Do not assert user-name or email columns in that export.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Update health introduces no new automated action. | Found: Searched: "cloud update" "update health" "permissions" "automatic". Read Update progress and health and New changes coming to cloud update. They describe monitoring views and automatic update retries, but do not explicitly state that update health introduces no automated action. | Fix: Replace the bullet with 'Microsoft describes the card and the Issues and Devices tabs as views for reviewing update issues and device status.' Remove the categorical 'No new automated action' assertion.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; controls table row 1 / admin-path: The route for viewing issues and exporting affected devices is Microsoft 365 Apps admin center > Cloud Update > profile > Issues. | Found: Use the Issues tab to review update issues across devices in the selected profile. ... Select an issue to open a details pane that lists the impacted devices, provides an option to export the device list | Fix: The printed path reaches the correct page. Extend it to 'Cloud Update > profile > Issues > issue' to include the details pane used for export, keeping the export option in the note. The navigation into a profile is also documented in the already-cited https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-profiles-channels. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-progress-health
- [supported, minor] controls[1].api; controls table row 2 / command: POST /v1.0/roleManagement/directory/roleAssignments assigns a Microsoft Entra role at tenant scope. | Found: POST https://graph.microsoft.com/v1.0/roleManagement/directory/roleAssignments { "@odata.type": "#microsoft.graph.unifiedRoleAssignment", "principalId": "<Object ID of user or group>", "roleDefinitionId": "<ID of role definition>", "directoryScopeId": "/" } | Fix: Keep the call unchanged. Add to controls[1].note: 'The request body sets principalId to the user or role-assignable group, roleDefinitionId to the role definition, and directoryScopeId to / for tenant scope.' The cited page documents these properties. | Source: https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal
- [supported, minor] controls[2].ui; controls table row 3 / admin-path: Profile assignment is reached at Microsoft 365 Apps admin center > Cloud Update > profile > Settings > Device selection criteria. | Found: In the left navigation, expand **Cloud Update**, and then select the profile that you want to manage. ... select the **Settings** tab. ... Select **Device selection criteria**. ... Select **+ Add groups** ... or select **+ Add channels** | Fix: Keep the correct route to Device selection criteria and complete its note with: 'On that page, select + Add groups for Microsoft Entra groups or + Add channels for built-in channel groups.' Qualify the note with: 'This new assignment experience is rolling out gradually and might not be available in your tenant right away.' Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-profiles-channels. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-profiles-channels
- [contradicted, minor] Governance guidance: After rollout; controls table / consistency: The checklist tells administrators to use Devices tab filters, but no controls row represents those filters. | Found: Use the Devices tab filters by rollout wave and error code to see whether failures cluster in one wave or channel. ... Controls rows cover Issues/export, administrator role assignment and Device selection criteria, not Devices filters. | Fix: Remove the After rollout bullet directing use of the Devices tab filters, since that control has no table row. Do not add a control row as part of this correction.
-->
