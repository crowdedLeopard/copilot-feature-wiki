---
title: "Viva Insights: leaders and analysts customise and save Power BI reports in the web app"
slug: "microsoft-viva-create-and-customize-pbi-reports"
roadmapId: 566317
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Chief Officers, Group Managers, their delegates and Insights Analysts can edit the period, filters, attributes and visuals of supported Viva Insights reports and save their own copies. On by default; admins can turn it off per user or group."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "September CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Comes with the Viva Insights web app's manager, leader and advanced analysis features, which Microsoft provides through Viva Insights licensing or Microsoft Copilot plans. Nothing specific to report customisation is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["viva-insights","power-bi","copilot-analytics","viva-feature-access-management","reporting-roles","delegation","privacy"]
sources:
  - title: "Microsoft 365 Roadmap 566317"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=566317"
    kind: "roadmap"
  - title: "How to use the Reports page and create customized reports"
    url: "https://learn.microsoft.com/viva/insights/advanced/analyst/reports-page"
    kind: "learn"
  - title: "Access insights easily with ready-to-use Copilot Analytics reports"
    url: "https://learn.microsoft.com/viva/insights/org-team-insights/copilot-analytics-reports"
    kind: "learn"
  - title: "Environment requirements for Viva Insights"
    url: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/environment-requirements"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Control access to features in Microsoft 365 using PowerShell"
    url: "https://learn.microsoft.com/viva/manage-access-policies"
    kind: "learn"
  - title: "Control who can access features in Microsoft Viva using the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/viva/control-access-admin-center"
    kind: "learn"
  - title: "Assign roles"
    url: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/assign-user-roles"
    kind: "learn"
  - title: "How to use Microsoft Entra security groups for Viva Insights role management"
    url: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/entra-groups-roles"
    kind: "learn"
  - title: "Audit log activities"
    url: "https://learn.microsoft.com/purview/audit-log-activities"
    kind: "learn"
  - title: "Who holds the Insights Analyst role, which customises and shares reports within assigned partitions (Microsoft Graph)"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    kind: "learn"
videos: []
related: ["viva-feature-access-management","microsoft-viva-ability-for-leaders-to-publish-power-bi-reports","microsoft-viva-unlocking-deeper-copilot-insights-with-enhanced-power-bi-filtering","microsoft-viva-access-management-for-copilot-analytics","microsoft-viva-copilot-analytics-copilot-adoption-pbi-version-update-including-power-user"]
controls:
  - governs: "Whether eligible users can customise and save Viva Insights reports (Report Customization policy)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Manage feature access > Create a policy > app > feature > Access setting"
      docs: "https://learn.microsoft.com/viva/control-access-admin-center"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId <featureID> -Name <policy name> -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/viva/manage-access-policies"
    note: "Can target the tenant, groups or users. Learn does not list Report Customization in the feature table (December 2026); get its featureID with Get-VivaModuleFeature -ModuleId VivaInsights."
  - governs: "Who holds the Insights Analyst role, which customises and shares reports within assigned partitions"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Viva Insights > Add-on Plan > Insights Analyst > Add users"
      docs: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/assign-user-roles"
    api:
      kind: "graph"
      call: "POST /v1.0/roleManagement/directory/roleAssignments"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    note: "Admin-centre steps are performed by the Microsoft 365 Global Administrator. The request body sets roleDefinitionId to the Insights Analyst role definition."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-10-26T23:15:50"
changes:
  - date: "2026-12-07"
    note: "New briefing: report customisation in the Viva Insights web app, on by default, with its Viva Feature Access Management policy and the roles that can use it."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 65 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-07"
    note: "Corrected the admin role: Microsoft's Viva Feature Access Management guidance says the Global admin controls all Viva Insights features; only a feature-specific delegated role is unpublished. Noted the Copilot Analytics reports overview on customisation."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 75 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 76 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 82 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 82
  confirmed: 82
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "51cdefa2d584d8bd884dbd3fb0b6f2f7"
---

## What's changing

Leaders and analysts can now customise supported Power BI reports inside the Viva Insights web app and save their own versions. On the **Reports** page, a user with an eligible role picks a supported report, such as the Copilot adoption or Copilot Studio agents report, selects **Create**, **Customize**, **Copy** or **Add**, then changes the reporting period, filters, organisational attributes, visuals and layout and saves the result under a new name. The Reports page lists these as supported, while Microsoft's [Copilot Analytics reports overview](https://learn.microsoft.com/viva/insights/org-team-insights/copilot-analytics-reports) still says its out-of-the-box reports cannot be customised with unique filters or attributes. Some supported reports allow a reporting period of up to 13 months.

