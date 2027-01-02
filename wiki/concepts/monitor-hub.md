---
kind: "concept"
title: "Monitor in the Power Platform admin center: how operational health of apps, flows and agents is measured and alerted"
slug: "monitor-hub"
summary: "Monitor is the Power Platform admin center area that turns runtime activity of apps, flows and agents into daily health metrics, logs, recommendations and threshold alerts. Admins use it to see degraded resources and be told when a metric crosses a limit."
created: "2026-12-09"
updated: "2026-12-09"
version: 2
tags: ["monitor-hub","monitoring","power-platform-admin-center","power-platform","managed-environments","copilot-managed-runtime","telemetry"]
covers: []
sources:
  - title: "Monitor the health of your resources"
    url: "https://learn.microsoft.com/power-platform/admin/monitoring/monitoring-overview"
    kind: "learn"
  - title: "Create alerts for your resources"
    url: "https://learn.microsoft.com/power-platform/admin/monitoring/alerts"
    kind: "learn"
  - title: "Tenant-level analytics"
    url: "https://learn.microsoft.com/power-platform/admin/tenant-level-analytics"
    kind: "learn"
  - title: "Tenant settings"
    url: "https://learn.microsoft.com/power-platform/admin/tenant-settings"
    kind: "learn"
  - title: "Export Monitor metrics with the Power Platform API"
    url: "https://learn.microsoft.com/power-platform/admin/monitoring/monitor-data-export"
    kind: "learn"
  - title: "Create an alert for an app (preview)"
    url: "https://learn.microsoft.com/copilot/managed-runtime/admin/apps/alerts"
    kind: "learn"
  - title: "Monitor the health of apps in Copilot Managed Runtime"
    url: "https://learn.microsoft.com/copilot/managed-runtime/admin/apps/visibility-monitoring"
    kind: "learn"
  - title: "Licensing requirements for managed environments"
    url: "https://learn.microsoft.com/power-platform/admin/managed-environment-licensing"
    kind: "learn"
related: ["managed-environments","microsoft-power-platform-governance-and-administration-low-latency-alerts-and-metrics-in-m","microsoft-power-platform-governance-and-administration-export-monitor-metrics-via-api-or-p","microsoft-power-platform-governance-and-administration-operational-health-metrics-for-powe"]
controls:
  - governs: "Whether Monitor has any data: tenant-level analytics"
    scope: "tenant"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Tenant settings > Analytics > Tenant-level analytics > Enable"
      docs: "https://learn.microsoft.com/power-platform/admin/tenant-level-analytics"
    api: null
    note: "Power Platform admin, Microsoft 365 Global admin or Delegated admin. Turning it off permanently deletes the tenant-level aggregated data."
  - governs: "Custom alert rule on all resources of a type in an environment"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Monitor > Alerts > + Alert rule > Scope: Environment"
      docs: "https://learn.microsoft.com/power-platform/admin/monitoring/alerts"
    api: null
    note: "Managed environments only. Tenant or environment administrator."
  - governs: "Alert rule on one resource, including the hourly (low-latency) data review period"
    scope: "app"
    ui:
      surface: "Power Platform admin center"
      path: "Monitor > product > resource > + New alert rule > Data review period"
      docs: "https://learn.microsoft.com/power-platform/admin/monitoring/alerts"
    api: null
    note: "Low-latency alerts are in preview. Up to 10 hourly rules per tenant; one per resource per metric."
  - governs: "Turning alert rules on or off, editing or deleting them"
    scope: "tenant"
    ui:
      surface: "Power Platform admin center"
      path: "Monitor > Alerts > Alert rules > Status toggle or More user actions"
      docs: "https://learn.microsoft.com/power-platform/admin/monitoring/alerts"
    api: null
    note: "Turned-off hourly rules still count towards the limit of 10; delete them to free a slot."
  - governs: "Routing triggered custom alerts to a flow and on to other tools"
    scope: "tenant"
    ui:
      surface: "Power Platform admin center"
      path: "Monitor > Alerts > + Alert rule > Notification type > Connector or Email and connector"
      docs: "https://learn.microsoft.com/power-platform/admin/monitoring/alerts"
    api:
      kind: "other"
      call: "Power Platform for Admins V2 connector, When an alert fires trigger"
      docs: "https://learn.microsoft.com/power-platform/admin/monitoring/alerts"
    note: "Preview. Needs a tenant-admin account. Not available for predefined alerts or 1-hour rules."
  - governs: "Exporting Monitor daily metric aggregates out of the service"
    scope: "environment"
    ui: null
    api:
      kind: "power-platform-api"
      call: "POST https://api.powerplatform.com/monitoringhub/environments/{environmentId}/resourceType/{resourceType}/resourceSubType/{resourceSubType}/exports/metrics?api-version=1"
      docs: "https://learn.microsoft.com/power-platform/admin/monitoring/monitor-data-export"
    note: "Preview. Tenant admins only; managed environments; 1 to 10 resource IDs in the resourceIds body property."
  - governs: "Alert rule on a Copilot Managed Runtime app"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Apps > Monitor > + New alert > Select resource > app > Data review period"
      docs: "https://learn.microsoft.com/copilot/managed-runtime/admin/apps/alerts"
    api: null
    note: "Preview. Global or Power Platform admin to create or change; AI Admins, Global Reader and AI reader can view."
