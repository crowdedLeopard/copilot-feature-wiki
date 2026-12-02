---
title: "Microsoft Intune: Endpoint Privilege Management operational dashboard for rollout status, elevations and rule suggestions"
slug: "microsoft-intune-intune-suite-operational-dashboard-to-gain-insight-on-epm-status-and-elev"
roadmapId: 491027
topic: "governance"
products: ["Microsoft Intune"]
summary: "Microsoft plans an Endpoint Privilege Management dashboard in Intune showing rollout status, elevations and suggested rules. Check who holds the View Reports permission and what devices report."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop"]
targetDate: "October CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "add-on"
  notes: "Microsoft Learn says EPM reports require a subscription in addition to Intune Plan 1 or Plan 2. Microsoft also documents EPM through the Intune Suite and Microsoft 365 E5 (rolling out). No dashboard-specific price is published."
audiences: ["m365-admin","security"]
tags: ["endpoint-privilege-management","intune","intune-suite","least-privilege","intune-rbac","monitoring","scope-tags","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft Intune: Intune Suite - Operational dashboard to gain insight on EPM status and elevations."
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=491027"
    kind: "roadmap"
  - title: "Reports for Endpoint Privilege Management"
    url: "https://learn.microsoft.com/intune/epm/monitor-reports"
    kind: "learn"
  - title: "Managing elevation settings with Endpoint Privilege Management"
    url: "https://learn.microsoft.com/intune/epm/manage-elevation-settings"
    kind: "learn"
  - title: "Plan and Prepare for Endpoint Privilege Management Deployment"
    url: "https://learn.microsoft.com/intune/epm/deployment-planning"
    kind: "learn"
  - title: "In development for Microsoft Intune"
    url: "https://learn.microsoft.com/intune/whats-new/in-development"
    kind: "learn"
  - title: "What's new in Microsoft Intune"
    url: "https://learn.microsoft.com/intune/whats-new/"
    kind: "learn"
  - title: "Microsoft Intune advanced capabilities"
    url: "https://learn.microsoft.com/intune/fundamentals/advanced-capabilities"
    kind: "learn"
  - title: "Creating elevation rules with Endpoint Privilege Management"
    url: "https://learn.microsoft.com/intune/epm/create-elevation-rules"
    kind: "learn"
  - title: "Which administrators can view EPM reports and the Overview dashboard (custom role permission) (Microsoft Intune admin center)"
    url: "https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role"
    kind: "learn"
  - title: "Which administrators can view EPM reports and the Overview dashboard (custom role permission) (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-rbac-roledefinition-create?view=graph-rest-1.0"
    kind: "learn"
  - title: "Viewing and exporting EPM elevation data shown on the dashboard (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-devices-privilegemanagementelevation-list?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["intune-rbac","microsoft-intune-intune-suite-improved-elevation-detection","microsoft-intune-intune-suite-support-approvals-can-now-be-requested-by-non-primary-users","microsoft-intune-intune-suite-endpoint-privilege-management-virtual-account-support","microsoft-intune-intune-suite-endpoint-privilege-management-on-single-session-azure-virtua"]
controls:
  - governs: "Which administrators can view EPM reports and the Overview dashboard (custom role permission)"
    scope: "tenant"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Tenant administration > Roles > All roles > Create > Basics > Permissions > Endpoint Privilege Management Policy Authoring > View Reports"
      docs: "https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role"
    api:
      kind: "graph"
      call: "POST /v1.0/deviceManagement/roleDefinitions"
      docs: "https://learn.microsoft.com/graph/api/intune-rbac-roledefinition-create?view=graph-rest-1.0"
    note: "Enable Endpoint Privilege Management Policy Authoring > View Reports. The request body sets rolePermissions. Built-in roles with View Reports also grant access."
  - governs: "How much elevation data devices report to Intune for the dashboard"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Endpoint security > Endpoint Privilege Management > Policies > Create Policy > Windows > Windows elevation settings policy > Create > Basics > Configuration settings > Reporting scope"
      docs: "https://learn.microsoft.com/intune/epm/manage-elevation-settings"
    api: null
    note: "Applies when Send elevation data for reporting is Yes. Default: Diagnostic data and all endpoint elevations. Device-scoped setting."
  - governs: "Viewing and exporting EPM elevation data shown on the dashboard"
    scope: "tenant"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Endpoint security > Endpoint Privilege Management > Overview"
      docs: "https://learn.microsoft.com/intune/epm/monitor-reports"
    api:
      kind: "graph"
      call: "GET /beta/deviceManagement/privilegeManagementElevations"
      docs: "https://learn.microsoft.com/graph/api/intune-devices-privilegemanagementelevation-list?view=graph-rest-beta"
    note: "Read-only monitoring. Beta API; least-privileged permission listed is DeviceManagementManagedDevices.Read.All. Report data is retained for 30 days."
confidence: "medium"
created: "2026-12-01"
updated: "2026-12-02"
roadmapModified: "2025-09-09T23:15:14"
changes:
  - date: "2026-12-01"
    note: "New briefing: planned EPM operational dashboard, with the current Overview tab, View Reports permission, Reporting scope and Graph export documented."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 65 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-02"
    note: "Corrected: removed claims that the planned dashboard is read-only and changes nothing on devices; fixed the Intune Plan 2 licensing statement; extended the custom-role path to View Reports."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 74 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-02"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 74
  confirmed: 72
  unconfirmed: 0
  contradicted: 2
  attempts: 2
  hash: "8e8e1af8457d04f32c9e956a93f7d57c"
---

## What's changing

Microsoft plans an operational dashboard for Endpoint Privilege Management (EPM, the Intune Suite capability that lets standard users run approved files with administrator rights). The roadmap item states that the dashboard "focuses EPM insights on rollout status as well as elevations in the environment and suggestions for new rules to create."

Microsoft Learn already documents an **Overview** tab under **Endpoint security > Endpoint Privilege Management** in the Microsoft Intune admin center, described as "a readiness dashboard for moving admin users to standard users". Its tiles, drawn from the last 48 hours, count users with only unmanaged, mixed or only managed elevations, and list frequently unmanaged elevations, files frequently approved by support and frequently denied elevations, with **Elevation trends** at the bottom. Several tiles are described as pointing to files that need new or refined elevation rules. Microsoft has not said whether this Overview tab is the dashboard the roadmap item describes, and Learn does not describe a rollout status view.

The dashboard is fed by the same data as the EPM reports. EPM report data is retained for 30 days and processed once every 24 hours, and what a device reports depends on the **Reporting scope** in its Windows elevation settings policy.

The roadmap item is **In development**, targeted for **October CY2025**, for general availability on Desktop in Worldwide, GCC, GCC High and DoD. That target has passed while the status remains In development.

## Why it matters

For a service owner moving users off local administrator rights, this view is where the evidence for that move sits: which users still elevate outside EPM, which files keep being denied, and which support-approved files could move to a rule. It shapes the elevation rules an administrator writes next, so the quality of what it shows depends on devices reporting all endpoint elevations rather than diagnostic data only.

Microsoft has not stated whether the planned dashboard appears automatically for tenants with EPM. No source says existing EPM behaviour or reports change when it arrives. The main decision is who can see it: the data names users, devices and files.

## Risk assessment

**Data exposure**
- The EPM reports behind the dashboard list the file name, user and device for each elevation, and business justifications entered by users can be reviewed when the Reporting scope includes endpoint elevations. Access requires the **Endpoint Privilege Management Policy Authoring > View Reports** permission.
- Microsoft's in-development list says it is fixing how scope tags work with EPM reports so that they display details only for the users and devices the viewer is scoped to view. Confirm how your scope tags apply to EPM reports before giving regional administrators View Reports.

**Security & identity**
- Built-in roles that include View Reports are Endpoint Privilege Manager, Endpoint Privilege Reader, Endpoint Security Manager and Read Only Operator. Holders of Read Only Operator therefore see EPM report data.

**Autonomy & actions**
- No source says existing EPM behaviour or elevation prompts change when the planned dashboard arrives. The roadmap describes the dashboard as showing insights and suggestions for new rules to create; elevation rules take effect through Windows elevation rules policies an administrator assigns.

**Change & support**
- Rules created in response to the tiles carry the usual EPM risk: Microsoft recommends a required file path in every rule type, including rules created automatically from the Elevation report.

## Cost and licensing

The **Reports for Endpoint Privilege Management** Learn page says the feature "requires a subscription in addition to Microsoft Intune Plan 1 or Plan 2". The advanced-capabilities page lists several licensing routes for the collection of capabilities; it does not say that Intune Plan 2 includes EPM. Microsoft's What's new for the week of June 29, 2026 says Microsoft 365 E5 includes Endpoint Privilege Management, rolling out gradually with eligible tenants provisioned automatically.

A trial of an advanced capability runs 90 days for up to 250 users per tenant. Microsoft has published no separate price for the dashboard; the indirect cost is administrator time reviewing tiles and writing rules.

## Scope

- **Who sees it:** Intune administrators holding a role with EPM View Reports (see the controls table).
- **Devices:** Windows devices with a Windows elevation settings policy that enables EPM and sends elevation data for reporting; the roadmap lists the Desktop platform.
- **Clouds:** Worldwide, GCC, GCC High and DoD, as the roadmap record lists them.
- **Prerequisite:** an EPM licence, and a Reporting scope that includes elevations; with **Diagnostic data only**, information about file elevations is not reported to Intune.
- **Rollout:** In development, targeted for October CY2025; Microsoft has not published a rollout window.

## Governance guidance

### Before rollout
- List who holds Endpoint Privilege Manager, Endpoint Privilege Reader, Endpoint Security Manager or Read Only Operator, and any custom role with EPM View Reports, under Tenant administration > Roles.
- Check the Reporting scope in each Windows elevation settings policy; devices set to Diagnostic data only send no elevation details for the dashboard to show.
- Decide whether regional administrators should see EPM report data before the scope tags fix for EPM reports reaches your tenant.

### At rollout
- Compare the new dashboard with the current Overview tab and note which tiles cover rollout status and rule suggestions.

### After rollout
- Review the frequently denied and frequently unmanaged tiles weekly and turn recurring files into elevation rules where justified.
- Export elevation data through the Microsoft Graph list operation if you need it beyond the 30-day retention.
- Watch Message center and the Learn EPM reports page for changes to roles or data shown.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which administrators can view EPM reports and the Overview dashboard (custom role permission)</strong><br><small>Tenant</small><br><small class="controls__note">Enable Endpoint Privilege Management Policy Authoring &gt; View Reports. The request body sets rolePermissions. Built-in roles with View Reports also grant access.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Tenant administration › Roles › All roles › Create › Basics › Permissions › Endpoint Privilege Management Policy Authoring › View Reports <a href="https://learn.microsoft.com/intune/fundamentals/role-based-access-control/create-custom-role" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceManagement/roleDefinitions</code> <a href="https://learn.microsoft.com/graph/api/intune-rbac-roledefinition-create?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>How much elevation data devices report to Intune for the dashboard</strong><br><small>Group</small><br><small class="controls__note">Applies when Send elevation data for reporting is Yes. Default: Diagnostic data and all endpoint elevations. Device-scoped setting.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Endpoint security › Endpoint Privilege Management › Policies › Create Policy › Windows › Windows elevation settings policy › Create › Basics › Configuration settings › Reporting scope <a href="https://learn.microsoft.com/intune/epm/manage-elevation-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Viewing and exporting EPM elevation data shown on the dashboard</strong><br><small>Tenant</small><br><small class="controls__note">Read-only monitoring. Beta API; least-privileged permission listed is DeviceManagementManagedDevices.Read.All. Report data is retained for 30 days.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Endpoint security › Endpoint Privilege Management › Overview <a href="https://learn.microsoft.com/intune/epm/monitor-reports" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>GET /beta/deviceManagement/privilegeManagementElevations</code> <a href="https://learn.microsoft.com/graph/api/intune-devices-privilegemanagementelevation-list?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Access to the dashboard follows the EPM **View Reports** permission. Learn notes that users with **Device configurations > Read** could previously access EPM report data and now need View Reports explicitly. Users without it receive HTTP 403 from the `privilegeManagementElevations` endpoint. The Reporting scope is a device setting in the Windows elevation settings policy and decides what data reaches the dashboard: it applies only when **Send elevation data for reporting** is **Yes** (the default), and its default is **Diagnostic data and all endpoint elevations**. Microsoft Learn documents no Microsoft Graph operation for setting the Reporting scope at the time of writing (December 2026).

## Open questions

- Is the Overview tab already on Learn the dashboard this roadmap item describes, or will a separate operational dashboard replace or extend it? Watch the Intune What's new page.
- What will "rollout status" show: policy assignment, EPM client deployment, or users moved to standard accounts?
- Will rule suggestions create elevation rules directly, and with which elevation type and attributes pre-filled?
- Will the dashboard respect scope tags from the start, in line with the in-development fix for EPM reports?
- When will GCC, GCC High and DoD tenants see the dashboard, given the October CY2025 target has passed?

<!-- rationale
risk: Low. The dashboard is a reporting view for administrators; it shows elevation data devices already send under the elevation settings policy's Reporting scope, and access is gated by the EPM View Reports permission.
cost: Low. The dashboard belongs to Endpoint Privilege Management, which Microsoft Learn says needs a subscription in addition to Intune Plan 1 or Plan 2; no separate charge for the dashboard is published. The known cost is admin time.
impact: Low. Only Intune administrators with EPM report access see the dashboard. No source says existing EPM behaviour or elevation prompts change when the planned dashboard arrives.
-->

<!-- verifier-findings (2026-12-02, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: licensing.notes; Cost and licensing / licensing: Microsoft's June 29, 2026 update says Microsoft 365 E5 includes EPM, without limiting this statement to commercial plans. | Found: This update applies to commercial Microsoft 365 E3 and E5. There are no changes to the Education (EDU) or frontline worker (FLW) plans at this time. For Government plans, Intune Suite packaging is planned to align with the equivalent enterprise plans | Fix: In licensing.notes and Cost and licensing, qualify the E5 statement as 'commercial Microsoft 365 E5'. Add to the cost paragraph: 'This update does not change Education or frontline worker plans; for Government plans, Intune Suite packaging is planned to align with equivalent enterprise plans, subject to compliance and regulatory requirements.' Source: https://learn.microsoft.com/intune/whats-new/ under Week of June 29, 2026. | Source: https://learn.microsoft.com/intune/whats-new/
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; front matter: licensing.notes / licensing: EPM is available through the Microsoft Intune Suite. | Found: You can license EPM as a standalone add-on or as part of the Microsoft Intune Suite. | Fix: Add https://learn.microsoft.com/intune/device-security/endpoint-security-policies#endpoint-security-features to sources for the explicit EPM licensing routes; the cited advanced-capabilities page lists routes for the collection rather than mapping EPM to a plan. | Source: https://learn.microsoft.com/intune/device-security/endpoint-security-policies#endpoint-security-features
- [contradicted, minor] Governance guidance: After rollout / consistency: The checklist tells administrators to create elevation rules, but no controls-table row covers that control. | Found: turn recurring files into elevation rules where justified. ... Table controls cover custom-role report permission, Reporting scope, and viewing/exporting elevation data, not elevation-rule creation. | Fix: Replace the first After rollout bullet with 'Review the frequently denied and frequently unmanaged tiles weekly.' This removes the unmatched configuration instruction without adding an unverified control row.
-->
