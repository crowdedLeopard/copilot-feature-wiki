---
title: "Microsoft 365 Copilot: Agent 365 Business Analytics for AI spend, usage and value"
slug: "m365-copilot-agent-365-business-analytics-experience"
roadmapId: 577548
topic: "m365-copilot"
products: ["Microsoft Viva","Microsoft Copilot (Microsoft 365)"]
summary: "Agent 365 Business Analytics shows leaders AI cost, usage, value and forecasts, now targeted for January CY2027. Preview documentation gives some leaders, managers and global admins access by default; admins should set who sees named users and exports."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: "November CY2026"
risk: "medium"
cost: "medium"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "mixed"
  notes: "The Frontier preview needs at least 50 assigned Copilot licences; an Agent 365 licence is not required for the app but is required for third-party agent data. The Agent 365 service description lists Microsoft-service capabilities as core and non-Microsoft ones as premium."
audiences: ["finops","m365-admin","service-owner","change-adoption"]
tags: ["agent-365","analytics","finops","cost-management","spending-policies","copilot-credits","viva-insights","m365-copilot","viva-feature-access-management","frontier-program","gcc"]
sources:
  - title: "Microsoft 365 Roadmap 577548"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=577548"
    kind: "roadmap"
  - title: "Introduction to Agent 365 Business Analytics (Frontier)"
    url: "https://learn.microsoft.com/a365-business-analytics/introduction"
    kind: "learn"
  - title: "Introduction to the Admin section in Agent 365 Business Analytics (Frontier)"
    url: "https://learn.microsoft.com/a365-business-analytics/manage/introduction"
    kind: "learn"
  - title: "Manage access in Agent 365 Business Analytics (Frontier)"
    url: "https://learn.microsoft.com/a365-business-analytics/manage/access"
    kind: "learn"
  - title: "How to make configurations in Agent 365 Business Analytics (Frontier)"
    url: "https://learn.microsoft.com/a365-business-analytics/manage/configurations"
    kind: "learn"
  - title: "How to use the Agent 365 Business Analytics Cost & forecast page (Frontier)"
    url: "https://learn.microsoft.com/a365-business-analytics/cost-forecast"
    kind: "learn"
  - title: "Understand AI assisted hours and AI value (Frontier)"
    url: "https://learn.microsoft.com/a365-business-analytics/reference/ai-value"
    kind: "learn"
  - title: "Microsoft Agent 365"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-agent-365/microsoft-agent-365"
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
  - title: "Identification in Copilot Analytics"
    url: "https://learn.microsoft.com/viva/insights/identification-copilot-analytics"
    kind: "learn"
  - title: "Add-VivaModuleFeaturePolicy (ExchangePowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy?view=exchange-ps"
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
  - governs: "Which dashboards users can open, and whether they can export or view identifiable data in the app"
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
      path: "Settings > Viva > Settings > Manage feature access > Create a policy > app > feature > Access setting"
      docs: "https://learn.microsoft.com/viva/control-access-admin-center"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId \"Viva Insights web app\" -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    note: "Select the Viva Insights web app feature. AI admin per the settings page; the Viva feature table lists Global admin. Applies to Business Analytics where applicable, Microsoft says. Not in GCC High or DoD."
  - governs: "Spending limits for Copilot Credits that the app reports on"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost Management > Get Started > Activate the default spending policy for your organization > Set the monthly spending limit for this policy > Limit monthly spending"
      docs: "https://learn.microsoft.com/copilot/implement/usage-based-billing-copilot-credits-setup"
    api:
      kind: "graph"
      call: "PATCH /beta/copilot/costManagement/spendingPolicies/{id}"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update"
    note: "Not a control over the app. Global or Billing administrator. Beta API. The request body sets periodLimit and perUserLimit."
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
    note: "Value of at least 5. Does not apply to user-level insights that are not aggregated. Also applies to Advanced Analysis in Viva Insights."
confidence: "medium"
created: "2026-11-17"
updated: "2026-12-14"
roadmapModified: "2026-12-14T17:59:32"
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
  - date: "2026-12-09"
    note: "Correction after verification: removed the calculator change-log checklist item, added the Add-VivaModuleFeaturePolicy reference to sources, and aligned cloud mentions with the roadmap's Worldwide-only listing."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 106 statements confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 118 statements confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 115 statements confirmed"
  - date: "2026-12-14"
    note: "Roadmap status moved from Launched back to In development, with the target now January CY2027 and GCC added; re-checked controls and licensing, noted the GCC disagreement with Learn, and added the identification VFAM policy and partition defaults."
  - date: "2026-12-14"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 119 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 7 of 112 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 11
