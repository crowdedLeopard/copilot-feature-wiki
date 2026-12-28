---
title: "Viva Insights: analysts customise embedded Power BI reports and publish them to the organisation"
slug: "microsoft-viva-customize-visuals-and-pages-in-embedded-powerbi-reports"
roadmapId: 494688
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Insights Analysts can edit out-of-the-box Viva Insights Power BI reports (visuals, text, pages, filters), save copies and publish them across the organisation. On by default; admins can limit customisation and publishing with feature access policies."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "July CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Part of Viva Insights advanced analysis: an add-on to Viva Insights licensing, and included in Microsoft Copilot plans for employees with an assigned Copilot licence. At least 50 assigned Viva Insights licences are needed. Nothing specific to report customisation is published."
audiences: ["m365-admin","service-owner","compliance"]
tags: ["viva-insights","power-bi","viva-feature-access-management","reporting-roles","copilot-analytics","privacy"]
sources:
  - title: "Microsoft 365 Roadmap 494688"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=494688"
    kind: "roadmap"
  - title: "Customize out-of-the-box reports"
    url: "https://learn.microsoft.com/viva/insights/advanced/analyst/customize-reports"
    kind: "learn"
  - title: "How to use the Reports page and create customized reports"
    url: "https://learn.microsoft.com/viva/insights/advanced/analyst/reports-page"
    kind: "learn"
  - title: "Publish reports"
    url: "https://learn.microsoft.com/viva/insights/advanced/analyst/publish-reports"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Environment requirements for Viva Insights"
    url: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/environment-requirements"
    kind: "learn"
  - title: "Whether eligible users can customise and save Viva Insights reports (Report Customization policy) (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/viva/control-access-admin-center"
    kind: "learn"
  - title: "Whether eligible users can customise and save Viva Insights reports (Report Customization policy) (PowerShell)"
    url: "https://learn.microsoft.com/viva/manage-access-policies"
    kind: "learn"
  - title: "Who holds the Insights Analyst role, which can customise and publish reports (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/assign-user-roles"
    kind: "learn"
  - title: "Who holds the Insights Analyst role, which can customise and publish reports (Microsoft Graph)"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    kind: "learn"
videos: []
related: ["microsoft-viva-create-and-customize-pbi-reports","microsoft-viva-ability-for-leaders-to-publish-power-bi-reports","viva-feature-access-management","microsoft-viva-unlocking-deeper-copilot-insights-with-enhanced-power-bi-filtering"]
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
    note: "Enabled by default; can target the tenant, groups or users. Learn's feature table does not list Report Customization (December 2026); get its featureID with Get-VivaModuleFeature -ModuleId VivaInsights."
  - governs: "Which analysts can publish reports (Analyst Report Publish)"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Manage feature access > Create a policy > app > feature > Access setting"
      docs: "https://learn.microsoft.com/viva/control-access-admin-center"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId <featureID> -Name <policy name> -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/viva/manage-access-policies"
    note: "The FeatureId is AnalystReportPublish. With no policy set, all analysts can publish. Managed by the Viva Insights admin."
  - governs: "Whether analysts can publish to anyone in the organisation (Expanded publish report recipients)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Manage feature access > Create a policy > app > feature > Access setting"
      docs: "https://learn.microsoft.com/viva/control-access-admin-center"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId <featureID> -Name <policy name> -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/viva/manage-access-policies"
    note: "On by default. Turned off, analysts can publish unfiltered reports only to people granted Copilot Dashboard access. Get the featureID with Get-VivaModuleFeature -ModuleId VivaInsights."
  - governs: "Who holds the Insights Analyst role, which can customise and publish reports"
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
confidence: "high"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2025-06-23T23:15:26"
changes:
  - date: "2026-12-09"
    note: "New briefing: analyst customisation of Viva Insights Power BI reports and publishing, with the Report Customization, Analyst Report Publish and Expanded publish recipient policies."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 93 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 95 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 104 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 104
  confirmed: 103
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "58fafada14f0cc17c7fa07d66dd26725"
---

