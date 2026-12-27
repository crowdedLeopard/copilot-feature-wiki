---
title: "Microsoft Purview Endpoint DLP: always-on diagnostics for Windows devices (roadmap phase 2)"
slug: "microsoft-purview-compliance-portal-endpoint-data-loss-prevention-always-on-diagnos-499431"
roadmapId: 499431
topic: "governance"
products: ["Microsoft Information Protection","Microsoft Purview"]
summary: "Endpoint DLP keeps trace logs on onboarded Windows devices so admins can send a device's logs to Microsoft Support without involving the user. On by default on Windows since mid-April 2026; admins can opt out. macOS is roadmap 499432."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "March CY2026"
previewDate: "September CY2025"
risk: "medium"
cost: "low"
impact: "low"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "The Microsoft Purview service description lists Endpoint Data Loss Prevention (DLP) as Included for Microsoft 365 E5/A5/G5 and the other plans it names. A licence, price or meter specific to Always-on diagnostics is not yet published."
audiences: ["compliance","security","m365-admin"]
tags: ["purview","dlp","endpoint-dlp","diagnostics","device-onboarding","data-residency"]
sources:
  - title: "Always-on diagnostics for endpoint DLP"
    url: "https://learn.microsoft.com/purview/dlp-always-on-diagnostics"
    kind: "learn"
  - title: "Diagnose issues with the \"Paste to supported browsers\" activity in Endpoint DLP"
    url: "https://learn.microsoft.com/troubleshoot/microsoft-365/purview/data-loss-prevention/diagnose-paste-to-supported-browser-issues"
    kind: "learn"
  - title: "Configure endpoint data loss prevention settings"
    url: "https://learn.microsoft.com/purview/dlp-configure-endpoint-settings"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Set-PolicyConfig"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-policyconfig"
    kind: "learn"
  - title: "Microsoft 365 Roadmap 499431"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=499431"
    kind: "roadmap"
  - title: "Microsoft 365 Roadmap 499432"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=499432"
    kind: "roadmap"
videos: []
related: ["microsoft-purview-compliance-portal-endpoint-data-loss-prevention-always-on-diagnostics-fo","endpoint-dlp","microsoft-purview-endpoint-data-loss-prevention-device-health-reporting-dashboard-559267","microsoft-purview-data-loss-prevention-new-guided-experience-to-diagnose-and-resolve-dlp-i"]
controls:
  - governs: "Whether Always-on diagnostics records trace logs on devices, its cache period and per-device storage limit"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Data Loss Prevention > Always-on diagnostics (preview) > On"
      docs: "https://learn.microsoft.com/purview/dlp-always-on-diagnostics"
    api: null
    note: "Applies to Windows and macOS devices together. On by default for Windows since mid-April 2026 per the troubleshooting page; admins can opt out here. Storage 500 to 1,500 MB."
  - governs: "Whether device logs may be uploaded to Microsoft"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Data Loss Prevention > Always-on diagnostics (preview) > Automatically upload device logs > Share diagnostics with Microsoft"
      docs: "https://learn.microsoft.com/purview/dlp-always-on-diagnostics"
    api: null
    note: "Separate from turning recording on. Uploaded logs are retained 180 days in the tenant's data residency region and cannot be downloaded by admins."
  - governs: "Requesting one device's logs for a support case"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Device onboarding > Devices > device > Always-on Diagnostics > Request device log"
      docs: "https://learn.microsoft.com/purview/dlp-always-on-diagnostics"
    api: null
    note: "Also from Data Loss Prevention > Alerts > Events. One active request per device; status is tracked on the Always-on diagnostics settings page."
  - governs: "Whether Endpoint DLP, and so Always-on diagnostics, runs on onboarded Windows Servers"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data loss prevention > Overview > Settings > Endpoint settings > Endpoint DLP support for onboarded servers"
      docs: "https://learn.microsoft.com/purview/dlp-configure-endpoint-settings"
    api: null
    note: "Endpoint DLP is disabled by default on Windows Server and must be turned on before Always-on diagnostics works there."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-03-16T23:00:10"
changes:
  - date: "2026-11-29"
    note: "First briefing for the Windows item of Always-on diagnostics for Endpoint DLP; reports the mid-April 2026 on-by-default note for Windows beside the feature page's admin-enable wording."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 106 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 114 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 108 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 108
  confirmed: 107
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "568ca9958afa7229560b7411c244892c"
---

## What's changing

