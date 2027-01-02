---
title: "Viva Insights: Copilot latest usage snapshot Power BI report with day-level data"
slug: "microsoft-viva-copilot-analytics-copilot-usage-snapshot-pbi-at-day-level-with-fresh-data"
roadmapId: 561325
topic: "m365-copilot"
products: ["Microsoft Viva","Microsoft Copilot (Microsoft 365)"]
summary: "A Power BI template in Viva Insights advanced analysis shows Copilot adoption day by day, with data two to three days old. Only Insights Analysts can run it; admins should check who holds that role and the minimum group size."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "September CY2026"
previewDate: "July CY2026"
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "The Learn page requires Microsoft Copilot licences or Microsoft Viva Insights licences for the employees measured; employees with Microsoft Copilot licences are automatically assigned a Viva Insights service plan. No separate charge for the template is published."
audiences: ["m365-admin","service-owner","change-adoption","compliance"]
tags: ["copilot-analytics","viva-insights","power-bi","m365-copilot","adoption","privacy","viva-feature-access-management"]
sources:
  - title: "Microsoft Copilot latest usage snapshot report (preview)"
    url: "https://learn.microsoft.com/viva/insights/advanced/analyst/templates/copilot-latest-usage"
    kind: "learn"
  - title: "Power BI tips, FAQ, and troubleshooting"
    url: "https://learn.microsoft.com/viva/insights/advanced/analyst/templates/power-bi-faq-troubleshoot"
    kind: "learn"
  - title: "Copilot Analytics introduction"
    url: "https://learn.microsoft.com/viva/insights/copilot-analytics-introduction"
    kind: "learn"
  - title: "Technical privacy guide for organization insights and advanced analysis"
    url: "https://learn.microsoft.com/viva/insights/advanced/privacy/privacy"
    kind: "learn"
  - title: "Customize Viva Insights privacy settings"
    url: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/privacy-settings"
    kind: "learn"
  - title: "Advanced analysis introduction"
    url: "https://learn.microsoft.com/viva/insights/advanced/analysis-intro"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Microsoft Entra built-in roles"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/permissions-reference"
    kind: "learn"
  - title: "Control who can access features in Microsoft Viva using the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/viva/control-access-admin-center"
    kind: "learn"
  - title: "Assign roles"
    url: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/assign-user-roles"
    kind: "learn"
  - title: "Add-VivaModuleFeaturePolicy (ExchangePowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchange/add-vivamodulefeaturepolicy"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 561325"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=561325"
    kind: "roadmap"
  - title: "Whether advanced analysis, which hosts this template, is available in the tenant (PowerShell)"
    url: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/control-advanced-insights-powershell"
    kind: "learn"
  - title: "Which users hold the Insights Analyst role that runs the report (Microsoft Graph)"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    kind: "learn"
videos: []
related: ["microsoft-viva-fresh-copilot-metrics-in-custom-person-queries-and-reports-viva-advanced-an","microsoft-viva-copilot-analytics-export-metrics-in-the-copilot-dashboard-at-day-level","microsoft-viva-access-management-for-copilot-analytics","viva-feature-access-management","usage-reports"]
controls:
  - governs: "Whether advanced analysis, which hosts this template, is available in the tenant"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Manage feature access > Create a policy > app > feature > Access setting"
      docs: "https://learn.microsoft.com/viva/control-access-admin-center"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId AdvancedInsights -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/control-advanced-insights-powershell"
    note: "AI admin. Covers all advanced analysis, not this template alone. In the policy, select the app and feature before Access setting. PowerShell control is tenant-level only."
  - governs: "Which users hold the Insights Analyst role that runs the report"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Viva Insights > Add-on Plan > Insights Analyst > Add users"
      docs: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/assign-user-roles"
    api:
      kind: "graph"
      call: "POST /v1.0/roleManagement/directory/roleAssignments"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    note: "Global Administrator in the admin center. The request body's roleDefinitionId names the role; Insights Analyst is an Entra built-in role."
  - governs: "Minimum group size for charts in advanced analysis Power BI templates"
    scope: "tenant"
    ui:
      surface: "Viva Insights web app"
      path: "Privacy settings > Minimum group size"
      docs: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/privacy-settings"
    api: null
    note: "Insights Administrator. Must be at least five. Also applies to group comparisons in organisation insights for leaders and managers."
confidence: "high"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-09-15T23:00:36"
changes:
  - date: "2026-11-30"
    note: "New briefing: day-level Copilot latest usage snapshot Power BI template in Viva Insights, with role, privacy and tenant controls."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 6 of 63 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected: query results are imported into Power BI Desktop; auto-refresh does not refresh Power BI; feature-access path includes app and feature; removed unsupported checklist items and the leader-licence question."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 69 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected: removed the open question on the analyst's own licence, which Microsoft answers; the report's time period setting is now named as the template page gives it; added the Add-VivaModuleFeaturePolicy reference."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 74 statements not yet confirmed"
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 69 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 67 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 69 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 74 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 76 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 76
  confirmed: 74
  unconfirmed: 2
  contradicted: 0
  attempts: 0
  hash: "628d0c6d6db46e1b2eab5fb5529dcf96"
