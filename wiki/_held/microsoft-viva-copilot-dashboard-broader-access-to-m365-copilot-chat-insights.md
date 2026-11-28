---
title: "Copilot Dashboard: Copilot Chat insights for tenants with 1 to 49 Microsoft 365 Copilot licences"
slug: "microsoft-viva-copilot-dashboard-broader-access-to-m365-copilot-chat-insights"
roadmapId: 501581
topic: "m365-copilot"
products: ["Microsoft Viva","Microsoft Copilot (Microsoft 365)"]
summary: "Tenants with at least one Microsoft 365 Copilot licence now see Copilot Chat adoption insights, with group-level metrics and HR filters, in the Copilot Dashboard. Admins should check who can open the dashboard and its privacy settings."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "March CY2026"
previewDate: "December CY2025"
risk: "medium"
cost: "low"
impact: "low"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Included: Microsoft Learn says the Copilot Dashboard is available to any customer with a Microsoft 365 or Office 365 subscription for business or enterprise and an active Exchange Online account; the Copilot Chat insights need at least one assigned Microsoft 365 Copilot licence in the tenant."
audiences: ["m365-admin","service-owner","compliance","change-adoption"]
tags: ["viva-insights","copilot-analytics","copilot-chat","m365-copilot","adoption","viva-feature-access-management","privacy","analytics"]
sources:
  - title: "Microsoft 365 Roadmap 501581"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=501581"
    kind: "roadmap"
  - title: "Connect to the Microsoft Copilot Dashboard for Microsoft 365 customers"
    url: "https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard"
    kind: "learn"
  - title: "Manage settings for the Microsoft Copilot Dashboard, Agent Dashboard, Consumption Dashboard, and Viva Insights web app"
    url: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Control who can access features in Microsoft Viva using the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/viva/control-access-admin-center"
    kind: "learn"
  - title: "Add-VivaModuleFeaturePolicy"
    url: "https://learn.microsoft.com/powershell/module/exchange/add-vivamodulefeaturepolicy"
    kind: "learn"
videos: []
related: ["microsoft-viva-copilot-analytics-all-licensed-user-page-copilot-dashboard","viva-feature-access-management","microsoft-viva-access-management-for-copilot-analytics","microsoft-viva-copilot-analytics-export-metrics-in-the-copilot-dashboard-at-day-level","usage-reports"]
controls:
  - governs: "Whether Copilot Chat insights are available in Viva Insights"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Manage feature access > Create a policy > app and feature > Access setting"
      docs: "https://learn.microsoft.com/viva/control-access-admin-center"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId <FeatureId from Get-VivaModuleFeature> -Name <policy name> -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/powershell/module/exchange/add-vivamodulefeaturepolicy"
    note: "Feature: Copilot Chat in Viva Insights, managed by Viva Insights admin or AI admin. Microsoft does not describe what turning it off removes."
  - governs: "Which users and groups can open the Viva Insights web app that hosts the Copilot Dashboard"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Viva > Viva Insights > Set up and management > Microsoft Copilot Dashboard > Manage access settings for Microsoft Copilot Dashboard > Users > Add"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId \"Viva Insights web app\" -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    note: "AI Administrator. The PowerShell policy turns off the whole web app, including the Copilot Dashboard. Changes take effect in 24 hours."
  - governs: "Automatic dashboard access for senior leaders identified from Entra ID data"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Manage feature access > Create a policy > app and feature > Access setting"
      docs: "https://learn.microsoft.com/viva/control-access-admin-center"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId AutoCxoIdentification -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    note: "Feature: Copilot Dashboard Auto Enablement. Enabled by default; tenant-level policies only. The settings page names the AI Administrator, the feature table the Global admin."
  - governs: "Which users are excluded from Copilot Dashboard analysis of their Copilot Chat (web) usage"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Manage feature access > Create a policy > app and feature > Access setting"
      docs: "https://learn.microsoft.com/viva/control-access-admin-center"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId <FeatureId from Get-VivaModuleFeature> -Name <policy name> -IsFeatureEnabled <$true or $false> -GroupIds <group email or object ID>"
      docs: "https://learn.microsoft.com/powershell/module/exchange/add-vivamodulefeaturepolicy"
    note: "Feature: Unified exclusion list control for user opt out (Viva Insights admin or AI admin). The policy must be turned on; up to three days to apply."
  - governs: "Minimum group size for group-level Copilot Dashboard metrics"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Viva > Microsoft Viva Insights > Copilot Dashboard in Microsoft 365 > Manage minimum group size"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    api: null
    note: "Tenants without a Viva Insights licence. Default 10, at least five. AI Administrator or Viva Insights Administrator; takes effect in 24 hours."
