---
title: "Copilot Dashboard: internal and external benchmarks for Copilot adoption"
slug: "microsoft-viva-copilot-dashboard-benchmarks"
roadmapId: 495464
topic: "m365-copilot"
products: ["Microsoft Viva","Microsoft Copilot (Microsoft 365)"]
summary: "The Copilot Dashboard in Viva Insights lets viewers compare Copilot adoption with similar groups in the company and with other companies. Launched; no admin action is required, but check who can see the dashboard."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "October CY2025"
previewDate: null
risk: "low"
cost: "none"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Benchmarks come with the Copilot Dashboard for tenants with at least 50 Copilot licences or at least 50 Viva Insights licences; tenants with 1 to 49 Copilot licences do not get benchmarks unless they also have at least 50 assigned Viva Insights licences. Viewers need no paid Viva Insights or Copilot licence."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["viva-insights","copilot-analytics","m365-copilot","adoption","analytics","privacy","viva-feature-access-management","copilot-control-system"]
sources:
  - title: "Connect to the Microsoft Copilot Dashboard for Microsoft 365 customers"
    url: "https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard"
    kind: "learn"
  - title: "Manage settings for the Microsoft Copilot Dashboard, Agent Dashboard, Consumption Dashboard, and Viva Insights web app"
    url: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Add-VivaModuleFeaturePolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy"
    kind: "learn"
  - title: "Microsoft Viva: Copilot Dashboard - Benchmarks"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=495464"
    kind: "roadmap"
videos: []
related: ["microsoft-viva-copilot-dashboard-trendline-additions","microsoft-viva-copilot-analytics-all-licensed-user-page-copilot-dashboard","microsoft-viva-copilot-dashboard-broader-access-to-m365-copilot-chat-insights","viva-feature-access-management","organizational-data-service"]
controls:
  - governs: "Who can open the Viva Insights web app, and with it the Copilot Dashboard and its benchmarks"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Viva > Viva Insights > Set up and management > Microsoft Copilot Dashboard > Manage access settings for Microsoft Copilot Dashboard > Users > Add"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId \"Viva Insights web app\" -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    note: "AI Administrator. The admin-centre list adds users or Entra ID groups; the PowerShell policy turns the whole web app off. Changes take effect within 24 hours."
  - governs: "Minimum group size for group-level Copilot Dashboard metrics and comparisons"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Viva > Microsoft Viva Insights > Copilot Dashboard in Microsoft 365 > Manage minimum group size"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    api: null
    note: "AI Administrator or Viva Insights Administrator, for tenants without a Viva Insights licence. Default 10 employees, at least five. Takes effect in 24 hours."
  - governs: "Tenant-wide switch for benchmarks alone"
    scope: "tenant"
    ui: null
    api: null
    note: "Viewers choose Show benchmark; use dashboard access to limit who sees benchmarks."
confidence: "high"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-02-06T23:15:31"
changes:
  - date: "2026-11-29"
    note: "New briefing: internal and external Copilot adoption benchmarks in the Copilot Dashboard, their licence threshold and the access controls that govern who sees them."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 63 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected: 50 assigned Viva Insights licences qualify a tenant for benchmarks whatever its Copilot licence count; added the PIM caveat on Global Administrator access; narrowed the autonomy statement; clarified the external benchmark steps."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 73 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 73 statements not yet confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 74 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 66 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 66
  confirmed: 66
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "1e1fc8e6807fb2e6483aabc79e66a3f4"
---

## What's changing

The Copilot Dashboard in Viva Insights can show benchmarks beside Copilot adoption metrics, so viewers can see how a group's usage compares with similar employees in the same company and with other companies.

There are two kinds. An **internal benchmark** is a comparison group of employees in your own company who share similar job functions, regions or manager roles; it is calculated from the **Job function**, **Region** and **Manager** attributes and changes when the viewer changes the dashboard filters. An **external benchmark** represents other companies that use Copilot, or companies like yours that share your industry, size tier and/or headquarters region. Each external benchmark represents at least 20 companies, is calculated with randomised mathematical models, and does not change when filters change.

