---
title: "Copilot Dashboard: power user insights show who is building a Copilot habit"
slug: "microsoft-viva-copilot-analytics-power-user-insights-in-copilot-dashboard"
roadmapId: 560705
topic: "m365-copilot"
products: ["Microsoft Viva","Microsoft Copilot (Microsoft 365)"]
summary: "The Copilot Dashboard's Adoption page now sorts Copilot-licensed users into Power, Habitual, Novice and Other users. Microsoft does not state the insight's arrival default; check who has dashboard access and the minimum group size."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "August CY2026"
previewDate: null
risk: "low"
cost: "none"
impact: "low"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Part of the Microsoft Copilot Dashboard, which the Learn page says is available to customers with a Microsoft 365 or Office 365 business or enterprise subscription and an active Exchange Online account. The insight measures users with an assigned Copilot licence."
audiences: ["m365-admin","change-adoption","compliance"]
tags: ["copilot-analytics","viva-insights","m365-copilot","adoption","privacy","viva-feature-access-management"]
sources:
  - title: "Microsoft 365 Roadmap 560705"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=560705"
    kind: "roadmap"
  - title: "Connect to the Microsoft Copilot Dashboard for Microsoft 365 customers"
    url: "https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard"
    kind: "learn"
  - title: "Manage settings for the Microsoft Copilot Dashboard, Agent Dashboard, Consumption Dashboard, and Viva Insights web app"
    url: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Technical privacy guide for organization insights and advanced analysis"
    url: "https://learn.microsoft.com/viva/insights/advanced/privacy/privacy"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Microsoft Copilot reporting options for admins"
    url: "https://learn.microsoft.com/copilot/manage/copilot-admin-reports"
    kind: "learn"
  - title: "Control who can access features in Microsoft Viva using the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/viva/control-access-admin-center"
    kind: "learn"
  - title: "Add-VivaModuleFeaturePolicy"
    url: "https://learn.microsoft.com/powershell/module/exchange/add-vivamodulefeaturepolicy"
    kind: "learn"
videos: []
related: ["viva-feature-access-management","microsoft-viva-copilot-dashboard-trendline-additions","microsoft-viva-copilot-analytics-identifiable-export-metrics-in-the-copilot-dashboard","microsoft-viva-copilot-dashboard-benchmarks","organizational-data-service"]
controls:
  - governs: "Which users and groups can open the Copilot Dashboard and its power user insights"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Viva > Viva Insights > Set up and management > Microsoft Copilot Dashboard > Manage access settings for Microsoft Copilot Dashboard > Users > user > Add"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId \"Viva Insights web app\" -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    note: "AI Administrator. The PowerShell policy turns off the whole Viva Insights web app, which is on by default; the admin centre list adds or removes users and groups."
  - governs: "Whether senior leaders gain dashboard access automatically"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Manage feature access > Create a policy > app and feature > Access setting"
      docs: "https://learn.microsoft.com/viva/control-access-admin-center"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId AutoCxoIdentification -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    note: "Pick Insights, Copilot Dashboard Auto Enablement; apply to Everyone. Enabled by default; tenant-level policies only. Settings page names AI Administrator; the feature access table lists Global admin."
  - governs: "Minimum group size for group-level Copilot Dashboard metrics"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Viva > Microsoft Viva Insights > Copilot Dashboard in Microsoft 365 > Manage minimum group size"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    api: null
    note: "AI Administrator or Viva Insights Administrator. Default 10, at least five. For tenants without a Viva Insights licence; licensed tenants use Viva Insights privacy settings."
  - governs: "Separate switch for the power user insight"
    scope: "tenant"
    ui: null
    api: null
    note: "The insight is part of the dashboard's Adoption page and follows the dashboard's access controls."
confidence: "high"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-09-16T22:57:03"
changes:
  - date: "2026-11-30"
    note: "New briefing: power user insights (usage levels) on the Copilot Dashboard Adoption page, with dashboard access, auto-enablement and minimum group size controls."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 6 of 90 statements contradicted, 4 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected: default state now unknown, job function prerequisite, data-processing threshold, licence tiers for Usage levels, admin centre path for auto-enablement, and Viva Feature Access Management policy precedence."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 84 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected the licence tiers: the exclusions for 1 to 49 Copilot licences (trendlines, manager views, delegation) apply only with fewer than 50 Viva Insights licences; added the user-selection step to the dashboard access path."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 83 statements confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 87 statements confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 94 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 96 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 88 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 88
  confirmed: 88
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "35f86f44c89e4c1fd2bfdc2543171538"
---

## What's changing

The Microsoft Copilot Dashboard in Viva Insights adds power user insights: a **Usage levels** insight on the Adoption page that sorts Copilot-licensed users by how often and how consistently they use Copilot. Microsoft's Microsoft 365 Copilot release notes for September 23, 2026 announce it as new power user insights in the Copilot dashboard.