confidence: "high"
created: "2026-11-28"
updated: "2026-11-28"
roadmapModified: "2026-04-15T23:00:31"
changes:
  - date: "2026-11-28"
    note: "New briefing: Copilot Chat insights in the Copilot Dashboard for tenants with 1 to 49 Copilot licences, with the access, auto-enablement, exclusion list and minimum group size controls."
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 90 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-28"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 90
  confirmed: 85
  unconfirmed: 2
  contradicted: 3
  attempts: 1
  hash: "373e606a36f2c5545785bc79ab0ebf9b"
---

## What's changing

The Microsoft Copilot Dashboard in Viva Insights now shows Copilot Chat insights to tenants that hold between 1 and 49 Microsoft 365 Copilot licences, not only to larger ones. Microsoft Learn states that for tenants with at least one Microsoft 365 Copilot licence, the dashboard includes Microsoft Copilot adoption insights and insights for Copilot Chat by users without a Copilot licence, including advanced organisational filters.

For a tenant with 1 to 49 Copilot licences, the [dashboard page](https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard) lists the Readiness page, the Adoption and Impact page with tenant-level and group-level metrics and HR filters, and Microsoft Copilot and Copilot Chat insights as included. It lists as not included: agent-related insights including the Agent Dashboard, benchmarks, intelligent summaries, Pulse and Glint survey sentiment metrics, week-level and month-level trendlines, the group-level view for managers and delegation, and the "All" licence type view. On the Adoption page, a **License** filter switches between **Microsoft Copilot** and **Copilot Chat**; the Copilot Chat filter appears only if the tenant has Copilot Chat reporting enabled.

The roadmap item says insights will include usage over time, group-level adoption, retention and app-level breakdowns, filterable by organisational attributes. Learn's table excludes week-level and month-level trendlines for this tier, so the two sources differ on how much trend reporting smaller tenants get. Dashboard data covers the previous 28 days with up to a six-day delay, and processing starts within up to seven days of licence assignment.

The roadmap record shows the item as Launched, with general availability targeted for March CY2026 after a preview in December CY2025, for the Web platform.

## Why it matters

This puts usage data about people who do not hold a Copilot licence in front of dashboard viewers in small and mid-sized Copilot deployments. The Copilot Chat view reports activity of staff using the free, web-based Copilot Chat app, grouped by organisation and HR attributes, so a small tenant with a few Copilot pilots gains a picture of Copilot Chat use across its wider workforce. That is useful for licence planning and also a people-analytics change that HR, works councils or privacy teams may want to know about.

If nobody acts, the dashboard is available: Microsoft Learn says the Viva Insights web app that hosts it is on by default, Global Administrators have access, and in tenants of at least 2,500 users that meet Microsoft's reporting-line criteria, senior leaders are enabled automatically. Group metrics are hidden below the minimum group size, which defaults to 10 employees. Check those settings now, because the data is already being shown.

## Risk assessment

