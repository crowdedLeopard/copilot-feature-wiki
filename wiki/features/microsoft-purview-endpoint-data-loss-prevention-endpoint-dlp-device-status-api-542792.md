---
title: "Microsoft Purview Endpoint DLP: device status data by query instead of export (Worldwide)"
slug: "microsoft-purview-endpoint-data-loss-prevention-endpoint-dlp-device-status-api-542792"
roadmapId: 542792
topic: "governance"
products: ["Microsoft Purview"]
summary: "In the Worldwide cloud, Endpoint DLP device health details from the Purview device onboarding page can be queried in Advanced hunting or through Microsoft Graph. Decide who may read the data."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "March CY2026"
previewDate: "February CY2026"
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Advanced hunting is a Microsoft Defender portal feature. Microsoft's Defender prerequisites page lists licences, such as Microsoft 365 E5 or A5 and Microsoft Defender for Endpoint, that give access to Defender portal features without additional cost. No separate licence or meter is published for this data."
audiences: ["compliance","security","m365-admin"]
tags: ["purview","endpoint-dlp","device-onboarding","advanced-hunting","defender-xdr","microsoft-graph","monitoring","data-export"]
sources:
  - title: "Microsoft 365 Roadmap 542792"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=542792"
    kind: "roadmap"
  - title: "Troubleshooting endpoint data loss prevention configuration and policy sync"
    url: "https://learn.microsoft.com/purview/dlp-edlp-tshoot-sync"
    kind: "learn"
  - title: "DeviceInfo"
    url: "https://learn.microsoft.com/defender-xdr/advanced-hunting-deviceinfo-table"
    kind: "learn"
  - title: "security: runHuntingQuery"
    url: "https://learn.microsoft.com/graph/api/security-security-runhuntingquery"
    kind: "docs"
  - title: "Microsoft Defender XDR prerequisites"
    url: "https://learn.microsoft.com/defender-xdr/prerequisites"
    kind: "learn"
  - title: "Get started with endpoint data loss prevention"
    url: "https://learn.microsoft.com/purview/endpoint-dlp-getting-started"
    kind: "learn"
  - title: "Proactively hunt for threats with advanced hunting in Microsoft Defender"
    url: "https://learn.microsoft.com/defender-xdr/advanced-hunting-overview"
    kind: "learn"
  - title: "Manage access to Microsoft Defender XDR with Microsoft Entra global roles"
    url: "https://learn.microsoft.com/defender-xdr/m365d-permissions"
    kind: "learn"
  - title: "Permissions in Microsoft Defender unified role-based access control (RBAC)"
    url: "https://learn.microsoft.com/defender-xdr/custom-permissions-details"
    kind: "learn"
  - title: "Create custom roles with Microsoft Defender unified RBAC"
    url: "https://learn.microsoft.com/defender-xdr/create-custom-rbac-roles"
    kind: "learn"
  - title: "Create unifiedRoleAssignmentMultiple"
    url: "https://learn.microsoft.com/graph/api/rbacapplicationmultiple-post-roleassignments?view=graph-rest-beta"
    kind: "docs"
  - title: "unifiedRoleAssignmentMultiple resource type"
    url: "https://learn.microsoft.com/graph/api/resources/unifiedroleassignmentmultiple?view=graph-rest-beta"
    kind: "docs"