## What's changing

Insights Analysts can edit the out-of-the-box Power BI reports in the Viva Insights web app and save their own versions. From the **Reports** page or the **Analysis results** page, an analyst opens a report and selects **Customize**. In the embedded editor they can add visualisations, text boxes and graphics, change filters, and add, rename, rearrange and delete report pages, then save the result with **Save as Copy**. Microsoft's page names the Copilot Studio agents and Copilot for Sales adoption reports as examples, and says custom queries such as Person queries or Meeting queries cannot be customised this way. The roadmap item also mentions changing themes and text.

The editor is not full Power BI Desktop: Microsoft says users work only with the fields, metrics, visual types and formatting the report offers. Saving a copy does not change the Microsoft-provided source report, and tables whose insights fall below the minimum group size are not shown. Saved copies appear under **My reports**.

Analysts can then publish a report as a card to leaders, managers, individuals or security groups, either unfiltered or filtered by manager hierarchy, for up to 365 days. Microsoft's Reports page says no administrative action is required for rollout and that the **Report Customization** control is enabled by default.

The roadmap item lists the change as In development, with a target of July CY2025, General Availability, the worldwide cloud and the web. Microsoft Learn already documents the capability as available, so the record and the documentation disagree on status.

## Why it matters

This makes analysts report authors inside Viva Insights rather than consumers of fixed templates, and puts publishing their versions to large audiences a few clicks away. Customising does not widen data access: Microsoft states that creating or customising a report does not expand access to its data, and that existing role, partition and privacy controls still apply. Publishing is where reach grows. An unfiltered publish shows recipients the report as the analyst sees it, and recipients without Viva Insights access are given limited access to its Reports tab.

Because both report customisation and analyst publishing are on by default, every Insights Analyst already has them unless a feature access policy says otherwise. Decide now who should publish, and to whom, rather than after the first organisation-wide report goes out.

## Risk assessment

**Data exposure**
- An unfiltered publish goes to individuals and security groups across the organisation as the analyst sees it. Recipients without Viva Insights access are granted limited access to the Reports tab and the Contact admin tab. The **Expanded publish report recipients** policy (row 3) narrows recipients to people with Copilot Dashboard access.
- Customisation itself stays inside existing scope: Microsoft says filters narrow data but do not grant access outside a role or analyst partition, and results below the privacy threshold are blank or suppressed.

**Security & identity**
- Access follows the Insights Analyst role, an Entra role assigned in the Microsoft 365 admin center or through Privileged Identity Management (row 4). Who holds that role is who can customise and publish.

**Autonomy & actions**
- No change: the editor saves and publishes only when an analyst chooses to.

**Change & support**
- Deleting a query deletes every report customised from it, and Microsoft says a deleted customised report can't be recovered. Deleting a published report also removes it from recipients' pages.
- A published card cannot be edited; a correction means removing the publish and publishing again.

## Cost and licensing

**Licence.** The *Customize out-of-the-box reports* page names no licence. Microsoft's *Environment requirements for Viva Insights* page says that with the applicable Viva Insights licensing a company gets manager and leader insights, with advanced analysis features as an add-on, and that Microsoft Copilot plans include manager, leader and advanced analysis for employees with an assigned Copilot licence. At least 50 assigned Viva Insights licences are required to access advanced analysis, a threshold that can be reached with a mix of Copilot and Viva Insights licences.

**Publishing.** To search the whole organisation for recipients, both publisher and recipients need an E3 or E5 Exchange licence, according to the *Publish reports* page. That requirement does not apply when the Expanded publish report recipients feature is turned off.

**Meter.** Microsoft publishes no meter or separate charge for report customisation at the time of writing (December 2026); for Viva Insights pricing, the requirements page directs customers to their Microsoft account team.

**Indirect costs.** Admin time to set feature access policies, and analyst time maintaining published reports.

## Scope