confidence: "medium"
dependents: 4
changes:
  - date: "2026-12-09"
    note: "New page explaining Monitor: its data dependency on tenant-level analytics, alert rule limits, metrics export and where each control sits."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 97 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-09"
    note: "Corrected the alert rule limit (turned-off 24-hour rules do not count), the alert email senders, the licence needed to turn off tenant-level analytics and what alerts do; removed the claim that metrics older than 28 days are lost; added the managed environment licensing source."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 110 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 111 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 109 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 118 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 111 statements not yet confirmed"
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 111
  confirmed: 110
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "60e66b5e9abb8c973adf1cb89105ddd3"
---

## What it is

**Monitor** is the area of the Power Platform admin center that measures the operational health of apps, flows and agents that people use, such as how often an app opens successfully or a cloud flow run succeeds, and points admins at the resources that need attention. Makers see the same data, but only for resources they can edit.

### How it works

- **Metrics** aggregate runtime event logs daily by default; a low-latency alert enables hourly aggregation for its selected resource and metric. They are not real-time. Resources nobody uses do not appear. Time-based metrics report the 75th percentile.
- **Logs**: the event logs behind the metrics can be reviewed and downloaded on the **Logs** page, but only logs associated with metric recommendations.
- **Recommendations** come from runtime logs and from static analysis of resource properties, and appear only for resources in a [managed environment](/concepts/managed-environments/).
- **Alerts**: admins set thresholds on metrics. Custom alert rules work only in managed environments; Microsoft's predefined alerts watch high-use resources tenant-wide.
- **Export (preview)**: a Power Platform API endpoint returns daily metric aggregates in OpenTelemetry Protocol JSON (OTLP JSON).

Monitor takes its data from **tenant-level analytics**, a tenant setting that must be turned on.

| Product and resource | In Monitor (admin center) |
| --- | --- |
| Power Apps canvas, model-driven and code apps | Generally available |
| Power Automate cloud and desktop flows | Generally available |
| Copilot Studio agents | Generally available |
| Power Automate work queues, Dataverse, Dynamics 365 apps | Not yet available |

Power Pages sites are not in Microsoft's current availability table; see [Power Pages site health metrics in Monitor](/features/microsoft-power-platform-governance-and-administration-operational-health-metrics-for-powe/).

The Microsoft 365 admin center has its own **Monitor** tab under **Apps** for apps built with Copilot Managed Runtime, with the same metric and alert-rule model. It has one row in the table below.

## Why it matters

Monitor lets an operations team see which apps, flows and agents fail or slow down for users, and be notified when a chosen metric crosses a threshold, without an Azure subscription. Microsoft describes Application Insights as holding a superset of runtime event logs, with customer-defined retention and custom traces, so Monitor is the built-in view rather than a full telemetry service.

Where tenant-level analytics is off, Monitor shows no health metrics, logs or recommendations. In environments that are not managed, metrics and logs appear but recommendations do not, and custom alert rules cannot be placed there. Predefined alerts still cover high-use resources, but they send no notification, so someone has to open Monitor to see them.

## Cost and licensing

Microsoft states that tenant-level analytics, which Monitor depends on, is free and comes with no additional cost, and that Power Platform Monitor doesn't require Azure subscriptions. A separate licence or meter for Monitor itself is not documented.

Recommendations, custom alerts and the metrics export all need a managed environment, which carries its own licensing condition: see [Managed Environments](/concepts/managed-environments/). A charge for the export API is not documented; exported data goes to a destination the organisation manages, at its own storage cost.

## Risks and limits