**Data exposure**
- Copilot Chat usage of Microsoft 365 licensed users without a Copilot licence is aggregated and shown by group, organisation and job function. Groups smaller than the minimum group size (default 10, minimum five) are hidden; raise it if small teams could be identified.
- Users can be removed from Copilot Chat (web) analysis with the unified exclusion list, which takes up to three days to apply and works only once its policy is turned on.

**Security & identity**
- Viewing rights come from roles and organisational data: Global Administrators, users or groups an admin adds, Viva Insights Analysts with global partition access, delegates and enabled managers. The AI Administrator manages access but does not get the dashboard automatically.

**Autonomy & actions**
- No change: the dashboard reports usage and takes no actions.

**Change & support**
- Metrics differ by licence tier and between the Readiness and Adoption pages (date range, exclusions, disabled mailboxes), which can generate questions from leaders comparing numbers.
- Without an uploaded organisational data file, filters follow Microsoft Entra ID manager and organisation data; poor directory data gives misleading group breakdowns.

## Cost and licensing

- **Licence:** the [Copilot Dashboard page](https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard) says the dashboard is available to any customer with a Microsoft 365 or Office 365 subscription for business or enterprise and an active Exchange Online account, and that viewers need neither a paid Viva Insights licence nor a Microsoft Copilot licence. The Copilot Chat insights described here apply to tenants with at least one assigned Microsoft 365 Copilot licence; that licence includes the Viva Insights service plan, which starts data processing.
- **Meter:** the dashboard page describes no meter or charge for these insights.
- **Upgrade path:** agent insights, benchmarks, trendlines and the manager view need at least 50 Copilot licences or at least 50 Viva Insights licences, per the same page.
- **Indirect costs:** admin time to review dashboard access, the exclusion list and minimum group size, and to upload organisational data if Entra ID attributes are not reliable.

## Scope

- **Tenants:** those with between 1 and 49 assigned Microsoft 365 Copilot licences; tenants with 50 or more already had the full feature set.
- **Population:** the Copilot Chat view covers active users of the web-based Copilot Chat app; the Microsoft Copilot view covers employees with a Copilot licence.
- **Roles:** the AI Administrator manages web app access and the exclusion list; the AI Administrator and Viva Insights Administrator set minimum group size; Global Administrators can manage every setting.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant). The dashboard page separately says many Copilot Dashboard features are available in GCC.
- **Platform:** Web, in the Viva Insights web app.
- **Prerequisites:** organisational data comes from Microsoft Entra ID by default; Copilot customers without Viva Insights licences can upload a file through the Microsoft 365 admin center.

## Governance guidance

### Before rollout
- Confirm who can open the Copilot Dashboard under Settings > Microsoft Viva > Viva Insights > Set up and management, and remove users or groups who should not see Copilot Chat usage.
- Decide whether automatic access for senior leaders should stay on, and turn off the Copilot Dashboard Auto Enablement feature with Add-VivaModuleFeaturePolicy if not.
- Set the minimum group size under Copilot Dashboard in Microsoft 365 to a value your privacy or works council agreements require.
- Tell HR, privacy and employee representatives that Copilot Chat usage of staff without a Copilot licence now appears in group-level reports.

### At rollout
- Build and turn on the unified exclusion list policy for staff whose Copilot Chat usage must not be analysed, allowing up to three days to take effect.
- Check that the Copilot Chat filter appears on the Adoption page and, if it does not, review the Copilot Chat in Viva Insights feature access policy.