---

## What's changing

Viva Insights adds a Power BI report template, **Microsoft Copilot latest usage snapshot**, that shows Copilot adoption at a daily level. Microsoft's Learn page says that, unlike the Microsoft Copilot adoption report, it tracks recent usage "with the freshest data that's up to two to three days prior to the current date". The report has an **Adoption overview** page (adoption trend across groups, adoption by group, adoption by app and feature) and a glossary.

An Insights Analyst runs it from the Viva Insights analyst experience: **Create analysis**, then under **Templates**, **Microsoft Copilot latest usage snapshot** > **Set up analysis**. The query covers up to three months of Copilot data, can be set to **Auto-refresh** whenever Viva Insights receives new Copilot data, and is then loaded into Power BI Desktop. In the report, **Activity interval** defaults to **Daily**; benchmarks against similar companies appear only when it is set to **Weekly**. Nothing runs until an analyst sets up the query.

The roadmap item is **Launched**, with preview in July CY2026 and general availability targeted for September CY2026, for the Worldwide (Standard Multi-Tenant) cloud on the web. The Learn page is still marked as a preview "for public preview customers only" at the time of writing (November 2026), so its limits and behaviour describe the preview. The Microsoft 365 Copilot release notes describe the report as now updating "at the day level instead of aggregated periods".

## Why it matters

This gives adoption teams near-current daily figures, so they can see the effect of a training push or a licence wave within days rather than waiting for weekly aggregates. For the service owner the exposure is unchanged from other Copilot Power BI templates: the source query runs in advanced analysis and its results are imported into Power BI Desktop, the people who can run it are those holding the Insights Analyst role, and its group-level charts follow the tenant's minimum group size.

The practical risk is drift in who holds that role and how results travel once exported to Power BI. If nobody acts, the template simply sits in the analyst experience; existing analysts can run it whenever they choose.

## Risk assessment

**Data exposure**
- The report shows Copilot usage by group, app and feature for employees with Microsoft Copilot or Viva Insights licences. Group-level charts follow the **Minimum group size** set by the Insights Administrator in **Privacy settings**, which Microsoft says applies to data visualisations in advanced analysis Power BI templates.
- The end-user opt-out does not cover this data: Microsoft states opt-out "does not apply to Copilot usage data, which will still be available at the row level". To leave employees out of advanced analysis, the privacy guide says to remove their Viva Insights service plan in the Microsoft 365 admin centre.

**Security & identity**
- Access rests on the Insights Analyst role, an Entra built-in role. The analyst signs in to Power BI with the same account used for Viva Insights; review that role's holders as you would any data-access role.

**Autonomy & actions**
- No change: the report reads metrics and takes no action. **Auto-refresh** reruns the query on new data, but Power BI does not refresh those results automatically: select **Refresh** on the **Home** ribbon in Power BI Desktop or configure a scheduled refresh in the Power BI service, and adjust the time period on the report's **Settings** page to see recent data. The template page warns that changes to organisational data used in the query might stop it auto-refreshing.

**Change & support**
- Microsoft documents a preview banner on the Learn page while the roadmap lists the item as launched; expect the page and metrics to change. Some metrics, including any collaboration metrics and power-user metrics, cannot be used in this template.

## Cost and licensing

**Licence.** The template's Learn page requires licences for the employees measured: "Microsoft Copilot licenses or Microsoft Viva Insights licenses". The Copilot Analytics introduction states that employees with Microsoft Copilot licences are automatically assigned a Viva Insights service plan, which puts them in the measured population for advanced reporting. The page's prerequisites for the person running the report are the Insights Analyst role and Power BI Desktop; it names no licence for the analyst.

**Meter.** Microsoft publishes no separate price or meter for this template at the time of writing (November 2026).

**Indirect costs.** Analyst time to set up queries, install and maintain current Power BI Desktop, and administrator time to review role holders and privacy settings.

## Scope

- **Who runs it:** users with the **Insights Analyst** role in Viva Insights. Advanced analysis is on by default, but users can't reach it until a Global Administrator assigns the Insights Administrator and Insights Analyst roles.
- **Who is measured:** employees with Microsoft Copilot or Viva Insights licences.
- **Who configures it:** the Global Administrator assigns roles; the Insights Administrator sets privacy settings; the AI admin can turn advanced analysis off for the tenant with PowerShell.
- **Cloud and platform:** the roadmap record lists Worldwide (Standard Multi-Tenant) and Web.
- **Prerequisites:** a current version of Power BI Desktop, and organisational data with the attributes the template requires.

## Governance guidance

### Before rollout
- List who holds the Insights Analyst role (Microsoft 365 admin center > Settings > Viva > Viva Insights > Add-on Plan > Insights Analyst) and remove holders who no longer need advanced analysis.
- Confirm with the Insights Administrator that the **Minimum group size** in Viva Insights **Privacy settings** meets your organisation's policy; Microsoft's page says it must be at least five.
- Decide with HR and privacy leads whether day-level Copilot usage by group needs a works council or data protection impact assessment update, since end-user opt-out does not cover Copilot usage data.

