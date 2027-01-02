---
title: "Microsoft Viva: Viva Insights and Copilot Analytics in DoD"
slug: "microsoft-viva-insights-and-copilot-analytics-in-dod"
roadmapId: 576277
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Microsoft plans Viva Insights and Copilot Analytics for Microsoft 365 DoD tenants, targeted for June CY2027. No action is needed yet; plan who sees the dashboards, because the usual Viva access policies are documented as unavailable in DoD."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["DoD"]
platforms: ["Web"]
targetDate: "June CY2027"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "The Microsoft Viva service description says the Microsoft Copilot Dashboard and Advanced Copilot Reporting in Viva Insights comes with Microsoft 365 Copilot or 10 Insights licences. It also says the Viva Insights subscription is not available in DoD; DoD licensing for the collaboration analytics is not yet published."
audiences: ["m365-admin","compliance","change-adoption"]
tags: ["viva-insights","copilot-analytics","m365-copilot","analytics","privacy","viva-feature-access-management","dod"]
sources:
  - title: "Microsoft 365 Roadmap 576277"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=576277"
    kind: "roadmap"
  - title: "Microsoft Copilot (service description)"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot"
    kind: "learn"
  - title: "Microsoft Viva service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-viva-service-description"
    kind: "learn"
  - title: "Supported Microsoft 365 environments for Viva Insights features"
    url: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/supported-environments"
    kind: "learn"
  - title: "Introduction to Microsoft Copilot in Microsoft Viva"
    url: "https://learn.microsoft.com/viva/copilot/viva-copilot-overview"
    kind: "learn"
  - title: "Copilot Analytics introduction"
    url: "https://learn.microsoft.com/viva/insights/copilot-analytics-introduction"
    kind: "learn"
  - title: "Manage settings for the Microsoft Copilot Dashboard, Agent Dashboard, Consumption Dashboard, and Viva Insights web app"
    url: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Understand Microsoft U.S. government cloud environments for Microsoft 365 and Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/gov-overview"
    kind: "learn"
videos: []
related: ["microsoft-viva-viva-insights-and-copilot-analytics-in-gcc-high","microsoft-viva-insights-and-copilot-analytics-in-gcc-and-gcc-high","viva-feature-access-management","licensing"]
controls:
  - governs: "Who can open the Copilot Dashboard in the Viva Insights web app"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Viva > Viva Insights > Set up and management > Microsoft Copilot Dashboard > Manage access settings for Microsoft Copilot Dashboard > Users > Add"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId \"Viva Insights web app\" -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    note: "AI Administrator. Documented for the worldwide service; the call turns off the whole web app. Learn says VFAM access controls aren't available in GCC-High or DoD."
  - governs: "Minimum group size for group-level Copilot Dashboard metrics"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Viva > Microsoft Viva Insights > Copilot Dashboard in Microsoft 365 > Manage minimum group size"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    api: null
    note: "AI Administrator or Viva Insights Administrator. Default 10; must be at least five. For tenants without a Viva Insights licence. Documented for the worldwide service."
confidence: "medium"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-12-04T23:16:48"
changes:
  - date: "2026-12-05"
    note: "First briefing for this item: DoD availability as Learn lists it today, the Microsoft 365 Copilot licensing route, and the access and minimum group size controls with their DoD caveat."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 62 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 59 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 70 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 78 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 78
  confirmed: 78
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "07e468d316b406ed1d6c6241c13ad29a"
---

## What's changing

The roadmap item states that Microsoft Viva Insights and Copilot Analytics are coming to the Microsoft 365 Department of Defense (DoD) environment. It describes privacy-protected, role-based analytics on Microsoft 365 Copilot adoption, usage and impact for eligible organisations, and behavioural insights into how employees collaborate. Microsoft Learn does not yet describe the DoD release, so what follows about its behaviour in DoD is the roadmap's description, set beside what Learn documents for the service elsewhere.

In the worldwide service, Copilot Analytics covers the Microsoft Copilot Dashboard, the Agent Dashboard, the Consumption Dashboard, Copilot Analytics reports and Advanced Reporting in the Viva Insights web app, plus a readiness and adoption report in the Microsoft 365 admin center. Which of these reach DoD is not stated: Learn's table of supported environments for Viva Insights covers Worldwide, GCC Moderate and GCC High, and has no DoD column.

Today's Learn pages match the roadmap's "coming": the Microsoft Copilot service description lists Copilot Analytics in Viva Insights as "Not currently available" in DoD, and the Viva overview says the Microsoft Copilot Dashboard is currently not available for Microsoft's U.S. Government clouds. Personal insights in Viva Insights are already listed as available in DoD, excluding Headspace and Praise.

The record lists the status as In development, the release phase as General Availability, the platform as Web and the target as June CY2027.

## Why it matters

