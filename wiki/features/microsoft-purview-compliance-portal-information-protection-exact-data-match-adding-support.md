---
title: "Microsoft Purview: role-based access control for Exact Data Match upload authorisation"
slug: "microsoft-purview-compliance-portal-information-protection-exact-data-match-adding-support"
roadmapId: 176155
topic: "governance"
products: ["Microsoft Purview"]
summary: "Microsoft plans to let Purview customers use RBAC instead of the EDM_DataUploaders security group to authorise Exact Data Match uploads. Still in development; today's group method continues to apply and nothing needs changing yet."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "EDM-based classification is included in Office 365 E5, Microsoft 365 E5, Microsoft Purview Suite (formerly known as Microsoft 365 E5 Compliance), and Microsoft E5/A5 Information Protection and Governance. Nothing specific to RBAC upload authorisation is published."
audiences: ["security","compliance","m365-admin"]
tags: ["purview","exact-data-match","information-protection","sensitive-information-types","authorisation","least-privilege"]
sources:
  - title: "Hash and upload the sensitive information source table for exact data match sensitive information types"
    url: "https://learn.microsoft.com/purview/sit-get-started-exact-data-match-hash-upload"
    kind: "learn"
  - title: "Get started with exact data match sensitive information types in Microsoft Purview"
    url: "https://learn.microsoft.com/purview/sit-get-started-exact-data-match-based-sits-overview"
    kind: "learn"
  - title: "Create notifications for exact data match activities"
    url: "https://learn.microsoft.com/purview/sit-edm-notifications-activities"
    kind: "learn"
  - title: "Permissions in the Microsoft Purview portal"
    url: "https://learn.microsoft.com/purview/purview-permissions"
    kind: "learn"
  - title: "Roles and role groups in Microsoft Defender for Office 365 and Microsoft Purview"
    url: "https://learn.microsoft.com/defender-office-365/scc-permissions"
    kind: "learn"
  - title: "Roles across Microsoft services"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/m365-workload-docs"
    kind: "learn"
  - title: "Learn about exact data match based sensitive information types"
    url: "https://learn.microsoft.com/purview/sit-learn-about-exact-data-match-based-sits"
    kind: "learn"
  - title: "Create, edit, or delete a security group in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-365/admin/email/create-edit-or-delete-a-security-group"
    kind: "learn"
  - title: "Add members"
    url: "https://learn.microsoft.com/graph/api/group-post-members?view=graph-rest-1.0"
    kind: "learn"
  - title: "Add-RoleGroupMember"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember?view=exchange-ps"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 176155"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=176155"
    kind: "roadmap"
videos: []
related: ["sensitive-information-types","classifiers"]
controls:
  - governs: "Who may upload EDM data today: EDM_DataUploaders security group membership"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Teams & groups > Active teams and groups > Security groups > security group > Members > View all and manage members"
      docs: "https://learn.microsoft.com/microsoft-365/admin/email/create-edit-or-delete-a-security-group"
    api:
      kind: "graph"
      call: "POST /v1.0/groups/{group-id}/members/$ref"
      docs: "https://learn.microsoft.com/graph/api/group-post-members?view=graph-rest-1.0"
    note: "Today's method, not the planned RBAC option. Groups Administrator, User Administrator or Global Administrator can add members per the EDM upload page. The request body sets @odata.id."
  - governs: "Who may upload EDM data through RBAC: Exact Data Match Upload Admins role group membership"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and scopes > Role groups > Role groups for Microsoft Purview solutions > Exact Data Match Upload Admins > Edit > Edit members of the role group > Choose users"
      docs: "https://learn.microsoft.com/purview/purview-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember -Identity \"Exact Data Match Upload Admins\" -Member <user-UPN>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember?view=exchange-ps"
    note: "Security & Compliance PowerShell. Needs an admin account assigned the Role management role. Its relationship to the EDM_DataUploaders requirement and to the roadmap item is not stated."
