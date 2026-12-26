---
title: "Viva Insights: new Copilot feature metrics in the Copilot Dashboard and advanced analysis"
slug: "microsoft-viva-insights-new-copilot-metrics-available"
roadmapId: 557981
topic: "m365-copilot"
products: ["Microsoft Viva","Microsoft Copilot (Microsoft 365)"]
summary: "Viva Insights adds Copilot metrics for actions such as suggested reply, email and document coaching, clean data and Copilot app, Edge and OneNote use. Dashboard viewers and analysts see them; admins should check privacy settings."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Web"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Comes with the Copilot Dashboard, which Microsoft says is available to any Microsoft 365 or Office 365 business or enterprise customer with Exchange Online, and with advanced analysis, which Copilot plans include for employees with a Copilot licence."
audiences: ["m365-admin","service-owner","change-adoption","compliance"]
tags: ["viva-insights","copilot-analytics","m365-copilot","adoption","analytics","viva-feature-access-management","privacy","gcc"]
sources:
  - title: "Microsoft 365 Roadmap 557981"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=557981"
    kind: "roadmap"
  - title: "Advanced analysis metrics"
    url: "https://learn.microsoft.com/viva/insights/advanced/reference/metrics"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Connect to the Microsoft Copilot Dashboard for Microsoft 365 customers"
    url: "https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard"
    kind: "learn"
  - title: "Environment requirements for Viva Insights"
    url: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/environment-requirements"
    kind: "learn"
  - title: "Manage settings for the Microsoft Copilot Dashboard, Agent Dashboard, Consumption Dashboard, and Viva Insights web app"
    url: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    kind: "learn"
  - title: "Control who can access features in Microsoft Viva using the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/viva/control-access-admin-center"
    kind: "learn"
  - title: "Introducing Microsoft Viva Insights"
    url: "https://learn.microsoft.com/viva/insights/introduction"
    kind: "learn"
videos: []
related: ["microsoft-viva-fresh-copilot-metrics-in-custom-person-queries-and-reports-viva-advanced-an","microsoft-viva-copilot-analytics-export-metrics-in-the-copilot-dashboard-at-day-level","m365-copilot-export-copilot-metrics-in-the-copilot-dashboard","microsoft-viva-access-management-for-copilot-analytics","viva-feature-access-management"]
controls:
  - governs: "Whether the Viva Insights web app (Copilot Dashboard, advanced analysis) is on for the tenant, groups or users"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Manage feature access > Create a policy > app and feature > Access setting"
      docs: "https://learn.microsoft.com/viva/control-access-admin-center"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId \"Viva Insights web app\" -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    note: "Choose the Viva Insights web app feature. AI Administrator. On by default; turning it off removes the dashboard, reports and advanced analysis together."
  - governs: "Which named users can open the Copilot Dashboard"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Viva > Viva Insights > Set up and management > Microsoft Copilot Dashboard > Manage access settings for Microsoft Copilot Dashboard > Users > Add"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    api: null
    note: "AI Administrator. Groups are added the same way under Groups. Microsoft says the earlier PowerShell for dashboard access is no longer available."
  - governs: "Minimum group size below which group-level Copilot Dashboard metrics are hidden"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Viva > Microsoft Viva Insights > Copilot Dashboard in Microsoft 365 > Manage minimum group size"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    api: null
    note: "For tenants without a Viva Insights licence. Default 10, minimum five. AI Administrator or Viva Insights Administrator. Takes effect in 24 hours."
confidence: "high"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2026-06-19T22:15:36"
changes:
  - date: "2026-12-03"
    note: "New briefing: new Copilot feature metrics in the Copilot Dashboard and advanced analysis, with the Viva Insights access and privacy controls that govern them."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 66 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 75 statements not yet confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 73 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 80 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 81 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-26"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 81
  confirmed: 80
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "9d58a6065189dee948da1ec2c9fa6341"
---

## What's changing

