---
title: "Viva Insights: Skills landscape Power BI report built on People Skills data"
slug: "microsoft-viva-viva-insights-skills-landscape-report-for-organizations"
roadmapId: 491022
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)","Microsoft Viva"]
summary: "Insights Analysts can run a Power BI report showing how skills, including AI-inferred ones, are spread across the organisation. It needs People Skills data shared with Viva Insights, which an admin enables."
status: "rolling-out"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "October CY2025"
previewDate: "June CY2025"
risk: "medium"
cost: "none"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Included: the People Skills overview lists the Skill landscape report with Microsoft Copilot, Viva Suite and Viva Insights licences, not Microsoft 365 E3/E5 alone. Measured users need a licence with the Viva Insights service plan."
audiences: ["m365-admin","compliance","service-owner"]
tags: ["viva-insights","people-skills","copilot-analytics","power-bi","viva-feature-access-management","privacy"]
sources:
  - title: "Microsoft 365 Roadmap 491022"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=491022"
    kind: "roadmap"
  - title: "Skills landscape report"
    url: "https://learn.microsoft.com/viva/insights/advanced/analyst/templates/skills-landscape"
    kind: "learn"
  - title: "Privacy, sharing, and access controls in People Skills"
    url: "https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls"
    kind: "learn"
  - title: "Overview of People Skills"
    url: "https://learn.microsoft.com/copilot/manage/people-skills-overview"
    kind: "learn"
  - title: "Set up People Skills"
    url: "https://learn.microsoft.com/copilot/manage/people-skills-setup"
    kind: "learn"
  - title: "Power BI report templates"
    url: "https://learn.microsoft.com/viva/insights/advanced/analyst/templates/introduction-to-templates"
    kind: "learn"
  - title: "Assign roles"
    url: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/assign-user-roles"
    kind: "learn"
  - title: "Export query data to Power BI"
    url: "https://learn.microsoft.com/viva/insights/advanced/analyst/power-bi-connector"
    kind: "learn"
  - title: "Technical privacy guide for organization insights and advanced analysis"
    url: "https://learn.microsoft.com/viva/insights/advanced/privacy/privacy"
    kind: "learn"
  - title: "Roles in Viva Insights"
    url: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/user-roles"
    kind: "learn"
  - title: "Microsoft Entra built-in roles"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/permissions-reference"
    kind: "learn"
  - title: "Manage your skills library in People Skills"
    url: "https://learn.microsoft.com/copilot/manage/people-skills-manage-skills-library"
    kind: "learn"
  - title: "Customize Viva Insights privacy settings"
    url: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/privacy-settings"
    kind: "learn"
  - title: "Partitions in Viva Insights"
    url: "https://learn.microsoft.com/viva/insights/advanced/admin/partitions"
    kind: "learn"
  - title: "Who can set up and run the Skills landscape report (Microsoft Graph)"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    kind: "learn"
videos: []
related: ["m365-copilot-people-skills-removal-and-deletion-admin-control","m365-copilot-people-skills-expanded-ai-inferencing-for-e3-e5-users","viva-feature-access-management","m365-copilot-workforce-insights-agent","microsoft-viva-ability-for-leaders-to-publish-power-bi-reports"]
controls:
  - governs: "Whether People Skills data, including unconfirmed AI-inferred skills, is shared with Viva Insights"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Data management > People Skills > Settings > People Skills in Viva Insights > Allow skills in Viva Insights"
      docs: "https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls"
    api: null
    note: "Microsoft 365 admin or knowledge admin. Historical data stays in Viva Insights after disabling."
  - governs: "Who can set up and run the Skills landscape report"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Viva Insights > Add-on Plan > Insights Analyst > Add users"
      docs: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/assign-user-roles"
    api:
      kind: "graph"
      call: "POST /v1.0/roleManagement/directory/roleAssignments"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    note: "Insights Analyst is a Microsoft Entra built-in role. The request body sets roleDefinitionId and principalId."
  - governs: "Whether AI infers skills for users, which supplies the report's AI-inferred skills"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Feature access management > People Skills > Add policy > Apps and services > Feature > Access setting"
      docs: "https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId PeopleSkills -FeatureId SkillsInferencing -Name HardDisable -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls"
    note: "Choose Skills AI Inferencing as the Feature. Scope to the tenant, groups or users; default is on with user opt-out."
  - governs: "Whether users' skills are shared with other Microsoft 365 experiences, including leader dashboards and analytics"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Feature access management > People Skills > Add policy > Apps and services > Feature > Access setting"
      docs: "https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId PeopleSkills -FeatureId SkillsProfileVisibility -Name SoftDisable -IsFeatureEnabled $true -IsUserControlEnabled $true -IsUserOptedInByDefault $false -Everyone"
      docs: "https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls"
    note: "Choose Skills Profile Visibility as the Feature. It cannot be hard disabled; users can always opt in."
  - governs: "Whether People Skills is on at all for chosen users, deleting their skills data when turned off"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Feature access management > People Skills > Add policy > Apps and services > Feature > Access setting"
      docs: "https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId PeopleSkills -FeatureId SkillsUserExperienceControl -Name MultipleGroups -IsFeatureEnabled $false -GroupIds <group>"
      docs: "https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls"
    note: "Choose People Skills user experiences as the Feature. Parent of the other People Skills controls; deleted data is not restored."