For a DoD service owner this brings employee-level Copilot and collaboration activity into aggregated reports for leaders and analysts. In the worldwide service, Learn says all employees with Microsoft Copilot licences are automatically assigned a Viva Insights service plan and become part of the measured population, senior leaders identified from Microsoft Entra ID data get automatic access to the Copilot Dashboard, and the Viva Insights web app is on by default. Expect the same questions in DoD: who is measured, who can see the results and how small a group can be reported.

Microsoft has not stated what happens on arrival in DoD. The harder point is control: Microsoft's feature access management page says the access controls it describes aren't available in GCC-High or DoD, and those include the switch for the whole web app and the exclusion list. Plan the access model with your Microsoft account team before the June CY2027 target.

## Risk assessment

**Data exposure**
- Worldwide, employees with a Microsoft Copilot licence join the measured population automatically, and without an exclusion list all employees with a Copilot licence, a Viva Insights licence or a manual cohort upload are included. The exclusion list is managed through Viva Feature Access Management (VFAM), which Learn documents as unavailable in DoD.
- Group-level metrics on the adoption and impact pages appear only for groups at or above the minimum group size, 10 employees by default and no lower than five (second controls row).

**Security & identity**
- Worldwide, senior leaders identified from Entra ID data get access automatically and can delegate it. Who receives access in DoD is not stated.
- The AI Administrator manages web app access but has no automatic access to the web app.

**Autonomy & actions**
- No change: the roadmap describes reporting and insights only, with no agent or automated action.

**Change & support**
- Two descriptions differ: the roadmap promises Viva Insights behavioural insights in DoD, while the Viva service description says the Viva Insights subscription is not available in DoD. Expect questions from leaders about which pages and reports they will get.

## Cost and licensing

The Microsoft Viva service description says the Microsoft Copilot Dashboard and Advanced Copilot Reporting in Viva Insights comes with Microsoft 365 Copilot or 10 Insights licences. The same page says the Viva Insights subscription is available in GCC Moderate but not in GCC High and DoD, so expect the Microsoft 365 Copilot route to be the relevant one in DoD; Microsoft has not published DoD licensing for this item. Learn's U.S. government overview says Microsoft Copilot is available in GCC, GCC High and DoD.

How the roadmap's Viva Insights collaboration analytics will be licensed in DoD is not yet published. No meter is documented for these dashboards. Indirect costs are administrator time on access, privacy settings and organisational data.

## Scope

- **Cloud:** the record lists DoD only; platform Web.
- **Who is measured:** worldwide, employees with a Microsoft Copilot licence, through the automatically assigned Viva Insights service plan.
- **Roles:** the AI Administrator manages web app access; the AI Administrator and Viva Insights Administrator set the minimum group size; Microsoft 365 Global Administrators can manage all of these settings.
- **Feature set:** not stated for DoD. Learn's supported environments page lists features for Worldwide, GCC Moderate and GCC High only.
- **Rollout:** Microsoft has not described a rollout mechanism; the roadmap gives only the June CY2027 target.

## Governance guidance

### Before rollout
- Ask your Microsoft account team which dashboards and reports will reach DoD, and how they will be licensed, since the Viva Insights subscription is listed as unavailable in DoD.
- Ask which access, auto-enablement and exclusion controls replace VFAM policies in DoD, before leaders are told the dashboards are coming.
- Agree with privacy and legal owners a minimum group size above the default of 10 if your organisation has small teams (second controls row).

### At rollout
- Check in the Microsoft 365 admin center who can open the Viva Insights web app, and add or remove users and groups as agreed (first controls row).
- Set the minimum group size before leaders open group-level views (second controls row).
- Tell leaders which dashboards are available in DoD, using the Learn pages current at that time.

### After rollout
- Review the users and groups with web app access each quarter (first controls row).
- Watch Message center and the supported environments page for a DoD column.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can open the Copilot Dashboard in the Viva Insights web app</strong><br><small>Tenant</small><br><small class="controls__note">AI Administrator. Documented for the worldwide service; the call turns off the whole web app. Learn says VFAM access controls aren't available in GCC-High or DoD.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Viva › Viva Insights › Set up and management › Microsoft Copilot Dashboard › Manage access settings for Microsoft Copilot Dashboard › Users › Add <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId &quot;Viva Insights web app&quot; -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Minimum group size for group-level Copilot Dashboard metrics</strong><br><small>Tenant</small><br><small class="controls__note">AI Administrator or Viva Insights Administrator. Default 10; must be at least five. For tenants without a Viva Insights licence. Documented for the worldwide service.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Viva › Microsoft Viva Insights › Copilot Dashboard in Microsoft 365 › Manage minimum group size <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Both rows are documented for the worldwide service; Learn does not yet confirm they exist in DoD. The settings page says all of these settings can also be managed by Microsoft 365 Global Administrators, and that changes to web app access and to the minimum group size take effect in 24 hours.

The PowerShell call turns off the entire Viva Insights web app, including the Copilot Dashboard, Copilot Analytics reports and advanced analysis. It is a VFAM policy, and Microsoft's feature access management page says its access controls aren't available in GCC-High or DoD. The same applies to the unified exclusion list and to the tenant-level AutoCxoIdentification control that stops senior leaders being given access automatically.