Microsoft Purview Endpoint DLP (data loss prevention on onboarded devices) can keep diagnostic trace logs on each onboarded Windows device, so that when a policy misbehaves an administrator can send that device's logs to Microsoft Support from the Microsoft Purview portal instead of asking the user to reproduce the problem. The roadmap item describes this phase as admins retrieving the traces from Windows endpoints and selectively uploading them at the time of an investigation request, such as a support ticket.

The [Always-on diagnostics for endpoint DLP](https://learn.microsoft.com/purview/dlp-always-on-diagnostics) page describes the logs being collected continuously in the background and kept locally; a Learn troubleshooting page lists their contents as policy-evaluation logs, classification results, enforcement actions and error states, stored for up to 90 days. To send logs, an administrator picks a device (or a DLP event or Activity explorer entry), selects **Request device log**, chooses a date range and submits; the page says uploads typically happen within a 24-hour polling window while the device is online, and that only one active collection request is supported per device at a time. The administrator then gives the request number to Microsoft Support.

On the default, the sources differ. The feature page describes the feature as enabled on all onboarded Windows devices, including servers, "when an admin turns on" the setting. A Learn troubleshooting page for Endpoint DLP says that as of mid-April 2026 Always-on diagnostics is enabled by default on onboarded Windows devices and that admins can opt out. This briefing takes the later statement as the default and reports both.

The roadmap record shows the item as Launched, with a preview date of September CY2025 and a target of March CY2026, for Worldwide (Standard Multi-Tenant) on Desktop and Web. The Learn setting is still labelled "Always-on diagnostics (preview)". Microsoft lists the macOS version as roadmap item 499432 (Phase 1, In development); see [the macOS briefing](/features/microsoft-purview-compliance-portal-endpoint-data-loss-prevention-always-on-diagnostics-fo/).

## Why it matters

If nobody acts, onboarded Windows devices in the tenant are already keeping Endpoint DLP trace logs, according to the troubleshooting page's mid-April 2026 note, and each device can set aside up to the configured storage for them. That is mostly good news for support: a case about a policy that did not block, or blocked wrongly, can be answered from logs that exist instead of a reproduction session with the user.

The decisions are about where those logs go and who can send them. Uploaded logs leave the tenant for Microsoft-managed storage, are kept for 180 days and are readable only by Microsoft, so the people who can submit requests are, in effect, deciding what device diagnostics Microsoft receives. Confirm the setting's current state, the upload option and the storage values rather than assuming the April default suits your organisation.

## Risk assessment

**Data exposure**

- Logs describe what Endpoint DLP saw and did on the device (policy-evaluation logs, classification results, enforcement actions, error states). A device log request uploads a chosen date range to Microsoft-managed Azure Blob Storage. The page says data stays in the tenant's data residency region and is retained for 180 days unless deleted earlier. The upload option and the request itself are the controls (rows 2 and 3).
- Administrators cannot download the logs: the troubleshooting page says they are in a proprietary format that only Microsoft decodes, so the organisation cannot inspect what was sent.

**Security & identity**

- The feature page says access to uploaded logs is restricted to Microsoft personnel in designated access groups and is fully audited.
- Inside the tenant, Entra roles such as Compliance Administrator, Security Administrator or Global Administrator, or tenant-level Purview roles, can turn the feature on and create requests. The request roles include ViewOnlyManageAlerts and InformationProtectionAnalyst, so people with read-oriented alert or analyst roles can also send device logs to Microsoft.
- Microsoft states the feature must not be used for investigative or non-support purposes; brief role holders on that rule.

**Autonomy & actions**

- Recording runs continuously on each device once enabled. The pages describe upload as following an administrator's collection request.

**Change & support**

- Each device holds up to the configured maximum (500 to 1,500 MB). Check disk headroom on small-disk devices and virtual desktops.
- Uploads need outbound HTTPS to Microsoft endpoints, including *.blob.core.windows.net, without proxy interception; requests can stay pending if a device is offline, wiped, reimaged or reassigned.
- On Windows Server, Endpoint DLP is off by default and must be turned on first (row 4).

## Cost and licensing

**Licence.** The [Microsoft Purview service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description) lists Endpoint Data Loss Prevention (DLP) as Included for Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW and Microsoft Defender + Purview Suite FLW, and Microsoft 365 E5/A5/F5/G5 Information Protection & Governance. Always-on diagnostics is part of Endpoint DLP.

**Meter.** The Always-on diagnostics page lists onboarding, connectivity and (for servers) Endpoint DLP server support as prerequisites and names no licence or meter. A licence, price or meter specific to Always-on diagnostics is not yet published.

**Indirect costs.** Local disk on every onboarded Windows device up to the configured maximum (500 to 1,500 MB), admin time to monitor and retry collection requests, and any proxy or firewall change needed for uploads.

## Scope

**Devices.** Onboarded Windows devices, including servers. The feature page gives minimum builds, for example Windows 11 24H2 build 26100.4202 and Windows 10 22H2 build 19045.5917, and lists Windows Server 2019, 2022 and 2025. Windows Server needs Endpoint DLP support for onboarded servers turned on first. The tenant settings apply to Windows and macOS devices together.

**Roles.** Enabling: Compliance Administrator, Security Administrator or Global Administrator, or the tenant-level Purview roles OrganizationConfiguration, ComplianceAdmin, SecurityAdmin, DLPComplianceManagement or InformationProtectionAdmin. Viewing and creating requests: the same Entra roles, or the tenant-level Purview roles OrganizationConfiguration, ManageAlerts, ViewOnlyManageAlerts, InformationProtectionAdmin, InformationProtectionAnalyst or InformationProtectionInvestigator. The page says scoped admins are not supported.

**Clouds and status.** The roadmap record lists Worldwide (Standard Multi-Tenant), Desktop and Web, status Launched. The troubleshooting page says the feature is supported only on Windows 10, Windows 11 and Windows Server, while the feature page says it is supported on Windows and macOS; macOS is tracked separately.

## Governance guidance

### Before rollout

- Open the Always-on diagnostics setting in the Microsoft Purview portal and confirm whether it is on for the tenant, since the troubleshooting page says it has been on by default for Windows since mid-April 2026.
- Set the cache storage period (Microsoft recommends 90 days) and a per-device maximum between 500 and 1,500 MB that fits your smallest-disk Windows devices.
- Decide whether to select **Share diagnostics with Microsoft**, and record who in the compliance team owns that decision.
- Turn on Endpoint DLP support for onboarded servers before relying on the feature for Windows Server.

### At rollout

- Ask the network team to confirm that onboarded devices reach *.blob.core.windows.net over HTTPS without proxy interception.
- Brief holders of the enabling and request roles that Microsoft limits the feature to authorised Endpoint DLP troubleshooting.
- Add the device log request steps to the support runbook for Endpoint DLP cases, including that the request number goes to Microsoft Support.

### After rollout

- Check the request list on the Always-on diagnostics page for pending or failed requests and re-submit failed ones, as the page makes this the admin's job.
- Delete requests that are no longer needed so the device can take a new one, given one active request per device.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Always-on diagnostics records trace logs on devices, its cache period and per-device storage limit</strong><br><small>Tenant</small><br><small class="controls__note">Applies to Windows and macOS devices together. On by default for Windows since mid-April 2026 per the troubleshooting page; admins can opt out here. Storage 500 to 1,500 MB.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Data Loss Prevention › Always-on diagnostics (preview) › On <a href="https://learn.microsoft.com/purview/dlp-always-on-diagnostics" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether device logs may be uploaded to Microsoft</strong><br><small>Tenant</small><br><small class="controls__note">Separate from turning recording on. Uploaded logs are retained 180 days in the tenant's data residency region and cannot be downloaded by admins.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Data Loss Prevention › Always-on diagnostics (preview) › Automatically upload device logs › Share diagnostics with Microsoft <a href="https://learn.microsoft.com/purview/dlp-always-on-diagnostics" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Requesting one device's logs for a support case</strong><br><small class="controls__note">Also from Data Loss Prevention &gt; Alerts &gt; Events. One active request per device; status is tracked on the Always-on diagnostics settings page.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Device onboarding › Devices › device › Always-on Diagnostics › Request device log <a href="https://learn.microsoft.com/purview/dlp-always-on-diagnostics" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Endpoint DLP, and so Always-on diagnostics, runs on onboarded Windows Servers</strong><br><small>Tenant</small><br><small class="controls__note">Endpoint DLP is disabled by default on Windows Server and must be turned on before Always-on diagnostics works there.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data loss prevention › Overview › Settings › Endpoint settings › Endpoint DLP support for onboarded servers <a href="https://learn.microsoft.com/purview/dlp-configure-endpoint-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

All four rows are tenant-wide Microsoft Purview portal settings or per-device actions. Enabling needs Compliance Administrator, Security Administrator or Global Administrator, or a tenant-level Purview role such as DLPComplianceManagement; creating requests also works with ManageAlerts, ViewOnlyManageAlerts, InformationProtectionAnalyst and InformationProtectionInvestigator. Scoped (administrative unit) admins are not supported.

The two Learn pages label the settings page differently: the feature page uses **Always-on diagnostics (preview)** with **Automatically upload device logs > Share diagnostics with Microsoft**, while the troubleshooting page names **Always-on diagnostics for endpoint DLP** and **Collect and upload diagnostics from an endpoint device**. Check the labels in your portal. The Set-PolicyConfig reference for Endpoint DLP global settings lists no Always-on diagnostics setting at the time of writing (November 2026), so none of these can be scripted from what Microsoft documents.

## Open questions

- What does **Share diagnostics with Microsoft** start by default, and does "Automatically upload device logs" send anything without a collection request? Watch the Always-on diagnostics Learn page.
- When the default changed in mid-April 2026, which cache period and per-device storage values were applied to tenants that had never opened the setting?
- Will the "(preview)" label be removed from the setting now that roadmap item 499431 is Launched, and will the feature page be updated to state the on-by-default behaviour?
- Does the unified audit log record who changed the setting or submitted a device log request? Watch the Purview audit activities list.
- Will Microsoft document a PowerShell or API way to set Always-on diagnostics and submit requests across many devices?

<!-- rationale
risk: Medium. Trace logs of policy evaluation and classification are kept on every onboarded Windows device by default, and an admin request uploads a device's logs to Microsoft; one Purview setting and the upload option govern both.
cost: Low. Endpoint DLP is listed as Included in Microsoft 365 E5 and the other plans the Purview service description names; the known costs are device disk space (500 to 1,500 MB per device) and admin time.
impact: Low. Compliance and security admins and the support team notice it; the roadmap item says logs are retrieved without disrupting end users.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].note; What's changing; Governance controls: row 3 / admin-path: Data Loss Prevention > Alerts > Events is an alternative starting location for device-log requests. | Found: From Data Loss Prevention > Alerts > Events, select an event from the list. Based on the location you chose, under Always-on Diagnostics select Request device log. | Fix: Replace 'Also from Data Loss Prevention > Alerts > Events' in controls[2].note and the rendered row with 'Also from Data Loss Prevention > Alerts > Events > event > Always-on Diagnostics > Request device log', as documented at https://learn.microsoft.com/purview/dlp-always-on-diagnostics#request-device-logs. | Source: https://learn.microsoft.com/purview/dlp-always-on-diagnostics
- [supported, minor] controls[3].ui; Governance controls: row 4 / admin-path: Server support is configured at Microsoft Purview portal > Data loss prevention > Overview > Settings > Endpoint settings > Endpoint DLP support for onboarded servers. | Found: go to Data loss prevention > Overview. Choose Settings in the upper right corner. On Settings, select Endpoint settings and expand Endpoint DLP support for onboarded servers. Set the toggle to On. | Fix: Set controls[3].ui.path and the rendered row to 'Data loss prevention > Overview > Settings > Endpoint settings > Endpoint DLP support for onboarded servers > On', as documented at https://learn.microsoft.com/purview/dlp-configure-endpoint-settings#enable-endpoint-dlp-for-windows-servers. | Source: https://learn.microsoft.com/purview/dlp-configure-endpoint-settings
- [supported, minor] Risk assessment: Change & support; Governance guidance: At rollout / applicability: The briefing describes the network prerequisite as HTTPS without proxy interception. | Found: any proxy configuration must allow outbound HTTPS traffic without interception or modification that would prevent uploads | Fix: In Risk assessment > Change & support and Governance guidance > At rollout, replace 'without proxy interception' with 'without interception or modification that would prevent uploads', preserving the qualification at https://learn.microsoft.com/purview/dlp-always-on-diagnostics#prerequisites. | Source: https://learn.microsoft.com/purview/dlp-always-on-diagnostics
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: The checklist instructs administrators to delete requests, but the controls table has no request-deletion control. | Found: Delete requests that are no longer needed so the device can take a new one, given one active request per device. The request row governs: Requesting one device's logs for a support case. | Fix: Remove the 'Delete requests that are no longer needed so the device can take a new one, given one active request per device' bullet from Governance guidance > After rollout. The checklist names a control with no table row; do not add a row.
-->
