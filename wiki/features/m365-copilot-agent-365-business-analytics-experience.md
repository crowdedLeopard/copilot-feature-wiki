---
title: "Microsoft 365 Copilot: Agent 365 Business Analytics for AI spend, usage and value"
slug: "m365-copilot-agent-365-business-analytics-experience"
roadmapId: 577548
topic: "m365-copilot"
products: ["Microsoft Viva","Microsoft Copilot (Microsoft 365)"]
summary: "Agent 365 Business Analytics, now listed as Launched, shows leaders AI cost, usage, value and forecasts. Preview documentation gives some leaders, managers and global admins access by default; admins should set who sees named users and exports."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "December CY2026"
previewDate: "November CY2026"
risk: "medium"
cost: "medium"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "mixed"
  notes: "The Frontier preview requires at least 50 assigned Copilot licences in the tenant. An Agent 365 licence is not required to access the app but is required to view third-party agent data. Spending policies are a prerequisite for cost insights; no separate app price is published."
audiences: ["finops","m365-admin","service-owner","change-adoption"]
tags: ["agent-365","analytics","finops","cost-management","spending-policies","copilot-credits","viva-insights","m365-copilot","viva-feature-access-management","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 577548"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=577548"
    kind: "roadmap"
  - title: "Introduction to Agent 365 Business Analytics (Frontier)"
    url: "https://learn.microsoft.com/a365-business-analytics/introduction"
    kind: "learn"
  - title: "Microsoft Agent 365"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-agent-365/microsoft-agent-365"
    kind: "learn"
  - title: "How to use the Agent 365 Business Analytics Cost & forecast page (Frontier)"
    url: "https://learn.microsoft.com/a365-business-analytics/cost-forecast"
    kind: "learn"
  - title: "How to use the Agent 365 Business Analytics GitHub Copilot page (Frontier)"
    url: "https://learn.microsoft.com/a365-business-analytics/services/github-copilot"
    kind: "learn"
  - title: "Understand AI assisted hours and AI value (Frontier)"
    url: "https://learn.microsoft.com/a365-business-analytics/reference/ai-value"
    kind: "learn"
  - title: "Manage access in Agent 365 Business Analytics (Frontier)"
    url: "https://learn.microsoft.com/a365-business-analytics/manage/access"
    kind: "learn"
  - title: "Introduction to the Admin section in Agent 365 Business Analytics (Frontier)"
    url: "https://learn.microsoft.com/a365-business-analytics/manage/introduction"
    kind: "learn"
  - title: "How to make configurations in Agent 365 Business Analytics (Frontier)"
    url: "https://learn.microsoft.com/a365-business-analytics/manage/configurations"
    kind: "learn"
  - title: "How to export data from Agent 365 Business Analytics (Frontier)"
    url: "https://learn.microsoft.com/a365-business-analytics/advanced/export"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Control who can access features in Microsoft Viva using the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/viva/control-access-admin-center"
    kind: "learn"
  - title: "Manage settings for the Microsoft Copilot Dashboard, Agent Dashboard, Consumption Dashboard, and Viva Insights web app"
    url: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    kind: "learn"
  - title: "Set up usage-based billing for Copilot Credits"
    url: "https://learn.microsoft.com/copilot/implement/usage-based-billing-copilot-credits-setup"
    kind: "learn"
  - title: "Update spendingPolicy"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    kind: "learn"
videos: []
related: ["copilot-credits","spending-policies","microsoft-viva-access-management-for-copilot-analytics","viva-feature-access-management","microsoft-viva-interactive-insights-in-the-a365-business-analytics-app"]
controls:
  - governs: "Which dashboards users can open, whether they can export, and whether named users are visible"
    scope: "user"
    ui:
      surface: "Business Analytics (Agent 365)"
      path: "Manage > Access management > Permission sets > Manage > permission set > Export or Identification"
      docs: "https://learn.microsoft.com/a365-business-analytics/manage/access"
    api: null
    note: "Global, AI or Viva Insights administrator. Preview documentation. Changes apply to every access policy that uses the permission set."
  - governs: "Whether the Viva Insights web app is on, for the tenant, groups or users"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Manage feature access > Create a policy > app and feature > Access setting > On or Off"
      docs: "https://learn.microsoft.com/viva/control-access-admin-center"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId \"Viva Insights web app\" -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    note: "Select the Viva Insights web app feature. Microsoft says these settings also apply to Business Analytics (Frontier preview) where applicable. Not available in GCC High or DoD."
  - governs: "Spending limits and billing for Copilot Credits reported by the app"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost Management > Get Started > Activate the default spending policy for your organization > Set the monthly spending limit for this policy > Limit monthly spending"
      docs: "https://learn.microsoft.com/copilot/implement/usage-based-billing-copilot-credits-setup"
    api:
      kind: "graph"
      call: "PATCH /beta/copilot/costManagement/spendingPolicies/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    note: "Not a control over the app. Beta API. The request body sets periodLimit and perUserLimit."
  - governs: "Whether AI value metrics for Cowork are displayed"
    scope: "tenant"
    ui:
      surface: "Business Analytics (Agent 365)"
      path: "Manage > Configurations > Metric calculators > Cowork assisted hours and value > Edit calculator > Value calculator > Value metrics"
      docs: "https://learn.microsoft.com/a365-business-analytics/manage/configurations"
    api: null
    note: "Off by default; applies across the tenant. Viva Insights admins can configure Cowork value metrics. Preview documentation."
  - governs: "Minimum group size below which aggregated insights are hidden"
    scope: "tenant"
    ui:
      surface: "Business Analytics (Agent 365)"
      path: "Manage > Configurations > Privacy > Minimum group size"
      docs: "https://learn.microsoft.com/a365-business-analytics/manage/configurations"
    api: null
    note: "Value of at least 5. Does not apply to user-level insights that are not aggregated."
confidence: "medium"
created: "2026-11-17"
updated: "2026-12-05"
roadmapModified: "2026-12-04T23:18:04"
changes:
  - date: "2026-11-17"
    note: "First briefing: roadmap item 577548, with the Frontier preview documentation for access, value metrics, privacy settings and the spend controls it reports on."
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 8 of 84 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-18"
    note: "Correction after verification: consumption-insights access, Copilot Credits billing and GitHub credits wording, three control paths, and two unsupported checklist items removed."
  - date: "2026-11-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 80 statements not yet confirmed"
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 93 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-19"
    note: "Correction after verification: licensing now reflects the 50-Copilot-licence prerequisite, and the Viva access policy path, spending policy API call and value-metrics roles were corrected."
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 100 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-19"
    note: "Correction after verification: licensing model changed to not yet published, with a note that the app's inclusion or separate licensing terms are not explicitly stated."
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 98 statements not yet confirmed"
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 107 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-24"
    note: "Corrected licensing: the preview needs at least 50 assigned Copilot licences, and an Agent 365 licence is required to view third-party agent data; added the service description's GCC note."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 116 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-24"
    note: "Corrected the default state: in the Frontier preview, qualifying leaders, managers and global admins have access by default; general-availability rollout is not yet published."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 116 statements not yet confirmed"
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 115 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-25"
    note: "Correction after verification: cost rated medium because third-party agent data needs an Agent 365 licence, action set to act-now, and the Export and Identification access path extended to permission sets."
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 125 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-25"
    note: "Correction after verification: the access row now says permission sets control dashboards, export and identification, not whose data users see; manager eligibility reworded to minimum team size; Viva web app note and paths updated."
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 121 statements confirmed"
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 126 statements confirmed"
  - date: "2026-12-05"
    note: "Status moved from In development to Launched while Learn still shows a Frontier preview; re-checked controls and licensing, and added export connection types, delegation limits and the dashboard auto-enablement question."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 108 statements not yet confirmed"
version: 9
verification:
  status: "verified-with-gaps"
  date: "2026-12-05"
  version: 9
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 108
  confirmed: 107
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "d8ce8a143dc4e51763431f417ab16f6b"
---

## What's changing

Agent 365 Business Analytics is an app that brings AI spend, usage and value into one place, so leaders can see where AI investment goes, what value it delivers and where to invest next. The roadmap item describes exploring cost across services, models, agents and users, the business use cases AI supports, and forecasts of future spend.

Microsoft Learn documents it as a Frontier preview (the program that gives customers early access to Microsoft AI features) and says its availability and capabilities might change. It describes a dedicated app for business decision makers and general managers (GMs) with Overview, Use cases, Cost & forecast, Users & groups and a page for each AI service, bringing licensed Microsoft 365 Copilot together with usage-based services such as Copilot Cowork, agents and GitHub Copilot. In the preview documentation, leaders in the top three layers of the organisation, managers whose teams meet the minimum team size of 10 people, and global admins have access by default.

The Cost & forecast page covers usage-based billing; Microsoft Copilot user subscription licence costs are not included. It offers base and growth forecasts and what-if scenarios for a spend cap or model mix. A reporting budget target creates no spending policy, and a scenario changes only the forecast comparison. AI value is an estimate, documented for Cowork, and Microsoft says it does not represent realised cost savings.

The roadmap item now lists the status as Launched, with a preview date of November CY2026 and a target of December CY2026, on the web, for Worldwide, GCC, GCC High and DoD, in both Preview and General Availability phases. The Learn pages still carry the Frontier preview notice at the time of writing (December 2026), and Microsoft has not published what changes at general availability.

## Why it matters

This gives leaders a cost view by user, group, service and model, with estimated AI value beside it. Finance and business owners will ask for it, and the preview documentation gives some of them access automatically, so decide now who may see named users, who may export and which value assumptions feed the figures.

The app reports spend; it does not enforce it. Copilot Credits limits are set in spending policies in the Microsoft 365 admin center, and a forecast or budget target in the app limits nothing. Expect empty cost pages where spending policies or billing have not been set up.

## Risk assessment

**Data exposure**
- Default access goes to leaders in the top three layers (tenant-level), managers whose teams meet the minimum team size of 10 people (their own organisation, cost insights included) and global admins. Consumption insights are on by default for GMs; for business leaders, an admin must turn them on.
- The Identification setting in a permission set decides whether users see named individuals or de-identified data (row 1). The Users tab on Cost & forecast lists people who have an assigned usage limit, when the viewer's role permits.
- Export is enabled by default and offers CSV download and Microsoft Fabric or Power BI, data warehouse and MCP connections. **Include user identifiers** is off by default and appears only for users permitted identifiable exports.

**Security & identity**
- A user's effective access is the combination of all their assignments, and one assignment never removes access another grants, so overlapping policies and security-group memberships widen access. Within a partition, a delegate never receives more access than the leader.

**Autonomy & actions**
- The documented pages describe reporting and what-if analysis. Budget targets and scenarios do not change spending policies, limits or access.

**Change & support**
- Usage-based data appears only when spending policies are set up and billing is turned on in the Microsoft 365 admin center, and some sections appear only when limit data exists. Expect "why is my page empty" questions.
- Calculator changes apply tenant-wide, including to dependent metrics and historical trends, after the affected data, query or report refreshes; previously completed queries and existing Interactive insights sessions are not recalculated.
- AI value depends on administrator-configurable time and hourly-rate assumptions. Brief leaders before they quote it as savings.

## Cost and licensing

**Licence.** The Frontier preview requires a tenant with at least 50 assigned Copilot licences. An Agent 365 licence is not required to access the app but is required to view data on third-party agents (Introduction to Agent 365 Business Analytics). The Microsoft Agent 365 service description lists the Business Analytics capabilities for Microsoft services as core capabilities included with a Microsoft cloud subscription, and those for non-Microsoft services as premium capabilities. A separate price for the app, and terms for general availability, are not yet published.

**Meter.** The app reports usage-based spend. For Copilot Credits, charges go to the subscription selected in the billing method, and when credits run out for that subscription, usage automatically continues on a pay-as-you-go basis (Set up usage-based billing for Copilot Credits). Monthly spending limits are set in Copilot Credits spending policies in the Microsoft 365 admin center (row 3), not in the app. Cost and credit information on the GitHub Copilot page is for reference only; Microsoft points to GitHub.com for official GitHub billing and budget setting. Microsoft 365 Copilot per-user licence cost is not part of the Cost & forecast figures.

**Indirect costs.** Admin time to review access policies, and finance time to agree the value assumptions. See [Copilot Credits](/concepts/copilot-credits/) and [Spending policies](/concepts/spending-policies/).

## Scope

The roadmap lists Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, the web platform, and both Preview and General Availability phases. Two Microsoft pages sit awkwardly with that list: the Microsoft Agent 365 service description gives GCC availability as No for the Business Analytics Frontier public preview capabilities, and the Viva feature access management page says its access controls are not available in GCC High or DoD.

Access, as the preview documentation states: leaders in the top three layers get tenant-level access, managers whose teams meet the minimum team size of 10 people get their own organisation, and global admins have access by default. Insights analysts, Insights admins and other leaders or GMs who are not detected automatically need a Global admin to assign access, and leaders can assign delegates. Default access is based on the manager hierarchy in Microsoft Entra ID data, which uploaded organisational data can replace. Existing Viva Insights role assignments and the minimum group size carry over. Global administrators, AI administrators and Viva Insights administrators manage access policies.

## Governance guidance

### Before rollout
- Check that the tenant has at least 50 Copilot licences assigned, the stated preview prerequisite.
- Review the Chief Officer, Group Manager and Analyst permission sets for Export and Identification, and decide who should see named users (row 1).
- Confirm Copilot Credits spending policies exist and billing is turned on, or the usage-based pages will be empty (row 3).
- Confirm with Microsoft whether a Viva Insights web app policy also switches off Business Analytics before relying on it (row 2).

### At rollout
- Set the minimum group size at least as high as your privacy policy requires (row 5).
- Keep the Cowork Value metrics toggle off, its documented default, until finance agrees the time and hourly-rate assumptions (row 4).
- Tell leaders that forecasts are estimates and that a reporting budget target enforces no limit.

### After rollout
- Compare the Spending limits section with the spending policies in row 3, and change limits there, not in the app.
- Review the calculator change log after anyone edits time or hourly-rate assumptions.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which dashboards users can open, whether they can export, and whether named users are visible</strong><br><small>User</small><br><small class="controls__note">Global, AI or Viva Insights administrator. Preview documentation. Changes apply to every access policy that uses the permission set.</small></td><td data-label="Admin UI"><strong>Business Analytics (Agent 365)</strong><br>Manage › Access management › Permission sets › Manage › permission set › Export or Identification <a href="https://learn.microsoft.com/a365-business-analytics/manage/access" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the Viva Insights web app is on, for the tenant, groups or users</strong><br><small>Tenant</small><br><small class="controls__note">Select the Viva Insights web app feature. Microsoft says these settings also apply to Business Analytics (Frontier preview) where applicable. Not available in GCC High or DoD.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › Create a policy › app and feature › Access setting › On or Off <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId &quot;Viva Insights web app&quot; -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Spending limits and billing for Copilot Credits reported by the app</strong><br><small>Tenant</small><br><small class="controls__note">Not a control over the app. Beta API. The request body sets periodLimit and perUserLimit.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost Management › Get Started › Activate the default spending policy for your organization › Set the monthly spending limit for this policy › Limit monthly spending <a href="https://learn.microsoft.com/copilot/implement/usage-based-billing-copilot-credits-setup" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/copilot/costManagement/spendingPolicies/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether AI value metrics for Cowork are displayed</strong><br><small>Tenant</small><br><small class="controls__note">Off by default; applies across the tenant. Viva Insights admins can configure Cowork value metrics. Preview documentation.</small></td><td data-label="Admin UI"><strong>Business Analytics (Agent 365)</strong><br>Manage › Configurations › Metric calculators › Cowork assisted hours and value › Edit calculator › Value calculator › Value metrics <a href="https://learn.microsoft.com/a365-business-analytics/manage/configurations" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Minimum group size below which aggregated insights are hidden</strong><br><small>Tenant</small><br><small class="controls__note">Value of at least 5. Does not apply to user-level insights that are not aggregated.</small></td><td data-label="Admin UI"><strong>Business Analytics (Agent 365)</strong><br>Manage › Configurations › Privacy › Minimum group size <a href="https://learn.microsoft.com/a365-business-analytics/manage/configurations" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Business Analytics does not enforce spend: Copilot Credits limits come from spending policies in the Microsoft 365 admin center, and the app's budget target is a reporting reference only. Row 3 sets Copilot Credits limits; it does not control GitHub spending.

Global administrators, AI administrators and Viva Insights administrators manage access policies, and a change to a permission set applies to every access policy that uses it. Viva Insights admins can configure Cowork value metrics; Copilot value metrics need both the Viva Insights admin and Chief officer roles, or Global admin.

Row 2 is the general Viva feature access control for the Viva Insights web app. Microsoft's Business Analytics admin page points to Viva Feature Access Management for turning the app on or off, and the Viva pages say their settings also apply to Business Analytics where applicable, but Microsoft names no Business Analytics feature ID at the time of writing (December 2026). The same Viva settings page documents a tenant-level auto-enablement control for the dashboard (FeatureId AutoCxoIdentification); Microsoft has not said whether it stops automatic access to Business Analytics.

Microsoft Learn documents no PowerShell or API for Business Analytics access policies, calculators or privacy settings at the time of writing (December 2026). The Cost Management API in row 3 covers spending policies, not the app.

## Open questions

- What changes at general availability, now that the roadmap lists the item as Launched while Learn still describes a Frontier preview? Watch the Learn introduction and Message center.
- Will the prerequisites (50 assigned Copilot licences; an Agent 365 licence for third-party agent data) change at general availability, and will the app carry a price of its own?
- Will the app be available in GCC, GCC High and DoD as the roadmap lists, given the Agent 365 service description gives GCC availability as No and the Viva access controls are unavailable in GCC High and DoD?
- Which Viva feature ID, if any, switches Business Analytics off, and does the dashboard auto-enablement control stop automatic access to it?
- Will Microsoft document automation (PowerShell or Graph) for Business Analytics access policies, calculators and privacy settings?

<!-- rationale
risk: Medium. Leaders and managers can see AI cost and usage by user, group and model, and can export it, under access rules that an admin has to review. Scenarios and budget targets do not change live policies.
cost: Medium. The preview needs at least 50 assigned Copilot licences; an Agent 365 licence is not required for the app but is required to view third-party agent data. No separate app price is published.
impact: Medium. Executives, general managers, managers whose teams meet the minimum team size of 10 people, and global admins are the audience, not most users.
-->

<!-- verifier-findings (2026-12-05, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].api; Governance controls table / command: Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId "Viva Insights web app" -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone creates a tenant-wide disabled policy for that feature. | Found: Add-VivaModuleFeaturePolicy -FeatureId <String> -IsFeatureEnabled <Boolean> -ModuleId <String> -Name <String> [-Everyone]; $false: The feature is not enabled by the policy. The Everyone switch specifies that the policy applies to all users in the organization. | Fix: Add https://learn.microsoft.com/powershell/module/exchange/add-vivamodulefeaturepolicy to sources as the syntax reference; retain the existing feature-settings reference for the documented Viva Insights web app FeatureId. | Source: https://learn.microsoft.com/powershell/module/exchange/add-vivamodulefeaturepolicy
- [contradicted, minor] Governance guidance: After rollout / consistency: The checklist asks administrators to review the calculator change log without a corresponding monitoring control row. | Found: Review the calculator change log after anyone edits time or hourly-rate assumptions. Controls rows cover access, Viva web app availability, spending limits, Cowork value visibility and minimum group size, not the calculator change log. | Fix: Remove the After rollout checklist bullet 'Review the calculator change log after anyone edits time or hourly-rate assumptions.' Do not add another controls row as part of this correction.
-->
