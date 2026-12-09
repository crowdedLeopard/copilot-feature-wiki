---
kind: "concept"
title: "Monitor in the Power Platform admin center: how operational health of apps, flows and agents is measured and alerted"
slug: "monitor-hub"
summary: "Monitor is the Power Platform admin center area that turns runtime activity of apps, flows and agents into daily health metrics, logs, recommendations and threshold alerts. Admins use it to see degraded resources and be told when a metric crosses a limit."
created: "2026-12-09"
updated: "2026-12-09"
version: 1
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
verification:
  status: "held"
  date: "2026-12-09"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 97
  confirmed: 92
  unconfirmed: 1
  contradicted: 4
  attempts: 1
  hash: "47d6873d091f884dc1df1af1ba168a4d"
---

## What it is

**Monitor** is the area of the Power Platform admin center that measures the operational health of apps, flows and agents that people use, such as how often an app opens successfully or a cloud flow run succeeds, and points admins at the resources that need attention. Makers see the same data, but only for resources they can edit.

### How it works

- **Metrics** are calculated by aggregating daily event logs from runtime activity; they are not real-time. Resources nobody uses do not appear. Time-based metrics report the 75th percentile.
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

- **Short history.** Metrics are available for up to 28 days and event logs for up to seven days. Anything older is gone unless it was exported.
- **Turning analytics off deletes data.** Turning off tenant-level analytics permanently deletes the tenant-level aggregation of metrics, user object IDs and resource names, and Monitor has no data without it.
- **Data moves region.** Tenant-level analytics copies data from environments in all regions into the default environment's region. Check this against residency commitments before turning it on.
- **Sovereign clouds.** Tenant-level analytics is pending availability in Government and Sovereign clouds.
- **Alert rule ceiling.** A tenant can hold up to 10 rules with a 1-hour data review period and 50 with a 24-hour period, 60 in all. Turned-off hourly rules still count towards the 10, so an unused hourly rule blocks a new one until it is deleted.
- **Hourly alerts are narrow.** Low-latency (hourly) alerts are in preview, resource-scoped only, one per resource per metric, and not real-time. They cannot feed the connector trigger.
- **Predefined alerts are fixed.** They are on by default, cannot be edited or disabled, and send no notification.
- **Email delivery.** Alert emails come from PowerPlat-noreply@microsoft.com; mail filtering that drops it silences the alert.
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

**Roles.** Power Platform admin, Microsoft 365 Global admin or Delegated admin can turn tenant-level analytics on or off; environment admins cannot turn it off. Admin views of Monitor are for Power Platform service and Dynamics 365 admins, and viewing resource names in an environment needs that environment's System Administrator role. Tenant or environment administrators create and manage Power Platform alert rules; the connector trigger and the export API need a tenant admin. In the Microsoft 365 admin center, Global or Power Platform admins manage app alerts, while AI Admins, Global Reader and AI reader can only view them.

**How they interact.** Tenant-level analytics gates all Monitor data; managed environment status gates recommendations, custom alerts and export. Hourly rules share one tenant-wide allowance of 10.

**What they do not do.** Alerts notify; they do not block, pause or fix a resource. No API for creating alert rules or for the tenant-level analytics switch is documented.

## What to check

- Confirm that tenant-level analytics is enabled under Tenant settings > Analytics, and who approved the cross-region copy.
- List which business-critical apps, flows and agents sit outside a managed environment, since custom alerts and recommendations do not reach them.
- Review the Alert rules tab for turned-off hourly rules and delete the ones that hold slots in the limit of 10.
- Check that alert emails from PowerPlat-noreply@microsoft.com reach their recipients.
- Decide whether metric history beyond 28 days is needed and, if so, who will run the export and where the data will be stored.

## Open questions

- Metrics are kept for up to 28 days on the Monitor overview page, while the export page refers to a 30-day retention window; which figure governs what the export can return?
- Will Monitor, and the tenant-level analytics it depends on, become available in Government and Sovereign clouds, and when?
- Will predefined alerts gain an off switch, and will alert rules gain a documented API?
- Which Power Platform API permission does the export endpoint require, and will environment admins be able to call it?