The dashboard's Learn page classifies users over a rolling 12-week window. **Power users** average 15 or more Copilot actions per week and have used Copilot in at least 9 of the past 12 weeks. **Habitual users** average between 1 and 14 actions per week and have also used Copilot in at least 9 of the past 12 weeks. **Novice users** average at least one action but did not use Copilot in at least 9 of the 12 weeks. **Other users** hold a Copilot licence but meet none of these criteria, including licence holders who have not used Copilot in the window.

The insight has a usage levels card, a week-by-week usage level trend, usage levels by organisational group, usage levels by Microsoft 365 app and feature, and a **Drivers of power usage** card that splits frequency from consistency. On that card a viewer can select the gear icon to change the number of actions used to group users. Microsoft Learn documents no separate switch for the power user insight at the time of writing (November 2026). Microsoft documents Usage levels on the Adoption page but does not state this insight's arrival default.

The roadmap item is Launched (General Availability), with a target of August CY2026, for the Worldwide (Standard Multi-Tenant) cloud on the Web.

## Why it matters

Leaders and delegates with dashboard access can see, by department or manager line, how many Copilot licence holders have formed a habit and how many have not; a job function view appears when the Insights admin has uploaded FunctionType attributes or the Global admin has uploaded Microsoft_JobDiscipline attributes in organisational data. That helps target training and licence decisions, and it also labels employees by their Copilot behaviour, which some organisations treat as workplace monitoring. Microsoft's privacy guide for organisation insights and advanced analysis says that companies with employees in Germany or the Netherlands should consider whether works council engagement or approval is required.

In tenants that meet Microsoft's criteria, dashboard access includes senior leaders whom the dashboard enables automatically from the Microsoft Entra ID manager hierarchy, and it includes users with the Global Administrator role (the page notes that in tenants using Privileged Identity Management, global admins might not have access). The decisions worth taking now are who sees the dashboard, whether the minimum group size suits a breakdown that labels people's habits, and whether any employees should leave the measured population.

## Risk assessment

**Data exposure**
- The insight reuses Copilot activity the dashboard already processes for Copilot-licensed users and adds a classification of each user's frequency and consistency. Adoption page metrics by group appear only for groups at or above the minimum group size, which defaults to 10 employees and cannot be set below five (see the controls table).
- The release notes say administrators can identify users with high Copilot engagement, while the Learn page describes counts and percentages by group. Check what a viewer actually sees before telling employees how their data is shown.

**Security & identity**
- Visibility follows existing dashboard access: the access list under **Manage access settings for Microsoft Copilot Dashboard**, automatic access for senior leaders and Global Administrators, Viva Insights Analysts with global partition access, delegates and enabled managers.

**Autonomy & actions**
- The insight reports counts and percentages of users by usage level.

**Change & support**
- Expect questions from managers whose groups show few power users, and from employees or works councils about being sorted into usage levels. The 15-action and 9-of-12-week thresholds are Microsoft's definitions, so explain them before the numbers are used in performance or licence conversations.

## Cost and licensing

- **Licence:** the Copilot Dashboard Learn page says the dashboard is available to any customer with a Microsoft 365 or Office 365 subscription for business or enterprise and an active Exchange Online account, and that users don't need a paid Viva Insights licence or a Microsoft Copilot licence to access it.
- **Who is measured:** the analysed population is employees with an assigned Copilot licence. A minimum of 50 assigned Viva Insights licences, or 1 assigned Copilot licence (including the Viva Insights service plan), is required for data processing to start.
- **Licence tiers:** Microsoft documents Usage levels under the Adoption page for companies with at least 1 assigned Copilot licence or at least 50 assigned Viva Insights licences. For tenants with 1 to 49 Copilot licences and fewer than 50 assigned Viva Insights licences, the feature table excludes week-level and month-level trendlines, manager group-level views and delegation.
- **Meter:** the dashboard page publishes no meter or charge for this insight.
- **Indirect cost:** admin time to review dashboard access and the minimum group size, and time with HR, privacy and any works council on how usage levels are used.

## Scope

- **Measured:** employees with an assigned Copilot licence, less anyone on the dashboard's exclusion list.
- **Viewers:** existing Copilot Dashboard users, in the Viva Insights web app or the Viva Insights app in Teams.
- **Roles:** the AI Administrator manages access to the Viva Insights web app; the AI Administrator and Viva Insights Administrator set the minimum group size; Microsoft 365 Global Administrators can manage all of these settings.
- **Data:** usage levels use a rolling 12-week window; the dashboard page says data can be up to six days behind.
- **Clouds and platforms:** Worldwide (Standard Multi-Tenant), Web, as the roadmap record lists them.

## Governance guidance

### Before rollout
- Review the users and groups under **Manage access settings for Microsoft Copilot Dashboard** and remove anyone who should not see usage-level breakdowns by group.
- Decide whether senior leaders should keep gaining dashboard access automatically; if not, turn off auto-enablement with Add-VivaModuleFeaturePolicy and the AutoCxoIdentification feature.
- Set the minimum group size for the Copilot Dashboard to a value HR and privacy accept for a breakdown that labels people's Copilot habits.
- Brief HR, privacy and any works council on the four usage levels and their thresholds.

