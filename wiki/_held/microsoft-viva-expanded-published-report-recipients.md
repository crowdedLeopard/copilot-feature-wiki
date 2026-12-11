---
title: "Viva Insights: analysts can publish Power BI reports to anyone in the organisation"
slug: "microsoft-viva-expanded-published-report-recipients"
roadmapId: 558257
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Viva Insights analysts can publish Viva Insights Power BI reports to any person or security group in the organisation, not only Copilot Dashboard users. It is on by default; admins can turn it off with a feature access policy."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "April CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Part of Viva Insights advanced analysis: included for employees with an assigned Microsoft Copilot licence, or through a Viva Insights subscription, with at least 50 assigned Viva Insights licences. Organisation-wide recipient search needs E3 or E5 Exchange licences."
audiences: ["m365-admin","service-owner","security","compliance"]
tags: ["viva-insights","power-bi","viva-feature-access-management","copilot-analytics","publish-controls","sharing","auditing"]
sources:
  - title: "Microsoft 365 Roadmap 558257"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=558257"
    kind: "roadmap"
  - title: "Publish reports"
    url: "https://learn.microsoft.com/viva/insights/advanced/analyst/publish-reports"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Control who can access features in Microsoft Viva using the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/viva/control-access-admin-center"
    kind: "learn"
  - title: "Control access to features in Microsoft 365 using PowerShell"
    url: "https://learn.microsoft.com/viva/manage-access-policies"
    kind: "learn"
  - title: "Environment requirements for Viva Insights"
    url: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/environment-requirements"
    kind: "learn"
  - title: "Assign roles"
    url: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/assign-user-roles"
    kind: "learn"
  - title: "Whether analysts can publish Viva Insights Power BI reports beyond Copilot Dashboard users (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchange/add-vivamodulefeaturepolicy"
    kind: "learn"
  - title: "Who holds the Insights Analyst role and so can publish (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/rbacapplication-post-roleassignments?view=graph-rest-1.0"
    kind: "learn"
  - title: "Record of who published or removed a report (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/audit-search"
    kind: "learn"
  - title: "Record of who published or removed a report (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog"
    kind: "learn"
videos: []
related: ["microsoft-viva-customize-visuals-and-pages-in-embedded-powerbi-reports","microsoft-viva-ability-for-leaders-to-publish-power-bi-reports","viva-feature-access-management","microsoft-viva-access-management-for-copilot-analytics","auditing"]
controls:
  - governs: "Whether analysts can publish Viva Insights Power BI reports beyond Copilot Dashboard users"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Manage feature access > Create a policy > app and feature > Access setting"
      docs: "https://learn.microsoft.com/viva/control-access-admin-center"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId <FeatureId from Get-VivaModuleFeature> -Name <policy name> -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/powershell/module/exchange/add-vivamodulefeaturepolicy"
    note: "On by default. Viva Insights admins set it. Learn prints no FeatureId for this feature; read it from Get-VivaModuleFeature -ModuleId VivaInsights. Takes effect within 24 hours."
  - governs: "Which analysts can publish reports (Analyst report publish)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Manage feature access > Create a policy > app and feature > Access setting"
      docs: "https://learn.microsoft.com/viva/control-access-admin-center"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId <featureID> -Name <policy name> -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/viva/manage-access-policies"
    note: "The Publish reports page gives the FeatureId as AnalystReportPublish. No policy is set by default, so all analysts can publish. Use -GroupIds or -UserIds to target analysts."
  - governs: "Who holds the Insights Analyst role and so can publish"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Viva Insights > Add-on Plan > Insights Analyst > Add users"
      docs: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/assign-user-roles"
    api:
      kind: "graph"
      call: "POST /v1.0/roleManagement/directory/roleAssignments"
      docs: "https://learn.microsoft.com/graph/api/rbacapplication-post-roleassignments?view=graph-rest-1.0"
    note: "Admin centre steps are performed by the Global Administrator. Insights Analyst is also assignable in Microsoft Entra PIM. The request body sets principalId."
  - governs: "Record of who published or removed a report"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Search > Activities - operations names"
      docs: "https://learn.microsoft.com/purview/audit-search"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog -StartDate <date> -EndDate <date> -Operations PublishReport,RemovedPublishedReport"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog"
    note: "Operations PublishReport and RemovedPublishedReport, as listed on the Publish reports page."