confidence: "high"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2025-11-06T00:00:20"
changes:
  - date: "2026-12-06"
    note: "New briefing: the Skills landscape report, the People Skills data-sharing switch it depends on, and the controls that shape its data."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 85 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 85
  confirmed: 80
  unconfirmed: 2
  contradicted: 3
  attempts: 1
  hash: "114db84c693ac4797ea762a9ef9f59a4"
---

## What's changing

Viva Insights adds a **Skills landscape** Power BI template that shows which skills people in the organisation have, how they are distributed across groups and where gaps may be. The data comes from People Skills, the Microsoft 365 service that builds skill profiles for users, and covers both skills people confirmed and skills AI inferred from their job titles and recent Microsoft 365 activity.

An Insights Analyst runs it from **Create analysis** in the Viva Insights analyst experience, choosing up to three months and up to 20 organisational attributes, then opens the result in Power BI Desktop. Report pages cover top skills, a skills deep dive by group and an AI-generated skills hierarchy that the Learn page marks as beta. Analysts can exclude AI-inferred skills or confirmed skills in **Report settings**. Skills imported from third-party systems are not included, and skill names are in English only.

The report has nothing to show until People Skills is set up and an administrator allows People Skills data in Viva Insights; the Learn page says a Microsoft 365 admin or knowledge admin needs to enable the connection in the Microsoft 365 admin center. Once sharing is on, it can take up to one week for skills data to become available in Viva Insights.

The roadmap item is **Rolling out**, with preview from June CY2025 and a general availability target of October CY2025. The People Skills licensing table already lists the report as GA.

## Why it matters

The report gives analysts an organisation-wide view of employee skills, and much of it rests on AI inference. When the connection is enabled, People Skills sends AI-inferred skills that a user has not confirmed to Viva Insights, and the data stays in Viva Insights after sharing is turned off. In regions with works councils or strict employee-monitoring rules, that is the decision to take before switching the connection on, not after a leader has seen the report.

If nobody acts, an analyst cannot produce the report until the connection is enabled. Tenants that ticked **Allow Skills in Viva Insights** during People Skills setup may already be sharing the data, so check the setting rather than assume it is off.

## Risk assessment

**Data exposure**
- Unconfirmed AI-inferred skills flow to Viva Insights when sharing is on and remain there after it is turned off; the **Allow skills in Viva Insights** setting governs the flow.
- Analysts see skills broken down by HR attributes such as organisation; the report's minimum group size hides groups under 10 people by default, but the Power BI connector does not enforce privacy rules on reports analysts build themselves.

**Security & identity**
- Access rests on the Insights Analyst role; analysts assigned to a partition see only the data in that partition.

**Autonomy & actions**
- No change: the report reads data and takes no action on its own.

**Change & support**
- Employees who chose not to share their skills drop out of the report, so counts can look low; expect analysts to ask admins about licences and data sharing.
- Turning off **People Skills user experiences** for a group permanently deletes those users' skills data, which is a heavy way to keep them out of this report.

## Cost and licensing

