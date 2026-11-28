---
title: "Microsoft Purview Endpoint DLP: device status data by query instead of export (Worldwide)"
slug: "microsoft-purview-endpoint-data-loss-prevention-endpoint-dlp-device-status-api-542792"
roadmapId: 542792
topic: "governance"
products: ["Microsoft Purview"]
summary: "In the Worldwide cloud, Endpoint DLP device health details from the Purview device onboarding page can be queried in Advanced hunting or through Microsoft Graph. Decide who may read the data; nothing else needs configuring."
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
      path: "Permissions > Microsoft Defender XDR > Roles > Create custom role > Choose permissions > Security operations"
      docs: "https://learn.microsoft.com/defender-xdr/create-custom-rbac-roles"
    api:
      kind: "graph"
      call: "POST /beta/roleManagement/defender/roleAssignments"
      docs: "https://learn.microsoft.com/graph/api/rbacapplicationmultiple-post-roleassignments?view=graph-rest-beta"
    note: "Security data basics (read) covers viewing advanced hunting and devices. The Graph side assigns an existing role; beta."
confidence: "medium"
created: "2026-11-28"
updated: "2026-11-28"
roadmapModified: "2026-04-28T22:45:03"
changes:
  - date: "2026-11-28"
    note: "New briefing: Endpoint DLP device status in the Advanced hunting DeviceInfo table and through Graph runHuntingQuery, for the Worldwide cloud."
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 69 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-28"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 69
  confirmed: 66
  unconfirmed: 0
  contradicted: 3
  attempts: 1
  hash: "8854b2e69a6c8eafc2754d7ad66c1b18"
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
- Grant a reporting app `ThreatHunting.Read.All` only, and record who holds its credential.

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
<tr><td data-label="Control"><strong>Which analysts hold a Defender role that can read Advanced hunting data</strong><br><small>Group</small><br><small class="controls__note">Security data basics (read) covers viewing advanced hunting and devices. The Graph side assigns an existing role; beta.</small></td><td data-label="Admin UI"><strong>Microsoft Defender portal</strong><br>Permissions › Microsoft Defender XDR › Roles › Create custom role › Choose permissions › Security operations <a href="https://learn.microsoft.com/defender-xdr/create-custom-rbac-roles" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/roleManagement/defender/roleAssignments</code> <a href="https://learn.microsoft.com/graph/api/rbacapplicationmultiple-post-roleassignments?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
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
impact: Low. Only compliance and security administrators who report on Endpoint DLP device health notice the change; users and devices see nothing new.
-->

<!-- verifier-findings (2026-11-28, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] summary / applicability: After deciding who may read the data, nothing else needs configuring. | Found: To use advanced hunting, turn on Microsoft Defender. | Fix: Remove '; nothing else needs configuring' from the summary. The blanket assurance does not carry the documented prerequisite to turn on Defender, and the briefing itself correctly says custom role enforcement also requires unified RBAC activation. | Source: https://learn.microsoft.com/defender-xdr/advanced-hunting-overview
- [contradicted, blocker] rationale: impact; What's changing; Why it matters / consistency: The impact rationale assures readers that users and devices see nothing new while the body says Microsoft has not stated what happens on arrival. | Found: Microsoft has not stated what happens on arrival for this capability. / users and devices see nothing new. | Fix: Replace the impact rationale's final clause 'users and devices see nothing new' with 'no source reviewed states that existing user or device behaviour changes'. Keep defaultState as unknown and the low impact judgement.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui; Governance controls table / admin-path: Permissions > Microsoft Defender XDR > Roles > Create custom role > Choose permissions > Security operations leads to configuring a custom Defender role. | Found: On the Permissions page, under Microsoft Defender XDR, select Roles > Create custom role. On the Choose permissions page, select each of the following as needed to configure permissions for that area: Security operations. | Fix: The printed path stops at permission selection, before choosing which analysts hold the role. Append ' > Assign users and data sources > Add assignment > Employees' to controls[2].ui.path and the rendered route; the cited page documents those remaining wizard steps. | Source: https://learn.microsoft.com/defender-xdr/create-custom-rbac-roles
- [supported, minor] controls[2].api; controls[2].note; Governance controls table / command: POST /beta/roleManagement/defender/roleAssignments assigns an existing Defender role. | Found: To create role assignment for a Defender provider: POST /roleManagement/defender/roleAssignments | Fix: Add to controls[2].note: 'The request body identifies the existing role with roleDefinitionId and the assigned users or groups with principalIds.' Cite https://learn.microsoft.com/graph/api/resources/unifiedroleassignmentmultiple?view=graph-rest-beta for those properties. That resource page lists only Cloud PC and Intune providers, whereas the cited create-operation page explicitly also lists Defender; note this documentation discrepancy. | Source: https://learn.microsoft.com/graph/api/rbacapplicationmultiple-post-roleassignments?view=graph-rest-beta
- [contradicted, minor] Governance guidance: At rollout; Governance controls / consistency: The checklist tells administrators to grant a reporting app ThreatHunting.Read.All, but no table row shows where application permission grants are configured. | Found: Grant a reporting app ThreatHunting.Read.All only, and record who holds its credential. / Table rows cover querying, Purview device status, and analyst Defender role assignments. | Fix: The At rollout instruction to grant a reporting app ThreatHunting.Read.All has no corresponding controls-table row for configuring the application permission grant. Remove that grant instruction from the checklist; retain the documented permission requirement in the API note and Risk assessment.
-->
