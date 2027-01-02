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
  - title: "Copilot Analytics introduction"
    url: "https://learn.microsoft.com/viva/insights/copilot-analytics-introduction"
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
updated: "2026-11-29"
roadmapModified: "2026-04-15T23:00:31"
changes:
  - date: "2026-11-28"
    note: "New briefing: Copilot Chat insights in the Copilot Dashboard for tenants with 1 to 49 Copilot licences, with the access, auto-enablement, exclusion list and minimum group size controls."
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 90 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected after the independent check: qualified Global Administrator access for PIM-enabled tenants and the job-function filter prerequisite, narrowed the 50-licence and autonomy statements, completed the access path, restated policy precedence and removed the change-log step."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 110 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 97 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 100 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 108 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 105 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 105
  confirmed: 105
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "a948206f1a294f2fa3f7b38a465e564b"
---

## What's changing

The Microsoft Copilot Dashboard in Viva Insights now shows Copilot Chat insights to tenants that hold between 1 and 49 Microsoft 365 Copilot licences, not only to larger ones. Microsoft Learn states that for tenants with at least one Microsoft 365 Copilot licence, the dashboard includes Microsoft Copilot adoption insights and insights for Copilot Chat by users without a Copilot licence, including advanced organisational filters.

For a tenant with 1 to 49 Copilot licences, the [dashboard page](https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard) lists the Readiness page, the Adoption and Impact page with tenant-level and group-level metrics and HR filters, and Microsoft Copilot and Copilot Chat insights as included. It lists as not included: agent-related insights including the Agent Dashboard, benchmarks, intelligent summaries, Pulse and Glint survey sentiment metrics, week-level and month-level trendlines, the group-level view for managers and delegation, and the "All" licence type view. On the Adoption page, a **License** filter switches between **Microsoft Copilot** and **Copilot Chat**; the Copilot Chat filter appears only if the tenant has Copilot Chat reporting enabled.

The roadmap item says insights will include usage over time, group-level adoption, retention and app-level breakdowns, filterable by organisational attributes. Learn's table excludes week-level and month-level trendlines for this tier, so the two sources differ on how much trend reporting smaller tenants get. Dashboard data covers the previous 28 days with up to a six-day delay, and processing starts within up to seven days of licence assignment.

The roadmap record shows the item as Launched, with general availability targeted for March CY2026 after a preview in December CY2025, for the Web platform.

## Why it matters

This puts usage data about people who do not hold a Copilot licence in front of dashboard viewers in small and mid-sized Copilot deployments. The Copilot Chat view reports activity of staff using the free, web-based Copilot Chat app, grouped by organisation and HR attributes, so a small tenant with a few Copilot pilots gains a picture of Copilot Chat use across its wider workforce. That is useful for licence planning and also a people-analytics change that HR, works councils or privacy teams may want to know about.

If nobody acts, the dashboard is available: Microsoft Learn says the Viva Insights web app that hosts it is on by default, Global Administrators have access, and in tenants of at least 2,500 users that meet Microsoft's reporting-line criteria, senior leaders are enabled automatically. In PIM-enabled tenants, Global Administrators might not have automatic access and may need to be added explicitly through the dashboard access settings. Group metrics are hidden below the minimum group size, which defaults to 10 employees. Check those settings now, because the data is already being shown.

## Risk assessment

**Data exposure**
- Copilot Chat usage of Microsoft 365 licensed users without a Copilot licence is aggregated and shown by group and organisation. Job-function filtering requires an organisational data upload containing FunctionType in Viva Insights or Microsoft_JobDiscipline through the Microsoft 365 admin center. Groups smaller than the minimum group size (default 10, minimum five) are hidden; raise it if small teams could be identified.
- Users can be removed from Copilot Chat (web) analysis with the unified exclusion list, which takes up to three days to apply and works only once its policy is turned on.

**Security & identity**
- Viewing rights come from roles and organisational data: Global Administrators, users or groups an admin adds, Viva Insights Analysts with global partition access, delegates and enabled managers. In PIM-enabled tenants, Global Administrators might not have automatic access and may need to be added explicitly through the dashboard access settings. The AI Administrator manages access but does not get the dashboard automatically.

