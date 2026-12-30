---
title: "Microsoft Intune: Endpoint Privilege Management detects and controls more types of Windows elevation"
slug: "microsoft-intune-intune-suite-improved-elevation-detection"
roadmapId: 399933
topic: "governance"
products: ["Microsoft Intune"]
summary: "Microsoft plans to widen the kinds of Windows elevation actions that Intune Endpoint Privilege Management (EPM) can detect and control. Tenants licensed for EPM should check their default elevation response and rules before it lands."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop"]
targetDate: "June CY2026"
previewDate: "August CY2024"
risk: "medium"
cost: "medium"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "mixed"
  notes: "EPM must be licensed in the tenant. EPM is available as a standalone Intune add-on or through Intune Suite; Microsoft also says Microsoft 365 E5 customers receive EPM through the inclusion rolling out from July 2026, with 30-day Message Center notice before activation. No licence specific to this improvement is published."
audiences: ["m365-admin","security","service-owner"]
tags: ["intune","endpoint-privilege-management","endpoint-security","least-privilege","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 399933"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=399933"
    kind: "roadmap"
  - title: "Use Endpoint Privilege Management with Microsoft Intune"
    url: "https://learn.microsoft.com/intune/epm/overview"
    kind: "learn"
  - title: "Managing elevation settings with Endpoint Privilege Management"
    url: "https://learn.microsoft.com/intune/epm/manage-elevation-settings"
    kind: "learn"
  - title: "Creating elevation rules with Endpoint Privilege Management"
    url: "https://learn.microsoft.com/intune/epm/create-elevation-rules"
    kind: "learn"
  - title: "Reports for Endpoint Privilege Management"
    url: "https://learn.microsoft.com/intune/epm/monitor-reports"
    kind: "learn"
  - title: "Microsoft Intune advanced capabilities"
    url: "https://learn.microsoft.com/intune/fundamentals/advanced-capabilities"
    kind: "learn"
  - title: "Configure Intune Endpoint Privilege Management for dev boxes"
    url: "https://learn.microsoft.com/azure/dev-box/how-to-elevate-privilege-dev-box"
    kind: "learn"
  - title: "Microsoft Intune pricing"
    url: "https://www.microsoft.com/en-us/security/microsoft-intune-pricing"
    kind: "docs"
  - title: "Get privilegeManagementElevation"
    url: "https://learn.microsoft.com/graph/api/intune-devices-privilegemanagementelevation-get?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["microsoft-intune-additional-granular-rbac-controls-to-manage-antivirus-firewall-bitlocker","microsoft-intune-intune-settings-available-in-catalog-and-account-protection-template-for"]
controls:
  - governs: "Default elevation response for files that match no elevation rule"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Endpoint security > Endpoint Privilege Management > Policies > Create Policy > Windows > Windows elevation settings policy > Create > Basics > Configuration settings > Default elevation response"
      docs: "https://learn.microsoft.com/intune/epm/manage-elevation-settings"
    api: null
    note: "Not Configured behaves as Deny all requests. Applies only to unmatched files explicitly requested through Run with elevated access. The same policy's Endpoint Privilege Management setting enables or disables EPM."
  - governs: "Which files EPM elevates and with which elevation type"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Endpoint security > Endpoint Privilege Management > Policies > Create Policy > Windows > Windows elevation rules policy > Create > Basics > Configuration settings > Edit instance > Rule properties > Elevation type"
      docs: "https://learn.microsoft.com/intune/epm/create-elevation-rules"
    api: null
  - governs: "How much elevation data devices report to Intune"
    scope: "group"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Endpoint security > Endpoint Privilege Management > Policies > Create Policy > Windows > Windows elevation settings policy > Create > Basics > Configuration settings > Reporting scope"
      docs: "https://learn.microsoft.com/intune/epm/manage-elevation-settings"
    api: null
    note: "Default is Diagnostic data and all endpoint elevations. Only applies when Send elevation data for reporting is Yes."
  - governs: "Visibility of managed and unmanaged elevations on devices"
    scope: "tenant"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Endpoint security > Endpoint Privilege Management > Reports > Elevation report"
      docs: "https://learn.microsoft.com/intune/epm/monitor-reports"
    api:
      kind: "graph"
      call: "GET /beta/deviceManagement/privilegeManagementElevations/{privilegeManagementElevationId}"
      docs: "https://learn.microsoft.com/graph/api/intune-devices-privilegemanagementelevation-get?view=graph-rest-beta"
    note: "Requires the View Reports permission (EpmPolicy.ViewReports). Report data is retained for 30 days."
  - governs: "Setting to opt devices in or out of the wider elevation detection"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (November 2026)."
confidence: "medium"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2025-10-14T23:15:41"
changes:
  - date: "2026-11-30"
    note: "New briefing on the planned expansion of the Windows elevation actions EPM can detect and control, with the EPM policy controls and licensing."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 73 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected: the default elevation response is now described as applying to unmatched files a user requests through Run with elevated access; removed policy-creation Graph calls from three controls; licensing now notes EPM in Microsoft 365 E5 from July 2026."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 74 statements confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 84 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 83 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 84 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 84
  confirmed: 84
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "f7ce6d2469a99fa4ffd77938a176d14b"
---

## What's changing

Microsoft plans to expand the types of elevation actions in Windows that Endpoint Privilege Management (EPM) can detect and control. EPM is the Intune capability that lets users run as standard users, without local administrator rights, and still run selected tasks with elevated privileges under policy.

Microsoft Learn does not describe this improvement yet, so what follows about it is the roadmap's one-sentence description. The roadmap item does not say which additional elevation actions will be covered. Today the EPM documentation lists three supported file types: `.exe` executables, `.msi` Windows installer files and `.ps1` PowerShell scripts. It also reports "unmanaged" elevations, meaning elevations that happen without EPM, such as an administrator using *Run as administrator*.

The roadmap item is **In development**, with preview dated August CY2024 and general availability targeted for June CY2026. That target has passed and the record still shows In development, so treat the date as out of date. The record lists Worldwide, GCC, GCC High and DoD clouds, and the Desktop platform. Microsoft has not stated whether the wider detection is on by default for devices that already have EPM.

## Why it matters

For a file that matches no elevation rule, the device's default elevation response applies when a user explicitly requests elevation through *Run with elevated access*. Learn warns that this response applies to every file that does not match a rule, and that **Require user confirmation** lets all such files be elevated when a user requests it through *Run with elevated access*. Microsoft has not stated whether newly detected actions will use the existing default response; check this when rollout documentation appears. If they do, a tenant that chose user confirmation for convenience could end up with more elevations allowed than it intended. A tenant on **Deny all requests** could see more blocked actions and more service desk calls.

Microsoft has not stated what happens on arrival. No source says that existing elevation behaviour on EPM-managed devices will change. Use the time before release to check the default response and the elevation rules, and confirm how newly detected actions are governed when Microsoft documents rollout.

## Risk assessment

**Data exposure**
- No change is described: the roadmap item concerns which elevation actions EPM detects, not new data collection. The **Reporting scope** setting decides whether devices send details of all endpoint elevations, managed elevations only or diagnostic data only.

**Security & identity**
- An elevated process runs with full administrative capability on the device. EPM uses a virtual account for most elevation types, and the user's own account for *Elevate as current user*, which Learn says gives a broader attack surface. Which elevation type the newly detected actions use is not yet documented.
- **Deny all requests** does not stop users who already have administrative permissions from using *Run as administrator* on unmanaged files, so EPM does not replace removing local administrator rights.

**Autonomy & actions**
- Automatic elevation rules elevate a file at every launch without user input. Review any automatic rule built on weak attributes such as file name alone before detection widens.

**Change & support**
- More detected elevations may mean more denials or more support approval requests reaching the service desk, depending on the default elevation response.

## Cost and licensing

- **Licence:** the EPM overview says EPM must be licensed in the tenant before its policies can be used, and points to *Microsoft Intune advanced capabilities*. That page says advanced capabilities are available through Microsoft Intune Plan 2, the Microsoft Intune Suite and select Microsoft 365 bundles. It sends readers to Microsoft Intune plans and pricing for what each plan includes. The Azure Dev Box guide describes licensing EPM as an Intune add-on and assigning EPM licences to users.
- **Microsoft 365 E5:** the [Microsoft Intune pricing](https://www.microsoft.com/en-us/security/microsoft-intune-pricing) page says EPM is available as a standalone add-on or as part of the Intune Suite, and that starting July 2026 Microsoft 365 E5 customers get EPM, with a 30-day notice in Message center before the update is activated.
- **Trial:** the advanced capabilities page offers a 90-day trial for up to 250 users per tenant, one trial per capability, followed by a 30-day grace period.
- **Meter:** none is documented for EPM.
- **Indirect costs:** time to review rules and default responses, and possibly more support approval requests.
- **Not yet published:** any licence or price specific to this improvement.

## Scope

- **Devices:** Windows devices that have a Windows elevation settings policy that enables EPM. The EPM client installs automatically when that policy is assigned.
- **Clouds:** Worldwide, GCC, GCC High and DoD, per the roadmap record.
- **Platform:** Desktop, per the roadmap record.
- **Roles:** the EPM reports page lists Endpoint Privilege Manager, Endpoint Privilege Reader, Endpoint Security Manager and Read Only Operator as built-in Intune roles with the **View Reports** permission for EPM.
- **Not described:** which new elevation actions are covered, and whether a newer EPM client is needed.

## Governance guidance

### Before rollout
- Check the **Default elevation response** in every Windows elevation settings policy, and move policies on **Require user confirmation** to **Deny all requests** or **Require support approval** unless you rely on justification or Windows authentication prompts.
- Confirm that **Reporting scope** is **Diagnostic data and all endpoint elevations** on pilot devices, so the Elevation report shows elevations EPM does not yet manage.
- Review automatic elevation rules and tighten any that rely on file name without a file hash or certificate.

### At rollout
- Watch the **Elevation report** for new kinds of elevation on pilot devices once Microsoft documents the change.
- Brief the service desk on how to handle more support approval requests or denial messages.

### After rollout
- Create elevation rules from Elevation report entries for legitimate actions that EPM newly detects.
- Review EPM report data at least monthly, as Learn says it is kept for 30 days.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Default elevation response for files that match no elevation rule</strong><br><small>Group</small><br><small class="controls__note">Not Configured behaves as Deny all requests. Applies only to unmatched files explicitly requested through Run with elevated access. The same policy's Endpoint Privilege Management setting enables or disables EPM.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Endpoint security › Endpoint Privilege Management › Policies › Create Policy › Windows › Windows elevation settings policy › Create › Basics › Configuration settings › Default elevation response <a href="https://learn.microsoft.com/intune/epm/manage-elevation-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which files EPM elevates and with which elevation type</strong><br><small>Group</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Endpoint security › Endpoint Privilege Management › Policies › Create Policy › Windows › Windows elevation rules policy › Create › Basics › Configuration settings › Edit instance › Rule properties › Elevation type <a href="https://learn.microsoft.com/intune/epm/create-elevation-rules" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>How much elevation data devices report to Intune</strong><br><small>Group</small><br><small class="controls__note">Default is Diagnostic data and all endpoint elevations. Only applies when Send elevation data for reporting is Yes.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Endpoint security › Endpoint Privilege Management › Policies › Create Policy › Windows › Windows elevation settings policy › Create › Basics › Configuration settings › Reporting scope <a href="https://learn.microsoft.com/intune/epm/manage-elevation-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Visibility of managed and unmanaged elevations on devices</strong><br><small>Tenant</small><br><small class="controls__note">Requires the View Reports permission (EpmPolicy.ViewReports). Report data is retained for 30 days.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Endpoint security › Endpoint Privilege Management › Reports › Elevation report <a href="https://learn.microsoft.com/intune/epm/monitor-reports" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>GET /beta/deviceManagement/privilegeManagementElevations/{privilegeManagementElevationId}</code> <a href="https://learn.microsoft.com/graph/api/intune-devices-privilegemanagementelevation-get?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Setting to opt devices in or out of the wider elevation detection</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

EPM settings are set through policies assigned to groups. The elevation settings policy is device-scoped: its default response applies to all users on the device, even when assigned to a user group. Elevation rules only take effect on a device that also has an elevation settings policy enabling EPM. Where rules conflict, a deny rule takes precedence. Viewing EPM reports needs a role with **Endpoint Privilege Management Policy Authoring > View Reports**. Microsoft Learn documents no separate setting to opt devices in or out of the wider elevation detection at the time of writing (November 2026). See [Intune granular RBAC for endpoint security](/features/microsoft-intune-additional-granular-rbac-controls-to-manage-antivirus-firewall-bitlocker/) for scoping who manages these policies.

## Open questions

- Which additional Windows elevation actions will EPM detect and control, beyond `.exe`, `.msi` and `.ps1` files? Watch the EPM overview on Learn.
- Will the wider detection apply automatically to devices that already have EPM enabled, or need a client update or new setting? Watch Message center.
- Will newly detected actions follow the existing default elevation response, or have a default of their own?
- With the June CY2026 target passed and the status still In development, when will general availability now land?

<!-- rationale
risk: Medium. Wider detection could change which actions are allowed or denied; Microsoft has not stated its arrival behaviour, so this assessment assumes today's behaviour continues. Review the existing default response and rules before rollout.
cost: Medium. Where EPM is not already included in the tenant's licence, it must be licensed as an Intune add-on capability; Microsoft has published no separate licence for this improvement.
impact: Medium. Standard users on Windows devices that have an EPM elevation settings policy, and the service desk that handles their elevation requests, are the people who would notice.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls / admin-path: The printed Intune admin-center path reaches Default elevation response through the Windows elevation settings policy creation wizard. | Found: Set the Platform to Windows, Profile to Windows elevation settings policy, and then select Create. | Fix: Keep the path. Add to controls[0].note and the rendered note: 'The cited Azure Dev Box guide uses Windows 10 and later > Elevation settings policy and expands Privilege management elevation client settings on Configuration settings; this path follows the EPM settings guide.' The differing guide is https://learn.microsoft.com/azure/dev-box/how-to-elevate-privilege-dev-box. | Source: https://learn.microsoft.com/intune/epm/manage-elevation-settings
- [supported, minor] controls[1].ui; Governance controls / admin-path: The printed rules-policy creation path reaches Elevation type through Edit instance and Rule properties. | Found: To configure a rule, select Edit instance to open its Rule properties page, and then configure the following: | Fix: Replace controls[1].ui.path and the rendered path with 'Endpoint security > Endpoint Privilege Management > Policies > Create Policy > Windows > Windows elevation rules policy > Create > Basics > Configuration settings > Edit instance > Rule properties > Elevation conditions > Elevation type'. The cited page places Elevation type under the Elevation conditions heading. | Source: https://learn.microsoft.com/intune/epm/create-elevation-rules
-->
