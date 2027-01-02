---
title: "Viva Insights: Copilot adoption Power BI report redesigned with a Power users page"
slug: "microsoft-viva-copilot-analytics-copilot-adoption-pbi-version-update-including-power-user"
roadmapId: 557674
topic: "m365-copilot"
products: ["Microsoft Viva","Microsoft Copilot (Microsoft 365)"]
summary: "The Microsoft Copilot adoption report that Insights Analysts run in Viva Insights has a new layout and a Power users page classifying Copilot usage levels. Admins should check who holds Insights Analyst and the minimum group size."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Web"]
targetDate: "March CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft Copilot plans include manager, leader and advanced analysis for employees with an assigned Copilot licence; Viva Insights licences also count. At least 50 assigned Viva Insights licences are required for advanced analysis."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["copilot-analytics","viva-insights","power-bi","adoption","m365-copilot","privacy","viva-feature-access-management","gcc"]
sources:
  - title: "Microsoft 365 Roadmap 557674"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=557674"
    kind: "roadmap"
  - title: "Microsoft Copilot adoption report"
    url: "https://learn.microsoft.com/viva/insights/advanced/analyst/templates/microsoft-365-copilot-adoption"
    kind: "learn"
  - title: "Environment requirements for Viva Insights"
    url: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/environment-requirements"
    kind: "learn"
  - title: "Copilot Analytics introduction"
    url: "https://learn.microsoft.com/viva/insights/copilot-analytics-introduction"
    kind: "learn"
  - title: "Supported Microsoft 365 environments for Viva Insights features"
    url: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/supported-environments"
    kind: "learn"
  - title: "Customize Viva Insights privacy settings"
    url: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/privacy-settings"
    kind: "learn"
  - title: "Roles in Viva Insights"
    url: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/user-roles"
    kind: "learn"
  - title: "Technical privacy guide for organization insights and advanced analysis"
    url: "https://learn.microsoft.com/viva/insights/advanced/privacy/privacy"
    kind: "learn"
  - title: "Microsoft Entra built-in roles"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/permissions-reference"
    kind: "learn"
  - title: "Whether Viva Insights advanced analysis, including its Power BI templates, is available in the tenant (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/viva/control-access-admin-center"
    kind: "learn"
  - title: "Whether Viva Insights advanced analysis, including its Power BI templates, is available in the tenant (PowerShell)"
    url: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/control-analysis-powershell"
    kind: "learn"
  - title: "Who can run the Copilot adoption report (Insights Analyst role) (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/assign-user-roles"
    kind: "learn"
  - title: "Who can run the Copilot adoption report (Insights Analyst role) (Microsoft Graph)"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    kind: "learn"
videos: []
related: ["microsoft-viva-copilot-analytics-power-user-insights-in-copilot-dashboard","microsoft-viva-copilot-analytics-copilot-usage-snapshot-pbi-at-day-level-with-fresh-data","microsoft-viva-unlocking-deeper-copilot-insights-with-enhanced-power-bi-filtering","viva-feature-access-management","microsoft-viva-access-management-for-copilot-analytics"]
controls:
  - governs: "Whether Viva Insights advanced analysis, including its Power BI templates, is available in the tenant"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Manage feature access > Create a policy > app and feature > Access setting"
      docs: "https://learn.microsoft.com/viva/control-access-admin-center"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId AdvancedInsights -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/control-analysis-powershell"
    note: "On by default. Off removes the Advanced analysis tab for every template, not only this report. Tenant-level policies only. AI admin."
  - governs: "Who can run the Copilot adoption report (Insights Analyst role)"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Viva Insights > Add-on Plan > Insights Analyst > Add users"
      docs: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/assign-user-roles"
    api:
      kind: "graph"
      call: "POST /v1.0/roleManagement/directory/roleAssignments"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    note: "Request body sets principalId and roleDefinitionId; the Insights Analyst template ID is 25df335f-86eb-4119-b717-0ff02de207e9. Global Administrator assigns it in the admin centre."
  - governs: "Minimum group size for visuals in advanced analysis Power BI templates"
    scope: "tenant"
    ui:
      surface: "Viva Insights web app"
      path: "Privacy settings > Minimum group size"
      docs: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/privacy-settings"
    api: null
    note: "Insights Administrator. Must be at least five. Also applies to group comparisons in organisation insights for leaders and managers."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-04-13T23:15:13"