### After rollout
- Review the Viva Feature Access Management change logs in Microsoft Purview for changes to these policies.
- Recheck the licence count: at 50 or more Copilot licences the tenant gains agent insights, trendlines and the manager view, which changes who sees what.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot Chat insights are available in Viva Insights</strong><br><small>Tenant</small><br><small class="controls__note">Feature: Copilot Chat in Viva Insights, managed by Viva Insights admin or AI admin. Microsoft does not describe what turning it off removes.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › Create a policy › app and feature › Access setting <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId &lt;FeatureId from Get-VivaModuleFeature&gt; -Name &lt;policy name&gt; -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/powershell/module/exchange/add-vivamodulefeaturepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users and groups can open the Viva Insights web app that hosts the Copilot Dashboard</strong><br><small>User</small><br><small class="controls__note">AI Administrator. The PowerShell policy turns off the whole web app, including the Copilot Dashboard. Changes take effect in 24 hours.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Viva › Viva Insights › Set up and management › Microsoft Copilot Dashboard › Manage access settings for Microsoft Copilot Dashboard › Users › Add <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId &quot;Viva Insights web app&quot; -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Automatic dashboard access for senior leaders identified from Entra ID data</strong><br><small>Tenant</small><br><small class="controls__note">Feature: Copilot Dashboard Auto Enablement. Enabled by default; tenant-level policies only. The settings page names the AI Administrator, the feature table the Global admin.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › Create a policy › app and feature › Access setting <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId AutoCxoIdentification -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users are excluded from Copilot Dashboard analysis of their Copilot Chat (web) usage</strong><br><small>User</small><br><small class="controls__note">Feature: Unified exclusion list control for user opt out (Viva Insights admin or AI admin). The policy must be turned on; up to three days to apply.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › Create a policy › app and feature › Access setting <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId &lt;FeatureId from Get-VivaModuleFeature&gt; -Name &lt;policy name&gt; -IsFeatureEnabled &lt;$true or $false&gt; -GroupIds &lt;group email or object ID&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchange/add-vivamodulefeaturepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Minimum group size for group-level Copilot Dashboard metrics</strong><br><small>Tenant</small><br><small class="controls__note">Tenants without a Viva Insights licence. Default 10, at least five. AI Administrator or Viva Insights Administrator; takes effect in 24 hours.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Viva › Microsoft Viva Insights › Copilot Dashboard in Microsoft 365 › Manage minimum group size <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Feature access policies take effect within 24 hours unless a feature says otherwise, and the most restrictive policy assigned to a user wins. Turning the Viva Insights web app off removes the whole app, including the Copilot Dashboard and Copilot Analytics reports, not just the Copilot Chat view. Auto-enablement supports tenant-level policies only. The minimum group size row covers tenants without a Viva Insights licence; tenants with one set it in Viva Insights privacy settings. The exclusion list can also be built from a .csv file of individual users, which this table does not cover.

## Open questions

- Is the Copilot Chat in Viva Insights feature access control the "Copilot Chat reporting" that decides whether the Copilot Chat filter appears, and what is its default for tenants with 1 to 49 licences? Watch the Copilot Dashboard Learn page.
- What is the FeatureId for the Copilot Chat in Viva Insights and unified exclusion list controls? Run Get-VivaModuleFeature until the settings page lists them.
- Will week-level and month-level trendlines reach tenants with fewer than 50 licences, as the roadmap's "usage over time" suggests? Watch the dashboard's feature availability table.
- Does Microsoft plan Microsoft Graph or PowerShell automation for minimum group size? Watch the dashboard settings page.

<!-- rationale
risk: Medium. Dashboard viewers now see aggregated Copilot Chat usage of staff without a Copilot licence, broken down by group; the minimum group size, the exclusion list and dashboard access settings cover it but need checking.
cost: Low. Microsoft Learn says the dashboard is available to any business or enterprise Microsoft 365 or Office 365 customer, and viewers need neither a Viva Insights nor a Copilot licence; the cost is admin time to review access and privacy settings.
impact: Low. The people who notice are dashboard viewers: Global Administrators, users an admin has granted access, delegates and, in qualifying large tenants, automatically enabled senior leaders.
-->