confidence: "high"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-04-24T22:00:04"
changes:
  - date: "2026-12-11"
    note: "New briefing: the Expanded publish report recipients setting, on by default, and the policies, role and audit events that govern publishing."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 61 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-11"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 61
  confirmed: 60
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "0135fb9cc39820411e2985a1a3b6613a"
---

## What's changing

Viva Insights analysts can publish Viva Insights Power BI reports to anyone in the organisation, not only to people with Copilot Dashboard access. The roadmap item states that before this change analysts could publish them only to people with Copilot Dashboard access.

Microsoft's Publish reports page describes the setting behind it, **Expanded publish report recipients**, as on by default: analysts can publish to individuals and security groups in the organisation. When an analyst publishes an unfiltered report, recipients who already use Viva Insights see it on their **Reports** tab; those without access are granted limited access to Viva Insights, with only the **Reports** tab and the **Contact admin** tab. Each individual recipient gets an email, and the analyst sets an end date up to 365 days out. To search the whole organisation for recipients, the page says both publisher and recipients must have an E3 or E5 Exchange licence.

If a Viva Insights admin turns the setting off, analysts can publish unfiltered Viva Insights Power BI reports only to people granted Copilot Dashboard access in the Microsoft 365 admin center. The roadmap item lists the change as Launched, General Availability, with a target of April CY2026, for Worldwide (Standard Multi-Tenant) on the web.

## Why it matters

This widens who can see Viva Insights report data, and it is already on. Copilot Dashboard access used to mark the edge of who could receive a published Viva Insights Power BI report; now each analyst decides the audience at publish time, and people with no Viva Insights role get a route into the web app's **Reports** tab.

If nobody acts, the default on the Publish reports page applies: analysts can publish to individuals and security groups across the organisation. Tenants that treated Copilot Dashboard access as the boundary for these reports should decide now whether to keep the expansion, turn it off with a policy, or narrow which analysts can publish at all.

## Risk assessment

**Data exposure**
- An unfiltered publish shows recipients the report as the analyst sees it, with no filtering applied. With the setting on, any individual or security group can receive it. The **Expanded publish report recipients** policy (row 1) narrows recipients back to Copilot Dashboard users.
- Custom reports (links to reports kept outside Viva Insights) can be published to anyone in the organisation, and the page says publishing does not grant permission to the link, so access to the report itself rests on where it is stored.

**Security & identity**
- Recipients without Viva Insights access are given limited access to the web app (Reports and Contact admin tabs). Expect new Viva Insights users who hold no Insights role.
- By default no Analyst report publish policy is set, so every Insights Analyst can publish. The role assignment (row 3) and the Analyst report publish policy (row 2) decide who can.

**Autonomy & actions**
- No automated behaviour: the page describes each publish as an analyst's own action, from selecting **Publish** to choosing recipients and an end date.

**Change & support**
- Recipients receive an email; a mail-enabled security group is notified only if it allows external senders, which is set in the Exchange admin center.
- Feature access policy changes take effect for users within 24 hours, so a change made today does not stop a publish made this afternoon.

## Cost and licensing