On the Adoption page, a viewer selects the **Percentage of active Copilot users** metric and then **Show benchmark** to add the internal benchmark trendline; to add external ones, the viewer selects **View more external benchmarks**, then the eye icon next to each external benchmark they want to display. The **Percentage of returning users** metric can be compared with the internal benchmark, and the breakdown by Microsoft 365 app shows internal benchmarks for app adoption metrics, not feature adoption metrics.

The roadmap item lists the feature as Launched, with a target of October CY2025, in General Availability and Targeted Release, on the web, for the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

Benchmarks give leaders a reference point for Copilot adoption, which is likely to shape licence and enablement decisions. The comparison is only as good as the data behind it: the internal benchmark depends on job function, region and manager data, and people without those attributes drop out of the comparison group, while the "companies like yours" benchmarks depend on the industry and headquarters region Microsoft holds for your company, which you update through your sales representative.

Benchmarks are already part of the dashboard in qualifying tenants and appear when a viewer chooses to show them. Microsoft Learn documents no admin setting that turns benchmarks on or off separately at the time of writing (November 2026), so the practical controls are who can open the dashboard and the minimum group size.

## Risk assessment

**Data exposure**
- External benchmarks show other companies' results only as approximations: Microsoft states each group includes at least 20 companies and is derived from randomised models to prevent use of any single company's data.
- The internal benchmark is computed from your own employees' job function, region and manager data. Its comparison group can be smaller than the selected group; whether the minimum group size applies to that comparison group is an open question below.

**Security & identity**
- No change: benchmarks are shown to people who can already open the Copilot Dashboard, and access is managed as for the rest of the Viva Insights web app.

**Autonomy & actions**
- Benchmarks display Copilot adoption comparisons.

**Change & support**
- Leaders may read a gap against an external benchmark as a target. Expect questions about how "companies like yours" are chosen and why internal benchmark values move when filters change.

## Cost and licensing

The [Copilot Dashboard page](https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard) states that the dashboard is available to any customer with a Microsoft 365 or Office 365 subscription for business or enterprise and an active Exchange Online account, and that tenants with at least 50 Copilot licences or at least 50 Viva Insights licences also have access to benchmarks. Its feature table lists benchmarks as not included for tenants with between 1 and 49 Copilot licences, unless they also have at least 50 assigned Viva Insights licences.

Users do not need a paid Viva Insights licence or a Microsoft Copilot licence to view the dashboard. The indirect cost is admin time to keep organisational data (job function, region, manager) complete enough for the internal benchmark to be useful.

## Scope

- **Tenants**: those with at least 50 Copilot licences or at least 50 Viva Insights licences.
- **Viewers**: in tenants with at least 2,500 Entra ID users and a single main reporting line, senior leaders in the top three levels with a significant part of the organisation in their reporting line get automatic access; Global administrators, Viva Insights analysts with global partition access, delegates and enabled managers also have access. In Privileged Identity Management (PIM)-enabled tenants, Global Administrators might not have dashboard access and should be added explicitly through the access settings.
- **Roles**: AI Administrator manages dashboard access; AI Administrator and Viva Insights Administrator set the minimum group size; Microsoft 365 Global Administrators can manage all settings.
- **Clouds**: the roadmap item lists Worldwide (Standard Multi-Tenant).
- **Platform**: web.

## Governance guidance

### Before rollout
- Confirm the tenant has at least 50 Copilot licences or at least 50 Viva Insights licences, the threshold for benchmarks.
- Check who can open the Copilot Dashboard in the Microsoft 365 admin center access list, including senior leaders given access automatically and their delegates.
- Ask your Microsoft sales representative which industry and headquarters region Microsoft holds for your company, since "companies like yours" benchmarks use them.

### At rollout
- Check the minimum group size for the Copilot Dashboard (default 10, at least five) and raise it if your privacy policy requires larger groups.
- Review whether job function, region and manager data is populated for Copilot users, because people without these attributes drop out of the internal benchmark's comparison group.
- Brief dashboard viewers that external benchmarks are approximations across at least 20 companies and do not change with filters.

