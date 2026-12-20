---
title: "Power Platform admin center: Power Pages site health metrics in Monitor"
slug: "microsoft-power-platform-governance-and-administration-operational-health-metrics-for-powe"
roadmapId: 581786
topic: "power-platform"
products: ["Microsoft Power Platform governance and administration"]
summary: "Power Pages sites are planned to join Monitor in the Power Platform admin center with daily session and page load metrics. Admins need tenant-level analytics turned on; nothing else is required."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: "December CY2026"
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "prepare"
licensing:
  model: "unknown"
  notes: "Not yet published for Power Pages in Monitor. Microsoft states tenant-level analytics, the prerequisite, is free and that Monitor needs no Azure subscription; the Monitor page lists prerequisites and names no licence."
audiences: ["power-platform-admin","service-owner"]
tags: ["power-pages","monitor-hub","monitoring","power-platform-admin-center","telemetry","analytics"]
sources:
  - title: "Monitor the health of your resources"
    url: "https://learn.microsoft.com/power-platform/admin/monitoring/monitoring-overview"
    kind: "learn"
  - title: "Tenant-level analytics"
    url: "https://learn.microsoft.com/power-platform/admin/tenant-level-analytics"
    kind: "learn"
  - title: "Monitor traffic to your websites"
    url: "https://learn.microsoft.com/power-pages/admin/admin-center-analytics"
    kind: "learn"
  - title: "List tenant settings (preview)"
    url: "https://learn.microsoft.com/power-platform/admin/list-tenantsettings"
    kind: "learn"
  - title: "Microsoft 365 Roadmap 581786"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=581786"
    kind: "roadmap"
videos: []
related: ["power-pages-track-power-pages-performance-and-usage-with-monitor-hub","power-pages-administration-and-governance-configure-site-analytics-and-server-logging","managed-environments","power-apps-monitor-generative-pages-with-out-of-the-box-application-insights-telemetry"]
controls:
  - governs: "Whether tenant-level analytics, and so Monitor data including Power Pages metrics, is available"
    scope: "tenant"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Tenant settings > Analytics > Tenant-level analytics"
      docs: "https://learn.microsoft.com/power-platform/admin/tenant-level-analytics"
    api: null
    note: "Power Platform admin, Microsoft 365 Global admin or Delegated admin. Turning it off permanently deletes tenant-level aggregated data."
confidence: "medium"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2026-12-01T23:59:32"
changes:
  - date: "2026-12-02"
    note: "New briefing: Power Pages site health metrics planned for Monitor, with the tenant-level analytics prerequisite and its data residency effect."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 54 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 68 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-20"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 68
  confirmed: 64
  unconfirmed: 2
  contradicted: 2
  attempts: 1
  hash: "380b06fb1383b84424a7f6b978429f4a"
---

## What's changing

Microsoft plans to add Power Pages sites to **Monitor** in the Power Platform admin center, the area where administrators already see operational health metrics for apps, flows and agents. Microsoft Learn does not describe Power Pages in Monitor yet, so what follows about its behaviour is the roadmap's description.

The roadmap item states that each site will show three daily metrics with 30 days of history: session count, average session duration and page load time (P75, the 75th percentile). Sites appear in one list with site type, environment, the three metrics and when the data was last refreshed; selecting a site opens 30-day charts for each metric. Alerts and recommendations for Power Pages are planned for a later release.

The roadmap item states that nothing is required to turn this on other than enabling tenant-level analytics, so in a tenant where that setting is already on, sites should appear in Monitor without further action. Microsoft's Monitor page says metrics are calculated from daily event logs and are not real-time, that unused resources do not appear, and that metrics are available for up to 28 days, which differs from the roadmap's 30 days of history. At the time of writing (December 2026) that page's table of available resources has no Power Pages row.

The item is **In development**, with preview targeted for December CY2026 and general availability for January CY2027.

## Why it matters

Today the Power Pages analytics view in the admin centre (Manage > Products > Power Pages > Analytics (preview)) shows daily, weekly and monthly active users, and only for public sites. Page load time per site gives operations teams a way to tie a deployment to a slowdown, and puts Power Pages beside apps, flows and agents when reviewing tenant health.

If nobody acts, tenants with tenant-level analytics already on get the new list automatically; tenants without it see nothing. The decision worth taking is whether to turn on tenant-level analytics, because it copies aggregated data from environments in every region into the default environment's region, and turning it off later permanently deletes that aggregated data.

## Risk assessment

**Data exposure**
- Tenant-level analytics copies aggregated data from all regions into the default environment's region. Check this against any data residency commitments before enabling it; it is the setting in the controls table.
- Monitor shows resource names only to holders of the environment's System Administrator role. Whether Power Pages metrics include visitor identifiers is not described.