- **Who edits:** Viva Insights Analysts, through the Analyst Workbench. The Reports page also lets Chief Officers, Group Managers and their delegates customise supported reports (see [/features/microsoft-viva-create-and-customize-pbi-reports/](/features/microsoft-viva-create-and-customize-pbi-reports/)).
- **Reports in scope:** pre-built Power BI reports and reports from queries analysts have run; not custom Person or Meeting queries.
- **Who configures:** the Microsoft 365 Global Administrator assigns the Insights Analyst role in the admin centre; the Viva Insights admin manages the Analyst Report Publish policy.
- **Clouds and platforms:** the roadmap item lists Worldwide (Standard Multi-Tenant) and Web. Microsoft says the feature access controls are not available in GCC High or DoD.
- **Prerequisite:** access to Viva Insights advanced analysis (see Cost and licensing).

## Governance guidance

### Before rollout
- Check who holds the Insights Analyst role under Settings > Viva > Viva Insights > Add-on Plan in the Microsoft 365 admin center, since every holder can customise and publish.
- Decide whether every analyst should publish; if not, create an Analyst Report Publish policy for the analysts who should not.
- Decide whether analysts may publish beyond people with Copilot Dashboard access, and turn off Expanded publish report recipients if not.
- Decide whether to restrict Report Customization for any users or groups before analysts build saved copies.
### At rollout
- Tell analysts that deleting a query also deletes every report customised from it, and that deleted customised reports can't be recovered.
- Tell analysts that a published card cannot be edited and that deleting a published report removes it from recipients' pages.
- Ask analysts to choose filtered-by-manager-hierarchy publishing where recipients should see only their own team.
### After rollout
- Review PublishReport and RemovedPublishedReport events in the unified audit log.
- Review active publishes on the Publish reports page as Viva Insights admin, and remove any that went to the wrong audience.
- Check feature access policy changes in the Viva Feature Access Management change logs in Microsoft Purview.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether eligible users can customise and save Viva Insights reports (Report Customization policy)</strong><br><small>Tenant</small><br><small class="controls__note">Enabled by default; can target the tenant, groups or users. Learn's feature table does not list Report Customization (December 2026); get its featureID with Get-VivaModuleFeature -ModuleId VivaInsights.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › Create a policy › app › feature › Access setting <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId &lt;featureID&gt; -Name &lt;policy name&gt; -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/manage-access-policies" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which analysts can publish reports (Analyst Report Publish)</strong><br><small>User</small><br><small class="controls__note">The FeatureId is AnalystReportPublish. With no policy set, all analysts can publish. Managed by the Viva Insights admin.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › Create a policy › app › feature › Access setting <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId &lt;featureID&gt; -Name &lt;policy name&gt; -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/manage-access-policies" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether analysts can publish to anyone in the organisation (Expanded publish report recipients)</strong><br><small>Tenant</small><br><small class="controls__note">On by default. Turned off, analysts can publish unfiltered reports only to people granted Copilot Dashboard access. Get the featureID with Get-VivaModuleFeature -ModuleId VivaInsights.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › Create a policy › app › feature › Access setting <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId &lt;featureID&gt; -Name &lt;policy name&gt; -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/manage-access-policies" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who holds the Insights Analyst role, which can customise and publish reports</strong><br><small>User</small><br><small class="controls__note">Admin-centre steps are performed by the Microsoft 365 Global Administrator. The request body sets roleDefinitionId to the Insights Analyst role definition.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Viva Insights › Add-on Plan › Insights Analyst › Add users <a href="https://learn.microsoft.com/viva/insights/advanced/setup-maint/assign-user-roles" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/roleManagement/directory/roleAssignments</code> <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- **Roles.** Microsoft's feature table says the Global admin controls all Viva Insights features, and lists the Viva Insights admin as the role that manages Analyst Report Publish. Analyst role assignment in the admin centre is performed by the Global Administrator; with Privileged Identity Management, the Privileged Role Administrator can assign it instead.
- **How policies combine.** Up to 10 policies per feature can target users and groups, each with up to 20 users or groups, plus one tenant-wide policy. A user or group policy takes precedence over the tenant-wide one, and changes take effect within 24 hours. See [/concepts/viva-feature-access-management/](/concepts/viva-feature-access-management/).
- **What the policies do not do.** The Reports page says the Report Customization policy decides whether an otherwise eligible user gets customisation, and does not replace role assignment, analyst partitions, report permissions or privacy settings.
- **Audit.** Publishing actions are recorded in the unified audit log as PublishReport and RemovedPublishedReport.