The People Skills overview lists "Copilot Analytics - Skill landscape report in Analyst Workbench" as available with Microsoft Copilot, Viva Suite and Viva Insights licences, and not with Microsoft 365 E3/E5 or Viva Learning alone. To be counted in the report, a user needs a licence with the **Viva Insights** service plan and valid People Skills data; the Skills landscape page names Microsoft Copilot and Viva Insights among the eligible licences. The analyst needs only the Insights Analyst role, according to the Power BI templates page.

The templates need Power BI Desktop (December 2022 or newer), which the templates page says needs no licence. Microsoft documents no meter for the report. Indirect costs are analyst time and the admin work of setting up People Skills and agreeing data sharing with HR and employee representatives.

## Scope

- **Who is measured:** users with a licence containing the Viva Insights service plan and People Skills data. People Skills is available in the Microsoft 365 commercial public cloud, excluding education.
- **Who runs it:** users assigned the Insights Analyst role.
- **Who enables it:** a Microsoft 365 admin or knowledge admin turns on sharing; a Global Administrator assigns the Insights Analyst role in the Microsoft 365 admin center, or a Privileged Role Administrator assigns it through Microsoft Entra Privileged Identity Management.
- **Partitions:** the Skills dataset is enabled by default only in the global partition; a Viva Insights admin adds it to other partitions by editing them.
- **Clouds and platforms:** the roadmap record lists Worldwide (Standard Multi-Tenant) and Web.
- **Prerequisites:** People Skills set up in the tenant, organisational data in Viva Insights with the required attributes, and Power BI Desktop.

## Governance guidance

### Before rollout
- Decide with HR, legal and any works council whether AI-inferred skills may be analysed in Viva Insights, before enabling **Allow skills in Viva Insights**.
- Check the current value of **Allow skills in Viva Insights** under People Skills settings, since it may have been ticked during People Skills setup.
- Set **Skills AI Inferencing** or **Skills Profile Visibility** policies in Feature access management for groups whose skills should not be inferred or shared.
- Limit the Insights Analyst role to people trained to handle employee data.

### At rollout
- Enable **Allow skills in Viva Insights** and allow up to one week before analysts run the query.
- Ask analysts to keep the report's minimum group size at or above your organisation's Viva Insights policy when loading it into Power BI.

### After rollout
- Review analyst query logs in Viva Insights against your data protection impact assessment.
- Agree with analysts who may receive the report if they publish it beyond Power BI Desktop.
- Revisit the Skills AI Inferencing policies before turning on inferencing for Microsoft 365 E3 and E5 users, which Microsoft says gives richer workforce analytics for leaders.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether People Skills data, including unconfirmed AI-inferred skills, is shared with Viva Insights</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft 365 admin or knowledge admin. Historical data stays in Viva Insights after disabling.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Data management › People Skills › Settings › People Skills in Viva Insights › Allow skills in Viva Insights <a href="https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can set up and run the Skills landscape report</strong><br><small>User</small><br><small class="controls__note">Insights Analyst is a Microsoft Entra built-in role. The request body sets roleDefinitionId and principalId.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Viva Insights › Add-on Plan › Insights Analyst › Add users <a href="https://learn.microsoft.com/viva/insights/advanced/setup-maint/assign-user-roles" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/roleManagement/directory/roleAssignments</code> <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether AI infers skills for users, which supplies the report's AI-inferred skills</strong><br><small>Group</small><br><small class="controls__note">Choose Skills AI Inferencing as the Feature. Scope to the tenant, groups or users; default is on with user opt-out.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Feature access management › People Skills › Add policy › Apps and services › Feature › Access setting <a href="https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId PeopleSkills -FeatureId SkillsInferencing -Name HardDisable -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users' skills are shared with other Microsoft 365 experiences, including leader dashboards and analytics</strong><br><small>Group</small><br><small class="controls__note">Choose Skills Profile Visibility as the Feature. It cannot be hard disabled; users can always opt in.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Feature access management › People Skills › Add policy › Apps and services › Feature › Access setting <a href="https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId PeopleSkills -FeatureId SkillsProfileVisibility -Name SoftDisable -IsFeatureEnabled $true -IsUserControlEnabled $true -IsUserOptedInByDefault $false -Everyone</code> <a href="https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether People Skills is on at all for chosen users, deleting their skills data when turned off</strong><br><small>Group</small><br><small class="controls__note">Choose People Skills user experiences as the Feature. Parent of the other People Skills controls; deleted data is not restored.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Feature access management › People Skills › Add policy › Apps and services › Feature › Access setting <a href="https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId PeopleSkills -FeatureId SkillsUserExperienceControl -Name MultipleGroups -IsFeatureEnabled $false -GroupIds &lt;group&gt;</code> <a href="https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The data-sharing switch and the Insights Analyst role decide whether the report can run at all. The Feature access management policies shape what data it holds: the **People Skills user experiences** control is the parent of the others, and turning it off deletes affected users' skills data permanently. When policies conflict, the most restrictive applies, and changes take up to 24 hours, with up to 72 hours to reach every experience. A policy naming specific users or groups can include up to 20. Microsoft Learn documents no PowerShell or Graph equivalent for **Allow skills in Viva Insights** at the time of writing (December 2026). The report's minimum group size is set by the analyst when loading the template, and Viva Insights' own minimum group size sits in [privacy settings](https://learn.microsoft.com/viva/insights/advanced/setup-maint/privacy-settings).