Editing happens in an embedded Power BI editor, which Microsoft describes as not the full Power BI Desktop authoring environment: users work only with the fields, metrics, visual types and formatting the report offers. Saving a customised version does not change the Microsoft-provided source report. Customised reports saved by Chief Officers and Group Managers are private to the owner and their authorised delegates; analysts can keep reports private or share them within their assigned partitions.

Microsoft's Reports page article says no administrative action is required for rollout and that the "Report Customization" control is enabled by default. The roadmap item lists the change as Launched, with a target of September CY2026, General Availability as the release phase, the worldwide cloud and the web platform.

## Why it matters

This changes who authors reports more than who sees data. Microsoft states that creating or customising a report does not expand access to its data, and that filters narrow a population but don't grant access to people outside a user's role, delegation or analyst partition. What does change is that leaders, and delegates acting for them, can build and keep their own cuts of Copilot and collaboration data without going through an analyst.

Because the capability is on by default, eligible leaders see the customise options without anyone in the tenant choosing it. Expect questions about saved reports that show blank or suppressed results for small groups, and decide early whether any users or groups should have customisation turned off through Viva Feature Access Management, since Microsoft has not said what happens to reports already saved when it is later turned off.

## Risk assessment

**Data exposure**
- Filters on organisational attributes can narrow a report to small groups. Microsoft's page says results can be blank or suppressed when a filter produces a group below the applicable privacy threshold, and that filters can't expand the user's authorised data scope.
- The Reports page also lists **Download Power BI** and **Download CSV** actions; which ones a user sees depends on report type, ownership, role, feature policy and data permissions. Check what your leaders can download before they start saving reports.

**Security & identity**
- Access follows the existing Viva Insights roles. A delegate works within the scope of the Chief Officer or Group Manager who granted delegation, and Microsoft states that delegation doesn't create an independent entitlement.

**Autonomy & actions**
- No change: the feature edits and saves report views at a user's request and takes no action on its own.

**Change & support**
- Leaders can now build reports that look authoritative but rest on narrow or misleading filters; Microsoft's own steps ask users to confirm that filter selections don't make the report misleading.
- Microsoft has not published what happens to previously saved reports when customisation is disabled, so settle any switch-off before leaders build up saved reports.

## Cost and licensing

**Licence.** The Reports page article names no licence for customisation. Microsoft's environment requirements page for Viva Insights says that with the applicable Viva Insights licensing a company can get manager and leader insights in the web app, with advanced analysis features as an add-on, and that Microsoft Copilot plans include manager, leader and advanced analysis for employees with an assigned Copilot licence. The same page says at least 50 assigned Viva Insights licences are required to access advanced analysis and the Microsoft Copilot Dashboard, a threshold that can be reached with a combination of Copilot and Viva Insights licences.

**Meter.** Microsoft documents no meter or separate charge for report customisation at the time of writing (December 2026). For Viva Insights pricing, the requirements page directs customers to their Microsoft account team.

**Indirect costs.** Admin time to decide on a feature access policy, and analyst time supporting leaders who build their own reports.

**Not yet published.** Any licence condition specific to report customisation.

## Scope

- **Who can customise:** Chief Officers (tenant-level scope authorised for the role), Group Managers (their permitted team or reporting hierarchy), delegates of either, and Viva Insights Analysts (their assigned partitions), subject to feature access policies.
- **Which reports:** supported reports only, such as the Copilot adoption and Copilot Studio agents reports.
- **Roles behind it:** the Microsoft 365 Global Administrator assigns the Insights Analyst role in the Microsoft 365 admin center. Manager isn't a role that can be assigned; an Insights Administrator enables managers through Manager settings in the Viva Insights web app. Viva Insights keeps Chief Officer, Group Manager and delegate assignments in service-managed Microsoft Entra security groups whose names begin with VivaInsights_.
- **Clouds and platforms:** the roadmap item lists Worldwide (Standard Multi-Tenant) and Web.
- **Status:** Launched, target September CY2026.

## Governance guidance