verification:
  status: "held"
  date: "2026-12-15"
  version: 11
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 112
  confirmed: 105
  unconfirmed: 0
  contradicted: 7
  attempts: 1
  hash: "dae8000d8ad87da86726ec1c601a110e"
---

## What's changing

Agent 365 Business Analytics is an app that brings AI spend, usage and value into one place, so leaders can see where AI investment goes, what value it delivers and where to invest next. The roadmap item describes exploring cost across services, models, agents and users, the business use cases AI supports, and forecasts of future spend.

Microsoft Learn documents it as a Frontier preview (Microsoft's early-access programme for AI features) and says its availability and capabilities might change over time. It is a dedicated app for business decision makers and general managers (GMs), with Overview, Use cases, Cost & forecast, Users & groups and a page for each AI service, covering licensed Microsoft 365 Copilot alongside usage-based services such as Copilot Cowork, agents and GitHub Copilot. In the preview documentation, leaders in the top three layers of the organisation, managers whose teams meet the minimum team size of 10 people, and global admins have access by default, and access or admin settings already configured in Copilot Analytics or Viva Insights apply to the app by default.

The Cost & forecast page covers usage-based billing; Microsoft Copilot user subscription licence costs are not included. It offers forecasts, what-if scenarios for a spend cap or model mix, and a reporting budget target. Creating the target does not configure a spending policy or enforce a spending limit, and a scenario changes only the forecast comparison. AI value is an estimate, documented for Cowork, and Microsoft says it does not represent realised cost savings.

The roadmap record now lists the item as In development, with a preview date of November CY2026 and a target of January CY2027, on the web, for Worldwide (Standard Multi-Tenant) and GCC, in both Preview and General Availability phases. The Learn pages carry the Frontier preview notice at the time of writing (December 2026), and Microsoft has not published what changes at general availability.

## Why it matters

This gives leaders a cost view by service, model, organisation and group, with estimated AI value beside it, and the preview documentation gives some of them access automatically. With the roadmap targeting January CY2027, decide now who may see named users, who may export, whether chief officers get company-wide cost insights, and which value assumptions feed the figures.

The app reports spend; it does not enforce it. Copilot Credits limits are set in spending policies in the Microsoft 365 admin center, and a forecast or budget target in the app limits nothing. Expect empty cost sections where spending policies or billing have not been set up.

## Risk assessment

**Data exposure**
- Default access goes to leaders in the top three layers (tenant-level access), managers whose teams meet the minimum team size of 10 people (insights for their own organisation, cost insights included) and global admins. Consumption insights are on by default for GMs; for business leaders, an admin must turn them on.
- The system-defined Chief Officer, Group Manager and Analyst access policies each pair the permission set of the same name with the Global partition, which includes the full eligible employee population. The **Identification** capability in a permission set decides whether users see named individuals or de-identified data, and **Export** whether they can export (row 1).
- The Users tab on Cost & forecast lists people who have an assigned usage limit, with their cost and limit, when the viewer's role permits.

**Security & identity**
- A user's effective access combines all their assignments, and one assignment never removes access another grants, so overlapping custom policies and security-group assignments widen access. Within a partition, a delegate never receives more access than the leader.
- Default access follows the manager hierarchy in Microsoft Entra ID data, which uploaded organisational data can replace. The **Manager hierarchy** tab on the Configurations page helps validate that data and troubleshoot a manager's access.

**Autonomy & actions**
- No change: the documented pages describe reporting and what-if analysis. Budget targets and scenarios do not change spending policies or user limits.

**Change & support**
- Usage-based data appears only when spending policies are set up and billing is turned on in the Microsoft 365 admin center, and the Spending limits section appears only when a user limit or spending policy applies. Expect "why is my page empty" questions.
- Calculator changes apply tenant-wide, including to dependent metrics and historical trends. Some privacy setting changes take until the next data refresh, which can take up to one week.
- AI value rests on administrator-configurable time and hourly-rate assumptions. Brief leaders before they quote it as savings.

## Cost and licensing

**Licence.** The Frontier preview requires a tenant with at least 50 assigned Copilot licences. An Agent 365 licence is not required to access the app but is required to view data on third-party agents (Introduction to Agent 365 Business Analytics). The Microsoft Agent 365 service description lists the Business Analytics capabilities for Microsoft services as core capabilities included with a Microsoft cloud subscription, and those for non-Microsoft services as premium capabilities; it says Agent 365 is available as a stand-alone subscription for eligible Microsoft 365 subscriptions and is included with Microsoft 365 E7. Licensing terms for general availability are not yet published.

**Meter.** The app reports usage-based spend, as monetary cost or Copilot Credits. Monthly limits are set in Copilot Credits spending policies in the Microsoft 365 admin center (row 3), not in the app. The default policy offers **Limit monthly spending** or **Don't limit monthly spending**, which lets it use credits against the organisation's billing method without restrictions, and each additional policy has its own independent limit that does not inherit the tenant-level limit (Set up usage-based billing for Copilot Credits). Microsoft 365 Copilot per-user licence cost is not part of the Cost & forecast figures.

**Indirect costs.** Admin time to review access policies and permission sets, and finance time to agree the value assumptions. See [Copilot Credits](/concepts/copilot-credits/) and [Spending policies](/concepts/spending-policies/).

## Scope

The roadmap lists Worldwide (Standard Multi-Tenant) and GCC, the web platform, and both Preview and General Availability phases. The Microsoft Agent 365 service description gives GCC availability as No for the Business Analytics Frontier public preview capabilities, so the roadmap and Learn differ on GCC at the time of writing (December 2026). The Viva feature access management page says its access controls are not available in GCC High or DoD.

Access, as the preview documentation states: leaders in the top three layers get tenant-level access, managers whose teams meet the minimum team size of 10 people get access, and global admins have access by default. Insights analysts, Insights admins and other leaders or GMs who are not detected automatically need a Global admin to assign access, and leaders can assign delegates. Existing Viva Insights role assignments and tenant settings such as minimum group size carry over. Global administrators, AI administrators and Viva Insights administrators manage access policies, permission sets and partitions.

## Governance guidance

### Before rollout
- Count the Copilot licences assigned in the tenant against the stated preview prerequisite of at least 50.
- Review the Chief Officer, Group Manager and Analyst permission sets for **Export** and **Identification**, and decide who should see named users (row 1).
- Confirm Copilot Credits spending policies exist and billing is turned on, or the usage-based pages will be empty (row 3).
- Confirm with Microsoft whether a Viva Insights web app policy also switches off Business Analytics before relying on it (row 2).

### At rollout
- Set the minimum group size at least as high as your privacy policy requires (row 5).
- Keep the Cowork **Value metrics** toggle off, its documented default, until finance agrees the time and hourly-rate assumptions (row 4).
- Tell leaders that forecasts are estimates and that a reporting budget target enforces no limit.

### After rollout
- Compare the Spending limits section with the spending policies in row 3, and change limits there, not in the app.
- Review custom access policies and security-group assignments in Access management, since overlapping assignments add up (row 1).

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which dashboards users can open, and whether they can export or view identifiable data in the app</strong><br><small>User</small><br><small class="controls__note">Global, AI or Viva Insights administrator. Preview documentation. Changes apply to every access policy that uses the permission set.</small></td><td data-label="Admin UI"><strong>Business Analytics (Agent 365)</strong><br>Manage › Access management › Permission sets › Manage › permission set › Export or Identification <a href="https://learn.microsoft.com/a365-business-analytics/manage/access" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the Viva Insights web app is on, for the tenant, groups or users</strong><br><small>Tenant</small><br><small class="controls__note">Select the Viva Insights web app feature. AI admin per the settings page; the Viva feature table lists Global admin. Applies to Business Analytics where applicable, Microsoft says. Not in GCC High or DoD.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › Create a policy › app › feature › Access setting <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId &quot;Viva Insights web app&quot; -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Spending limits for Copilot Credits that the app reports on</strong><br><small>Tenant</small><br><small class="controls__note">Not a control over the app. Global or Billing administrator. Beta API. The request body sets periodLimit and perUserLimit.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost Management › Get Started › Activate the default spending policy for your organization › Set the monthly spending limit for this policy › Limit monthly spending <a href="https://learn.microsoft.com/copilot/implement/usage-based-billing-copilot-credits-setup" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/copilot/costManagement/spendingPolicies/{id}</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether AI value metrics for Cowork are displayed</strong><br><small>Tenant</small><br><small class="controls__note">Off by default; applies across the tenant. Viva Insights admins can configure Cowork value metrics. Preview documentation.</small></td><td data-label="Admin UI"><strong>Business Analytics (Agent 365)</strong><br>Manage › Configurations › Metric calculators › Cowork assisted hours and value › Edit calculator › Value calculator › Value metrics <a href="https://learn.microsoft.com/a365-business-analytics/manage/configurations" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Minimum group size below which aggregated insights are hidden</strong><br><small>Tenant</small><br><small class="controls__note">Value of at least 5. Does not apply to user-level insights that are not aggregated. Also applies to Advanced Analysis in Viva Insights.</small></td><td data-label="Admin UI"><strong>Business Analytics (Agent 365)</strong><br>Manage › Configurations › Privacy › Minimum group size <a href="https://learn.microsoft.com/a365-business-analytics/manage/configurations" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Business Analytics does not enforce spend: Copilot Credits limits come from spending policies in the Microsoft 365 admin center, and the app's budget target is a reporting reference only. Row 3 is set by a Global administrator or Billing administrator.

Global administrators, AI administrators and Viva Insights administrators manage access policies, permission sets and partitions, and a change to a permission set applies to every access policy that uses it. System-defined policies cannot be renamed, deleted or given another permission set or partition; to change what their users can do, edit the underlying permission set. Viva Insights admins can configure Cowork value metrics; Copilot value metrics need both the Viva Insights admin and Chief officer roles, or Global admin.

Row 2 is the general Viva feature access control for the Viva Insights web app, which is on by default and, when turned off, disables the entire app. Microsoft's Business Analytics admin page points to Viva Feature Access Management for turning the app on or off, and the Viva pages say their settings also apply to Business Analytics where applicable, but the Viva feature table names no Business Analytics feature at the time of writing (December 2026). The same settings page documents a tenant-level auto-enablement control for the dashboard (FeatureId AutoCxoIdentification), enabled by default; Microsoft has not said whether it stops automatic access to Business Analytics.

Microsoft also governs identification with a dedicated VFAM policy that a Global Administrator or AI Administrator sets in the Microsoft 365 admin center or with Add-VivaModuleFeaturePolicy ([Identification in Copilot Analytics](https://learn.microsoft.com/viva/insights/identification-copilot-analytics)). That page lists Consumption Dashboard, Copilot Dashboard and Agent Dashboard features and gives no feature ID. Microsoft Learn documents no PowerShell or API for Business Analytics access policies, permission sets, calculators or privacy settings at the time of writing (December 2026).

## Open questions

- What changes at general availability, now that the roadmap targets January CY2027 while Learn still describes a Frontier preview? Watch the Learn introduction and Message center.
- Will the app reach GCC, which the roadmap lists but the Agent 365 service description marks as unavailable for the preview capabilities?
- Will the prerequisites (50 assigned Copilot licences; an Agent 365 licence for third-party agent data) change at general availability?
- Which Viva feature ID, if any, switches Business Analytics off or governs its identification, and does the dashboard auto-enablement control stop automatic access to it?
- Will Microsoft document automation (PowerShell or Graph) for Business Analytics access policies, calculators and privacy settings?

<!-- rationale
risk: Medium. In the preview, leaders and managers get AI cost and usage by service, model and group by default, with export and identification set by permission sets an admin has to review; the app itself enforces no spend.
cost: Medium. The preview needs at least 50 assigned Copilot licences, and viewing third-party agent data needs an Agent 365 licence; the cost it reports comes from Copilot Credits spending policies, which the app does not set.
impact: Medium. Executives, general managers, managers whose teams meet the minimum team size of 10 people, and global admins are the audience, not most users.
-->

<!-- verifier-findings (2026-12-15, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Data exposure; Governance guidance: Before rollout / admin-path: The system-defined policies and permission sets are named Chief Officer, Group Manager and Analyst. | Found: Three permission sets are created for you, one for each default access policy: Chief Officer, Manager, and Analyst. | Fix: Replace 'Group Manager' with 'Manager' when naming the permission set. Replace the policy names in Data exposure with 'Chief Officer access, Manager access and Analyst access'. Apply the permission-set name correction in the Before rollout checklist. | Source: https://learn.microsoft.com/a365-business-analytics/manage/access
- [contradicted, blocker] Risk assessment: Data exposure; Governance guidance: Before rollout / admin-path: The permission-set control for named rather than de-identified employees is labelled Identification. | Found: Identifiability | See identifiable employee information, such as names, where your privacy settings allow it. When it's off, people see de-identified data. | Fix: Replace the bold permission-set setting name 'Identification' with 'Identifiability' in Data exposure and the Before rollout checklist. Keep the qualification 'where privacy settings allow it' when describing named employee information. | Source: https://learn.microsoft.com/a365-business-analytics/manage/access
- [contradicted, blocker] Risk assessment: Data exposure; Governance guidance: Before rollout / admin-path: The permission-set export setting is labelled Export. | Found: User-level export and insights | Export user-level data, and see user-level insights on specific cards and in Interactive insights. When it's off, the export option is unavailable. | Fix: Replace the bold permission-set setting name 'Export' with 'User-level export and insights' in Data exposure and the Before rollout checklist; describe it as controlling user-level export and insights. | Source: https://learn.microsoft.com/a365-business-analytics/manage/access
- [contradicted, blocker] controls[0].governs; Governance controls: row 1 / applicability: Editing permission sets decides which dashboards users can open. | Found: Dashboards and reports | View dashboards and one-click reports. Always on. | Fix: Change controls[0].governs and its rendered row heading to 'Whether users can export user-level data and view identifiable employee information'. Remove 'Which dashboards users can open' from that row. | Source: https://learn.microsoft.com/a365-business-analytics/manage/access
- [contradicted, blocker] controls[0].ui; Governance controls: row 1 / admin-path: The route is Manage > Access management > Permission sets > Manage > permission set > Export or Identification. | Found: Under System-defined permission sets, next to Chief Officer, select Edit permission set. Turn on or off User-level export and insights, Identifiability, or the Report settings. | Fix: Replace controls[0].ui.path and the rendered route with 'Manage > Access management > Permission sets > Manage > System-defined permission sets > permission set > Edit permission set > User-level export and insights or Identifiability'. Keep Business Analytics as the surface and the existing access documentation URL. | Source: https://learn.microsoft.com/a365-business-analytics/manage/access
- [contradicted, blocker] Governance controls; Open questions / absence: Microsoft has not said whether AutoCxoIdentification stops automatic access to Business Analytics. | Found: Automatic identification is on by default and is controlled in VFAM by the Copilot Dashboard Auto Enablement control (feature ID AutoCxoIdentification). When it's off, you choose every chief officer yourself. People you already added manually keep their access. | Fix: Replace the absence sentence with: 'AutoCxoIdentification controls automatic chief officer identification in Business Analytics at tenant level. Turning it off stops automatic chief officer assignment; manually added people keep their access.' Remove the corresponding automatic-access question from Open questions. | Source: https://learn.microsoft.com/a365-business-analytics/manage/access
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Data exposure / default: Consumption insights are on by default for GMs. | Found: Consumption insights are on by default for GMs. | Fix: Retain the attribution to the introduction, but add: 'The updated access guide says an administrator must turn on Cost insights for managers using the Manager access policy.' Cite https://learn.microsoft.com/a365-business-analytics/manage/access#turn-on-cost-insights-for-managers-teams alongside it. | Source: https://learn.microsoft.com/a365-business-analytics/introduction
- [supported, minor] controls[1].note; Governance guidance: Before rollout; Governance controls; Open questions / applicability: The Viva pages say the web-app access setting applies to Business Analytics where applicable, leaving its applicability qualified. | Found: The settings described below also apply to Agent 365 Business Analytics (Frontier preview) where applicable. | Fix: Replace the qualified applicability note and the request to confirm whether this switches off Business Analytics with: 'The Viva Insights web app is the master switch for Business Analytics. If it is off for someone, no access policy, role or delegation can give them access.' The updated cited access guide states this explicitly; remove the corresponding open question about which feature switches the app off. | Source: https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard
- [supported, minor] Governance controls: identification paragraph / applicability: The identification page describes a dedicated VFAM policy for identified outputs. | Found: Access is governed by a dedicated Viva Feature Access Management (VFAM) policy, so administrators decide exactly who in the organization can identify users and view identified outputs. | Fix: Attribute this explicitly to the older identification page and add: 'The updated Business Analytics access guide says the earlier IdentifiableOutput VFAM control is replaced by the Identifiability permission-set setting.' Cite https://learn.microsoft.com/a365-business-analytics/manage/access#understand-controls-that-moved-to-permission-sets. | Source: https://learn.microsoft.com/viva/insights/identification-copilot-analytics
- [contradicted, minor] rationale: risk / default: Leaders and managers get AI cost and usage by service, model and group by default. | Found: Usage insights are on for chief officers by default. Company-wide cost (spend and billing measures for usage-based billing services) is turned on by an admin. | Fix: Replace the risk rationale with: 'Medium. Qualifying leaders and managers get app access and usage insights by default; the updated access guide requires an admin to turn on Cost insights. Admins should review user-level export and identifiability in permission sets; reporting budget targets enforce no spending limit.' | Source: https://learn.microsoft.com/a365-business-analytics/manage/access
-->