### At rollout
- Tell analysts that the template is a preview on Learn and that data lags two to three days, so dashboards are not read as real time.

### After rollout
- Recheck the Insights Analyst role holders at the same path and remove anyone who no longer runs Copilot adoption reports.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether advanced analysis, which hosts this template, is available in the tenant</strong><br><small>Tenant</small><br><small class="controls__note">AI admin. Covers all advanced analysis, not this template alone. In the policy, select the app and feature before Access setting. PowerShell control is tenant-level only.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › Create a policy › app › feature › Access setting <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId AdvancedInsights -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/insights/advanced/setup-maint/control-advanced-insights-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users hold the Insights Analyst role that runs the report</strong><br><small>User</small><br><small class="controls__note">Global Administrator in the admin center. The request body's roleDefinitionId names the role; Insights Analyst is an Entra built-in role.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Viva Insights › Add-on Plan › Insights Analyst › Add users <a href="https://learn.microsoft.com/viva/insights/advanced/setup-maint/assign-user-roles" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/roleManagement/directory/roleAssignments</code> <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Minimum group size for charts in advanced analysis Power BI templates</strong><br><small>Tenant</small><br><small class="controls__note">Insights Administrator. Must be at least five. Also applies to group comparisons in organisation insights for leaders and managers.</small></td><td data-label="Admin UI"><strong>Viva Insights web app</strong><br>Privacy settings › Minimum group size <a href="https://learn.microsoft.com/viva/insights/advanced/setup-maint/privacy-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The switches Microsoft documents act on advanced analysis as a whole; Microsoft Learn documents none for this template alone at the time of writing (November 2026). Turning advanced analysis off stops Insights Analysts reaching the **Advanced analysis** tab and stops business leaders opening reports analysts publish; Insights Administrators keep privacy settings, manager settings and partitions. The PowerShell control supports tenant-level policies only.

Role assignment in the Microsoft 365 admin center is done by the Global Administrator; organisations using Privileged Identity Management can assign Insights Analyst there instead. If the Insights Administrator turns on **Partitions**, analysts assigned afterwards see only the data in the partition they are given, while existing analysts keep the global partition; Microsoft says partitions can't be turned off without contacting Microsoft.

Excluding an employee from advanced analysis is done by removing their Viva Insights service plan, as described in the [privacy guide](https://learn.microsoft.com/viva/insights/advanced/privacy/privacy#remove-employees-from-the-measured-population); that does not remove them from the Copilot Dashboard.

## Open questions

- Will the Learn page drop its preview banner to match the roadmap's Launched status, and will any limits (three months of history, excluded metrics) change at general availability? Watch the template's Learn page.
- Will Microsoft add a Graph or PowerShell way to set the advanced analysis minimum group size? Watch the Viva Insights privacy settings page.

<!-- rationale
risk: Low. The report adds no new data source: it runs only for holders of the Insights Analyst role, inside advanced analysis, and its charts follow the minimum group size the Insights Administrator sets.
cost: Low. The report measures employees who already hold Microsoft Copilot or Viva Insights licences; Microsoft publishes no separate charge for the template. The cost is analyst time and Power BI Desktop set-up.
impact: Low. Insights Analysts create the report; its audience depends on how they share it. Anyone receiving the Power BI Desktop file can access its underlying dataset.
-->

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The report reads metrics and takes no action. | Found: Searched: Copilot latest usage snapshot report new data sources takes no action automatic actions. Read the template, advanced-analysis introduction, privacy guide and Power BI FAQ; none states a categorical no-action assurance for this report. | Fix: Replace 'No change: the report reads metrics and takes no action' with 'The report analyses Copilot adoption through queries and Power BI charts', as documented at https://learn.microsoft.com/viva/insights/advanced/analyst/templates/copilot-latest-usage.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].note; Scope: Who configures it / role: The AI admin can enable or disable advanced analysis through the PowerShell control. | Found: Once roles are assigned, this feature access control allows AI admins to enable or disable advanced analysis for Viva Insights using PowerShell cmdlets. | Fix: Replace 'AI admin' in controls[0].note with 'The advanced-analysis guide names AI admin; the feature-access table names Global admin.' Replace the Scope clause with 'The advanced-analysis guide names AI admin for the PowerShell control, while the feature-access table names Global admin.' Cite https://learn.microsoft.com/viva/feature-access-management, whose 'Viva Insights web app - Advanced insights' row names Global admin. | Source: https://learn.microsoft.com/viva/insights/advanced/setup-maint/control-advanced-insights-powershell
- [unsupported, minor] rationale: risk / behaviour: The report adds no new data source. | Found: Searched: Copilot latest usage snapshot report new data sources takes no action automatic actions. Read the template, advanced-analysis introduction, Copilot Analytics introduction and privacy guide; none establishes this historical comparison of data sources. | Fix: Replace 'The report adds no new data source' with 'The report analyses Copilot usage metrics and organisational attributes', as documented at https://learn.microsoft.com/viva/insights/advanced/analyst/templates/copilot-latest-usage.
-->