- **Short history.** Metrics are available for up to 28 days and event logs for up to seven days.
- **Turning analytics off deletes data.** Turning off tenant-level analytics permanently deletes the tenant-level aggregation of metrics, user object IDs and resource names, and Monitor has no data without it.
- **Data moves region.** Tenant-level analytics copies data from environments in all regions into the default environment's region. Check this against residency commitments before turning it on.
- **Sovereign clouds.** Tenant-level analytics is pending availability in Government and Sovereign clouds.
- **Alert rule ceiling.** The allowance is up to 10 rules with a 1-hour data review period and up to 50 enabled rules with a 24-hour period, 60 counted rules in all; turned-off 24-hour rules do not count towards the limit. Turned-off hourly rules still count towards the 10, so an unused hourly rule blocks a new one until it is deleted.
- **Hourly alerts are narrow.** Low-latency (hourly) alerts are in preview, resource-scoped only, one per resource per metric, and not real-time. They cannot feed the connector trigger.
- **Predefined alerts are fixed.** They are on by default, cannot be edited or disabled, and send no notification.
- **Email delivery.** The Power Platform alert-creation instructions name PowerPlat-noreply@microsoft.com. For Copilot Managed Runtime app alerts, Microsoft also asks admins to allow microsoft-noreply@microsoft.com and azure-noreply@microsoft.com. Mail filtering that drops these senders silences the alert.
- **Export is a preview pull.** Only tenant admins can call it, from managed environments, for 1 to 10 resource IDs per request and dates within the last 30 days. Microsoft says preview features aren't meant for production use.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Monitor has any data: tenant-level analytics</strong><br><small>Tenant</small><br><small class="controls__note">Power Platform admin, Microsoft 365 Global admin or Delegated admin. Turning it off permanently deletes the tenant-level aggregated data.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Tenant settings › Analytics › Tenant-level analytics › Enable <a href="https://learn.microsoft.com/power-platform/admin/tenant-level-analytics" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Custom alert rule on all resources of a type in an environment</strong><br><small>Environment</small><br><small class="controls__note">Managed environments only. Tenant or environment administrator.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Monitor › Alerts › + Alert rule › Scope: Environment <a href="https://learn.microsoft.com/power-platform/admin/monitoring/alerts" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Alert rule on one resource, including the hourly (low-latency) data review period</strong><br><small>App</small><br><small class="controls__note">Low-latency alerts are in preview. Up to 10 hourly rules per tenant; one per resource per metric.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Monitor › product › resource › + New alert rule › Data review period <a href="https://learn.microsoft.com/power-platform/admin/monitoring/alerts" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Turning alert rules on or off, editing or deleting them</strong><br><small>Tenant</small><br><small class="controls__note">Turned-off hourly rules still count towards the limit of 10; delete them to free a slot.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Monitor › Alerts › Alert rules › Status toggle or More user actions <a href="https://learn.microsoft.com/power-platform/admin/monitoring/alerts" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Routing triggered custom alerts to a flow and on to other tools</strong><br><small>Tenant</small><br><small class="controls__note">Preview. Needs a tenant-admin account. Not available for predefined alerts or 1-hour rules.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Monitor › Alerts › + Alert rule › Notification type › Connector or Email and connector <a href="https://learn.microsoft.com/power-platform/admin/monitoring/alerts" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Power Platform for Admins V2 connector, When an alert fires trigger</code> <a href="https://learn.microsoft.com/power-platform/admin/monitoring/alerts" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Exporting Monitor daily metric aggregates out of the service</strong><br><small>Environment</small><br><small class="controls__note">Preview. Tenant admins only; managed environments; 1 to 10 resource IDs in the resourceIds body property.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>Power Platform API</strong><br><code>POST https://api.powerplatform.com/monitoringhub/environments/{environmentId}/resourceType/{resourceType}/resourceSubType/{resourceSubType}/exports/metrics?api-version=1</code> <a href="https://learn.microsoft.com/power-platform/admin/monitoring/monitor-data-export" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Alert rule on a Copilot Managed Runtime app</strong><br><small>App</small><br><small class="controls__note">Preview. Global or Power Platform admin to create or change; AI Admins, Global Reader and AI reader can view.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Apps › Monitor › + New alert › Select resource › app › Data review period <a href="https://learn.microsoft.com/copilot/managed-runtime/admin/apps/alerts" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

**Roles.** Power Platform admin, Microsoft 365 Global admin or Delegated admin can enable tenant-level analytics without being a licensed user; turning it off requires one of those roles and a licence. Environment admins cannot turn it off. Admin views of Monitor are for Power Platform service and Dynamics 365 admins, and viewing resource names in an environment needs that environment's System Administrator role. Tenant or environment administrators create and manage Power Platform alert rules; the connector trigger and the export API need a tenant admin. In the Microsoft 365 admin center, Global or Power Platform admins manage app alerts, while AI Admins, Global Reader and AI reader can only view them.

**How they interact.** Tenant-level analytics gates all Monitor data; managed environment status gates recommendations, custom alerts and export. Hourly rules share one tenant-wide allowance of 10.

**What they do not do.** Alerts flag threshold crossings and can notify recipients. No API for creating alert rules or for the tenant-level analytics switch is documented.

## What to check