Publishing is part of Viva Insights advanced analysis and takes that product's licence. Microsoft's [environment requirements page](https://learn.microsoft.com/viva/insights/advanced/setup-maint/environment-requirements) says Microsoft Copilot plans include manager, leader and advanced analysis for all employees with an assigned Copilot licence, that a Viva Insights subscription is available for purchase with listed Microsoft 365 and Office 365 plans, and that at least 50 assigned Viva Insights licences are required to access advanced analysis and the Microsoft Copilot Dashboard. For pricing, the page says to contact your Microsoft account team.

The [Publish reports page](https://learn.microsoft.com/viva/insights/advanced/analyst/publish-reports) names one licence condition for recipients: to search the whole organisation for recipients, publisher and recipients must have an E3 or E5 Exchange licence. It does not say whether the limited Viva Insights access given to recipients needs a Viva Insights licence. Indirect costs are admin time to set policies and to answer recipients who find a new Reports tab.

## Scope

- **Publishers**: Viva Insights Analysts. Viva Insights admins can view all publishes, remove any publish and set feature access management policies.
- **Recipients**: with the setting on, individuals and security groups in the organisation; with it off, people granted Copilot Dashboard access.
- **Configuration**: Viva Insights admins create the policy. The Add-VivaModuleFeaturePolicy reference says Global Administrators or the roles assigned at the feature level can run the cmdlet.
- **Clouds**: the roadmap item lists Worldwide (Standard Multi-Tenant). Microsoft's feature access management page says its access controls aren't available in GCC-High or DoD.
- **Platform**: web, in the Viva Insights web app.
- **Prerequisites**: Viva Insights advanced analysis licensing (at least 50 assigned Viva Insights licences); E3 or E5 Exchange licences for organisation-wide recipient search.

## Governance guidance

### Before rollout
- Decide with the Viva Insights admin whether unfiltered Viva Insights Power BI reports may go beyond people with Copilot Dashboard access.
- List who holds the Insights Analyst role (Microsoft 365 admin center > Settings > Viva > Viva Insights > Add-on Plan), since each holder can publish by default.
- Check whether an Analyst report publish policy exists; with none set, all analysts can publish.

### At rollout
- Create an Expanded publish report recipients policy set to Off if publishing should stay within Copilot Dashboard users, in Manage feature access or with Add-VivaModuleFeaturePolicy after reading the FeatureId from Get-VivaModuleFeature -ModuleId VivaInsights.
- Limit publishing to named analysts with an Analyst report publish policy (FeatureId AnalystReportPublish) where the analyst group is broad.
- Allow 24 hours for a policy to take effect before telling analysts it applies.

### After rollout
- Search the audit log for the PublishReport and RemovedPublishedReport operations to see who published or withdrew a report.
- Review the Publish reports page in the Viva Insights web app, which lists all publishes from the past year, and remove any that reached the wrong audience.
- Tell the service desk that recipients without Viva Insights access see only the Reports and Contact admin tabs.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether analysts can publish Viva Insights Power BI reports beyond Copilot Dashboard users</strong><br><small>Tenant</small><br><small class="controls__note">On by default. Viva Insights admins set it. Learn prints no FeatureId for this feature; read it from Get-VivaModuleFeature -ModuleId VivaInsights. Takes effect within 24 hours.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › Create a policy › app and feature › Access setting <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId &lt;FeatureId from Get-VivaModuleFeature&gt; -Name &lt;policy name&gt; -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/powershell/module/exchange/add-vivamodulefeaturepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which analysts can publish reports (Analyst report publish)</strong><br><small>Tenant</small><br><small class="controls__note">The Publish reports page gives the FeatureId as AnalystReportPublish. No policy is set by default, so all analysts can publish. Use -GroupIds or -UserIds to target analysts.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › Create a policy › app and feature › Access setting <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId &lt;featureID&gt; -Name &lt;policy name&gt; -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/manage-access-policies" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who holds the Insights Analyst role and so can publish</strong><br><small>User</small><br><small class="controls__note">Admin centre steps are performed by the Global Administrator. Insights Analyst is also assignable in Microsoft Entra PIM. The request body sets principalId.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Viva Insights › Add-on Plan › Insights Analyst › Add users <a href="https://learn.microsoft.com/viva/insights/advanced/setup-maint/assign-user-roles" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/roleManagement/directory/roleAssignments</code> <a href="https://learn.microsoft.com/graph/api/rbacapplication-post-roleassignments?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Record of who published or removed a report</strong><br><small>Tenant</small><br><small class="controls__note">Operations PublishReport and RemovedPublishedReport, as listed on the Publish reports page.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Search › Activities - operations names <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -StartDate &lt;date&gt; -EndDate &lt;date&gt; -Operations PublishReport,RemovedPublishedReport</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- The two publish policies are separate. **Expanded publish report recipients** decides to whom analysts can publish Viva Insights Power BI reports; **Analyst report publish** decides which analysts can publish at all. Turning off the first does not stop publishing: it narrows unfiltered recipients to people granted Copilot Dashboard access in the Microsoft 365 admin center.
- The page describes the recipient setting for Viva Insights Power BI reports. Custom reports are described separately as publishable to anyone in the organisation, so restricting their audience rests on Analyst report publish and on sharing in the system that stores the report.
- Microsoft Learn prints no FeatureId for Expanded publish report recipients at the time of writing (December 2026), and the feature is not in the table on Control access to features in Microsoft 365. Get-VivaModuleFeature -ModuleId VivaInsights returns the IDs.
- Where several policies apply, the most restrictive policy assigned to the user or group takes precedence. A feature takes up to 10 user or group policies, each for up to 20 users or groups.
- Viva Insights admins can remove any active publish from the Publish reports page in the web app; a removed publish is no longer available to recipients.

## Open questions

- Does turning off Expanded publish report recipients withdraw reports already published to people without Copilot Dashboard access, or only affect new publishes? Watch the Publish reports page.
- Which FeatureId does Get-VivaModuleFeature return for Expanded publish report recipients, and does the feature accept user and group policies or only a tenant-wide one? Watch the feature table on Control access to features in Microsoft 365.
- Do Viva Insights privacy settings such as minimum group size still apply when an unfiltered report is opened by a recipient outside Copilot Dashboard access?
- Does the limited Viva Insights access given to recipients need a Viva Insights licence, or count towards the 50-licence minimum? Watch the environment requirements page.

<!-- rationale
risk: Medium. Report data can now reach any individual or security group an analyst picks, on by default, but a feature access policy turns the expansion off and publishing is audited.
cost: Low. Publishing sits inside Viva Insights advanced analysis licensing the tenant already holds; the cost is admin time to set policies and answer recipients.
impact: Medium. Insights Analysts and the leaders and groups they publish to notice; most users see nothing unless a report is sent to them.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Change & support / behaviour: A policy change made today does not stop a publish made this afternoon. | Found: Changes to policies can take up to 24 hours to go into effect for most features. | Fix: Replace the Change & support bullet with: 'Feature access policy changes can take up to 24 hours to take effect; do not assume immediate enforcement.' The documented maximum does not guarantee that publishing remains possible for the rest of the day. | Source: https://learn.microsoft.com/viva/feature-access-management
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] summary; What's changing; Why it matters; Risk assessment; rationale: risk / behaviour: Analysts can publish Viva Insights Power BI reports to individuals and security groups across the organisation. | Found: By default this feature is on, meaning analysts can publish them to individuals and security groups in the organization. | Fix: Retain the cited feature description, but add: 'Microsoft's Reports page documentation also says analyst publishing remains within assigned partitions and recipients do not gain access outside existing permissions; its relationship to expanded recipients needs clarification.' Cite https://learn.microsoft.com/viva/insights/advanced/analyst/reports-page alongside the Publish reports page. | Source: https://learn.microsoft.com/viva/insights/advanced/analyst/publish-reports
- [supported, minor] Governance guidance: After rollout / behaviour: The Publish reports page lists all publishes from the past year. | Found: This page displays all the publishes within the past year from the partition, regardless of their state. | Fix: Replace 'which lists all publishes from the past year' with 'which lists publishes from the past year from the partition, regardless of state'. Do not imply that this landing page is a tenant-wide inventory. | Source: https://learn.microsoft.com/viva/insights/advanced/analyst/publish-reports
- [supported, minor] Governance guidance: After rollout / behaviour: Administrators can review the Publish reports landing page and remove unwanted publishes, as the checklist instructs. | Found: From this page, you can publish a new custom report, view your publishes, and remove existing publishes. | Fix: The After rollout checklist bullet beginning 'Review the Publish reports page' has no corresponding publish-review/removal control row; the audit-search row is a different control. Remove this checklist bullet rather than adding an unchecked control row. | Source: https://learn.microsoft.com/viva/insights/advanced/analyst/publish-reports
-->