videos: []
related: ["microsoft-purview-endpoint-data-loss-prevention-endpoint-dlp-device-status-api","endpoint-dlp","microsoft-purview-endpoint-data-loss-prevention-device-health-reporting-dashboard-559267","microsoft-purview-endpoint-data-loss-prevention-logged-in-user-details-on-the-purview-devi","microsoft-purview-data-loss-prevention-reduce-policy-sync-status-sla-on-the-purview-ui-fro"]
controls:
  - governs: "Querying Endpoint DLP device status (the DlpInfo column)"
    scope: "tenant"
    ui:
      surface: "Microsoft Defender portal"
      path: "Investigation & response > Hunting > Advanced hunting"
      docs: "https://learn.microsoft.com/purview/dlp-edlp-tshoot-sync"
    api:
      kind: "graph"
      call: "POST /v1.0/security/runHuntingQuery"
      docs: "https://learn.microsoft.com/graph/api/security-security-runhuntingquery"
    note: "The request body property Query carries the KQL, for example on the DeviceInfo table. Least-privileged permission: ThreatHunting.Read.All."
  - governs: "Per-device configuration status and policy sync status in Purview"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Device onboarding > Devices"
      docs: "https://learn.microsoft.com/purview/dlp-edlp-tshoot-sync"
    api:
      kind: "graph"
      call: "POST /v1.0/security/runHuntingQuery"
      docs: "https://learn.microsoft.com/graph/api/security-security-runhuntingquery"
    note: "The DlpInfo values correspond to the device information on this page; the API side is the same query route as row 1."
  - governs: "Which analysts hold a Defender role that can read Advanced hunting data"
    scope: "group"
    ui:
      surface: "Microsoft Defender portal"
      path: "Permissions > Microsoft Defender XDR > Roles > Create custom role > Choose permissions > Security operations > Assign users and data sources > Add assignment > Employees"
      docs: "https://learn.microsoft.com/defender-xdr/create-custom-rbac-roles"
    api:
      kind: "graph"
      call: "POST /beta/roleManagement/defender/roleAssignments"
      docs: "https://learn.microsoft.com/graph/api/rbacapplicationmultiple-post-roleassignments?view=graph-rest-beta"
    note: "Security data basics (read) covers viewing advanced hunting and devices. The Graph side assigns an existing role; beta. The request body identifies the existing role with roleDefinitionId and the assigned users or groups with principalIds."
confidence: "medium"
created: "2026-11-28"
updated: "2026-11-28"
roadmapModified: "2026-04-28T22:45:03"
changes:
  - date: "2026-11-28"
    note: "New briefing: Endpoint DLP device status in the Advanced hunting DeviceInfo table and through Graph runHuntingQuery, for the Worldwide cloud."
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 69 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-28"
    note: "Corrected: the summary no longer says nothing else needs configuring, the impact rationale matches the unstated default, the custom role path now reaches the assignment step, and the checklist no longer tells admins to grant an app permission."
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 79 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 74 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 81 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-26"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 81
  confirmed: 81
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "dacbf846112710048b32469256411236"
---

## What's changing

Endpoint DLP device status (the configuration, policy sync and readiness details shown for each device on the Purview device onboarding page) can be pulled by query instead of by manual export. The roadmap item calls this a "device status API" for feeding BI tools, dashboards and workflows. Microsoft Learn documents the matching capability as the `DlpInfo` column of the `DeviceInfo` table in Advanced hunting, in the Microsoft Defender portal, and notes that "Previously, you could get device attribute data manually through the Export functionality on the Device onboarding page". Learn does not use the name "device status API".

`DlpInfo` is a JSON object with eight properties: `IsDlpConfigurationValid`, `DlpPolicyLastModifiedTimeUTC`, `IsDlpEnabled`, `IsDefenderRealTimeProtectionEnabled`, `IsDefenderBehaviorMonitoringEnabled`, `HasDlpACBandwidthExceeded`, `HasDlpValidUpn` and `DlpUpn`. The Purview troubleshooting page says these values correspond to the device information on the DLP device onboarding page. Administrators query it in Advanced hunting with KQL (Kusto Query Language), or from a script through the Microsoft Graph `runHuntingQuery` method, which runs a KQL query against the advanced hunting schema. The `DeviceInfo` reference carries Microsoft's notice that some of its information relates to a prereleased product which may be substantially modified before release.

Microsoft has not stated what happens on arrival for this capability. Roadmap item 542792 covers the Worldwide (Standard Multi-Tenant) cloud on the Web platform. It is Launched, with release phases General Availability and Preview, a preview date of February CY2026 and a target of March CY2026. Microsoft lists the same feature for GCC, GCC High and DoD under roadmap item 559027 (Launched, April CY2026), which has [its own briefing](/features/microsoft-purview-endpoint-data-loss-prevention-endpoint-dlp-device-status-api/).

## Why it matters

For teams that export the device list from Purview on a schedule to track Endpoint DLP coverage, this replaces a manual step with a query that can feed a dashboard or an alerting workflow. It also puts DLP device health in the Defender portal's Advanced hunting, which in many organisations belongs to security operations rather than the compliance team that runs Purview, so the two teams need to agree who builds and owns the reports.

Microsoft has not stated a default for this capability, and no source says it changes anything for users or devices. What it does change is who can see DLP readiness and the user principal name (UPN) linked to each device: people who can read endpoint data in Advanced hunting, and any app granted the Graph hunting permission.

## Risk assessment