### Before rollout
- Decide whether report customisation should stay on for everyone, and if not, create a Viva Feature Access Management policy for Report Customization that turns it off for the users or groups concerned.
- Run Get-VivaModuleFeature -ModuleId VivaInsights to find the feature ID for Report Customization before scripting a policy, since Microsoft Learn does not publish it.
- Review who holds the Insights Analyst role, since analysts can share customised reports within their partitions.
### At rollout
- Tell leaders and their delegates that customised reports they save are private to them, and that blank or suppressed results can mean a filtered group fell below the privacy threshold.
- Brief analysts that the embedded editor is not Power BI Desktop and that a customised copy never changes its source report.
### After rollout
- Allow up to 24 hours, the general propagation time Microsoft gives for feature access policies, before checking that a new policy applies.
- Watch Message center and the Reports page article for the confirmed policy name, any feature-specific delegated admin role and treatment of saved reports when customisation is turned off.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether eligible users can customise and save Viva Insights reports (Report Customization policy)</strong><br><small>Tenant</small><br><small class="controls__note">Can target the tenant, groups or users. Learn does not list Report Customization in the feature table (December 2026); get its featureID with Get-VivaModuleFeature -ModuleId VivaInsights.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › Create a policy › app › feature › Access setting <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId &lt;featureID&gt; -Name &lt;policy name&gt; -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/manage-access-policies" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who holds the Insights Analyst role, which customises and shares reports within assigned partitions</strong><br><small>User</small><br><small class="controls__note">Admin-centre steps are performed by the Microsoft 365 Global Administrator. The request body sets roleDefinitionId to the Insights Analyst role definition.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Viva Insights › Add-on Plan › Insights Analyst › Add users <a href="https://learn.microsoft.com/viva/insights/advanced/setup-maint/assign-user-roles" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/roleManagement/directory/roleAssignments</code> <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- The Report Customization policy decides only whether an otherwise eligible user gets customisation. Microsoft states that it doesn't replace Viva Insights role assignment, delegation, analyst partitions, report permissions or privacy settings, so turning it off does not remove anyone's access to the reports themselves.
- Viva Feature Access Management applies user or group policies before the tenant policy, and the tenant policy before the default; within one level the most restrictive policy wins. Each feature takes up to 10 user or group policies of up to 20 users or groups each, plus one policy for everyone. See [Viva Feature Access Management](/concepts/viva-feature-access-management/).
- The feature table on Microsoft Learn's Viva Feature Access Management page does not list Report Customization at the time of writing (December 2026), so Microsoft has not published its feature ID there. Microsoft's general Viva Feature Access Management guidance says the Global admin controls all Viva Insights features; the feature table does not list Report Customization or a feature-specific delegated admin role. The Reports page article itself says to confirm the policy name, precedence, propagation time and required admin role.

## Open questions

- What feature ID does Get-VivaModuleFeature return for Report Customization, and is there a feature-specific delegated admin role that can create its policy? Watch the feature table on the Viva Feature Access Management page.
- What happens to customised reports a leader has already saved if customisation is later turned off for them?
- Will customising or saving a report be recorded in the unified audit log? The Viva Insights activities Microsoft Purview lists at the time of writing (December 2026) include none named for report customisation.
- Which Microsoft-provided reports support customisation for Chief Officers and Group Managers, beyond the Copilot adoption and Copilot Studio agents reports the article names?

<!-- rationale
risk: Low. Microsoft states that customising a report does not expand access to its data: roles, partitions and privacy thresholds still apply. It is on by default, so leaders get a new authoring tool without anyone choosing it.
cost: Low. Customisation sits inside the Viva Insights web app, which leaders and analysts reach through Viva Insights or Microsoft Copilot licensing; Microsoft documents no separate charge for it, so the cost is admin time and communication.
impact: Medium. Leaders, their delegates and Insights Analysts notice new Customize options on the Reports page; other employees see no change.
-->

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Cost and licensing: Licence / licensing: The environment requirements page says at least 50 assigned Viva Insights licences are required for advanced analysis and the Microsoft Copilot Dashboard. | Found: At least 50 assigned Viva Insights licenses are required to access advanced analysis and the Microsoft Copilot Dashboard. This minimum threshold can be achieved through a combination of licenses. | Fix: After the threshold and combination-of-licences sentences, add: "Microsoft's service description gives a different requirement for the Microsoft Copilot Dashboard and Advanced Copilot Reporting: 'Microsoft 365 Copilot or 10 Insights licenses'; confirm the applicable entitlement with your Microsoft account team." Cite https://learn.microsoft.com/office365/servicedescriptions/microsoft-viva-service-description#feature-availability, whose footnote 15 states that requirement. | Source: https://learn.microsoft.com/viva/insights/advanced/setup-maint/environment-requirements
-->