**Security & identity**
- No change: the feature is a read-only admin view and the roadmap describes no new sign-in, connection or permission on sites.

**Autonomy & actions**
- No change: Monitor reports metrics; the roadmap places alerts and recommendations for Power Pages in a later release.

**Change & support**
- Metrics are daily, not real-time, so Monitor is no substitute for live incident monitoring of a site.
- Sites with no runtime activity will not appear, which can look like a missing site in the list.

## Cost and licensing

No licence specific to Power Pages in Monitor is published. The Monitor page ([Monitor the health of your resources](https://learn.microsoft.com/power-platform/admin/monitoring/monitoring-overview)) lists tenant-level analytics, the environment System Administrator role and, optionally, a managed environment as prerequisites, names no licence, and states that Power Platform Monitor doesn't require Azure subscriptions.

The [Tenant-level analytics](https://learn.microsoft.com/power-platform/admin/tenant-level-analytics) page states that using tenant-level analytics is free and comes with no additional cost. Monitor recommendations need a managed environment (the premium governance tier for Power Platform environments; see [Managed Environments](/concepts/managed-environments/)), but the roadmap places Power Pages recommendations in a later release.

The cost that remains is admin time to enable the setting and review the list.

## Scope

- **Who sees it:** Monitor's admin experience is available to Power Platform service and Dynamics 365 admins, who can view Monitor data across the tenant. Viewing resource names needs the environment's System Administrator role.
- **Prerequisite:** tenant-level analytics, turned on by a Power Platform admin, Microsoft 365 Global admin or Delegated admin.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant). The tenant-level analytics page says that feature is pending availability in Government and Sovereign clouds.
- **Platforms:** Web.
- **Release:** preview targeted for December CY2026, general availability for January CY2027.

## Governance guidance

### Before rollout
- Check whether tenant-level analytics is on under Manage > Tenant settings > Analytics in the Power Platform admin center.
- Confirm with your data protection lead that copying aggregated analytics into the default environment's region is acceptable before enabling it.
- Tell Power Pages site owners that daily session and page load metrics will be visible to administrators.

### At rollout
- Open Monitor, select Power Pages and confirm that active production sites appear; expect sites without traffic to be missing.
- Record a page load time baseline for each business-critical site.

### After rollout
- Compare page load time before and after each site deployment.
- Watch the Monitor documentation for Power Pages alerts and recommendations, and for the retention period it gives for Power Pages metrics.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether tenant-level analytics, and so Monitor data including Power Pages metrics, is available</strong><br><small>Tenant</small><br><small class="controls__note">Power Platform admin, Microsoft 365 Global admin or Delegated admin. Turning it off permanently deletes tenant-level aggregated data.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Tenant settings › Analytics › Tenant-level analytics <a href="https://learn.microsoft.com/power-platform/admin/tenant-level-analytics" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The roadmap names tenant-level analytics as the one prerequisite, and that setting covers every Monitor product at once; Microsoft Learn documents no separate switch for Power Pages in Monitor at the time of writing (December 2026). Environment admins aren't able to turn tenant-level analytics off. Turning it off permanently deletes the tenant-level aggregated data, including metrics, user object IDs and resource names. To see site names in Monitor, an administrator needs the System Administrator role in that environment.

## Open questions

- Will Power Pages metrics in Monitor keep 30 days of history, as the roadmap says, or 28 days, as the Monitor page says for metrics generally? Watch the Monitor Learn page.
- Are private sites included, given the existing Power Pages traffic analytics cover public sites only?
- Do makers get a view of their own sites' metrics, as they do for Power Apps, and which setting governs it?
- Will Power Pages recommendations require a managed environment, as Monitor recommendations do today?

<!-- rationale
risk: Low. Read-only daily metrics shown to administrators; the one data point to weigh is that tenant-level analytics copies aggregated data from every region into the default environment's region.
cost: Low. Microsoft states tenant-level analytics is free and Monitor needs no Azure subscription; the Monitor page names no licence, so the known cost is admin time.
impact: Low. Only Power Platform and Dynamics 365 administrators see the new view; site visitors and makers notice nothing.
-->

<!-- verifier-findings (2026-12-20, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing: first paragraph / absence: Microsoft Learn does not yet describe Power Pages in Monitor, so its behaviour is known only from the roadmap. | Found: Monitor for Power Pages is an area of the Power Platform admin center that shows usage and performance metrics for the Power Pages sites in your tenant. ... This feature is in preview. | Fix: Replace the second sentence with 'Microsoft Learn now documents Power Pages in Monitor as a preview, while the roadmap still lists In development, preview targeted for December CY2026 and general availability targeted for January CY2027.' Cite https://learn.microsoft.com/power-pages/admin/monitor-site-usage-performance and https://learn.microsoft.com/power-platform/admin/monitoring/monitor-power-pages. | Source: https://learn.microsoft.com/power-pages/admin/monitor-site-usage-performance
- [unsupported, major] Risk assessment: Security & identity; rationale: risk / behaviour: The Power Pages Monitor feature is read-only. | Found: Searched: Power Platform Monitor read-only admin experience roles Power Pages; Power Platform Monitor read-only. Opened monitoring-overview, monitor-site-usage-performance and monitor-power-pages; they describe viewing metrics but do not explicitly state read-only behaviour. | Fix: Replace 'the feature is a read-only admin view' with 'the roadmap describes an admin metrics view'. Replace 'Read-only daily metrics shown to administrators' in the risk rationale with 'Daily metrics shown to administrators'.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing / behaviour: The planned page load time metric uses P75, the 75th percentile. | Found: The server response time for page requests, measured in seconds at the 75th percentile (P75). | Fix: Add https://learn.microsoft.com/power-pages/admin/monitor-site-usage-performance to sources for the definition of P75. | Source: https://learn.microsoft.com/power-pages/admin/monitor-site-usage-performance
- [supported, minor] What's changing; Open questions / behaviour: The general Monitor page says metrics are available for up to 28 days, differing from the roadmap's 30 days. | Found: Metrics are available for only up to 28 days. | Fix: Add 'The Power Pages preview documentation now states that the site list shows values for the last 30 days, while the general Monitor overview still says up to 28 days.' Cite https://learn.microsoft.com/power-platform/admin/monitoring/monitor-power-pages. Replace the first Open questions bullet with 'The Power Pages preview documentation gives 30 days of metric history; the general Monitor overview still says up to 28 days. Watch for those pages to be reconciled.' | Source: https://learn.microsoft.com/power-platform/admin/monitoring/monitoring-overview
- [supported, minor] Risk assessment: Data exposure; Cost and licensing; Scope; Governance controls / role: Viewing resource or site names in Monitor requires the environment's System Administrator role. | Found: You must be assigned to the system administrator role of the environment to view the name of resources that belong to the environment. | Fix: Replace the site-name requirement with 'The general Monitor overview requires the environment System Administrator role to view resource names. The Power Pages preview page instead lists Power Platform and Dynamics 365 administrators as able to view all tenant sites, and System administrators as able to view sites in their environments.' Cite https://learn.microsoft.com/power-pages/admin/monitor-site-usage-performance and retain both sources rather than treating the general requirement as settled for Power Pages. | Source: https://learn.microsoft.com/power-platform/admin/monitoring/monitoring-overview
- [supported, minor] Cost and licensing / behaviour: Managed Environments provide premium governance capabilities for Power Platform environments. | Found: Managed environments are a suite of premium capabilities that allow admins to manage Power Platform at scale with more control, less effort, and more insights. | Fix: Add https://learn.microsoft.com/power-platform/admin/managed-environment-overview to sources for the premium-capabilities description. | Source: https://learn.microsoft.com/power-platform/admin/managed-environment-overview
- [supported, minor] Governance guidance: Before rollout / admin-path: Manage > Tenant settings > Analytics reaches the pane where tenant-level analytics can be checked. | Found: On the Tenant settings page, select Analytics. In the Analytics pane, turn the Tenant-level analytics option to Enable. | Fix: Complete the checklist path as 'Manage > Tenant settings > Analytics > Tenant-level analytics', matching controls[0].ui. | Source: https://learn.microsoft.com/power-platform/admin/tenant-level-analytics
- [contradicted, minor] rationale: impact / role: Only Power Platform and Dynamics 365 administrators can see the new Power Pages Monitor view. | Found: Role | Sites you can view ... Power Platform administrator | All sites in the tenant ... Dynamics 365 administrator | All sites in the tenant ... System administrator | Only sites in environments where you have the System administrator role | Fix: Replace 'Only Power Platform and Dynamics 365 administrators see the new view' with 'Power Platform and Dynamics 365 administrators can view all tenant sites; System administrators can view sites in environments where they have that role.' Cite https://learn.microsoft.com/power-pages/admin/monitor-site-usage-performance. | Source: https://learn.microsoft.com/power-pages/admin/monitor-site-usage-performance
- [unsupported, minor] rationale: impact / behaviour: Site visitors and makers notice nothing from the new view. | Found: Searched: Power Pages Monitor read-only admin experience roles Power Pages; Power Pages Monitor private identifiers maker. Read monitoring-overview, monitor-site-usage-performance and monitor-power-pages; none states that visitors and makers experience no change. | Fix: Remove 'site visitors and makers notice nothing' from the impact rationale.
-->