**Data exposure**
- `DlpInfo` adds `DlpUpn`, the UPN associated with each device, and DLP readiness flags to `DeviceInfo`. The Microsoft Entra roles Global Administrator and Security Administrator grant full read access to all advanced hunting data. Where an account is scoped to a set of devices in Defender for Endpoint role-based access control, it sees only data about those devices. Copies pulled into BI tools leave the Defender portal's access controls behind.

**Security & identity**
- Scheduled pulls through Graph need `ThreatHunting.Read.All`, delegated or application. The method accepts any KQL hunting query in its `Query` property, so treat a reporting app's credential as access to hunting data generally, not to this column alone.

**Autonomy & actions**
- No change: the documented operation is a query of existing data. It does not change devices, DLP policies or onboarding.

**Change & support**
- The `DeviceInfo` reference warns that if the organisation hasn't deployed the service in Microsoft Defender, queries that use the table won't work or return any results; confirm the column is populated before retiring exports.
- `DeviceInfo` is updated continuously and every update holds the device's full current data, so reports must take the latest row per device.

## Cost and licensing

- **Licence**: Advanced hunting is reached through the Microsoft Defender portal. The [Microsoft Defender XDR prerequisites](https://learn.microsoft.com/defender-xdr/prerequisites) page lists licences that give access to Microsoft Defender features via the Defender portal without any additional cost, among them Microsoft 365 E5 or A5, Microsoft 365 E3 with the Microsoft Defender Suite add-on, Microsoft 365 Business Premium and Microsoft Defender for Endpoint. Endpoint DLP itself is licensed as the [Get started with endpoint data loss prevention](https://learn.microsoft.com/purview/endpoint-dlp-getting-started) page directs, through the Microsoft 365 Enterprise plans and service descriptions.
- **Meter**: Microsoft publishes no separate licence, price or meter for the `DlpInfo` column or for this reporting use.
- **Indirect costs**: analyst time to write and maintain KQL reports, and storage and licensing of whatever BI tool receives the data.

## Scope

- **Devices**: Windows and macOS devices onboarded to Endpoint DLP, which the Purview troubleshooting page covers.
- **Who can query**: users with Advanced hunting access to endpoint data (see Governance controls), or apps granted `ThreatHunting.Read.All`.
- **Clouds**: Worldwide (Standard Multi-Tenant), as the roadmap record lists it. GCC, GCC High and DoD are roadmap item 559027.
- **Platform**: Web.
- **Query window**: `runHuntingQuery` looks back 30 days unless a `Timespan` is given.

## Governance guidance

### Before rollout
- Agree whether the compliance team or security operations owns Endpoint DLP device health reporting, since the data now sits in the Defender portal.
- Run `DeviceInfo | where DlpInfo != "" | project DlpInfo` in Advanced hunting and compare the device count with Settings > Device onboarding > Devices in the Purview portal.
- Give the analysts who build the reports a Defender unified RBAC custom role with Security data basics (read), assigned to the Microsoft Defender for Endpoint data source, rather than a broad Entra role.

### At rollout
- Build reports on the latest row per device, as the `DeviceInfo` sample query does with `arg_max` by `DeviceId`.
- Flag devices where `IsDlpConfigurationValid` or `IsDlpEnabled` is false and route them to the remediation steps on the Purview troubleshooting page.

### After rollout
- Stop scheduled manual exports from the Device onboarding page once the query results match them.
- Review membership of the custom role that grants Advanced hunting access each quarter.
- Watch for devices where `HasDlpValidUpn` is false or `HasDlpACBandwidthExceeded` is true, which point to users outside policy scope or the Advanced Classification bandwidth threshold.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Querying Endpoint DLP device status (the DlpInfo column)</strong><br><small>Tenant</small><br><small class="controls__note">The request body property Query carries the KQL, for example on the DeviceInfo table. Least-privileged permission: ThreatHunting.Read.All.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Investigation &amp; response › Hunting › Advanced hunting <a href="https://learn.microsoft.com/purview/dlp-edlp-tshoot-sync" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/security/runHuntingQuery</code> <a href="https://learn.microsoft.com/graph/api/security-security-runhuntingquery" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Per-device configuration status and policy sync status in Purview</strong><br><small>Tenant</small><br><small class="controls__note">The DlpInfo values correspond to the device information on this page; the API side is the same query route as row 1.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Device onboarding › Devices <a href="https://learn.microsoft.com/purview/dlp-edlp-tshoot-sync" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/security/runHuntingQuery</code> <a href="https://learn.microsoft.com/graph/api/security-security-runhuntingquery" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which analysts hold a Defender role that can read Advanced hunting data</strong><br><small>Group</small><br><small class="controls__note">Security data basics (read) covers viewing advanced hunting and devices. The Graph side assigns an existing role; beta. The request body identifies the existing role with roleDefinitionId and the assigned users or groups with principalIds.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Permissions › Microsoft Defender XDR › Roles › Create custom role › Choose permissions › Security operations › Assign users and data sources › Add assignment › Employees <a href="https://learn.microsoft.com/defender-xdr/create-custom-rbac-roles" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/roleManagement/defender/roleAssignments</code> <a href="https://learn.microsoft.com/graph/api/rbacapplicationmultiple-post-roleassignments?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- Creating a Defender unified RBAC custom role needs at least Security Administrator in Microsoft Entra ID, or all **Authorization** permissions in Defender unified RBAC. The Defender portal enforces new or imported custom roles only once the unified RBAC model is activated.
- Microsoft Defender for Endpoint device groups govern per-device visibility alongside unified RBAC, so an analyst may see `DlpInfo` only for devices in their device groups.
- The Graph call in the table is a beta operation, and use of beta APIs in production applications is not supported. The request assigns an existing role; it needs `RoleManagement.ReadWrite.Defender`.

## Open questions

- Is the "device status API" in the roadmap item the `DlpInfo` column reached through Advanced hunting and `runHuntingQuery`, or is a separate endpoint planned? Watch the Purview troubleshooting page and Message center.
- Why does the record list both Preview and General Availability, and does the prerelease notice on the `DeviceInfo` reference still apply to `DlpInfo`?
- Are devices onboarded to Purview but outside Defender for Endpoint device groups visible in `DlpInfo` to scoped analysts?
- Will Microsoft add the Purview device list's other attributes, such as Last seen and Defender engine version, to `DlpInfo`?

<!-- rationale
risk: Low. The documented route is a read-only query of device data that already exists; the exposure is who can read each device's DLP status and user principal name, which Defender roles govern.
cost: Low. Advanced hunting comes with the Defender licences on Microsoft's prerequisites list; Microsoft publishes no separate licence or meter for this data, so the cost is analyst time to build reports.
impact: Low. Only compliance and security administrators who report on Endpoint DLP device health notice the change; no source reviewed states that existing user or device behaviour changes.
-->

<!-- verifier-findings (2026-12-26, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls; Governance guidance: Before rollout / admin-path: Per-device configuration and policy sync status is reached through Microsoft Purview portal > Settings > Device onboarding > Devices. | Found: Sign in to the Microsoft Purview portal > Settings (gear icon in the upper right corner) > Device onboarding > Devices. Select a device to open the details pane for more information on the configuration status. | Fix: Extend controls[1].ui.path and its rendered table path to 'Settings > Device onboarding > Devices > device'. The cited page opens a device's details pane for its configuration and policy sync status. Leave the checklist's path to the device list unchanged. | Source: https://learn.microsoft.com/purview/dlp-edlp-tshoot-sync
- [supported, minor] controls[2].api; Governance controls / command: POST /beta/roleManagement/defender/roleAssignments assigns an existing Defender role. | Found: To create role assignment for a Defender provider: POST /roleManagement/defender/roleAssignments. APIs under the /beta version in Microsoft Graph are subject to change. | Fix: Append to controls[2].note: 'The create-operation reference lists Defender as supported, although the unifiedRoleAssignmentMultiple resource reference lists only Cloud PC and Microsoft Intune.' The other reference is https://learn.microsoft.com/graph/api/resources/unifiedroleassignmentmultiple?view=graph-rest-beta, already cited by the briefing. Keep the operation unchanged. | Source: https://learn.microsoft.com/graph/api/rbacapplicationmultiple-post-roleassignments?view=graph-rest-beta
- [supported, minor] Governance guidance: After rollout / behaviour: A false HasDlpValidUpn flag points to users outside policy scope. | Found: Valid user: This indicates if the currently logged on user has a corresponding Entra ID account and is in scope of a DLP policy that's targeted at Devices. HasDlpValidUpn: Indicates whether the device is associated with a valid user principal name (UPN). | Fix: Replace the final After rollout bullet with 'Watch for devices where HasDlpValidUpn is false or HasDlpACBandwidthExceeded is true, which point to an invalid user principal name or the DLP Advanced Classification bandwidth threshold.' The cited description does not make policy scope the sole explanation for an invalid user flag. | Source: https://learn.microsoft.com/purview/dlp-edlp-tshoot-sync
-->