## Open questions

- What is the default for **Allow skills in Viva Insights** in tenants that set up People Skills before the option appeared? Watch the People Skills setup page.
- Will Microsoft publish a PowerShell or Graph setting for People Skills data sharing with Viva Insights? Watch the People Skills controls page.
- When will the AI-generated skills hierarchy page leave beta, and will its behaviour change?
- Will imported third-party skills be added to the report? Watch the Skills landscape page.

<!-- rationale
risk: Medium. The report aggregates AI-inferred skills that employees have not confirmed, by HR attribute, so it raises works council and privacy questions; existing People Skills and Viva Insights controls cover it.
cost: None. Microsoft's People Skills licensing table lists the Skill landscape report as available with Microsoft Copilot, Viva Suite and Viva Insights licences, and Power BI Desktop is a free download.
impact: Low. Only people with the Insights Analyst role can run the report; employees see no new screen, though their skills data feeds it.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The report takes no action on its own. | Found: Searched: Skills landscape report read only automatic actions employees new screen. Opened skills-landscape and people-skills-overview; they describe analysis and optional monthly auto-refresh, not a categorical guarantee of no autonomous action. | Fix: Replace 'No change: the report reads data and takes no action on its own' with 'The report provides skills distribution insights for analyst review', as documented at https://learn.microsoft.com/viva/insights/advanced/analyst/templates/skills-landscape.
- [contradicted, blocker] Governance controls: policy precedence / applicability: When policies conflict, the most restrictive applies, without a scope-precedence qualification. | Found: Access level precedence Policies are evaluated in this order: 1. Specific people or group policies 2. Tenant-wide (organization-wide) policies Example: This means that if a user is included in both a group-level and an organization-wide policy, the group-level policy takes priority. | Fix: Replace 'When policies conflict, the most restrictive applies' with 'User and group policies take priority over tenant-wide policies; within the same scope level, the most restrictive enablement policy applies', as documented at https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls and https://learn.microsoft.com/viva/feature-access-management. | Source: https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [unsupported, minor] rationale: impact / behaviour: Employees see no new screen from this change. | Found: Searched: Skills landscape report read only automatic actions employees new screen. Opened skills-landscape and people-skills-overview; they describe analyst report access and employee People Skills experiences, not a guarantee that employees see no new screen. | Fix: Remove 'employees see no new screen, though their skills data feeds it' from the impact rationale. Retain the verified statement that only Insights Analysts can run the report.
- [contradicted, minor] Governance guidance: At rollout; Governance controls table / consistency: The checklist directs analysts to configure minimum group size, but the controls table has no row for it. | Found: Ask analysts to keep the report's minimum group size at or above your organisation's Viva Insights policy when loading it into Power BI. The table lists sharing, analyst role, inferencing, visibility and People Skills user experiences only. | Fix: The minimum-group-size checklist step has no controls row. Remove that checklist bullet; retain the already documented minimum-group-size explanation in Governance controls.
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The checklist directs readers to review analyst query logs, but the controls table has no row for query-log review. | Found: Review analyst query logs in Viva Insights against your data protection impact assessment. The table lists sharing, analyst role, inferencing, visibility and People Skills user experiences only. | Fix: The analyst-query-log review step has no controls row. Remove that checklist bullet rather than adding an unverified navigation path or automation.
-->
