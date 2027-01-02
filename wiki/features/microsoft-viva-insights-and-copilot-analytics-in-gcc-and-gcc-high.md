---
title: "Microsoft Viva: Insights and Copilot Analytics expand in GCC and GCC High"
slug: "microsoft-viva-insights-and-copilot-analytics-in-gcc-and-gcc-high"
roadmapId: 578868
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Microsoft plans to widen Viva Insights and Copilot Analytics features in GCC and GCC High from November CY2026, with cloud-specific gaps. Analysts, leaders and Insights admins in those tenants are affected; no admin action is stated."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["GCC","GCC High"]
platforms: ["Web"]
targetDate: "November CY2026"
previewDate: null
risk: "medium"
cost: "medium"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "mixed"
  notes: "Copilot plans include manager, leader and advanced analysis for users with an assigned Copilot licence; otherwise advanced analysis is an add-on. Microsoft dates removal of the additional GCC High G5 requirement to mid-November through early December 2026. No price is cited here."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["viva-insights","analytics","adoption","m365-copilot","viva-feature-access-management","privacy","gcc","gcc-high"]
sources:
  - title: "Microsoft 365 Roadmap item 578868"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=578868"
    kind: "roadmap"
  - title: "Supported Microsoft 365 environments for Viva Insights features"
    url: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/supported-environments"
    kind: "learn"
  - title: "Environment requirements for Viva Insights"
    url: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/environment-requirements"
    kind: "learn"
  - title: "Connect to the Microsoft Copilot Dashboard for Microsoft 365 customers"
    url: "https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard"
    kind: "learn"
  - title: "Manage settings for the Microsoft Copilot Dashboard, Agent Dashboard, and Viva Insights web app"
    url: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    kind: "learn"
  - title: "Microsoft Viva - Control who can access features in Microsoft Viva using the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/viva/control-access-admin-center"
    kind: "learn"
  - title: "Microsoft Viva - Feature access management using PowerShell"
    url: "https://learn.microsoft.com/viva/manage-access-policies"
    kind: "learn"
  - title: "Publish reports"
    url: "https://learn.microsoft.com/viva/insights/advanced/analyst/publish-reports"
    kind: "learn"
  - title: "Customize Viva Insights privacy settings"
    url: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/privacy-settings"
    kind: "learn"
  - title: "Microsoft Copilot"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot"
    kind: "learn"
videos: []
related: ["microsoft-viva-copilot-analytics-agent-dashboard","microsoft-viva-ability-for-leaders-to-publish-power-bi-reports","microsoft-viva-copilot-dashboard-targeted-audience-surveys"]
controls:
  - governs: "Whether the Viva Insights web app is on for the tenant, groups or users"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Manage feature access > Create a policy > app > feature > Access setting"
      docs: "https://learn.microsoft.com/viva/control-access-admin-center"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId \"Viva Insights web app\" -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    note: "AI Administrator. The PowerShell policy page says feature access management is not yet available in GCC High."
  - governs: "Which analysts may publish Viva Insights reports"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Manage feature access > Create a policy > app > feature > Access setting"
      docs: "https://learn.microsoft.com/viva/control-access-admin-center"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId AnalystReportPublish -Name <policy name> -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/viva/manage-access-policies"
    note: "Microsoft says the default, with no policies set, lets all analysts publish. The FeatureId is on the Publish reports page."
  - governs: "Minimum group size for group-level Copilot Dashboard and Agent Dashboard metrics"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Viva > Microsoft Viva Insights > Copilot Dashboard in Microsoft 365 > Manage minimum group size"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    api: null
    note: "For tenants without a Viva Insights licence; AI Administrator or Viva Insights Administrator. Default 10, minimum five."