### At rollout
- Open the Adoption page as a viewer and confirm that **Usage levels by group** hides groups below the minimum group size.
- Tell dashboard viewers how Power, Habitual, Novice and Other users are defined, and that the gear icon changes how the **Drivers of power usage** card groups users.

### After rollout
- Use the usage level trend to target training at groups with a high share of Novice and Other users.
- Recheck the dashboard access list after reorganisations, because automatic access for senior leaders is refreshed weekly.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users and groups can open the Copilot Dashboard and its power user insights</strong><br><small>User</small><br><small class="controls__note">AI Administrator. The PowerShell policy turns off the whole Viva Insights web app, which is on by default; the admin centre list adds or removes users and groups.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Viva › Viva Insights › Set up and management › Microsoft Copilot Dashboard › Manage access settings for Microsoft Copilot Dashboard › Users › user › Add <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId &quot;Viva Insights web app&quot; -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether senior leaders gain dashboard access automatically</strong><br><small>Tenant</small><br><small class="controls__note">Pick Insights, Copilot Dashboard Auto Enablement; apply to Everyone. Enabled by default; tenant-level policies only. Settings page names AI Administrator; the feature access table lists Global admin.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › Create a policy › app and feature › Access setting <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId AutoCxoIdentification -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Minimum group size for group-level Copilot Dashboard metrics</strong><br><small>Tenant</small><br><small class="controls__note">AI Administrator or Viva Insights Administrator. Default 10, at least five. For tenants without a Viva Insights licence; licensed tenants use Viva Insights privacy settings.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Viva › Microsoft Viva Insights › Copilot Dashboard in Microsoft 365 › Manage minimum group size <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Separate switch for the power user insight</strong><br><small>Tenant</small><br><small class="controls__note">The insight is part of the dashboard's Adoption page and follows the dashboard's access controls.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- Microsoft Learn documents no setting for the power user insight on its own at the time of writing (November 2026). It is governed through the dashboard: who can open it, which groups are large enough to show, and who is measured.
- The PowerShell call in the first row turns the whole Viva Insights web app off for the users in scope, including the Copilot Dashboard, Copilot Analytics reports and advanced analysis tools. The access list in the admin centre adds or removes individual users and groups. Access changes take effect within 24 hours.
- To take employees out of the measured population, Microsoft documents a [unified exclusion list](https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard#create-a-unified-exclusion-list-for-the-copilot-dashboard-agent-dashboard-consumption-dashboard-and-viva-insights-hide-users-from-aggregates), managed with Viva Feature Access Management; the policy has to be turned on, and changes take up to three days. Removing a user's Viva Insights service plan does not remove them from the Copilot Dashboard's measured population.
- User or group policies take precedence over tenant policies and defaults; within the same scope level, the most restrictive enablement policy applies. See [/concepts/viva-feature-access-management/](/concepts/viva-feature-access-management/).

## Open questions

- Does the minimum group size apply to every usage-level view, including **Copilot adoption by usage level and app** and the **Drivers of power usage** card?
- Do the dashboard's exports include each user's usage level, which would let viewers see who is a power user by name? Watch the Copilot Dashboard export documentation.
- Does changing the action count with the gear icon change the Power user definition for the viewer only, or for every viewer in the tenant?

<!-- rationale
risk: Low. The insight classifies Copilot activity the dashboard already processes and shows it by group, subject to the tenant's minimum group size (10 employees by default).
cost: None. The Learn page says the dashboard is available with a Microsoft 365 or Office 365 business or enterprise subscription, and viewers need no paid Viva Insights or Copilot licence.
impact: Low. Only people with Copilot Dashboard access see it: senior leaders enabled automatically, Global Administrators, delegates and users an admin has added.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].note; Scope: Roles / role: The settings page assigns management of Viva Insights web-app access to the AI Administrator. | Found: ## Enable or disable the Viva Insights web app *Applies to: AI Administrator* | Fix: Append to controls[0].note and the rendered note: 'The feature access management table instead lists Global admin for the Viva Insights web app.' The conflicting table is at https://learn.microsoft.com/viva/feature-access-management. | Source: https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard
- [supported, minor] Cost and licensing: Who is measured / licensing: One assigned Copilot licence including the Viva Insights service plan satisfies the data-processing threshold. | Found: A minimum of 50 assigned Viva Insights licenses, or 1 assigned Copilot license (including the Viva Insights service plan), is required for data processing to kick off. | Fix: Add: 'The Environment requirements for Viva Insights page instead says at least 50 assigned Viva Insights licences are required to access the Copilot Dashboard; the dashboard-specific page gives the threshold of one assigned Copilot licence above.' Cite https://learn.microsoft.com/viva/insights/advanced/setup-maint/environment-requirements. | Source: https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard
-->