Viva Insights now reports more Copilot activity per app, in the Microsoft Copilot Dashboard and in advanced analysis (the analyst workbench for custom queries and Power BI reports). The roadmap item names actions in the Microsoft 365 Copilot app, Edge and OneNote, and use cases in Outlook, Word, Excel and PowerPoint such as suggested reply, translate, coach and clean data.

The Learn metrics reference lists the new metrics, each marked as available in both the Copilot Dashboard and advanced analysis. Examples:

- **Suggested reply email actions taken using Copilot**: times users selected a Copilot-generated suggested reply in Outlook.
- **Email coaching actions taken using Copilot** and **Coach Word document actions taken using Copilot**: times users used Copilot coaching on writing.
- **Excel clean data actions taken using Copilot**: times users applied a suggestion in the data cleansing pane.
- **Copilot Chat prompts submitted in Microsoft Copilot app**, and **Copilot actions taken in [any specific Microsoft 365 app]**, whose examples include Edge and OneNote.

The metrics count activity only when a user deliberately engages with Copilot. The reference marks **Translate presentation actions taken using Copilot** as a metric that is no longer tracked and might return "0" values, although the roadmap item names translate.

The roadmap record shows the item as Launched, General Availability, with a target of June CY2026. The Microsoft 365 Copilot release notes list it among updates released between October 13, 2026, and October 27, 2026.

## Why it matters

Anyone who already sees the Copilot Dashboard, and every Viva Insights Analyst, gets feature-level counts of how people use Copilot, including writing coaching and suggested replies. Nothing has to be switched on: the release notes tell readers to open the dashboard and go to advanced analysis to find them. For adoption teams that is useful, because it shows which Copilot features are used and where training is needed.

The new rows are also finer-grained data about individual working habits. In advanced analysis, analysts choose the metrics and the employee population and can export results as a .csv file or to Power BI. Organisations with works council or privacy commitments about Copilot monitoring should check that the minimum group size, the exclusion list and the list of analysts still match those commitments now that coaching and reply counts are available.

## Risk assessment

**Data exposure**
- Feature-level counts (for example Outlook coaching or suggested replies) become available to dashboard viewers and analysts. Dashboard feature-level totals are subject to the minimum group size, which defaults to 10 employees.
- Analyst queries can select an employee population and export results; the user exclusion list keeps named employees out of dashboard and Viva Insights aggregates.

**Security & identity**
- No change: the metrics use existing Viva Insights access. Who sees them is decided by Copilot Dashboard access, the Viva Insights web app feature policy and the Viva Insights Analyst role.

**Autonomy & actions**
- No change: the metrics report activity and take no action.

**Change & support**
- Microsoft marks the translate presentation metric as no longer tracked, so reports built on it may show zeros. Expect questions from report owners when counts for retired metrics drop.

## Cost and licensing