## Open questions

- Does the Report Customization feature access policy also govern the analyst **Customize** button on Analysis results, which the analyst customisation page describes without naming the policy? Watch the *Customize out-of-the-box reports* page.
- What happens to saved customised copies and their active publishes when customisation is turned off? Microsoft's own Reports page lists this as something to confirm.
- What are the featureIDs for Report Customization and Expanded publish report recipients? Neither is in Learn's feature table; check Get-VivaModuleFeature output.
- Which customised reports can be published filtered by manager hierarchy, given Microsoft says not all embedded reports allow it?
- Will the roadmap item, still In development with a July CY2025 target, be moved to Launched to match Learn? Watch the roadmap and Message center.

<!-- rationale
risk: Medium. Analysts can publish reports to people and security groups across the organisation, and an unfiltered publish gives recipients without Viva Insights access limited access to its Reports tab. Feature access policies and the analyst role cover it.
cost: Low. Customisation sits inside Viva Insights advanced analysis, which comes with Viva Insights licensing or Microsoft Copilot plans. Microsoft documents no meter; the cost is admin and analyst time.
impact: Medium. Insights Analysts get the editor; leaders, managers and groups who receive published reports see its output.
-->

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] summary; What's changing; Why it matters; Risk assessment: Data exposure; rationale: risk / behaviour: Unfiltered publishing can show individuals and security groups across the organisation the report as the analyst sees it. | Found: This option lets you publish the report as you see it, with no filtering applied. You can publish to individuals and security groups across your organization. | Fix: After the organisation-wide publishing description, add: 'Microsoft Learn gives differing publishing boundaries: Publish reports describes unfiltered publication across the organisation, while the Reports page says analyst sharing stays within assigned partitions and recipients gain no access outside existing permissions. Confirm the effective boundary before broad publication.' Cite https://learn.microsoft.com/viva/insights/advanced/analyst/publish-reports and https://learn.microsoft.com/viva/insights/advanced/analyst/reports-page. | Source: https://learn.microsoft.com/viva/insights/advanced/analyst/publish-reports
- [supported, minor] front matter: licensing.notes; Cost and licensing: Licence / licensing: At least 50 assigned Viva Insights licences are required to access advanced analysis. | Found: At least 50 assigned Viva Insights licenses are required to access advanced analysis and the Microsoft Copilot Dashboard. | Fix: Attribute the 50-licence requirement explicitly to Environment requirements, including in licensing.notes. Add: 'The Microsoft Viva service description instead says Microsoft Copilot Dashboard and Advanced Copilot Reporting in Viva Insights come with Microsoft 365 Copilot or 10 Insights licences; confirm the applicable threshold with Microsoft.' Cite https://learn.microsoft.com/office365/servicedescriptions/microsoft-viva-service-description#feature-availability. | Source: https://learn.microsoft.com/viva/insights/advanced/setup-maint/environment-requirements
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: The governance checklist names audit monitoring and publish-management controls not represented in the controls table. | Found: After rollout: "Review PublishReport and RemovedPublishedReport events"; "Review active publishes"; "Check feature access policy changes". The table contains only Report Customization, Analyst Report Publish, Expanded publish report recipients and analyst role assignment. | Fix: Remove the three After rollout checklist steps for unified audit-log review, active-publish review/removal and VFAM change-log review because they have no controls-table rows. Retain the supported explanatory audit prose.
-->