confidence: "medium"
created: "2026-11-19"
updated: "2026-12-17"
roadmapModified: "2026-11-05T23:59:28"
changes:
  - date: "2026-11-19"
    note: "New briefing: roadmap plan for Viva Insights and Copilot Analytics in GCC and GCC High, compared with Learn's per-cloud table, licensing and controls."
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 67 statements not yet confirmed"
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 72 statements not yet confirmed"
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 81 statements not yet confirmed"
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 86 statements not yet confirmed"
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 80 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Corrected Learn's GCC-M status for Adoption by app metrics to Partial; added the Copilot Dashboard page's licence rule for data processing; completed the feature access policy paths."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 88 statements confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 96 statements confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 88 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-17"
    note: "Corrected the GCC High G5 statements: Microsoft dates removal of the extra G5 requirement to mid-November through early December 2026, so the page no longer says G5 is still needed."
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 87 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 89 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 97 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 97
  confirmed: 96
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "cd61fe2e8ed010df7698e6e72df062ea"
---

## What's changing

The roadmap item states that Microsoft is expanding Viva Insights and Copilot Analytics capabilities in Microsoft 365 Government Community Cloud (GCC, or GCC-M) and GCC High (GCC-H). Eligible users will see updated Insights app features and supported Insights Admin Center experiences. Adoption and Impact experiences will include supported Copilot usage and impact measures, group and app views, trends and filters. Analysts will gain additional Advanced Analysis reports and queries, and supported users will gain sharing, delegation and report-publishing capabilities.

The roadmap lists differences by cloud. GCC only: Adoption by app for Edge and the Microsoft 365 Copilot app. GCC High: Impact supports scope, organization and time-period filters, but not license, job-function or usage-level filters, and creating an analysis excludes Copilot.

Microsoft Learn already has a per-cloud table, and it does not match the roadmap line for line. The "Supported Microsoft 365 environments for Viva Insights features" page lists Adoption by app metrics as Partial for both GCC-M and GCC-H, Filters as Yes for GCC-M and Partial for GCC-H, and Delegate access to dashboards as No for GCC-M and Partial for GCC-H. It also warns that recently released capabilities might not yet appear in its tables. The Microsoft 365 Copilot service description says a limited set of core metrics is currently available in GCC and lists Copilot Analytics in Viva Insights as not currently available for GCC High. Treat the roadmap as the plan and these pages as the documented state at the time of writing (November 2026).

The roadmap record gives status In development, a target of November CY2026, release phase General Availability and platform Web. The target is a plan, not a delivery date.

## Why it matters

This puts Copilot adoption and impact reporting, and analyst tooling that reads collaboration data, into government tenants. Microsoft's pages describe the Viva Insights web app as on by default, but neither the roadmap item nor the pages read say what happens on arrival in GCC and GCC High, so the default is recorded as unknown. No source says existing behaviour changes if you do nothing.

Expect questions from leaders about which Copilot metrics they can see and from analysts about reports that exist in commercial tenants but not in yours. Settle who may see group-level Copilot data and who may publish reports before the capabilities appear, because the cloud differences mean the same report may behave differently in GCC and GCC High.

## Risk assessment

**Data exposure**

- Adoption and Impact pages show group-level Copilot metrics only for groups that meet the minimum group size, which Microsoft's settings page says is 10 employees by default. Check the threshold in the minimum group size row of the table.
- Analysts get more reports, queries and report publishing. Microsoft's privacy settings page says the end-user opt-out does not apply to Copilot usage data, which stays available at the row level, so opt-out is not a way to hide Copilot usage from analysts.

**Security & identity**

- The Viva Insights web app is controlled by a Viva Feature Access Management policy that the AI Administrator sets; turning it off disables the whole app. Microsoft's PowerShell policy page says feature access management features are not yet available in GCC High, so confirm the control works in your cloud before relying on it.
- Microsoft dates removal of the additional GCC High G5 requirement to mid-November through early December 2026.

**Autonomy & actions**

- No change: the roadmap describes reporting and analysis capabilities and states no autonomous actions.

**Change & support**

- Availability differs by cloud and between the roadmap and Learn, so users in GCC and GCC High may report missing features that are planned rather than broken. Microsoft's page tells readers to contact Microsoft support if product behaviour differs from its tables.