**Licence.** The Copilot Dashboard page says the dashboard "is available to any customer with a Microsoft 365 or Office 365 subscription for business or enterprise, and who has an active Exchange Online account", and that users who view it do not need a paid Viva Insights licence or a Microsoft Copilot licence. Which dashboard features a tenant gets depends on its number of Copilot or Viva Insights licences (see the dashboard page's licence table).

The Viva Insights environment requirements page says Copilot plans include manager, leader and advanced analysis for employees with an assigned Copilot licence, and that at least 50 assigned Viva Insights licences, which can combine Copilot and Viva Insights licences, are required to access advanced analysis and the Copilot Dashboard. The two pages differ on the threshold for the dashboard; both are Microsoft's current text.

**Meter.** Microsoft documents no meter for these metrics. **Separate licence.** Microsoft publishes no licence specific to these metrics. **Indirect cost.** Analyst time to update reports and queries, and admin time to review privacy settings.

## Scope

- **Who sees the metrics**: people with Copilot Dashboard access, including automatically enabled senior leaders and Global Administrators as the dashboard page describes, delegates, enabled managers, and Viva Insights Analysts in advanced analysis.
- **Whose activity is counted**: the dashboard's analysed population is employees with an assigned Copilot licence.
- **Roles**: AI Administrator manages the Viva Insights web app and dashboard access; AI Administrator or Viva Insights Administrator sets the minimum group size.
- **Clouds**: the roadmap record lists Worldwide (Standard Multi-Tenant) and GCC. Microsoft notes that in GCC the Viva Insights web app has many but not all of the same features as in Worldwide.
- **Platform**: Web.

## Governance guidance

### Before rollout
- Check who can open the Copilot Dashboard (Microsoft 365 admin center > Settings > Microsoft Viva > Viva Insights > Set up and management > Microsoft Copilot Dashboard > Manage access settings for Microsoft Copilot Dashboard) and remove anyone who should not see feature-level counts.
- Confirm the minimum group size still meets your privacy commitments; the default is 10 and the lowest allowed is five.
- Tell works councils or privacy officers that coaching, suggested reply and clean data counts are now in Copilot reporting.

### At rollout
- Tell Copilot Dashboard viewers and managers what the new feature rows count: deliberate use of a Copilot feature, not passive exposure to it.
- Ask Viva Insights Analysts to add the new metrics to adoption queries and to drop the translate presentation metric, which Microsoft marks as no longer tracked.

### After rollout
- Review which analyst queries use the new per-feature metrics and who receives their exports.
- Use the feature counts to target training on Copilot features with low uptake.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Viva Insights web app (Copilot Dashboard, advanced analysis) is on for the tenant, groups or users</strong><br><small>Tenant</small><br><small class="controls__note">Choose the Viva Insights web app feature. AI Administrator. On by default; turning it off removes the dashboard, reports and advanced analysis together.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › Create a policy › app and feature › Access setting <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId &quot;Viva Insights web app&quot; -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which named users can open the Copilot Dashboard</strong><br><small>User</small><br><small class="controls__note">AI Administrator. Groups are added the same way under Groups. Microsoft says the earlier PowerShell for dashboard access is no longer available.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Viva › Viva Insights › Set up and management › Microsoft Copilot Dashboard › Manage access settings for Microsoft Copilot Dashboard › Users › Add <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Minimum group size below which group-level Copilot Dashboard metrics are hidden</strong><br><small>Tenant</small><br><small class="controls__note">For tenants without a Viva Insights licence. Default 10, minimum five. AI Administrator or Viva Insights Administrator. Takes effect in 24 hours.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Viva › Microsoft Viva Insights › Copilot Dashboard in Microsoft 365 › Manage minimum group size <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

These are the existing Viva Insights controls; Microsoft Learn documents no setting that applies to the new metrics on their own. Turning off the Viva Insights web app removes the Copilot Dashboard, Copilot Analytics reports and advanced analysis together. Changes to the dashboard access list take effect in 24 hours. The [user exclusion list](https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard#create-a-unified-exclusion-list-for-the-copilot-dashboard-agent-dashboard-consumption-dashboard-and-viva-insights-hide-users-from-aggregates) is managed through Viva Feature Access Management and must be turned on to take effect. Senior leaders can gain dashboard access automatically; the same page describes a tenant-level PowerShell policy to turn that off.

## Open questions

- Is the translate presentation metric being replaced by a new translate metric, given that the roadmap names translate but the metrics reference marks it as no longer tracked? Watch the Viva Insights metrics reference.
- Which of the new metrics are included in day-level and de-identified exports from the Copilot Dashboard? Watch the export metrics page.
- Will Microsoft add per-app metrics for Edge and OneNote beyond the general Copilot actions taken metric? Watch the metrics reference and Message center.
- Which dashboard licence threshold applies, given that the Copilot Dashboard page and the environment requirements page state different minimums? Watch both Learn pages.

<!-- rationale
risk: Low. The metrics count Copilot activity inside the existing Copilot Dashboard and advanced analysis, behind the same access, minimum group size and exclusion controls that already govern those tools.
cost: Low. The metrics sit in the Copilot Dashboard and advanced analysis, which come with Microsoft 365 or Office 365 business and enterprise plans and Copilot plans; no separate licence is published. The cost is analyst and admin time.
impact: Low. Only people with Copilot Dashboard access and Viva Insights Analysts notice new rows and query metrics; end users see no change.
-->

<!-- verifier-findings (2026-12-26, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].api; Governance controls table / command: Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId "Viva Insights web app" -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone creates the tenant-wide web-app disable policy. | Found: Add-VivaModuleFeaturePolicy -FeatureId <String> -IsFeatureEnabled <Boolean> -ModuleId <String> -Name <String> [-Confirm] [-Everyone] | Fix: Add https://learn.microsoft.com/powershell/module/exchange/add-vivamodulefeaturepolicy to sources for the command syntax. Retain the command and its existing dashboard-settings link, which supplies the matching policy values. | Source: https://learn.microsoft.com/powershell/module/exchange/add-vivamodulefeaturepolicy
- [supported, minor] controls[0].note; Scope: Roles; Governance controls table / role: AI Administrator manages the Viva Insights web-app feature policy. | Found: ## Enable or disable the Viva Insights web app Applies to: AI Administrator | Fix: In controls[0].note, its rendered note and Scope, add: 'The dashboard settings article lists AI Administrator; the VFAM feature table lists Global admin for the Viva Insights web app.' Cite https://learn.microsoft.com/viva/feature-access-management, whose Viva Insights web app row gives the conflicting role. | Source: https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard
- [supported, minor] What's changing: advanced-analysis workbench / behaviour: Advanced analysis is an analyst workbench for custom queries and Power BI reports. | Found: As an analyst, the Create analysis page is your jumping-off point to run a custom query or run a predefined Power BI query. | Fix: Add https://learn.microsoft.com/viva/insights/advanced/introduction-to-advanced-insights to sources. Retain the workbench description. | Source: https://learn.microsoft.com/viva/insights/advanced/introduction-to-advanced-insights
- [supported, minor] Scope: Whose activity is counted / behaviour: The dashboard's analysed population is employees with an assigned Copilot licence. | Found: The analyzed population in the dashboard includes all employees who have an assigned Copilot license. | Fix: Replace the scope bullet with: 'Whose activity is counted: the Microsoft Copilot view covers employees with an assigned Copilot licence. In tenants with at least one Microsoft 365 Copilot licence, the dashboard also includes Copilot Chat insights for users without a Copilot licence.' The cited page's opening note and License type section state this qualification. | Source: https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard
- [supported, minor] Scope: Clouds / availability: Microsoft says the Viva Insights web app has many, but not all, Worldwide features in GCC. | Found: In GCC environments, the Viva Insights web app has many but not all of the same features as in Worldwide Multi-tenant environments. | Fix: Add after the GCC sentence: 'Microsoft's Viva Copilot overview, however, says the Copilot Dashboard is not available in national or regional cloud deployments, including U.S. Government clouds.' Cite https://learn.microsoft.com/viva/copilot/viva-copilot-overview#microsoft-copilot-dashboard-in-viva-insights. Retain the roadmap's GCC listing and the existing web-app caveat. | Source: https://learn.microsoft.com/viva/insights/advanced/setup-maint/environment-requirements
- [contradicted, minor] Why it matters: privacy checklist; Governance controls table / consistency: The privacy controls readers are told to check are represented in the controls table. | Found: check that the minimum group size, the exclusion list and the list of analysts still match those commitments; table rows cover web-app availability, named dashboard users and minimum group size. | Fix: Replace the privacy-check sentence with: 'Organisations with works council or privacy commitments about Copilot monitoring should check that the minimum group size still matches those commitments now that coaching and reply counts are available.' The exclusion-list and analyst-access checks have no table rows; do not add rows.
-->
