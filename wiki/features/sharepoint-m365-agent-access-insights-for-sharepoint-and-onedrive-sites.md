---
title: "SharePoint: agent access insights report for SharePoint sites and OneDrive accounts"
slug: "sharepoint-m365-agent-access-insights-for-sharepoint-and-onedrive-sites"
roadmapId: 513273
topic: "modern-work"
products: ["OneDrive","SharePoint"]
summary: "A SharePoint Advanced Management report shows SharePoint admins which agents access which SharePoint sites and OneDrive accounts. Nothing reaches users; admins create reports and, without a SAM licence, enable data collection first."
status: "rolling-out"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "November CY2025"
previewDate: "November CY2025"
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "Learn points to the SharePoint Advanced Management prerequisites: a base subscription plus an assigned Microsoft Copilot licence, the Plan 1 add-on or Microsoft 365 E7. PowerShell use needs the add-on or a Copilot licence. No price or meter is published for the report."
audiences: ["m365-admin","security","service-owner"]
tags: ["sharepoint","onedrive","sharepoint-advanced-management","agents","agent-governance","auditing","oversharing","restricted-content-discovery"]
sources:
  - title: "Microsoft 365 Roadmap 513273"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=513273"
    kind: "roadmap"
  - title: "Monitor agent access to SharePoint and OneDrive"
    url: "https://learn.microsoft.com/sharepoint/insights-on-agent-access"
    kind: "learn"
  - title: "Prerequisites for SharePoint Advanced Management"
    url: "https://learn.microsoft.com/sharepoint/sharepoint-advanced-management-prerequisites"
    kind: "learn"
  - title: "Start-SPOM365AgentAccessInsightsReport"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/start-spom365agentaccessinsightsreport?view=sharepoint-ps"
    kind: "learn"
  - title: "Start-SPOAuditDataCollectionForActivityInsights"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/start-spoauditdatacollectionforactivityinsights?view=sharepoint-ps"
    kind: "learn"
  - title: "Restrict SharePoint site access with Microsoft 365 groups and Microsoft Entra security groups"
    url: "https://learn.microsoft.com/sharepoint/restricted-access-control"
    kind: "learn"
  - title: "Restrict discovery of SharePoint sites and content"
    url: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    kind: "learn"
  - title: "Set-SPOSite"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-sposite?view=sharepoint-ps"
    kind: "learn"
videos: []
related: ["sharepoint-agent-access-insights-heatmap-for-sharepoint-and-onedrive-sites","restricted-content-discovery","oversharing","sharepoint-sharepoint-agent-usage-statistics-across-all-sharepoint-sites","auditing"]
controls:
  - governs: "Creating an agent access insights report and its period"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "Reports > Agent insights > Create a report"
      docs: "https://learn.microsoft.com/sharepoint/insights-on-agent-access"
    api:
      kind: "powershell"
      call: "Start-SPOM365AgentAccessInsightsReport -ReportPeriodInDays 28"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/start-spom365agentaccessinsightsreport?view=sharepoint-ps"
    note: "Needs at least SharePoint administrator. Periods are 1, 7, 14 or 28 days. The cmdlet reference says its feature will be rolling out soon."
  - governs: "Audit data collection for the report in tenants without a SharePoint Advanced Management licence"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Start-SPOAuditDataCollectionForActivityInsights -ReportEntity M365AgentInsights"
      docs: "https://learn.microsoft.com/sharepoint/insights-on-agent-access"
    note: "Reports can be generated 24 hours later. The cmdlet reference does not list M365AgentInsights as an accepted value at the time of writing (December 2026)."
  - governs: "Which groups' members can access a site (restricted site access, applied from the report)"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Sites > Active sites > site > Settings > Restricted site access > Edit > Restrict SharePoint site access to only users in specified groups"
      docs: "https://learn.microsoft.com/sharepoint/restricted-access-control"
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <siteurl> -RestrictedAccessControl $true"
      docs: "https://learn.microsoft.com/sharepoint/restricted-access-control"
    note: "At least one group must be added to apply it; up to 10 groups per site."
  - governs: "Whether site-level access restriction is allowed for the organisation"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "Policies > Access control > Site-level access restriction > Allow access restriction"
      docs: "https://learn.microsoft.com/sharepoint/restricted-access-control"
    api:
      kind: "powershell"
      call: "Set-SPOTenant -EnableRestrictedAccessControl $true"
      docs: "https://learn.microsoft.com/sharepoint/restricted-access-control"
    note: "Must be enabled before restricted site access can be configured for a site. The command might take up to one hour to take effect."
  - governs: "Whether a site's content is discoverable by Microsoft Copilot and organisation-wide search"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site-url> -RestrictContentOrgWideSearch $true"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    note: "SharePoint sites only, not OneDrive. Does not change existing permissions. Prerequisites include a Microsoft Copilot licence."
