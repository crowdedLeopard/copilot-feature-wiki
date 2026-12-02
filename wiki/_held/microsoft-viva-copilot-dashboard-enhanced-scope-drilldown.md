---
title: "Copilot Dashboard: drill down into Copilot adoption by indirect groups"
slug: "microsoft-viva-copilot-dashboard-enhanced-scope-drilldown"
roadmapId: 495463
topic: "m365-copilot"
products: ["Microsoft Viva","Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans to let leaders and managers break Copilot Dashboard data down by the groups below their direct reports. Check the manager hierarchy, dashboard access and minimum group size before it lands."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "March CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Learn says the Copilot Dashboard is available with a Microsoft 365 or Office 365 business or enterprise subscription and an active Exchange Online account; the group-level view for managers needs 50 or more Copilot or Viva Insights licences. Nothing specific to this drilldown is published."
audiences: ["m365-admin","service-owner","change-adoption","compliance"]
tags: ["viva-insights","copilot-analytics","m365-copilot","organizational-data-service","privacy","copilot-control-system"]
sources:
  - title: "Microsoft 365 Roadmap item 495463"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=495463"
    kind: "roadmap"
  - title: "Connect to the Microsoft Copilot Dashboard for Microsoft 365 customers"
    url: "https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard"
    kind: "learn"
  - title: "Manage settings for the Microsoft Copilot Dashboard, Agent Dashboard, Consumption Dashboard, and Viva Insights web app"
    url: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    kind: "learn"
  - title: "Configure manager settings"
    url: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/manager-settings"
    kind: "learn"
  - title: "Delegate access to the Copilot Dashboard, Agent Dashboard, and Copilot insights"
    url: "https://learn.microsoft.com/viva/insights/org-team-insights/delegate-access"
    kind: "learn"
  - title: "Add-VivaModuleFeaturePolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy?view=exchange-ps"
    kind: "learn"
videos: []
related: ["microsoft-viva-access-management-for-copilot-analytics","viva-feature-access-management","organizational-data-service","microsoft-viva-copilot-dashboard-broader-access-to-m365-copilot-chat-insights"]
controls:
  - governs: "Who can open the Viva Insights web app, and with it the Copilot Dashboard"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Viva > Viva Insights > Set up and management > Microsoft Copilot Dashboard > Manage access settings for Microsoft Copilot Dashboard > Users > Add"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId \"Viva Insights web app\" -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    note: "AI Administrator. The admin centre path adds users (or groups); the cmdlet turns the whole web app off for the tenant, groups or users."
  - governs: "Whether senior leaders are given dashboard access automatically"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId AutoCxoIdentification -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    note: "AI Administrator. Enabled by default; tenant-level policies only. The settings page documents this control through PowerShell."
  - governs: "Whether managers get team-scoped Copilot insights in the dashboard"
    scope: "group"
    ui:
      surface: "Viva Insights Admin portal"
      path: "Settings > Manager Settings > Grant managers scoped access to Copilot insights"
      docs: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/manager-settings"
    api: null
    note: "Viva Insights Administrator or AI admin. The same page sets Minimum team size and chooses all managers, an Entra ID group or a .csv list."
  - governs: "Minimum group size below which group metrics are hidden"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Viva > Microsoft Viva Insights > Copilot Dashboard in Microsoft 365 > Manage minimum group size"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    api: null
    note: "AI Administrator or Viva Insights Administrator. Default 10, at least five. This path is for tenants without a Viva Insights licence."
  - governs: "Separate switch for the indirect-group drilldown"
    scope: "tenant"
    ui: null
    api: null
confidence: "medium"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2025-09-30T23:15:08"
changes:
  - date: "2026-12-02"
    note: "New briefing: planned indirect-group drilldown in the Copilot Dashboard, with the access, manager and minimum group size controls that govern it."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 71 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-02"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 71
  confirmed: 69
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "b06a818a044849525f2f3b9517637c31"
---

## What's changing

Microsoft plans to let leaders and managers drill down into Copilot Dashboard data by indirect groups, that is, the teams that sit below their direct reports in the reporting hierarchy. The roadmap item describes this as "a new layer of visibility into Copilot adoption and impact". The Copilot Dashboard is the Copilot adoption and impact report in the Viva Insights web app.

Microsoft Learn already describes a **Scope** filter of this shape. The [Copilot Dashboard page](https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard#adoption) says that "Your group" covers everyone who reports to the viewer directly or indirectly, and that when you select the groups listed within "Your group", the metrics include everyone who reports directly or indirectly to a person who reports to you. Groups listed within "Your company" cover everyone who reports directly or indirectly to a senior leader. Microsoft has not said whether this text already describes the roadmap item or what the item adds to it.

The groups come from the manager hierarchy. By default that is the Microsoft Entra ID attribute "ManagerID"; an Insights admin or Global admin can replace it by uploading organisational data. Microsoft has not stated whether the drilldown appears automatically for everyone who can open the dashboard.

The roadmap lists the item as In development for General Availability, on the web, for Worldwide (Standard Multi-Tenant), with a target of March CY2026. That target has passed and the status still reads In development; the record was last modified on 30 September 2025.

## Why it matters

A drilldown by indirect groups is only as good as the reporting lines behind it. If Entra ID manager data is incomplete or out of date, leaders will see people under the wrong sub-groups, or not see sub-groups at all; the dashboard FAQ already attributes missing senior leaders in the **Scope** dropdown to unreliable Entra data. Smaller sub-groups also sit closer to individuals, so the minimum group size becomes the setting that decides how fine the view can get.

Microsoft has not stated what happens on arrival. No source says that who can open the dashboard changes: that is still decided by the access settings, manager settings and delegation described below. Treat this as a prompt to check those settings and the manager hierarchy now, rather than as a change that needs a switch flipped.

## Risk assessment

**Data exposure**
- Indirect groups slice a manager's reporting line into smaller groups. Learn says metrics are not shown for groups smaller than the minimum group size, which defaults to 10 employees and must be at least five; raising it is the control (Minimum group size row).
- Learn says managers can only access the "Your group" view, while senior leaders see both "Your company" and "Your group" data, so the drilldown stays inside the scope each viewer already has.

**Security & identity**
- Group membership follows the Entra ID "ManagerID" attribute by default. Uploading an organisational data file permanently changes the dashboard's source to that file, and Learn says such files must be uploaded regularly to stay current; a stale file puts people under the wrong leader.
- Leaders can delegate their access. A delegate given "Your group" sees insights about people who report directly or indirectly to the person who delegated ([delegate access](https://learn.microsoft.com/viva/insights/org-team-insights/delegate-access)). Microsoft has not said whether delegates get the new drilldown.

**Autonomy & actions**
- No change: the roadmap describes a reporting view, and nothing in it acts on data.

**Change & support**
- Expect managers to ask why a sub-group shows no metrics (below the minimum group size) or is missing (manager data). The service desk needs the answer before managers start comparing teams.

## Cost and licensing

- **Licence.** The [Copilot Dashboard page](https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard) says the dashboard is available to any customer with a Microsoft 365 or Office 365 subscription for business or enterprise and an active Exchange Online account, and that users don't need a paid Viva Insights licence or a Microsoft Copilot licence.
- **Tier.** The same page's licence table lists "Group-level view for managers and delegation capability" as included for tenants with 50 or more Copilot licences or at least 50 Viva Insights licences, and not included for tenants with 1 to 49 Copilot licences. Data processing needs a minimum of 50 assigned Viva Insights licences or 1 assigned Copilot licence.
- **Indirect costs.** Admin time to keep manager data accurate in Entra ID or through regular organisational data uploads, and to brief managers.
- **Not yet published.** Which licence tier the indirect-group drilldown itself needs.

## Scope

- **Who sees the dashboard.** Senior leaders identified from Entra ID data (in tenants with at least 2,500 Entra ID users where most users share one reporting line), enabled managers, users with delegate access, Viva Insights Analysts with global partition access, and users an admin adds.
- **Managers.** Only managers whose team size meets the **Minimum team size** (at least five, counting direct and indirect reports and the manager) can be granted scoped access.
- **Roles.** AI Administrator manages access to the Viva Insights web app; Viva Insights Administrator or AI admin configures manager settings; AI Administrator and Viva Insights Administrator set the minimum group size. Learn says all settings can also be managed by Microsoft 365 Global Administrators.
- **Clouds and platforms.** The roadmap lists Worldwide (Standard Multi-Tenant) and Web.
- **Prerequisite.** An accurate manager hierarchy, from Entra ID or an uploaded organisational data file.

## Governance guidance

### Before rollout
- Compare the groups listed under **Scope** in the dashboard with your organisation chart for one or two leaders, and correct Entra ID "ManagerID" values or the uploaded organisational data where they differ.
- Review who can open the Viva Insights web app under Manage access settings for Microsoft Copilot Dashboard, and remove anyone who should not see Copilot adoption data.
- Decide whether to keep automatic access for senior leaders, which the AI Administrator can turn off for the tenant with Add-VivaModuleFeaturePolicy.
- Confirm which managers have **Grant managers scoped access to Copilot insights** and what **Minimum team size** applies.

### At rollout
- Set the minimum group size high enough for the smallest sub-groups you are prepared to show, given that it must be at least five.
- Tell enabled managers and delegates that sub-groups below the minimum group size show no metrics, and where to report a wrong reporting line.

### After rollout
- Re-upload organisational data on a fixed schedule if the dashboard uses an uploaded file, since Learn says the file is then the permanent source.
- Check the Copilot Dashboard Learn page and Message center for a description of the drilldown and any setting that controls it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can open the Viva Insights web app, and with it the Copilot Dashboard</strong><br><small>User</small><br><small class="controls__note">AI Administrator. The admin centre path adds users (or groups); the cmdlet turns the whole web app off for the tenant, groups or users.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Viva › Viva Insights › Set up and management › Microsoft Copilot Dashboard › Manage access settings for Microsoft Copilot Dashboard › Users › Add <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId &quot;Viva Insights web app&quot; -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether senior leaders are given dashboard access automatically</strong><br><small>Tenant</small><br><small class="controls__note">AI Administrator. Enabled by default; tenant-level policies only. The settings page documents this control through PowerShell.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId AutoCxoIdentification -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether managers get team-scoped Copilot insights in the dashboard</strong><br><small>Group</small><br><small class="controls__note">Viva Insights Administrator or AI admin. The same page sets Minimum team size and chooses all managers, an Entra ID group or a .csv list.</small></td><td data-label="Admin UI"><strong>Viva Insights Admin portal</strong><br>Settings › Manager Settings › Grant managers scoped access to Copilot insights <a href="https://learn.microsoft.com/viva/insights/advanced/setup-maint/manager-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Minimum group size below which group metrics are hidden</strong><br><small>Tenant</small><br><small class="controls__note">AI Administrator or Viva Insights Administrator. Default 10, at least five. This path is for tenants without a Viva Insights licence.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Viva › Microsoft Viva Insights › Copilot Dashboard in Microsoft 365 › Manage minimum group size <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Separate switch for the indirect-group drilldown</strong><br><small>Tenant</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- Microsoft Learn documents no separate setting for the indirect-group drilldown at the time of writing (December 2026); the controls above govern the whole dashboard or its group views.
- Learn says the previous Copilot Dashboard access control in the Microsoft 365 admin center and in PowerShell is no longer available, and that earlier removals made with it now apply to the entire Viva Insights web app. Turning the web app off disables the Copilot Dashboard, Copilot Analytics reports and advanced analysis together.
- Access changes take effect in 24 hours, manager settings after one hour, and minimum group size changes in 24 hours.
- The minimum group size path shown applies to tenants without a Viva Insights licence; Viva Insights-licensed tenants set it in the [Viva Insights privacy settings](https://learn.microsoft.com/viva/insights/advanced/setup-maint/privacy-settings).
- Automatic access for senior leaders supports tenant-level policies only; Learn says user- and group-level policies for it will not take effect.

## Open questions

- Does the Learn description of groups listed within "Your group" already cover this roadmap item, or will the drilldown go further down the hierarchy? Watch the Copilot Dashboard Learn page.
- Does the indirect-group drilldown appear automatically for everyone who can open the dashboard, or only for some licence tiers? Watch Message center for a post on this item.
- Do delegates with "Your group" or "Combined access" scope get the same drilldown as the person who delegated?
- With the March CY2026 target passed and the status still In development, when does Microsoft now expect to ship it? Watch the roadmap item.

<!-- rationale
risk: Low. The drilldown is an aggregated view inside the dashboard, and Microsoft Learn says metrics are not shown for groups smaller than the minimum group size, which defaults to 10 employees.
cost: Low. Learn says dashboard users need no paid Viva Insights or Copilot licence; the cost is admin time keeping the manager hierarchy accurate. Licensing specific to this drilldown is not yet published.
impact: Medium. Leaders, enabled managers and their delegates who use the Copilot Dashboard notice it; other employees see no change.
-->

<!-- verifier-findings (2026-12-02, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].ui / absence: Microsoft has not documented an admin UI for automatic dashboard enablement. | Found: Name the policy and select the app and feature for which you'd like to set the policy. Select the Access setting option and choose On or Off to enable or disable the feature. | Fix: Replace controls[1].ui null with surface 'Microsoft 365 admin center', path 'Settings > Viva > Settings > Manage feature access > Create a policy > Viva Insights > Copilot Dashboard Auto Enablement > Access setting', docs 'https://learn.microsoft.com/viva/control-access-admin-center'. Keep the tenant-only note and specify Apply access settings to: Everyone. The overview https://learn.microsoft.com/viva/feature-access-management lists Copilot Dashboard Auto Enablement among managed features and says policies can be created in the admin center or PowerShell; add both URLs to sources. | Source: https://learn.microsoft.com/viva/control-access-admin-center
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].note; Scope: Roles; controls[1].note; Governance guidance / role: AI Administrators manage web app access and automatic dashboard enablement. | Found: This feature access control allows AI Administrators to enable or disable the auto-enablement feature for the Viva Insights web app in their tenant. | Fix: Keep the AI Administrator role supported by the settings page, but add: 'The feature-access overview lists Global admin for Viva Insights web app and Copilot Dashboard Auto Enablement, whereas the dashboard settings page names AI Administrator.' Cite https://learn.microsoft.com/viva/feature-access-management. | Source: https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard
- [contradicted, minor] Governance guidance: Before rollout; After rollout / consistency: The checklist tells administrators to correct hierarchy data and re-upload organizational data, but the controls table has no organizational-data maintenance row. | Found: correct Entra ID "ManagerID" values or the uploaded organisational data where they differ; Re-upload organisational data on a fixed schedule; controls: web app access, automatic access, manager access, minimum group size, drilldown switch. | Fix: In Before rollout, end the first bullet after 'one or two leaders', removing the instruction to correct hierarchy data. Remove the After rollout bullet beginning 'Re-upload organisational data on a fixed schedule'. This resolves the checklist/table mismatch without adding unverified control rows.
-->