<!-- verifier-findings (2026-11-28, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Scope: Tenants / behaviour: Tenants with 50 or more Copilot licences already had the full feature set before this expansion. | Found: Searched: 'Copilot Dashboard 50 previously Chat'; opened the dashboard licensing table and read 2025 release-note search excerpts. The table establishes current entitlement, not that every listed feature existed before this expansion. | Fix: Replace 'tenants with 50 or more already had the full feature set' with 'Learn currently lists all features as included for tenants with 50 or more assigned Copilot licences.'
- [contradicted, blocker] Risk assessment: Data exposure; Why it matters / behaviour: Copilot Chat usage is aggregated and shown by group, organisation and job function without qualifying the job-function data prerequisite. | Found: Finally, the Job function filter will only show if your Insights admin uploads a .csv file with the organizational data attribute of FunctionType or your Global admin uploads a .csv file with the organizational data attribute of JobDiscipline. | Fix: Qualify the job-function statement: 'Job-function filtering requires an organisational data upload containing FunctionType in Viva Insights or Microsoft_JobDiscipline through the Microsoft 365 admin center.' Keep group and organisation reporting as stated. | Source: https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard
- [contradicted, blocker] Why it matters; Risk assessment: Security & identity; rationale: impact / role: Global Administrators have dashboard access, without an exception for PIM-enabled tenants. | Found: If you're a Privileged Identity Management (PIM) enabled tenant, global admins might not have access to the Copilot Dashboard. If you want to give global admins access to the Copilot Dashboard, add them explicitly using these steps. | Fix: Qualify the Global Administrator access statements with: 'In PIM-enabled tenants, Global Administrators might not have automatic access and may need to be added explicitly through the dashboard access settings.' Apply the same qualification to the impact rationale. | Source: https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The dashboard takes no actions. | Found: Searched: 'Copilot Dashboard autonomous actions automatic actions analytics reporting'; read dashboard Readiness, Adoption and settings text. These describe reporting and user-triggered operations, not an unconditional absence of actions. | Fix: Replace 'No change: the dashboard reports usage and takes no actions' with 'The roadmap describes an expansion of adoption reporting.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Cost and licensing / licensing: A Microsoft Copilot licence includes the Viva Insights service plan, which starts data processing. | Found: All employees with Microsoft Copilot licenses are automatically assigned a Viva Insights service plan, which makes them part of the measured population for the dashboards described above as well as Advanced Reporting. | Fix: Add https://learn.microsoft.com/viva/insights/copilot-analytics-introduction to sources for the automatic inclusion of the Viva Insights service plan; retain the existing dashboard citation for the processing threshold. | Source: https://learn.microsoft.com/viva/insights/copilot-analytics-introduction#which-tool-should-i-use-when
- [supported, minor] Governance controls / behaviour: The most restrictive policy assigned to a user wins. | Found: A user has one effective policy for each feature. The most restrictive policy applies and is enforced. | Fix: Replace the abbreviated precedence statement with: 'User and group policies take precedence over tenant policies; within the same policy scope level, the most restrictive enablement policy applies.' This retains the source's scope-first qualification. | Source: https://learn.microsoft.com/viva/feature-access-management
- [supported, minor] Governance guidance: Before rollout / admin-path: Dashboard access can be reviewed under Settings > Microsoft Viva > Viva Insights > Set up and management. | Found: Go to the Settings tab and select Microsoft Viva, then Viva Insights. On this page, go to the Set up and management tab. | Fix: Complete the checklist route to match the table: 'Settings > Microsoft Viva > Viva Insights > Set up and management > Microsoft Copilot Dashboard > Manage access settings for Microsoft Copilot Dashboard'. | Source: https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: The checklist instructs readers to review VFAM change logs, but the controls table has no row for that monitoring control. | Found: Review the Viva Feature Access Management change logs in Microsoft Purview for changes to these policies. The table lists feature access, web-app access, auto-enablement, exclusion lists and minimum group size, but not change logs. | Fix: Remove the 'Review the Viva Feature Access Management change logs in Microsoft Purview for changes to these policies' checklist bullet; the correction should not add a controls row.
-->