confidence: "high"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2025-11-27T00:45:06"
changes:
  - date: "2026-12-03"
    note: "First briefing: the agent access insights report in the SharePoint admin center, its data collection, licensing routes and the site restrictions it links to."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 71 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 75 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 80 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-26"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 80
  confirmed: 80
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "4b070d28e6df6a90f6977eee49ced7ca"
---

## What's changing

SharePoint administrators get a report of which agents access content in SharePoint sites and OneDrive accounts. Microsoft Learn documents it as the **agent access insights report**, under **Reports** > **Agent insights** > **Agent access** in the SharePoint admin center. Learn says the report includes all registered and activated agents, naming agents created in SharePoint, declarative agents and custom agents among them.

The report is built from the Microsoft 365 unified audit log, which Learn says captures signals such as reading, searching and interacting with content. An administrator creates a report for the past 1, 7, 14 or 28 days, then sees the top 100 sites hosting the most agents, the top 20 agents for a chosen site, and how unique agents are spread across SharePoint sites and OneDrive accounts. From the report, an administrator can apply restricted site access or Restricted Content Discovery to a site. Learn says a tenant without a SharePoint Advanced Management licence is asked to enable data collection first; reports can be generated 24 hours later and contain data only from that point.

The roadmap item lists the feature as Rolling out, release phase General Availability and Preview, with preview and general availability both targeted for November CY2025, for Worldwide (Standard Multi-Tenant) on the Web platform. The PowerShell reference for `Start-SPOM365AgentAccessInsightsReport` still says the feature associated with the cmdlet will be rolling out soon, so check that **Agent insights** shows **Agent access** in your tenant before planning around it.

## Why it matters

Agents read SharePoint and OneDrive content with the access they are given, and a service owner needs to know which sites they actually reach. This report turns audit data into a site-by-site view of agent activity and puts two site-level restrictions next to it, which makes it a practical starting point for an oversharing review during an agent rollout.

Nothing reaches users. Learn describes the report as something an administrator creates, and a tenant without a SharePoint Advanced Management licence also has to enable data collection, so if nobody acts there is no report. The cost of waiting is lost history: activity before data collection is enabled is not included, and Learn says data is stored for 28 days.

## Risk assessment

**Data exposure**
- The report shows administrators which agents touched which sites. Downloaded reports can contain up to 1 million sites, so treat an export as a sensitive inventory.
- Learn says reports use unified audit data, which might not include every audit event, so a site missing from the report is not proof that no agent reached it.

**Security & identity**
- Creating or viewing reports needs an appropriate role such as SharePoint administrator. The SharePoint Advanced Management Administrator role includes all SharePoint Administrator capabilities, so plan who holds either role.

**Autonomy & actions**
- No change: the report itself takes no action. Restrictions applied from it are administrator actions, and Learn says restricted site access is honoured in organisation-wide search and Microsoft Copilot experiences, so a restriction applied in haste can cut users off from a site's content there.

**Change & support**
- Learn says the policy status in an existing report does not update after a policy is applied from it; check the site's settings instead.
- Only one report can exist per period (1, 7, 14 or 28 days), a new one replaces the old, and a report can be run only after 24 hours pass since the last one. Large tenants can wait up to 48 hours for data.
- Where data collection was enabled, Learn says it is paused if no report is generated at least once in three months.

## Cost and licensing

**Licence.** The guide's Before you begin section points to the [SharePoint Advanced Management prerequisites](https://learn.microsoft.com/sharepoint/sharepoint-advanced-management-prerequisites), and the roadmap item describes the feature as part of SharePoint Advanced Management controls. That page requires a base subscription (Office 365 E3, E5 or A5; Microsoft 365 E1, E3, E5 or A5; or Microsoft 365 GCC, GCC-High or DoD) and gives SharePoint Advanced Management capabilities through any one of three routes: at least one user assigned a Microsoft Copilot licence; a subscription that includes SharePoint K, P1 or P2 plus the SharePoint Advanced Management Plan 1 add-on; or Microsoft 365 E7.