## Cost and licensing

Microsoft's environment requirements page says Microsoft Copilot plans include manager, leader and advanced analysis for all employees with an assigned Copilot licence, and describes advanced analysis otherwise as an add-on to the licensing agreement. It says at least 50 assigned Viva Insights licences are required to access advanced analysis and the Microsoft Copilot Dashboard, and that a combination of Copilot and Viva Insights licences can reach that number. The Copilot Dashboard page instead says data processing requires a minimum of 50 assigned Viva Insights licences or one assigned Copilot licence including the Viva Insights service plan, and that dashboard users don't need a paid Viva Insights licence or a Microsoft Copilot licence.

For GCC High, the supported environments page says Copilot Analytics features need a Microsoft 365 G5 licence in addition to a Microsoft 365 Copilot licence, and that after mid-November through early December 2026 only standalone Copilot functionality will be needed. The Copilot Dashboard page says the features the dashboard shows vary with the number of Copilot licences and whether the tenant has a paid Viva Insights licence.

The pages cited name no meter for these features. Indirect cost is admin and analyst time to set thresholds, access policies and publishing rights.

## Scope

The roadmap lists GCC and GCC High, the Web platform, release phase General Availability, status In development and a target of November CY2026. Per-cloud differences are in What's changing. Learn's per-cloud table also shows the Insights Admin center as available in GCC-M and in GCC-H except analyst usage.

The settings page says the web app, Agent Dashboard and related settings are managed by the AI Administrator, that the minimum group size can also be set by a Viva Insights Administrator, and that Microsoft 365 Global Administrators can manage all settings.

## Governance guidance

### Before rollout

- Count assigned licences against the environment requirements page for advanced analysis, and check the Copilot Dashboard page separately for dashboard access and feature eligibility.
- Review the minimum group size, which is 10 employees by default, and decide whether a higher value suits your leaders and analysts.
- Compare the roadmap's cloud differences with Learn's supported environments table for your cloud and record the gaps.

### At rollout

- Decide who may publish Viva Insights reports and set the Analyst report publish policy if the default of all analysts publishing does not suit you.
- Check whether the Viva Insights web app policy is available in your cloud before you rely on it to switch access on or off.
- Allow up to 24 hours for access policy changes to reach users, as Microsoft's policy page says.

### After rollout

- Re-check Learn's supported environments tables, which Microsoft says may lag new releases, and update your internal notes on what each cloud has.
- Raise any difference between product behaviour and the tables with Microsoft support, as the page advises.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Viva Insights web app is on for the tenant, groups or users</strong><br><small>Tenant</small><br><small class="controls__note">AI Administrator. The PowerShell policy page says feature access management is not yet available in GCC High.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › Create a policy › app › feature › Access setting <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId &quot;Viva Insights web app&quot; -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which analysts may publish Viva Insights reports</strong><br><small>User</small><br><small class="controls__note">Microsoft says the default, with no policies set, lets all analysts publish. The FeatureId is on the Publish reports page.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › Create a policy › app › feature › Access setting <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId AnalystReportPublish -Name &lt;policy name&gt; -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/manage-access-policies" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Minimum group size for group-level Copilot Dashboard and Agent Dashboard metrics</strong><br><small>Tenant</small><br><small class="controls__note">For tenants without a Viva Insights licence; AI Administrator or Viva Insights Administrator. Default 10, minimum five.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Viva › Microsoft Viva Insights › Copilot Dashboard in Microsoft 365 › Manage minimum group size <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The AI Administrator manages the web app control, and Microsoft 365 Global Administrators can manage all of these settings. Turning the web app control off disables the whole app, which Microsoft's page says includes the Microsoft Copilot Dashboard, Copilot Analytics reports, and advanced analysis and admin tools. Microsoft's settings page says the earlier Copilot Dashboard controls are no longer available.