**Autonomy & actions**
- The roadmap describes an expansion of adoption reporting.

**Change & support**
- Metrics differ by licence tier and between the Readiness and Adoption pages (date range, exclusions, disabled mailboxes), which can generate questions from leaders comparing numbers.
- Without an uploaded organisational data file, filters follow Microsoft Entra ID manager and organisation data; poor directory data gives misleading group breakdowns.

## Cost and licensing

- **Licence:** the [Copilot Dashboard page](https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard) says the dashboard is available to any customer with a Microsoft 365 or Office 365 subscription for business or enterprise and an active Exchange Online account, and that viewers need neither a paid Viva Insights licence nor a Microsoft Copilot licence. The Copilot Chat insights described here apply to tenants with at least one assigned Microsoft 365 Copilot licence; that licence includes the Viva Insights service plan, which starts data processing.
- **Meter:** the dashboard page describes no meter or charge for these insights.
- **Upgrade path:** agent insights, benchmarks, trendlines and the manager view need at least 50 Copilot licences or at least 50 Viva Insights licences, per the same page.
- **Indirect costs:** admin time to review dashboard access, the exclusion list and minimum group size, and to upload organisational data if Entra ID attributes are not reliable.

## Scope

- **Tenants:** those with between 1 and 49 assigned Microsoft 365 Copilot licences; Learn currently lists all features as included for tenants with 50 or more assigned Copilot licences.
- **Population:** the Copilot Chat view covers active users of the web-based Copilot Chat app; the Microsoft Copilot view covers employees with a Copilot licence.
- **Roles:** the AI Administrator manages web app access and the exclusion list; the AI Administrator and Viva Insights Administrator set minimum group size; Global Administrators can manage every setting.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant). The dashboard page separately says many Copilot Dashboard features are available in GCC.
- **Platform:** Web, in the Viva Insights web app.
- **Prerequisites:** organisational data comes from Microsoft Entra ID by default; Copilot customers without Viva Insights licences can upload a file through the Microsoft 365 admin center.

## Governance guidance

### Before rollout
- Confirm who can open the Copilot Dashboard under Settings > Microsoft Viva > Viva Insights > Set up and management > Microsoft Copilot Dashboard > Manage access settings for Microsoft Copilot Dashboard, and remove users or groups who should not see Copilot Chat usage.
- Decide whether automatic access for senior leaders should stay on, and turn off the Copilot Dashboard Auto Enablement feature with Add-VivaModuleFeaturePolicy if not.
- Set the minimum group size under Copilot Dashboard in Microsoft 365 to a value your privacy or works council agreements require.
- Tell HR, privacy and employee representatives that Copilot Chat usage of staff without a Copilot licence now appears in group-level reports.

### At rollout
- Build and turn on the unified exclusion list policy for staff whose Copilot Chat usage must not be analysed, allowing up to three days to take effect.
- Check that the Copilot Chat filter appears on the Adoption page and, if it does not, review the Copilot Chat in Viva Insights feature access policy.

### After rollout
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

Feature access policies take effect within 24 hours unless a feature says otherwise. User and group policies take precedence over tenant policies; within the same policy scope level, the most restrictive enablement policy applies. Turning the Viva Insights web app off removes the whole app, including the Copilot Dashboard and Copilot Analytics reports, not just the Copilot Chat view. Auto-enablement supports tenant-level policies only. The minimum group size row covers tenants without a Viva Insights licence; tenants with one set it in Viva Insights privacy settings. The exclusion list can also be built from a .csv file of individual users, which this table does not cover.

## Open questions

- Is the Copilot Chat in Viva Insights feature access control the "Copilot Chat reporting" that decides whether the Copilot Chat filter appears, and what is its default for tenants with 1 to 49 licences? Watch the Copilot Dashboard Learn page.
- What is the FeatureId for the Copilot Chat in Viva Insights and unified exclusion list controls? Run Get-VivaModuleFeature until the settings page lists them.
- Will week-level and month-level trendlines reach tenants with fewer than 50 licences, as the roadmap's "usage over time" suggests? Watch the dashboard's feature availability table.
- Does Microsoft plan Microsoft Graph or PowerShell automation for minimum group size? Watch the dashboard settings page.