**PowerShell.** For the cmdlets, the [guide](https://learn.microsoft.com/sharepoint/insights-on-agent-access) says: "Make sure your organization has a license for the SharePoint Advanced Management add-on or Microsoft Copilot." The same guide tells tenants without a SharePoint Advanced Management licence to enable data collection, and does not say whether the admin-centre report then needs one of the routes above.

**Meter and indirect costs.** The prerequisites page and the guide publish no price and name no meter for this report. The cost a tenant can count on is administrator time: running reports on a schedule, reviewing sites with their owners and applying restrictions. A price for the Plan 1 add-on is not published on these pages.

## Scope

- **Who uses it:** SharePoint administrators. The guide requires an appropriate role such as SharePoint administrator, and at least SharePoint administrator for PowerShell.
- **What it covers:** SharePoint sites and OneDrive accounts across the organisation, and all registered and activated agents, as the guide describes it.
- **Clouds:** the roadmap item lists Worldwide (Standard Multi-Tenant). Platform: Web.
- **Prerequisites:** a SharePoint Advanced Management entitlement as set out under Cost and licensing; the latest SharePoint Online Management Shell for the cmdlets; and, without a SharePoint Advanced Management licence, data collection enabled 24 hours before the first report.
- **Limits of the follow-up controls:** Restricted Content Discovery can be applied to SharePoint sites only and is not supported for OneDrive sites.

## Governance guidance

### Before rollout
- Confirm the tenant meets one of the SharePoint Advanced Management routes (an assigned Microsoft Copilot licence, the Plan 1 add-on or Microsoft 365 E7), and that it has the add-on or a Copilot licence if you will use the cmdlets.
- Decide which administrators run the report and who may receive exports, since a downloaded report can list up to 1 million sites.
- Agree with site owners how they will be consulted before a restriction is applied to their site from the report.

### At rollout
- Enable data collection with `Start-SPOAuditDataCollectionForActivityInsights` (row 2) if the tenant has no SharePoint Advanced Management licence, and record the date, because the reports contain data only from that point.
- Wait 24 hours (up to 48 for a large tenant), then create a 28-day report under **Reports** > **Agent insights** (row 1).
- Review the top sites, then the top 20 agents on sites that hold sensitive content, and the OneDrive distribution view.

### After rollout
- Download each report before creating a new one for the same period, because the new one replaces it.
- Generate a report at least once every three months so data collection is not paused.
- Apply restricted site access (rows 3 and 4) or Restricted Content Discovery (row 5) only after the site owner has reviewed the agents listed, then confirm the result in the site's settings rather than in the report.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Creating an agent access insights report and its period</strong><br><small>Tenant</small><br><small class="controls__note">Needs at least SharePoint administrator. Periods are 1, 7, 14 or 28 days. The cmdlet reference says its feature will be rolling out soon.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Reports › Agent insights › Create a report <a href="https://learn.microsoft.com/sharepoint/insights-on-agent-access" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Start-SPOM365AgentAccessInsightsReport -ReportPeriodInDays 28</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/start-spom365agentaccessinsightsreport?view=sharepoint-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Audit data collection for the report in tenants without a SharePoint Advanced Management licence</strong><br><small>Tenant</small><br><small class="controls__note">Reports can be generated 24 hours later. The cmdlet reference does not list M365AgentInsights as an accepted value at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Start-SPOAuditDataCollectionForActivityInsights -ReportEntity M365AgentInsights</code> <a href="https://learn.microsoft.com/sharepoint/insights-on-agent-access" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which groups' members can access a site (restricted site access, applied from the report)</strong><br><small>Site</small><br><small class="controls__note">At least one group must be added to apply it; up to 10 groups per site.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Sites › Active sites › site › Settings › Restricted site access › Edit › Restrict SharePoint site access to only users in specified groups <a href="https://learn.microsoft.com/sharepoint/restricted-access-control" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;siteurl&gt; -RestrictedAccessControl $true</code> <a href="https://learn.microsoft.com/sharepoint/restricted-access-control" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether site-level access restriction is allowed for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Must be enabled before restricted site access can be configured for a site. The command might take up to one hour to take effect.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Policies › Access control › Site-level access restriction › Allow access restriction <a href="https://learn.microsoft.com/sharepoint/restricted-access-control" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -EnableRestrictedAccessControl $true</code> <a href="https://learn.microsoft.com/sharepoint/restricted-access-control" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a site's content is discoverable by Microsoft Copilot and organisation-wide search</strong><br><small>Site</small><br><small class="controls__note">SharePoint sites only, not OneDrive. Does not change existing permissions. Prerequisites include a Microsoft Copilot licence.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Sites › Active sites › site › Settings › Restrict content from Microsoft Copilot <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -RestrictContentOrgWideSearch $true</code> <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The report enforces nothing; rows 3 to 5 are the controls that change what users and Copilot reach on a site. Restricted site access must be allowed for the organisation (row 4) before it can be configured for a site (row 3), and Learn says at least one group must be added to apply it. By default only SharePoint administrators can manage Restricted Content Discovery; delegation to site administrators is a tenant setting.

Row 2 is documented in the agent access insights guide, which gives the value `M365AgentInsights`. The `Start-SPOAuditDataCollectionForActivityInsights` cmdlet reference does not list that value among the accepted values for `-ReportEntity` at the time of writing (December 2026). The guide says a tenant without a SharePoint Advanced Management licence is asked to enable data collection, but documents the steps only in PowerShell.

The `Set-SPOSite` reference lists narrower valid-parameter sets for OneDrive and group-connected site collections that omit `RestrictedAccessControl` and `RestrictContentOrgWideSearch`, although the two guides document these commands.

## Open questions

- Does the admin-centre report need a SharePoint Advanced Management entitlement, given that the guide tells tenants without one to enable data collection instead? Watch the guide's Before you begin section.
- Will `M365AgentInsights` be added to the accepted values in the `Start-SPOAuditDataCollectionForActivityInsights` reference, and how is data collection for this report turned off? Watch the cmdlet reference.
- When will the `Start-SPOM365AgentAccessInsightsReport` reference drop its "rolling out soon" note, given the roadmap lists the item as Rolling out with a November CY2025 target?
- Will the report reach GCC, GCC High and DoD, which the roadmap item does not list? Watch the roadmap item and Message center.

<!-- rationale
risk: Low. It is a read-only admin report built from audit data; exposure comes only from site restrictions an admin chooses to apply from it, and from exports that can list up to 1 million sites.
cost: Low. The report sits under SharePoint Advanced Management, which a tenant has through one assigned Microsoft Copilot licence, Microsoft 365 E7 or the Plan 1 add-on; no meter is published, so the main cost is admin time.
impact: Low. Only SharePoint administrators see the report; users notice only if an admin restricts a site from it.
-->

<!-- verifier-findings (2026-12-26, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters: opening sentence / behaviour: Agents read SharePoint and OneDrive content with the access they are given. | Found: AI agents act, use tools, and interact with content using different permission models. In Microsoft 365, three access patterns define how an agent does so: 1) acting on behalf of a user, 2) acting as an application, and 3) acting with its own user identity. | Fix: Add https://learn.microsoft.com/microsoft-agent-365/share to sources for the opening sentence of Why it matters about agents accessing content through their permissions. | Source: https://learn.microsoft.com/microsoft-agent-365/share
- [supported, minor] controls[3].ui; Governance controls table / admin-path: Tenant enablement uses SharePoint admin center > Policies > Access control > Site-level access restriction > Allow access restriction. | Found: Expand Policies and select Access control. ... Select Site-level access restriction. ... Select Allow access restriction and then select Save. | Fix: Keep the cited path. Add to controls[3].note: 'Microsoft's deployment guidance instead calls the option under Policies > Access control "Enable site access restriction".' Add https://learn.microsoft.com/microsoft-365/copilot/get-ready-copilot-sharepoint-advanced-management to sources. | Source: https://learn.microsoft.com/sharepoint/restricted-access-control
- [supported, minor] controls[4].ui; Governance controls table / admin-path: Restricted Content Discovery uses SharePoint admin center > Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot. | Found: In the SharePoint admin center, expand Sites and select Active sites. ... Select the site you want to configure. ... Open the Settings tab, and then turn Restrict content from Microsoft Copilot on. | Fix: Keep the cited path. Add to controls[4].note: 'Microsoft's deployment guidance instead calls the setting under the site's Settings tab "Restrict content discovery", with an "On" option.' Add https://learn.microsoft.com/microsoft-365/copilot/get-ready-copilot-sharepoint-advanced-management to sources. | Source: https://learn.microsoft.com/sharepoint/restricted-content-discovery
-->
