---
title: "Copilot Dashboard: 13 prompt categories and 41 subcategories replace the four Copilot Chat prompt categories"
slug: "m365-copilot-enhanced-prompt-categories-for-m365-copilot"
roadmapId: 581736
topic: "m365-copilot"
products: ["Microsoft Viva","Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans to classify Copilot Chat prompts by Microsoft 365 Copilot licence holders into 13 categories and 41 subcategories in the Copilot Dashboard, replacing four legacy categories. Admins should brief dashboard viewers and check access."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "The Copilot Dashboard is available to Microsoft 365 or Office 365 business and enterprise customers with Exchange Online; Copilot Chat insights need at least one Microsoft 365 Copilot licence. Nothing specific to the enhanced categories is published."
audiences: ["m365-admin","service-owner","change-adoption","compliance"]
tags: ["copilot-analytics","viva-insights","copilot-chat","m365-copilot","adoption","privacy"]
sources:
  - title: "Connect to the Microsoft Copilot Dashboard for Microsoft 365 customers"
    url: "https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard"
    kind: "learn"
  - title: "Manage settings for the Microsoft Copilot Dashboard, Agent Dashboard, Consumption Dashboard, and Viva Insights web app"
    url: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    kind: "learn"
  - title: "Advanced analysis metrics"
    url: "https://learn.microsoft.com/viva/insights/advanced/reference/metrics"
    kind: "learn"
  - title: "Add-VivaModuleFeaturePolicy"
    url: "https://learn.microsoft.com/powershell/module/exchange/add-vivamodulefeaturepolicy"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 581736"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=581736"
    kind: "roadmap"
videos: []
related: ["microsoft-viva-copilot-dashboard-broader-access-to-m365-copilot-chat-insights","microsoft-viva-copilot-analytics-export-metrics-in-the-copilot-dashboard-at-day-level","microsoft-viva-access-management-for-copilot-analytics","viva-feature-access-management","microsoft-viva-copilot-analytics-power-user-insights-in-copilot-dashboard"]
controls:
  - governs: "Who can open the Copilot Dashboard in the Viva Insights web app"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Viva > Viva Insights > Set up and management > Microsoft Copilot Dashboard > Manage access settings for Microsoft Copilot Dashboard > Users > Add"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId \"Viva Insights web app\" -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    note: "AI Administrator or Global Administrator. Turning the web app off also removes Copilot Analytics reports and advanced analysis. Changes take 24 hours."
  - governs: "Minimum group size for group-level Copilot Dashboard metrics"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Viva > Microsoft Viva Insights > Copilot Dashboard in Microsoft 365 > Manage minimum group size"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    api: null
    note: "Default 10, minimum five. This path is for tenants without a Viva Insights licence; others use the Viva Insights web app privacy settings."
  - governs: "Whether the enhanced categories replace the legacy prompt categories"
    scope: "tenant"
    ui: null
    api: null
    note: "No setting to keep the legacy categories is documented at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-01"
updated: "2026-12-01"
roadmapModified: "2026-11-30T23:56:15"
changes:
  - date: "2026-12-01"
    note: "New briefing: Copilot Dashboard plans 13 prompt categories and 41 subcategories in place of the four legacy Copilot Chat categories."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 56 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-01"
    note: "Corrected: Scope now notes that in PIM-enabled tenants Global Administrators may need to be added to the dashboard explicitly; removed an unsupported claim that dashboard access is unchanged; added the cmdlet reference."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 61 statements not yet confirmed"
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 57 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 64 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-05"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 64
  confirmed: 61
  unconfirmed: 2
  contradicted: 1
  attempts: 1
  hash: "71781a67487f6bb160cabc62e6563a9b"
---

## What's changing

The Microsoft Copilot Dashboard in Viva Insights will sort Copilot Chat prompts into 13 categories and 41 subcategories, in place of the four categories it uses today. The roadmap item says the categories cover Copilot Chat use by people with a Microsoft 365 Copilot licence, and that they replace the four legacy prompt categories: "Ask and find", "Catch up", "Draft and brainstorm" and "Other".

Today those four appear as Copilot Dashboard metrics, such as "Copilot Chat \"Ask and find\" prompts submitted", which Microsoft defines as "the number of times users prompted Copilot Chat to find documents or information", with "Other" covering prompts that fit none of the three. Microsoft Learn does not describe the enhanced categories yet, so what follows about them is the roadmap's description. The names of the 13 categories and 41 subcategories, and whether existing history is reclassified, are not yet documented.

The roadmap item is In development, targeted for December CY2026, for General Availability in the Worldwide (Standard Multi-Tenant) cloud on the web. Microsoft has not stated whether the change needs any admin action or arrives for every tenant at once.

## Why it matters

Anyone who reports Copilot adoption from the dashboard will see the four familiar categories give way to a finer breakdown. Trend lines, slides and targets built on "Ask and find" or "Draft and brainstorm" may stop lining up with the new labels, and no source says how old and new categories map. Expect questions from leaders who read the dashboard, and plan to re-base any category-level reporting.

The finer breakdown also says more about what employees ask Copilot. The data is still shown for groups, subject to the dashboard's minimum group size, but organisations that agreed the dashboard's scope with works councils or privacy teams should tell them about the change. Microsoft has not stated what happens on arrival; the roadmap says the new categories replace the old ones, so plan for them to appear in place of the legacy categories.

## Risk assessment

**Data exposure**
- The categories describe the intent of prompts, in 41 subcategories, for the population the dashboard analyses: all employees with an assigned Copilot licence. Group-level metrics appear only for groups at or above the minimum group size (10 by default), which is the control that limits how narrowly the breakdown can be read.
- People excluded through the dashboard's exclusion list are not shown in its aggregates, and the new categories sit inside the same dashboard.

**Security & identity**
- Access is granted through the Viva Insights web app controls, and some leaders are enabled automatically from the Microsoft Entra ID manager hierarchy.

**Autonomy & actions**
- No change: this is a reporting view and takes no action.

**Change & support**
- Reports, exports and internal guidance that use the four legacy category names will need updating. Microsoft has not published a mapping from old categories to new ones, or said whether the legacy category metrics in exports and advanced analysis change too.

## Cost and licensing

The [Copilot Dashboard page](https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard) says the dashboard is available to any customer with a Microsoft 365 or Office 365 subscription for business or enterprise and an active Exchange Online account, and that tenants with at least one Microsoft 365 Copilot licence get Copilot Chat insights. Users who view the dashboard don't need a paid Viva Insights licence or a Microsoft Copilot licence. The roadmap item places the enhanced categories in this dashboard, for Copilot Chat use by Microsoft 365 Copilot licence holders.

No meter is documented for the dashboard on that page, and no licence, price or tenant-size threshold specific to the enhanced categories is published. The indirect cost is the time to update adoption reports and brief dashboard readers.

## Scope

- **Who is counted:** Copilot Chat prompts by users with a Microsoft 365 Copilot licence (roadmap item).
- **Who sees it:** people with Copilot Dashboard access in the Viva Insights web app, including Global Administrators and leaders enabled automatically from Entra ID data. In PIM-enabled tenants, Global Administrators might not have dashboard access and may need to be added explicitly ([Copilot Dashboard page](https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard#how-automatic-access-to-the-copilot-dashboard-is-determined)).
- **Who configures it:** the AI Administrator manages dashboard access and the exclusion list; the AI Administrator or Viva Insights Administrator sets the minimum group size; Microsoft 365 Global Administrators can manage all these settings.
- **Cloud and platform:** Worldwide (Standard Multi-Tenant), web, as the roadmap record lists them.
- **Not stated:** whether the change rolls out to all tenants together, and whether tenants with 1 to 49 Copilot licences get the full breakdown.

## Governance guidance

### Before rollout
- List the reports, slides and targets that use the four legacy prompt categories, and tell their owners the labels are being replaced.
- Check who can open the Copilot Dashboard (Microsoft 365 admin center > Settings > Microsoft Viva > Viva Insights > Set up and management > Microsoft Copilot Dashboard > Manage access settings for Microsoft Copilot Dashboard), and remove anyone who should not see a breakdown of what colleagues ask Copilot.
- Confirm the minimum group size suits a more detailed view; raise it above the default of 10 if your privacy agreements need it.
- Brief your works council or privacy team that prompt intent will be reported in 41 subcategories.

### At rollout
- Compare the new categories with the last legacy figures and record how you will re-base category trends.
- Update internal adoption guidance and dashboards that quote the legacy category names.

### After rollout
- Review the dashboard's access list after each weekly automatic enablement of leaders.
- Watch the Copilot Dashboard and metrics pages on Microsoft Learn for the published category list and any change to exported metrics.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can open the Copilot Dashboard in the Viva Insights web app</strong><br><small>User</small><br><small class="controls__note">AI Administrator or Global Administrator. Turning the web app off also removes Copilot Analytics reports and advanced analysis. Changes take 24 hours.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Viva › Viva Insights › Set up and management › Microsoft Copilot Dashboard › Manage access settings for Microsoft Copilot Dashboard › Users › Add <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId &quot;Viva Insights web app&quot; -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Minimum group size for group-level Copilot Dashboard metrics</strong><br><small>Tenant</small><br><small class="controls__note">Default 10, minimum five. This path is for tenants without a Viva Insights licence; others use the Viva Insights web app privacy settings.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Viva › Microsoft Viva Insights › Copilot Dashboard in Microsoft 365 › Manage minimum group size <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the enhanced categories replace the legacy prompt categories</strong><br><small>Tenant</small><br><small class="controls__note">No setting to keep the legacy categories is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting to keep the four legacy categories or to turn off the enhanced categories at the time of writing (December 2026). The dashboard-wide controls are the only levers: turning the Viva Insights web app off removes the Copilot Dashboard, Copilot Analytics reports and advanced analysis together. Access changes take effect in 24 hours, and the AI Administrator does not get dashboard access automatically.

The minimum group size path shown applies to tenants without a Viva Insights licence; tenants with one change it in the Viva Insights web app's privacy settings. Leaders are enabled automatically by default; the AI Administrator can turn this off for the tenant with Add-VivaModuleFeaturePolicy and the AutoCxoIdentification feature. The [exclusion list](https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard), managed through [Viva Feature Access Management](/concepts/viva-feature-access-management/), hides chosen users from the dashboard's aggregates once its policy is turned on.

## Open questions

- What are the 13 categories and 41 subcategories, and how do they map to "Ask and find", "Catch up", "Draft and brainstorm" and "Other"? Watch the Copilot Dashboard page on Microsoft Learn.
- Is historical data reclassified, or do the new categories start from the rollout date?
- Do the legacy category metrics in Copilot Dashboard exports and advanced analysis queries change or stop?
- Do tenants with 1 to 49 Microsoft 365 Copilot licences see the full breakdown, and does the minimum group size apply to each subcategory?
- Will Microsoft send a Message center post with rollout dates for this change?

<!-- rationale
risk: Low. The change re-labels prompt counts inside an existing dashboard whose access, minimum group size and exclusion list administrators already control; the finer breakdown of what people ask is the point to check with privacy stakeholders.
cost: Low. The Copilot Dashboard comes with Microsoft 365 or Office 365 business and enterprise subscriptions, and no separate licence or meter is published for the new categories; the cost is admin time to brief report readers.
impact: Low. Only people with access to the Copilot Dashboard (leaders, analysts, AI and Viva Insights administrators) see the new categories; Copilot Chat users see no change.
-->

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: licensing.notes / licensing: Copilot Chat insights need at least one Microsoft 365 Copilot licence. | Found: N/A | Yes (at least 50) | All features included: - Readiness page ... Microsoft Copilot and Copilot Chat insights | Fix: In licensing.notes, replace 'Copilot Chat insights need at least one Microsoft 365 Copilot licence' with 'tenants with at least one Microsoft 365 Copilot licence get Copilot Chat insights'. This states the documented sufficient condition without incorrectly excluding the at-least-50-Viva-Insights-licences route. | Source: https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard
- [unsupported, major] Risk assessment: Autonomy and actions / behaviour: The change takes no action. | Found: Searched: "Copilot Dashboard" "prompt categories" "Copilot Chat" experience actions export mapping. Read roadmap, Dashboard, settings, metrics and export excerpts; none explicitly states that the change takes no action. | Fix: Replace 'No change: this is a reporting view and takes no action.' with 'The roadmap describes a more detailed classification of Copilot Chat prompts in the dashboard.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].note; Governance controls: licensed tenants / admin-path: Tenants with a Viva Insights licence change minimum group size using the Viva Insights web app privacy settings. | Found: To get the most out of the Viva Insights experience, you might want to set up a few optional controls in the Privacy settings page. ... Minimum group size ... Set the minimum group size, which is the minimum aggregation threshold for insights. | Fix: Link 'the Viva Insights web app's privacy settings' in Governance controls to https://learn.microsoft.com/viva/insights/advanced/setup-maint/privacy-settings, which the cited dashboard settings page directs licensed tenants to. | Source: https://learn.microsoft.com/viva/insights/advanced/setup-maint/privacy-settings
- [unsupported, minor] rationale: impact / behaviour: Copilot Chat users see no change. | Found: Searched: "Copilot Dashboard" "prompt categories" "Copilot Chat" experience actions export mapping. Read roadmap, Dashboard, metrics and returned excerpts; no statement confirms that the Copilot Chat user experience remains unchanged. | Fix: Remove '; Copilot Chat users see no change' from the impact rationale.
-->