### After rollout
- Re-check the dashboard access list after reorganisations, as automatic access is re-evaluated weekly.
- Remove dashboard access for users or groups who should not see adoption comparisons.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can open the Viva Insights web app, and with it the Copilot Dashboard and its benchmarks</strong><br><small>User</small><br><small class="controls__note">AI Administrator. The admin-centre list adds users or Entra ID groups; the PowerShell policy turns the whole web app off. Changes take effect within 24 hours.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Viva › Viva Insights › Set up and management › Microsoft Copilot Dashboard › Manage access settings for Microsoft Copilot Dashboard › Users › Add <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId &quot;Viva Insights web app&quot; -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Minimum group size for group-level Copilot Dashboard metrics and comparisons</strong><br><small>Tenant</small><br><small class="controls__note">AI Administrator or Viva Insights Administrator, for tenants without a Viva Insights licence. Default 10 employees, at least five. Takes effect in 24 hours.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Viva › Microsoft Viva Insights › Copilot Dashboard in Microsoft 365 › Manage minimum group size <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for benchmarks alone</strong><br><small>Tenant</small><br><small class="controls__note">Viewers choose Show benchmark; use dashboard access to limit who sees benchmarks.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no benchmark-specific switch at the time of writing (November 2026): the controls govern the Copilot Dashboard as a whole. The access list adds users or groups; the PowerShell policy turns off the entire Viva Insights web app, including the Copilot Dashboard, Copilot Analytics reports and advanced analysis tools. Microsoft's settings page notes that earlier dashboard-only access controls in the admin centre and PowerShell are no longer available. Automatic access for senior leaders is a separate tenant-level control (Copilot Dashboard auto-enablement), described on the [settings page](https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard). The AI Administrator does not get dashboard access automatically and must add themselves. Access changes take effect within 24 hours.

## Open questions

- Does the minimum group size apply to the internal benchmark's comparison group, which can be smaller than the selected group? Watch the Copilot Dashboard FAQ on Microsoft Learn.
- Is your tenant's own usage included in the external benchmarks other companies see, and can a tenant opt out? Watch the same FAQ.
- Which data source supplies the Region attribute the internal benchmark uses, given that the dashboard's organisational data upload lists job function but not region?
- Will Microsoft add a feature access control for benchmarks alone? Watch the Viva feature access management feature table.

<!-- rationale
risk: Low. Benchmarks are aggregated comparison trendlines inside the Copilot Dashboard, seen by people who already have dashboard access; each external benchmark represents at least 20 companies and uses randomised models.
cost: None. Microsoft lists benchmarks among the Copilot Dashboard features included for tenants with at least 50 Copilot licences or at least 50 Viva Insights licences.
impact: Low. Only Copilot Dashboard viewers notice: senior leaders given automatic access, their delegates, enabled managers and analysts, and anyone an administrator adds.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].note; Scope: Roles; Governance controls / role: The AI Administrator manages dashboard and Viva Insights web-app access. | Found: Manage access to the Viva Insights web app for individual users and groups ... Applies to: AI Administrator | Fix: Retain the AI Administrator guidance and add: 'The settings page assigns web-app access management to the AI Administrator; the feature table at https://learn.microsoft.com/viva/feature-access-management instead lists Global admin for the Viva Insights web app control.' | Source: https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard
- [supported, minor] controls[0].note; Governance controls: PowerShell explanation / applicability: The disable policy covers the whole Viva Insights web app, including Copilot Dashboard, Copilot Analytics reports and advanced analysis tools. | Found: Turning this control off disables the entire app, which includes the Microsoft Copilot Dashboard, Copilot Analytics reports, and advanced analysis and admin tools. | Fix: Add to the access-row note and the PowerShell explanation: 'User- or group-specific policies take priority over the tenant policy; check those policies before relying on the tenant disable policy.' The precedence is documented at https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy. | Source: https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard
-->