<!-- rationale
risk: Medium. Dashboard viewers now see aggregated Copilot Chat usage of staff without a Copilot licence, broken down by group; the minimum group size, the exclusion list and dashboard access settings cover it but need checking.
cost: Low. Microsoft Learn says the dashboard is available to any business or enterprise Microsoft 365 or Office 365 customer, and viewers need neither a Viva Insights nor a Copilot licence; the cost is admin time to review access and privacy settings.
impact: Low. The people who notice are dashboard viewers: Global Administrators (in PIM-enabled tenants they might need to be added explicitly), users an admin has granted access, delegates and, in qualifying large tenants, automatically enabled senior leaders.
-->

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Why it matters; Risk assessment: Data exposure; rationale: risk / behaviour: The dashboard includes Copilot Chat usage insights for employees without a Copilot licence. | Found: the dashboard includes both Microsoft Copilot adoption insights and insights for Copilot Chat by users without a Copilot license | Fix: Append to Scope's Population bullet: 'The same dashboard page's Metrics FAQ separately says usage is only reported for Copilot-licensed employees, which conflicts with its introductory note and Copilot Chat filter description.' Cite https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard#faqs. | Source: https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard
- [supported, minor] Cost and licensing: Upgrade path / licensing: The dashboard page lists agent-related insights for tenants with at least 50 Copilot licences or at least 50 Viva Insights licences. | Found: Tenants with at least 50 Copilot licenses or at least 50 Viva Insights licenses also have access to agent-related insights | Fix: Append to the Upgrade path bullet: 'The Copilot Analytics introduction separately says the Agent Dashboard requires at least 50 Microsoft Copilot licences and agent activity.' Cite https://learn.microsoft.com/viva/insights/copilot-analytics-introduction#how-to-access-and-set-up-the-agent-dashboard. | Source: https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard
- [supported, minor] controls[1].note; Scope: Roles; Risk assessment: Security & identity / role: The dashboard settings page assigns web-app access management to the AI Administrator. | Found: ## Manage access to the Viva Insights web app for individual users and groups *Applies to: AI Administrator* | Fix: Append to controls[1].note: 'The dashboard settings page names the AI Administrator; the feature access management table lists Global admin for the Viva Insights web app.' Cite https://learn.microsoft.com/viva/feature-access-management. | Source: https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard
- [supported, minor] controls[0].api; controls[3].api; Open questions: FeatureId / command: Get-VivaModuleFeature retrieves feature identifiers for use in access policies. | Found: Use the Get-VivaModuleFeature cmdlet to view the features in a Viva module that support feature access controls. This cmdlet provides details about the features, including the feature identifiers and descriptions. | Fix: Add https://learn.microsoft.com/powershell/module/exchange/get-vivamodulefeature to sources as 'Get-VivaModuleFeature'; its example is 'Get-VivaModuleFeature -ModuleId VivaInsights'. | Source: https://learn.microsoft.com/powershell/module/exchange/get-vivamodulefeature
- [supported, minor] Governance guidance: Before rollout, first bullet / admin-path: The checklist's dashboard-access path reaches Manage access settings for Microsoft Copilot Dashboard. | Found: To remove access for individual users, at the top, select **Users**. To remove access for entire Entra ID groups, select **Groups**. ... Select **Remove selected users** or **Remove selected groups**. | Fix: Complete the first Before rollout bullet after 'Manage access settings for Microsoft Copilot Dashboard' with: ', select Users or Groups, select the entries to remove, then select Remove selected users or Remove selected groups'. | Source: https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard
- [supported, minor] Scope: Clouds / availability: The dashboard page says many Copilot Dashboard features are available in GCC. | Found: Many Microsoft Copilot Dashboard features are available in Government Community Cloud (GCC) environments in addition to Worldwide Multi-tenant environments. | Fix: Append to the Clouds bullet: 'The Viva Copilot overview separately says the Copilot Dashboard is not available in national or regional clouds, including U.S. Government clouds; the Microsoft pages disagree.' Cite https://learn.microsoft.com/viva/copilot/viva-copilot-overview#microsoft-copilot-dashboard-in-viva-insights. | Source: https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard
-->