- Confirm that tenant-level analytics is enabled under Tenant settings > Analytics, and who approved the cross-region copy.
- List which business-critical apps, flows and agents sit outside a managed environment, since custom alerts and recommendations do not reach them.
- Review the Alert rules tab for turned-off hourly rules and delete the ones that hold slots in the limit of 10.
- Check that alert emails from PowerPlat-noreply@microsoft.com, microsoft-noreply@microsoft.com and azure-noreply@microsoft.com reach their recipients.
- Decide whether metric history beyond 28 days is needed and, if so, who will run the export and where the data will be stored.

## Open questions

- Metrics are kept for up to 28 days on the Monitor overview page, while the export page refers to a 30-day retention window; which figure governs what the export can return?
- Will Monitor, and the tenant-level analytics it depends on, become available in Government and Sovereign clouds, and when?
- Will predefined alerts gain an off switch, and will alert rules gain a documented API?
- Which Power Platform API permission does the export endpoint require, and will environment admins be able to call it?

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What it is: opening paragraph / behaviour: Makers see monitoring data only for resources they can edit. | Found: Makers can view only metrics and logs for which they have edit privileges. ... In addition to the tenant-level analytics setting, the environment-level Analytics data available to Makers setting must be turned on. | Fix: Replace 'Makers see the same data, but only for resources they can edit' with 'For Power Apps, makers can view metrics and logs for resources they can edit when tenant-level analytics and the environment-level Analytics data available to Makers setting are enabled.' | Source: https://learn.microsoft.com/power-platform/admin/monitoring/monitor-power-apps
- [supported, minor] What it is: Power Pages paragraph / availability: The cited Monitor overview's availability table does not list Power Pages sites. | Found: Product | Resource | Availability in the Power Platform admin center ... Power Apps ... Power Automate ... Dataverse ... Copilot Studio ... Dynamics 365 | Fix: Replace the sentence with 'The Monitor overview's availability table does not list Power Pages sites, but Microsoft's Power Pages monitoring documentation describes their usage and performance metrics as available in preview.' Keep the existing briefing link. The supporting page is https://learn.microsoft.com/power-pages/admin/monitor-site-usage-performance. | Source: https://learn.microsoft.com/power-platform/admin/monitoring/monitoring-overview
- [supported, minor] What it is: Microsoft 365 admin center paragraph / admin-path: Microsoft 365 admin center provides Monitor under Apps for Copilot Managed Runtime app health. | Found: go to the Monitor page under Apps in the Microsoft 365 admin center. ... App open success rate ... Preview ... Time to interactive (TTI) ... Preview | Fix: Replace the paragraph's first sentence with 'The Microsoft 365 admin center has its own Monitor tab under Apps for apps built with Copilot Managed Runtime; its health metrics and app alerts are in preview and use the same daily/hourly metric and threshold-alert model.' Keep the following sentence. | Source: https://learn.microsoft.com/copilot/managed-runtime/admin/apps/visibility-monitoring
- [supported, minor] controls[0].note; Governance controls: Roles / role: Power Platform admin, Microsoft 365 Global admin or Delegated admin can enable tenant-level analytics. | Found: A member of one of the following admin roles is required to turn on tenant-level analytics: Power Platform admin; Microsoft 365 Global admin; Delegated admin | Fix: Keep the analytics-specific role list and add: 'The general Tenant settings page lists Power Platform Administrator and Dynamics 365 Administrator for access, whereas the analytics-specific instructions list the roles above.' The differing source is https://learn.microsoft.com/power-platform/admin/tenant-settings. | Source: https://learn.microsoft.com/power-platform/admin/tenant-level-analytics
- [supported, minor] sources; What it is: opening paragraph and Power Pages paragraph / behaviour: Some supported statements and their necessary qualifications rely on Microsoft pages not included in sources. | Found: App open success rate | A percentage that describes how often end users are able to successfully open the app. ... Makers can view only metrics and logs for which they have edit privileges. | Fix: Add these sources: https://learn.microsoft.com/power-platform/admin/monitoring/monitor-power-apps ('Metrics and recommendations for Power Apps'); https://learn.microsoft.com/power-platform/admin/monitoring/monitor-power-automate ('Metrics and recommendations for Power Automate'); https://learn.microsoft.com/power-pages/admin/monitor-site-usage-performance ('Monitor site usage and performance in Power Platform admin center (preview)'). They support the app-open and flow-success definitions, maker-access qualification and current Power Pages preview documentation. | Source: https://learn.microsoft.com/power-platform/admin/monitoring/monitor-power-apps
- [contradicted, minor] What to check: managed-environment inventory; Governance controls table / consistency: Every checklist instruction to take stock of a control has a corresponding controls-table row. | Found: List which business-critical apps, flows and agents sit outside a managed environment ... The table contains analytics, alert creation, rule management, connector routing and export rows, but no managed-environment status row. | Fix: Remove the What to check bullet beginning 'List which business-critical apps, flows and agents sit outside a managed environment'. It asks readers to take stock of managed-environment status without a corresponding control row. Do not add a row.
-->