Tenants with a Viva Insights licence set the minimum group size in Viva Insights privacy settings instead of the admin centre page.

## Open questions

- Which Copilot Dashboard, Agent Dashboard and advanced analysis features will DoD tenants get? Watch the supported environments page for a DoD column.
- Will the Viva Insights web app and senior-leader auto-access be on by default in DoD? Watch Message center.
- Which controls replace VFAM access, exclusion and auto-enablement policies in DoD?
- How will the Viva Insights collaboration analytics be licensed in DoD, given the Viva Insights subscription is listed as unavailable there?

<!-- rationale
risk: Medium. The dashboards report on Copilot use and collaboration behaviour of licensed employees, and Microsoft's feature access management page says its access controls aren't available in DoD; the arrival default for DoD is not stated.
cost: Low. The Viva service description says the Copilot Dashboard and Advanced Copilot Reporting come with Microsoft 365 Copilot, so the known cost is admin time; licensing for the collaboration analytics in DoD is not yet published.
impact: Medium. Leaders, analysts and administrators use the dashboards, and employees with a Microsoft Copilot licence become part of the measured population; most users see no change.
-->

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing / behaviour: Worldwide Copilot Analytics includes the Agent Dashboard in the Viva Insights web app. | Found: The Agent Dashboard is for public preview customers only. Features in preview might not be complete and could undergo changes before becoming available in the broader release. | Fix: Replace 'the Agent Dashboard' in the worldwide feature list with 'the Agent Dashboard (documented as public preview on the settings page)'. Retain the existing DoD caveat; do not imply that all Agent Dashboard views have the same status, since the supported-environments table lists the Copilot Agent view as Public Preview and the Agent 365 view as Yes. | Source: https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard
- [supported, minor] What's changing / availability: The Viva Copilot overview says the Microsoft Copilot Dashboard is currently unavailable in Microsoft's U.S. Government clouds. | Found: The Microsoft Copilot Dashboard is currently not available for national/regional cloud deployments including but not limited to Microsoft’s U.S. Government clouds and Office 365 operated by 21Vianet. | Fix: Append: 'That overview conflicts with the supported-environments table, which lists Copilot Dashboard adoption, impact and learning page access in GCC Moderate and GCC High.' Cite https://learn.microsoft.com/viva/insights/advanced/setup-maint/supported-environments. | Source: https://learn.microsoft.com/viva/copilot/viva-copilot-overview
- [supported, minor] front matter: licensing.notes; Cost and licensing / licensing: The Viva service description gives 10 Insights licences as the alternative entitlement for Copilot Dashboard and Advanced Copilot Reporting. | Found: Microsoft Copilot Dashboard and Advanced Copilot Reporting in Viva Insights comes with Microsoft 365 Copilot or 10 Insights licenses. | Fix: Retain the attributed statement and included model, but append to the licensing notes and Cost and licensing: 'Microsoft's pages give different thresholds: the environment requirements page requires at least 50 assigned Viva Insights licences, including a combination of Copilot and Viva Insights licences, for advanced analysis and the Copilot Dashboard; the dashboard page says data processing requires 50 assigned Viva Insights licences or one assigned Copilot licence.' Cite https://learn.microsoft.com/viva/insights/advanced/setup-maint/environment-requirements and https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard. Keep these as worldwide background, not DoD prerequisites. | Source: https://learn.microsoft.com/office365/servicedescriptions/microsoft-viva-service-description
- [supported, minor] Cost and licensing / availability: The Viva service description says the Viva Insights subscription is unavailable in GCC High. | Found: The Viva Insights subscription is available in GCC Moderate but not in GCC High and DoD. | Fix: Append: 'The supported-environments page nevertheless lists advanced analysis and licence assignment in GCC High, so Microsoft's pages are not aligned on that cloud.' Cite https://learn.microsoft.com/viva/insights/advanced/setup-maint/supported-environments. | Source: https://learn.microsoft.com/office365/servicedescriptions/microsoft-viva-service-description
- [supported, minor] controls[0].api; Governance controls: first row / command: Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId "Viva Insights web app" -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone creates the documented tenant-wide web app disable policy. | Found: Add-VivaModuleFeaturePolicy -FeatureId <String> -IsFeatureEnabled <Boolean> -ModuleId <String> -Name <String> [-Confirm] [-Everyone] | Fix: Add https://learn.microsoft.com/powershell/module/exchange/add-vivamodulefeaturepolicy to sources as the command reference. Retain the existing settings-page docs link: its 'Turn off the Viva Insights web app for all users in your tenant' example supplies VivaInsights, Viva Insights web app, DisableFeatureForAll, false and Everyone. The reference confirms the Exchange Online module, every printed parameter and the $false value. | Source: https://learn.microsoft.com/powershell/module/exchange/add-vivamodulefeaturepolicy
-->