confidence: "medium"
created: "2026-11-25"
updated: "2026-12-21"
roadmapModified: "2025-08-20T23:00:26"
changes:
  - date: "2026-11-25"
    note: "First briefing for this roadmap item: documents today's EDM_DataUploaders method and records that the RBAC option is not yet described on Learn."
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 46 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-11-25"
    note: "Correction: default state set to not stated, licensing set to included in the E5 subscriptions Learn lists for EDM, upload-group wording narrowed, and the role-holder review step removed."
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 47 statements confirmed"
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 50 statements confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 50 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-21"
    note: "Correction: the RBAC row now gives the Exact Data Match Upload Admins role group in the Purview portal and Add-RoleGroupMember; role, role-management and audit statements narrowed to what Microsoft documents."
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 57 statements confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 60 statements confirmed"
version: 3
verification:
  status: "verified"
  date: "2026-12-28"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 60
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "927279ef2938a32549db0d83d419c77d"
---

## What's changing

The roadmap item states that Microsoft Purview customers will be able to choose role-based access control (RBAC) to authorise users to upload data to the Exact Data Match (EDM) service, instead of relying on the EDM_DataUploaders security group. The item covers Microsoft Purview, Worldwide (Standard Multi-Tenant), on the web, with General Availability as the release phase.

The roadmap still says In development, but Microsoft's [roles reference](https://learn.microsoft.com/defender-office-365/scc-permissions) documents Exact Data Match Upload Admin in the Exact Data Match Upload Admins role group. The hash-and-upload instructions still require EDM_DataUploaders membership; the relationship between these authorisation methods is not stated. On the hash-and-upload page, the account used with the EDM Upload Agent "must be added to the EDM_DataUploaders security group", and the agent asks the person to sign in with that account when authorising. Administrators who can create security groups and add members, such as the Groups Administrator and User Administrator roles, maintain that group.

The roadmap status is In development with a target of December CY2025. That month has passed at the time of writing (November 2026) and the record, last modified on 20 August 2025, still shows In development. Treat the date as a target that has not been met, not as a delivery date.

## Why it matters

EDM upload rights decide who can load a hashed copy of your most sensitive tables (patient, customer or employee records) into Purview. The hash-and-upload page's upload authorisation relies on membership of the EDM_DataUploaders security group. The planned option would let the same decision follow the role-based approach Purview uses elsewhere, which fits Microsoft's own advice on the upload page to use roles with the fewest permissions.

Microsoft has not stated the RBAC control's default on arrival; no source says existing behaviour changes. If nobody acts, the roadmap describes a choice, and the documented EDM_DataUploaders requirement stays the documented method. The decision that matters is whether, once Microsoft publishes the details, you move the upload authorisation to RBAC or keep the group.

## Risk assessment

**Data exposure**
- The people who can upload decide what source data reaches the EDM service. Today that is whoever is in the EDM_DataUploaders group; keep the membership short and reviewed.
- Microsoft Learn does not yet say whether the group and the RBAC option can both authorise uploads at the same time. Until it does, assume a user already in the group keeps that right.

**Security & identity**
- The Learn page for the current method lists Groups Administrator, User Administrator and Global Administrator as roles that can create the group and add members, and marks Global Administrator as "don't use". Whoever controls the group controls who can upload, so review who holds those roles.
- Microsoft documents the Exact Data Match Upload Admin role, assigned by default to the Exact Data Match Upload Admins role group, as allowing EDM uploads. An admin account assigned the Role management role can manage membership of Microsoft Purview role groups.
- Microsoft documents role-group membership changes under the SecurityComplianceRBAC record type, including Add-RoleGroupMember, Remove-RoleGroupMember and Update-RoleGroupMember. RBAC attribution on the EDM upload event itself is not stated.

**Autonomy & actions**
- No change: the roadmap describes authorisation of human upload, with no autonomous or agent behaviour.

**Change & support**
- Scripts and runbooks that sign the EDM Upload Agent in with a group member may need review when the RBAC option is documented; whether the agent's commands change is not stated.
- The December CY2025 target has passed with status still In development, so avoid planning a migration date around it.

## Cost and licensing

