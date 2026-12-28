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
  - title: "Assign Microsoft Entra roles"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    kind: "learn"
videos: []
related: ["m365-app-inventory-update-repair","m365-apps-cloud-update-export-improvements","m365-apps-cloud-update-simplified-channel-management","m365-apps-cloud-update-enhanced-rollout-waves","m365-apps-cloud-update-extended-rollback-support-for-monthly-enterprise-channel"]
controls:
  - governs: "Viewing update issues by error code and exporting affected device lists for a profile"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Cloud Update > profile > Issues > issue"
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
    note: "Select + Add groups for Microsoft Entra groups or + Add channels for built-in channel groups. This experience is rolling out gradually and might not be available in your tenant right away."
confidence: "high"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-06-15T23:00:45"
changes:
  - date: "2026-12-06"
    note: "New briefing: update health card, Issues and Devices tabs in cloud update, with roles, licensing and access controls."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 50 statements contradicted, 3 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Corrected: removed unsupported claims about identity model, automated actions and export columns; extended the Issues path to the issue pane; noted device selection is rolling out gradually; dropped the Devices-filter checklist step."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 56 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 65 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 68 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 68
  confirmed: 68
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "f7ba22f3e548eb70e88b517ae874979e"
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
- Cloud update supports Office Apps Administrator (recommended), Security Administrator and Global Administrator; Global Reader is not supported for cloud update.

**Autonomy & actions**
- Microsoft describes the card and the Issues and Devices tabs as views for reviewing update issues and device status.

**Change & support**
- Handle exported device lists like other device inventory exports.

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
- Agree where exported device lists from the Issues pane are stored.

### After rollout
- Review the Issues tab after each monthly release and work the error codes affecting the most devices first.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Viewing update issues by error code and exporting affected device lists for a profile</strong><br><small>Tenant</small><br><small class="controls__note">Selecting an issue opens a details pane with the impacted devices and an export option.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Cloud Update › profile › Issues › issue <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-progress-health" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which administrators can open cloud update and its health views</strong><br><small>Tenant</small><br><small class="controls__note">Office Apps Administrator is the recommended role for cloud update; Global Reader does not support cloud update.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Identity › Roles &amp; admins › role › Add assignments <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/roleManagement/directory/roleAssignments</code> <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which devices a cloud update profile manages, and so which appear in update health</strong><br><small>Group</small><br><small class="controls__note">Select + Add groups for Microsoft Entra groups or + Add channels for built-in channel groups. This experience is rolling out gradually and might not be available in your tenant right away.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Cloud Update › profile › Settings › Device selection criteria <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-profiles-channels" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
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

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].api; Governance controls: row 2 / command: POST /v1.0/roleManagement/directory/roleAssignments assigns a Microsoft Entra role at tenant scope. | Found: POST https://graph.microsoft.com/v1.0/roleManagement/directory/roleAssignments { "@odata.type": "#microsoft.graph.unifiedRoleAssignment", "principalId": "<Object ID of user or group>", "roleDefinitionId": "<ID of role definition>", "directoryScopeId": "/" } | Fix: Keep the call unchanged. Append to controls[1].note and the rendered row note: 'The request body identifies the assignee with principalId, the role with roleDefinitionId, and tenant scope with directoryScopeId set to "/".' These properties are documented at https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal. | Source: https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal
- [supported, minor] controls[2].ui; Governance controls: row 3 / admin-path: Microsoft 365 Apps admin center > Cloud Update > profile > Settings > Device selection criteria reaches the page for profile assignment. | Found: expand **Cloud Update**, and then select the profile that you want to manage. ... select the **Settings** tab. ... Select **Device selection criteria**. ... Select **+ Add groups** to add Microsoft Entra groups | Fix: Extend controls[2].ui.path and the rendered path to 'Cloud Update > profile > Settings > Device selection criteria > + Add groups'. Keep the existing note identifying '+ Add channels' as the alternative for built-in channel groups. Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-profiles-channels. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-profiles-channels
-->