<!-- verifier-findings (2026-12-09, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risks and limits > Short history, Anything older is gone / behaviour: Metric data older than 28 days is gone unless previously exported. | Found: Monitor retains daily metric aggregates for 30 days. | Fix: Remove 'Anything older is gone unless it was exported.' The page already reports the conflicting 28-day overview and 30-day export documentation in Open questions; it must not additionally assert irreversible loss after 28 days. | Source: https://learn.microsoft.com/power-platform/admin/monitoring/monitor-data-export
- [contradicted, blocker] Risks and limits > Alert rule ceiling / behaviour: A tenant can hold at most 50 daily rules and 10 hourly rules, 60 in all, without an exemption for disabled daily rules. | Found: Alert rules with a 24-hour data review period that are turned off don't count towards the alert rule limit. | Fix: Replace the first sentence with 'The allowance is up to 10 rules with a 1-hour data review period and up to 50 enabled rules with a 24-hour period, 60 counted rules in all; turned-off 24-hour rules do not count towards the limit.' | Source: https://learn.microsoft.com/power-platform/admin/monitoring/alerts
- [contradicted, blocker] Risks and limits > Email delivery; What to check / behaviour: Alert emails for the monitoring experiences described on the page come from PowerPlat-noreply@microsoft.com. | Found: Validate email routing: Ensure recipients can receive emails from azure-noreply@microsoft.com and microsoft-noreply@microsoft.com. | Fix: Narrow the existing sender statement to 'The Power Platform alert-creation instructions name PowerPlat-noreply@microsoft.com.' Add 'For Copilot Managed Runtime app alerts, Microsoft also asks admins to allow microsoft-noreply@microsoft.com and azure-noreply@microsoft.com.' Make the email-routing checklist name these senders too; both cited alerts pages document them. | Source: https://learn.microsoft.com/copilot/managed-runtime/admin/apps/alerts
- [contradicted, blocker] Governance controls > Roles, turn tenant-level analytics on or off / role: The listed admin roles can turn analytics off, without stating the additional licence prerequisite. | Found: Administrators with the following roles and a license can turn off tenant-level analytics: | Fix: Replace the first Roles sentence with 'Power Platform admin, Microsoft 365 Global admin or Delegated admin can enable tenant-level analytics without being a licensed user; turning it off requires one of those roles and a licence. Environment admins cannot turn it off.' | Source: https://learn.microsoft.com/power-platform/admin/tenant-level-analytics
- [unsupported, major] Governance controls > What they do not do / behaviour: Alerts do not block, pause or fix a resource. | Found: Searched: 'Power Platform Monitor alerts automatically fix'; read both cited alerts pages, including connector routing. They document threshold detection, notifications and workflows, but do not state this categorical prohibition on blocking, pausing or fixing a resource. | Fix: Replace 'Alerts notify; they do not block, pause or fix a resource.' with 'Alerts flag threshold crossings and can notify recipients.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] summary; What it is > How it works, Metrics / behaviour: Monitor metrics are calculated by aggregating daily runtime event logs. | Found: Metrics are calculated by aggregating daily event logs from runtime activity; they're not real-time. | Fix: Qualify this as the default: 'Metrics aggregate runtime event logs daily by default; a low-latency alert enables hourly aggregation for its selected resource and metric.' The cited alerts page documents this exception at https://learn.microsoft.com/power-platform/admin/monitoring/alerts#how-low-latency-alerts-work. | Source: https://learn.microsoft.com/power-platform/admin/monitoring/monitoring-overview
- [supported, minor] Cost and licensing, managed environment licensing condition / licensing: Managed Environments carry their own licensing condition. | Found: When you activate managed environments in an environment, all active usage requires one of these standalone licenses or pay-as-you-go meters. | Fix: Add https://learn.microsoft.com/power-platform/admin/managed-environment-licensing to sources. The linked wiki concept is not Microsoft evidence for the licensing condition. | Source: https://learn.microsoft.com/power-platform/admin/managed-environment-licensing
-->