EDM-based classification is included in Office 365 E5, Microsoft 365 E5, Microsoft Purview Suite (formerly known as Microsoft 365 E5 Compliance), and Microsoft E5/A5 Information Protection and Governance, according to the [EDM notifications page](https://learn.microsoft.com/purview/sit-edm-notifications-activities). Nothing specific to RBAC upload authorisation is published.

Microsoft Learn's EDM overview names no licence for EDM and says to see the Microsoft 365 security and compliance licensing guidance "for complete licensing information". The hash-and-upload page lists a work or school Microsoft 365 account, a supported computer and a data file as prerequisites; it names no separate meter.

A licence or charge specific to RBAC upload authorisation is not yet published. The cost the sources support is admin time to review group membership and, later, to move authorisation if you choose to.

## Scope

The roadmap record lists Microsoft Purview, Worldwide (Standard Multi-Tenant), the Web platform and General Availability. No US Government cloud is listed on the roadmap item.

The audience is whoever uploads EDM source tables and whoever administers the EDM_DataUploaders group. Microsoft's EDM overview says you must be a Global Admin, Compliance Admin or Exchange Admin to perform the tasks it describes. Microsoft documents the Exact Data Match Upload Admin role, assigned by default to the Exact Data Match Upload Admins role group, as allowing EDM uploads; an admin account assigned the Role management role can manage membership of Microsoft Purview role groups. Rollout mechanics for the RBAC option are not yet published. Additional upload-agent prerequisites specific to RBAC are not stated.

## Governance guidance

### Before rollout
- Inventory the members of the EDM_DataUploaders group and remove accounts that no longer load EDM data (see the first controls row).
- Record which scripts or scheduled jobs sign the EDM Upload Agent in, and with which account.

### At rollout
- Watch Message center and the EDM hash-and-upload page for Microsoft's description of the RBAC option before changing any authorisation.
- Keep the group in place until Microsoft documents how the two methods interact.

### After rollout
- Test an upload with a non-production data store under the new authorisation before moving production uploads.
- Re-check the list of people able to upload after any change.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who may upload EDM data today: EDM_DataUploaders security group membership</strong><br><small>Group</small><br><small class="controls__note">Today's method, not the planned RBAC option. Groups Administrator, User Administrator or Global Administrator can add members per the EDM upload page. The request body sets @odata.id.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Teams &amp; groups › Active teams and groups › Security groups › security group › Members › View all and manage members <a href="https://learn.microsoft.com/microsoft-365/admin/email/create-edit-or-delete-a-security-group" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/groups/{group-id}/members/$ref</code> <a href="https://learn.microsoft.com/graph/api/group-post-members?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who may upload EDM data through RBAC: Exact Data Match Upload Admins role group membership</strong><br><small>Tenant</small><br><small class="controls__note">Security &amp; Compliance PowerShell. Needs an admin account assigned the Role management role. Its relationship to the EDM_DataUploaders requirement and to the roadmap item is not stated.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and scopes › Role groups › Role groups for Microsoft Purview solutions › Exact Data Match Upload Admins › Edit › Edit members of the role group › Choose users <a href="https://learn.microsoft.com/purview/purview-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &quot;Exact Data Match Upload Admins&quot; -Member &lt;user-UPN&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Today's control is membership of the EDM_DataUploaders security group, managed in the Microsoft 365 admin center or with Microsoft Graph. It governs who can use the EDM Upload Agent to upload; it is not the RBAC option the roadmap describes.

The roadmap still says In development, but Microsoft's roles reference documents Exact Data Match Upload Admin in the Exact Data Match Upload Admins role group. The hash-and-upload instructions still require EDM_DataUploaders membership; the relationship between these authorisation methods is not stated.

## Open questions

- Will the EDM_DataUploaders group keep working alongside RBAC, or does choosing RBAC replace it? Watch Message center.
- Does the EDM Upload Agent's authorisation step change when RBAC is used?
- Will the roadmap target of December CY2025 be updated, given that it has passed?
- Is there a licence or meter specific to this option? Watch the Microsoft 365 licensing guidance.

<!-- rationale
risk: Low. The roadmap describes an optional way to authorise uploads of EDM source data; it does not describe new data access. Rated on today's group-based method continuing.
cost: Low. The only cost the sources show is admin time to change who may upload; a licence statement specific to this change is not yet published.
impact: Low. Only the administrators and data stewards who hash and upload EDM source tables would notice; end users do not.
-->