changes:
  - date: "2026-12-04"
    note: "New briefing: redesigned Copilot adoption Power BI report with a Power users page, its licensing, and the role, privacy and availability controls."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 73 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 69 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 72 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 79 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 79
  confirmed: 75
  unconfirmed: 1
  contradicted: 3
  attempts: 0
  hash: "8424d65038eb2f391db77c445004af34"
---

## What's changing

The **Microsoft Copilot adoption** report, a Power BI template that Insights Analysts run from Viva Insights advanced analysis, has a new version with a reorganised layout and a **Power users** page. The [report's Learn page](https://learn.microsoft.com/viva/insights/advanced/analyst/templates/microsoft-365-copilot-adoption) notes that the report was updated on March 18, 2026, and describes three pages: **Adoption overview**, **Power users** and **Glossary**.

The **Power users** page sorts people into four usage levels. Learn defines a power user as someone who, on average, performs 15 or more Copilot actions per week and has used Copilot in at least 9 of the past 12 weeks. Habitual users average 1 to 14 actions a week and meet the same 9-of-12-weeks test; novice users have taken one or more Copilot actions in the past 12 weeks without meeting it; everyone else is a non-user. The page also places groups into power, habitual and novice groups and shows adoption by app and feature for each usage level. In the report's **Settings**, the analyst can compute usage levels on a 12-week rolling window (the default) or a 4-week window, and choose how an active Copilot user is defined.

To produce the report, an Insights Analyst selects **Create analysis** in the Viva Insights analyst experience, runs the **Microsoft Copilot adoption** query, opens the downloaded template in Power BI Desktop and sets a **Minimum group size** for the report's visuals.

The roadmap item is Launched, with a target of March CY2026, at General Availability, for Worldwide (Standard Multi-Tenant) and GCC, on the web.

## Why it matters

The Power users page gives service owners a ready-made way to find the teams that have built a Copilot habit and the groups that have not, which is useful for targeting training and for licence decisions. It also labels how intensively people use Copilot, so who holds the Insights Analyst role and the minimum group size applied to the visuals both deserve a check.

Microsoft has not stated what happens to reports analysts downloaded before the update. No source says the update changes role assignments, privacy settings or the advanced analysis policy; the new layout reaches leaders through the reports analysts run and share.

## Risk assessment

**Data exposure**
- The Power users page classifies employees by how often and how consistently they use Copilot, and charts that by group. The Viva Insights **Minimum group size** applies to data visualisations in advanced analysis Power BI templates and must be at least five; the analyst also sets a minimum group size when loading this template.
- Copilot usage data is outside the End-user opt-out: the privacy settings page says opt-out does not apply to Copilot usage data, which stays available at the row level.
- Every employee with a Microsoft Copilot licence is automatically part of the measured population for advanced reporting.

**Security & identity**
- Access rests on the Insights Analyst role, a Microsoft Entra built-in role assigned in the Microsoft 365 admin center. Viva Insights logs all queries that analysts author, so their use can be audited against your data protection impact assessment.

**Autonomy & actions**
- No change: the report reads usage metrics and takes no action.

**Change & support**
- Analysts and leaders used to the earlier report will find a different page structure. Because the usage-level window (12 or 4 weeks) and the active-user definition are report settings, two copies of the report can show different power user counts for the same period.

## Cost and licensing

- **Licence.** The [environment requirements page](https://learn.microsoft.com/viva/insights/advanced/setup-maint/environment-requirements) says Microsoft Copilot plans include manager, leader and advanced analysis for all employees with an assigned Copilot licence, and that advanced analysis is otherwise an add-on to Viva Insights licensing. At least 50 assigned Viva Insights licences are required to access advanced analysis; Copilot licences, which include the Viva Insights service plan, count towards the 50.
- **Report prerequisites.** The report's Learn page lists the Insights Analyst role, Power BI Desktop, and Microsoft Copilot or Viva Insights licences assigned to the employees in the measured population. It names no other licence.
- **Indirect costs.** Analyst time to rerun the query and rebuild any reports shared with leaders, and time to brief leaders on the new usage levels.

## Scope

- **Measured:** employees with Microsoft Copilot or Viva Insights licences; Copilot-licensed employees are added to the measured population automatically.
- **Runs it:** users with the Insights Analyst role. The Microsoft 365 Global Administrator assigns the role; the Insights Administrator manages privacy settings.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant) and GCC. The [supported environments page](https://learn.microsoft.com/viva/insights/advanced/setup-maint/supported-environments) marks the Copilot adoption report as available in Worldwide, GCC Moderate and GCC High.
- **Platforms:** web, per the record; the report itself opens in Power BI Desktop.
- **Prerequisites:** at least 50 assigned Viva Insights licences, including Copilot licences, for advanced analysis.

## Governance guidance

### Before rollout
- Check who holds Insights Analyst in the Microsoft 365 admin center (Settings > Viva > Viva Insights > Add-on Plan) and remove anyone who should not see Copilot usage levels by group.
- Confirm that the minimum group size on the Viva Insights **Privacy settings** page matches your privacy or works council agreement, since it governs the visuals on the Power users page.
- Decide whether the organisation runs Copilot usage analysis at all; if not, turn advanced analysis off through a Viva feature access policy (see [/concepts/viva-feature-access-management/](/concepts/viva-feature-access-management/)).

### At rollout
- Brief Insights Analysts on the new pages and the four usage levels, and on the minimum group size they enter when loading the template.
- Agree one usage-level window (12-week default or 4-week) for reports that go to leaders, so figures stay comparable.
- Explain the power user definition to leaders before they act on the Power users page, so the label is read as a usage measure.

### After rollout
- Use the novice and habitual group views to target Copilot training, and track the change in usage levels over the following quarters.
- Revisit Insights Analyst assignments when analysts change jobs.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Viva Insights advanced analysis, including its Power BI templates, is available in the tenant</strong><br><small>Tenant</small><br><small class="controls__note">On by default. Off removes the Advanced analysis tab for every template, not only this report. Tenant-level policies only. AI admin.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › Create a policy › app and feature › Access setting <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId AdvancedInsights -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/insights/advanced/setup-maint/control-analysis-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can run the Copilot adoption report (Insights Analyst role)</strong><br><small>User</small><br><small class="controls__note">Request body sets principalId and roleDefinitionId; the Insights Analyst template ID is 25df335f-86eb-4119-b717-0ff02de207e9. Global Administrator assigns it in the admin centre.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Viva Insights › Add-on Plan › Insights Analyst › Add users <a href="https://learn.microsoft.com/viva/insights/advanced/setup-maint/assign-user-roles" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/roleManagement/directory/roleAssignments</code> <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Minimum group size for visuals in advanced analysis Power BI templates</strong><br><small>Tenant</small><br><small class="controls__note">Insights Administrator. Must be at least five. Also applies to group comparisons in organisation insights for leaders and managers.</small></td><td data-label="Admin UI"><strong>Viva Insights web app</strong><br>Privacy settings › Minimum group size <a href="https://learn.microsoft.com/viva/insights/advanced/setup-maint/privacy-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- Assigning Insights Analyst is done by the Microsoft 365 Global Administrator in the admin centre, or through Microsoft Entra Privileged Identity Management where the organisation uses it.
- The advanced analysis policy is all or nothing for templates: turned off, Insights Analysts lose the **Advanced analysis** tab and business leaders lose reports published by analysts, while Insights Administrators keep privacy settings, manager settings and partitions. The PowerShell page says the control supports tenant-level policies only.
- Partitions, set on the same **Privacy settings** page, limit which employees' data an analyst works with; analysts assigned before partitions are turned on keep the global partition.
- The tenant minimum group size and the one an analyst enters when loading the template are separate settings; see Open questions.

## Open questions

- Do copies of the report downloaded before March 18, 2026 change, or must analysts download the template again to get the Power users page? Watch the report's Learn page.
- Can an analyst enter a minimum group size below the tenant's Privacy settings value when loading the template, and which one wins?
- Is the Power users page complete in GCC, given that the supported environments page marks Copilot Dashboard power users metrics as not supported in GCC Moderate?
- Will Microsoft let tenants change the power user thresholds (15 actions a week, 9 of 12 weeks) beyond the choice of a 12-week or 4-week window?

<!-- rationale
risk: Low. The report reads Copilot usage data Viva Insights already holds, is open only to Insights Analysts, and its visuals are aggregated to a minimum group size of at least five.
cost: Low. Microsoft Copilot plans include advanced analysis for employees with a Copilot licence; the cost is analyst time, subject to the 50-licence minimum for advanced analysis.
impact: Low. Insights Analysts who run the template, and the leaders they share it with, notice the new layout; other users see nothing.
-->

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The report takes no action. | Found: Searched: Viva Insights Copilot adoption report takes no action automate decisions. Read the adoption report, Power BI FAQ and technical privacy guide; design not to automate decisions does not state a categorical no-action guarantee. | Fix: Replace 'No change: the report reads usage metrics and takes no action.' with 'The report analyses Copilot usage metrics.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters; rationale: impact / behaviour: Analysts can share report results with leaders and other recipients. | Found: After initializing the template, you might consider publishing it to the Power BI service to consume and share with others. | Fix: Add https://learn.microsoft.com/viva/insights/advanced/analyst/templates/power-bi-faq-troubleshoot to sources for report sharing and the distinction between creating and receiving reports. | Source: https://learn.microsoft.com/viva/insights/advanced/analyst/templates/power-bi-faq-troubleshoot
- [supported, minor] controls[0].api; Governance controls table / command: Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId AdvancedInsights -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone disables tenant advanced analysis. | Found: Example: Turn off advanced analysis for your tenant; ModuleId : VivaInsights; FeatureId : AdvancedInsights; Name : DisableFeatureForAll; IsFeatureEnabled : false; Everyone | Fix: Add https://learn.microsoft.com/powershell/module/exchange/add-vivamodulefeaturepolicy to sources; its syntax and parameter descriptions confirm the printed parameters, Everyone switch and $false value. | Source: https://learn.microsoft.com/viva/insights/advanced/setup-maint/control-analysis-powershell
- [contradicted, minor] rationale: risk / role: The report is open only to Insights Analysts. | Found: Anyone you share the Power BI Desktop file with can access the underlying dataset at the same level of granularity as the analyst role. | Fix: Replace 'is open only to Insights Analysts' in the risk rationale with 'requires the Insights Analyst role to create'. | Source: https://learn.microsoft.com/viva/insights/advanced/analyst/templates/power-bi-faq-troubleshoot
- [contradicted, minor] Governance guidance: At rollout; Governance controls table / consistency: The checklist's report-loading Minimum group size control is represented in the controls table. | Found: At rollout: 'the minimum group size they enter when loading the template'. The controls table lists tenant advanced analysis, Insights Analyst assignment and tenant minimum group size, not the report-loading setting. | Fix: Replace the first At rollout bullet with 'Brief Insights Analysts on the new pages and the four usage levels.' Do not add a control row.
- [contradicted, minor] Governance guidance: At rollout; Governance controls table / consistency: The checklist's report usage-level window control is represented in the controls table. | Found: At rollout: 'Agree one usage-level window (12-week default or 4-week)'. The controls table lists tenant advanced analysis, Insights Analyst assignment and tenant minimum group size, not the report usage-level window. | Fix: Remove the second At rollout bullet beginning 'Agree one usage-level window'. Do not add a control row.
-->