Microsoft's PowerShell policy page says feature access management features are not yet available in GCC High or DoD, and for GCC points to each app's own documentation. The rows for the web app and Analyst report publish both rely on that mechanism, so confirm availability in your cloud first. For Analyst report publish, Microsoft's page says that by default no policies are set and all analysts can publish. Learn's table shows Publish reports as Partial for GCC-H.

The minimum group size path is the one Microsoft gives for tenants without a Viva Insights licence; a tenant with a Viva Insights licence is pointed to the privacy settings page instead.

## Open questions

- What happens on arrival in GCC and GCC High: are eligible users enabled automatically? Watch Message Center and roadmap item 578868.
- Will Learn's supported environments table be updated to match the roadmap on Adoption by app for Edge and the Microsoft 365 Copilot app in GCC, and on GCC High Impact filters and delegation?
- Does Viva Feature Access Management, including the Viva Insights web app and Analyst report publish policies, work in GCC High, given the PowerShell page's statement that it is not yet available there?
- On what exact date does the Microsoft 365 G5 requirement for GCC High Copilot Analytics end, and which licences then count as standalone Copilot functionality?

<!-- rationale
risk: Medium. Group-level and analyst-level data on Copilot usage and impact reaches government tenants, and existing privacy thresholds and feature access policies mostly cover it but need checking per cloud.
cost: Medium. Access rests on Microsoft 365 Copilot or Viva Insights licences.
impact: Medium. Analysts, leaders and Insights admins in GCC and GCC High tenants with eligible licences notice most; the roadmap also says eligible users see updated Insights app features.
-->

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: service description comparison / availability: The Copilot service description says a limited set of core Copilot Analytics metrics is currently available in GCC. | Found: Copilot Analytics in Viva Insights: A limited set of core metrics is currently available in GCC. | Fix: Add after the availability comparison: 'The Copilot in Viva overview separately says the Microsoft Copilot Dashboard is not currently available for national/regional deployments including US Government clouds, another discrepancy with the supported-environments table.' Cite https://learn.microsoft.com/viva/copilot/viva-copilot-overview#microsoft-copilot-dashboard-in-viva-insights. | Source: https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot
- [supported, minor] controls[0].api; Governance controls table / command: Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId "Viva Insights web app" -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone creates a tenant-wide disabling policy. | Found: Example: Turn off the Viva Insights web app for all users in your tenant ... ModuleId : VivaInsights ... FeatureId : Viva Insights web app ... Name : DisableFeatureForAll ... IsFeatureEnabled : false ... Everyone | Fix: Add https://learn.microsoft.com/powershell/module/exchange/add-vivamodulefeaturepolicy to sources as 'Add-VivaModuleFeaturePolicy'. Its Exchange Online reference confirms the command, parameters and false value; the cited settings page supplies the web app feature values. | Source: https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard
- [supported, minor] controls[1].api; Governance controls table / command: Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId AnalystReportPublish -Name <policy name> -IsFeatureEnabled $false -Everyone creates a tenant-wide policy disabling analyst publishing. | Found: use the Add-VivaModuleFeaturePolicy PowerShell cmdlet to create an access policy for the feature. ... If you want to disable the feature for all users, use the -Everyone parameter instead. | Fix: Add https://learn.microsoft.com/powershell/module/exchange/add-vivamodulefeaturepolicy to sources as 'Add-VivaModuleFeaturePolicy'. It confirms the printed parameters and false value; the cited Publish reports page confirms ModuleID VivaInsights and FeatureId AnalystReportPublish. | Source: https://learn.microsoft.com/viva/manage-access-policies
- [contradicted, minor] front matter: action / consistency: The action rating review fits an expansion that eligible users will see and for which the briefing asks administrators to prepare access, publishing and privacy decisions. | Found: action: "review" ... Eligible users will see updated Insights app features ... Settle who may see group-level Copilot data and who may publish reports before the capabilities appear | Fix: Change action from 'review' to 'prepare': the standard assigns prepare to a capability expansion that arrives for eligible users without a documented opt-in, and this briefing identifies decisions to take before arrival. The unspecified rollout default does not establish that the entire expansion is optional.
-->
