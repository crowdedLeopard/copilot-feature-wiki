---
title: "Power Platform and Microsoft 365 admin centres: hourly low-latency alert rules and metrics in Monitor"
slug: "microsoft-power-platform-governance-and-administration-low-latency-alerts-and-metrics-in-m"
roadmapId: 581785
topic: "power-platform"
products: ["Microsoft Power Platform governance and administration","Microsoft 365 admin center"]
summary: "Admins can set an alert rule's Data review period to 1 hour so Monitor checks a chosen app, flow or agent metric hourly. Up to 10 hourly rules per tenant in each admin centre; nothing changes until an admin creates one."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "March CY2027"
previewDate: "November CY2026"
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Power Platform alerts can be placed only on managed environments, which Learn lists as an entitlement of Power Apps Premium, Power Automate Premium, Microsoft Copilot Studio and other standalone licences. No separate licence or charge for hourly rules is published."
audiences: ["power-platform-admin","m365-admin","service-owner"]
tags: ["monitor-hub","monitoring","power-platform-admin-center","m365-admin-center","managed-environments","copilot-managed-runtime","canvas-apps","code-apps","model-driven-apps","power-automate","copilot-studio"]
sources:
  - title: "Microsoft 365 Roadmap 581785"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=581785"
    kind: "roadmap"
  - title: "Create alerts for your resources"
    url: "https://learn.microsoft.com/power-platform/admin/monitoring/alerts"
    kind: "learn"
  - title: "Create an alert for an app (preview)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/apps/alerts"
    kind: "learn"
  - title: "Monitor the health of apps in Copilot Managed Runtime"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/apps/visibility-monitoring"
    kind: "learn"
  - title: "Licensing requirements for managed environments"
    url: "https://learn.microsoft.com/power-platform/admin/managed-environment-licensing"
    kind: "learn"
  - title: "Enable managed environments"
    url: "https://learn.microsoft.com/power-platform/admin/managed-environment-enable"
    kind: "learn"
  - title: "Monitoring Hub - REST API (Power Platform API)"
    url: "https://learn.microsoft.com/rest/api/power-platform/monitoringhub/monitoring-hub"
    kind: "docs"
  - title: "Hourly (low-latency) alert rule on a Power Platform app, flow or agent (Power Platform admin center)"
    url: "https://learn.microsoft.com/power-platform/admin/monitoring/alerts#create-a-low-latency-alert"
    kind: "learn"
  - title: "Turning off, editing or deleting Power Platform alert rules (frees hourly slots only when deleted) (Power Platform admin center)"
    url: "https://learn.microsoft.com/power-platform/admin/monitoring/alerts#where-do-i-manage-my-created-alerts"
    kind: "learn"
  - title: "Turning off, editing or deleting Copilot Managed Runtime app alert rules (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/apps/alerts#how-to-manage-alert-rules"
    kind: "learn"
videos: []
related: ["managed-environments","power-pages-track-power-pages-performance-and-usage-with-monitor-hub","power-apps-monitor-generative-pages-with-out-of-the-box-application-insights-telemetry"]
controls:
  - governs: "Hourly (low-latency) alert rule on a Power Platform app, flow or agent"
    scope: "other"
    ui:
      surface: "Power Platform admin center"
      path: "Monitor > product > resource > + New alert rule > Data review period"
      docs: "https://learn.microsoft.com/power-platform/admin/monitoring/alerts#create-a-low-latency-alert"
    api: null
    note: "Preview. Select 1 Hour; Scope must be Resource. Tenant or environment administrator; resource must be in a managed environment."
  - governs: "Hourly (low-latency) alert rule on a Copilot Managed Runtime app"
    scope: "app"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Apps > Monitor > + New alert > Data review period"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/apps/alerts"
    api: null
    note: "Preview. Select 1 hour. Global or Power Platform admin; AI Admins, Global Reader and AI reader can only view."
  - governs: "Turning off, editing or deleting Power Platform alert rules (frees hourly slots only when deleted)"
    scope: "tenant"
    ui:
      surface: "Power Platform admin center"
      path: "Monitor > Alerts > Alert rules"
      docs: "https://learn.microsoft.com/power-platform/admin/monitoring/alerts#where-do-i-manage-my-created-alerts"
    api: null
    note: "Hourly rules that are turned off still count towards the limit of 10."
  - governs: "Turning off, editing or deleting Copilot Managed Runtime app alert rules"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Apps > Monitor > Alert rules"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/apps/alerts#how-to-manage-alert-rules"
    api: null
    note: "Hourly rules that are turned off count towards the limit of 10."
  - governs: "Whether an environment is a managed environment (prerequisite for Power Platform alerts)"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Environments > environment > Enable Managed Environments"
      docs: "https://learn.microsoft.com/power-platform/admin/managed-environment-enable"
    api:
      kind: "powershell"
      call: "Set-AdminPowerAppEnvironmentGovernanceConfiguration -EnvironmentName <EnvironmentID> -UpdatedGovernanceConfiguration $GovernanceConfiguration"
      docs: "https://learn.microsoft.com/power-platform/admin/managed-environment-enable"
    note: "Power Platform Administrator or Dynamics 365 Administrator role. All active usage in a managed environment then needs a qualifying licence."
confidence: "high"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2026-12-01T23:59:32"
changes:
  - date: "2026-12-02"
    note: "New briefing: hourly low-latency alert rules in Monitor for Power Platform resources and Copilot Managed Runtime apps, with limits, roles and the Managed Environments prerequisite."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 72 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-02"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 72
  confirmed: 68
  unconfirmed: 2
  contradicted: 2
  attempts: 1
  hash: "082976dc2251fa3ec222c1c39eebf7e7"
---

## What's changing

Monitor, the operational health area of the Power Platform admin center and of the Microsoft 365 admin center, can evaluate an alert rule every hour instead of once a day. By default Monitor metrics are 24-hour aggregates and alerts are evaluated after each new daily aggregate. When an admin creates a resource-scoped alert rule and sets **Data review period** to **1 Hour**, Monitor turns on hourly aggregation for that one metric on that one resource, and the rule can fire each hour its condition is met. Microsoft calls these low-latency alerts and states they are not real-time.

In the Power Platform admin center the supported metrics are: canvas and code apps (time to interactive, app open success rate, data request success rate, data request latency), model-driven apps (app open success rate), cloud flows (success rate) and agents (agent session success rate). In the Microsoft 365 admin center, low-latency alerts support all metrics Monitor offers for Copilot Managed Runtime apps: app open success rate, time to interactive, app session count, data request success rate and data request latency. The resource's chart gains a **Review period** of **1 hour** that shows the last 24 hours; list pages and metric summaries keep showing 24-hour aggregates.

Each tenant can have up to 10 low-latency alerts in each experience, and only one per resource per metric. Hourly rules that are turned off still count towards the 10. Hourly rules do not run an on-demand evaluation when created; the first check runs after the first full hour with at least one data point.

The roadmap item is **In development**, with preview targeted for November CY2026 and general availability targeted for March CY2027, in the Worldwide (Standard Multi-Tenant) cloud. Microsoft Learn already documents low-latency alerts on both admin centres as a preview feature, and the Microsoft 365 admin center alerts page is marked as prerelease documentation subject to change.

## Why it matters

This shortens the time between a production app, flow or agent degrading and an admin hearing about it from up to a day to roughly an hour, for a small number of resources. The 10-rule allowance per experience is the real constraint: it is shared across the tenant, disabled hourly rules still consume it, and one hourly rule per resource per metric is allowed. Expect competition for slots between teams, so decide who owns the allocation before the first rules are created.

If nobody acts, nothing changes: hourly evaluation only exists for rules an admin creates with a 1 hour Data review period. Two gaps matter for operations teams. Hourly alerts cannot yet be routed through the **When an alert fires** trigger on the Power Platform for Admins V2 connector, so they reach people by email or by someone checking Monitor; and in the Power Platform admin center, only resources in a managed environment offer **+ New alert rule**.

## Risk assessment

**Data exposure**
- Alert emails go to the admin who creates the rule and up to four other recipients (Power Platform) or up to five users or security groups (Microsoft 365). Choose recipients who should see alert details for the resources monitored.
- No new data source: hourly rules aggregate the same runtime metrics Monitor already uses, at a finer grain, for one metric on one resource.

**Security & identity**
- In the Power Platform admin center, tenant administrators and environment administrators can create and manage alerts, so environment admins can use the tenant's 10 hourly slots. In the Microsoft 365 admin center, only Global and Power Platform admins can create alerts; AI Admins, Global Reader and AI reader can view them.

**Autonomy & actions**
- No change: an alert rule notifies; it does not change, stop or restart the resource. Hourly rules cannot yet start a Power Automate flow through the **When an alert fires** trigger.

**Change & support**
- A low-latency alert emails when it fires, then sends a reminder every four hours while the issue continues, for up to seven days. Recipients must be able to receive mail from the senders Microsoft lists, including **azure-noreply@microsoft** for hourly rules in the Microsoft 365 admin center.
- The hourly chart covers the last 24 hours only, and Monitor's data export covers daily aggregates only, so hourly history is not kept for later review.

## Cost and licensing

**Licence.** The Power Platform alerts page lists as prerequisites a tenant or environment administrator role, a managed environment and the new Power Platform admin center. The Managed Environments licensing page states that managed environments are included as an entitlement in Power Apps Premium, Power Automate Premium, Microsoft Copilot Studio, Copilot Studio for Microsoft 365 Copilot (only for features related to Copilot Studio), Power Pages and several Dynamics 365 licences, and that once an environment is managed, all active usage requires one of those licences or a qualifying pay-as-you-go meter. Turning on Managed Environments only to gain alerts can therefore create a licence requirement for every user of that environment.

**Meter.** Microsoft publishes no meter or charge for low-latency alerts on either alerts page at the time of writing (December 2026). The Copilot Managed Runtime monitoring page states that Monitor in the Microsoft 365 admin center does not require Azure subscriptions; neither Microsoft 365 page names a licence for Monitor alerts.

**Caps.** The limit of 10 hourly and 50 daily rules (60 in total) per tenant bounds how many rules exist; it is not a spending control.

**Indirect costs.** Admin time to choose resources, set thresholds and handle reminder emails every four hours during an incident.

## Scope

- **Resources:** one named canvas app, code app, model-driven app, cloud flow or agent per rule in the Power Platform admin center; one Copilot Managed Runtime app per rule in the Microsoft 365 admin center. Environment-scoped rules cannot use the 1 hour period.
- **Environments:** all environment types, but only managed environments support Power Platform alerts, including the default environment if it is managed.
- **Roles:** Tenant administrator or Environment administrator (Power Platform admin center); Global admin or Power Platform admin (Microsoft 365 admin center).
- **Limits:** up to 10 hourly rules per tenant in each experience; one hourly rule per resource per metric.
- **Clouds and platforms:** the roadmap item lists Worldwide (Standard Multi-Tenant) and Web.
- **Status:** preview on Microsoft Learn; the roadmap targets general availability for March CY2027.

## Governance guidance

### Before rollout
- Agree who in the tenant may claim the 10 hourly rule slots in each admin centre, since environment admins can create Power Platform alerts.
- Check that the production apps, flows and agents you want to watch sit in managed environments, and confirm the licence consequence before enabling Managed Environments on any that do not.
- Confirm that recipient mailboxes accept mail from PowerPlat-noreply@microsoft.com, microsoft-noreply@microsoft.com and azure-noreply@microsoft.

### At rollout
- Create hourly rules from the resource pane in Monitor with **Data review period** set to **1 Hour**, starting with the few resources where same-day detection matters most.
- Name rules consistently, for example by environment, product and metric, so the Alert rules tab shows who owns each one.
- Keep alerts that must start a Power Automate flow on a 24 hours Data review period, because hourly rules cannot yet use the **When an alert fires** trigger.

### After rollout
- Review the Alert rules tab in each admin centre and delete hourly rules nobody uses; turning them off does not free a slot.
- Investigate an hourly firing within its 24-hour chart window, because hourly data cannot be exported or viewed further back.
- Check the Power Platform alerts page for routing hourly alerts through the connector trigger, which Microsoft expects by January 2027.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Hourly (low-latency) alert rule on a Power Platform app, flow or agent</strong><br><small class="controls__note">Preview. Select 1 Hour; Scope must be Resource. Tenant or environment administrator; resource must be in a managed environment.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Monitor › product › resource › + New alert rule › Data review period <a href="https://learn.microsoft.com/power-platform/admin/monitoring/alerts#create-a-low-latency-alert" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Hourly (low-latency) alert rule on a Copilot Managed Runtime app</strong><br><small>App</small><br><small class="controls__note">Preview. Select 1 hour. Global or Power Platform admin; AI Admins, Global Reader and AI reader can only view.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Apps › Monitor › + New alert › Data review period <a href="https://learn.microsoft.com/microsoft-365/admin/manage/apps/alerts" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Turning off, editing or deleting Power Platform alert rules (frees hourly slots only when deleted)</strong><br><small>Tenant</small><br><small class="controls__note">Hourly rules that are turned off still count towards the limit of 10.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Monitor › Alerts › Alert rules <a href="https://learn.microsoft.com/power-platform/admin/monitoring/alerts#where-do-i-manage-my-created-alerts" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Turning off, editing or deleting Copilot Managed Runtime app alert rules</strong><br><small>Tenant</small><br><small class="controls__note">Hourly rules that are turned off count towards the limit of 10.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Apps › Monitor › Alert rules <a href="https://learn.microsoft.com/microsoft-365/admin/manage/apps/alerts#how-to-manage-alert-rules" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether an environment is a managed environment (prerequisite for Power Platform alerts)</strong><br><small>Environment</small><br><small class="controls__note">Power Platform Administrator or Dynamics 365 Administrator role. All active usage in a managed environment then needs a qualifying licence.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Environments › environment › Enable Managed Environments <a href="https://learn.microsoft.com/power-platform/admin/managed-environment-enable" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-AdminPowerAppEnvironmentGovernanceConfiguration -EnvironmentName &lt;EnvironmentID&gt; -UpdatedGovernanceConfiguration $GovernanceConfiguration</code> <a href="https://learn.microsoft.com/power-platform/admin/managed-environment-enable" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Rules are created per resource, not by a tenant switch: hourly evaluation exists only where an admin has created a rule with a 1 hour Data review period. In the Power Platform admin center, **+ New alert rule** appears only for resources in a managed environment, so the Managed Environments row is the gate. Tenant and environment administrators can create and manage Power Platform alerts; in the Microsoft 365 admin center, Global and Power Platform admins can, and AI Admins, Global Reader and AI reader have view-only access. Hourly rules that are turned off still count towards the limit of 10, whereas 24-hour rules that are turned off do not count towards the limit. The Power Platform API Monitoring Hub group documents an On Alert Triggered operation, which reacts to a fired alert; Microsoft Learn documents no Power Platform API, Power Platform CLI or Microsoft Graph operation that creates or edits Monitor alert rules at the time of writing (December 2026).

## Open questions

- Will the 10-rule allowance per experience change between preview and general availability (targeted March CY2027)? Watch the Power Platform alerts page and Message center.
- When will hourly alerts work with the **When an alert fires** trigger on the Power Platform for Admins V2 connector, which Microsoft expects by January 2027?
- Will Microsoft publish an API or CLI command to create and edit alert rules, so hourly rules can be deployed and audited as code?
- Will Monitor alerts in the Microsoft 365 admin center carry any licence requirement for Copilot Managed Runtime apps once the feature leaves preview?

<!-- rationale
risk: Low. Hourly evaluation only starts when an admin creates a resource-scoped rule with a 1 hour Data review period; it reads health metrics Monitor already produces and changes no app, flow or agent.
cost: Low. Microsoft publishes no separate licence, meter or charge for hourly rules; the cost shown is admin time, plus Managed Environments licensing for any Power Platform resource not already in a managed environment.
impact: Low. Only tenant, environment, Global or Power Platform admins and the up to five email recipients named on each rule notice the change.
-->

<!-- verifier-findings (2026-12-02, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[4].note; Governance controls table / licensing: All active usage in a managed environment needs a qualifying licence, without the meter alternative stated in the body. | Found: Pay-as-you-go meters for Power Apps per app, Power Pages, and Copilot Studio also qualify. When you activate managed environments in an environment, all active usage requires one of these standalone licenses or pay-as-you-go meters. | Fix: Replace the final sentence of controls[4].note and its rendered counterpart with: 'All active usage in a managed environment then needs a qualifying standalone licence or pay-as-you-go meter.' | Source: https://learn.microsoft.com/power-platform/admin/managed-environment-licensing
- [unsupported, blocker] Risk assessment: Change & support / behaviour: Hourly history is not kept for later review. | Found: Searched: '"Power Platform" "hourly" "alert" "retention"'; read both alerts pages and Monitor export/overview search excerpts. Found chart and export limits, but no statement that hourly history is not retained. | Fix: Remove ', so hourly history is not kept for later review'. Keep the supported statement that the hourly chart covers only the last 24 hours and export covers daily aggregates only; do not infer storage retention from those limits.
- [unsupported, major] Risk assessment: Autonomy & actions; rationale: risk / behaviour: The hourly alert mechanism monitors thresholds and notifies rather than changing, stopping or restarting the monitored resource. | Found: Searched: '"Power Platform" "alerts" "restart" "Monitor"'; read both alerts pages and monitoring search excerpts. They describe thresholds and notifications, not an explicit guarantee that resource state cannot change. | Fix: Replace 'No change: an alert rule notifies; it does not change, stop or restart the resource' with 'Alert rules notify administrators when monitored metrics pass configured thresholds.' Remove 'and changes no app, flow or agent' from the risk rationale.
- [contradicted, blocker] Cost and licensing: Caps / behaviour: The 10-hourly and 50-daily allowance bounds how many rules exist to 60 in total. | Found: Hourly alert rules that are turned off count towards the limit of 10. 24 hour alert rules that are turned off do not count towards the limit of 50. | Fix: Replace the Caps sentence with: 'The allowance is up to 10 hourly rules, including turned-off hourly rules, and up to 50 turned-on daily rules per tenant in each experience; turned-off daily rules do not count. This is a rule allowance, not a spending control.' | Source: https://learn.microsoft.com/microsoft-365/admin/manage/apps/alerts
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls table / admin-path: The Microsoft 365 hourly-rule path is Apps > Monitor > + New alert > Data review period. | Found: Select + New alert to open the alert configuration panel. In the Alert rule name, enter a name for the alert. Select Select resource, and then select the app that you want to monitor. | Fix: Expand controls[1].ui.path and the rendered path to 'Apps > Monitor > + New alert > Select resource > app > Data review period'. The omitted step selects the resource; the existing route is otherwise correct. | Source: https://learn.microsoft.com/microsoft-365/admin/manage/apps/alerts
- [supported, minor] controls[2].ui; Governance controls table; Governance guidance: After rollout / admin-path: Power Platform rules are managed under Monitor > Alerts > Alert rules. | Found: Manage your existing alert rules in the Alert rules tab. Use the More user actions icon to see options for editing or deleting your alert rule. Turn your alert rule on or off by using the toggle in the Status column. | Fix: Retain the route and append to controls[2].note and its rendered counterpart: 'On Alert rules, use the rule's Status toggle to turn it on or off, or More user actions to edit or delete it.' | Source: https://learn.microsoft.com/power-platform/admin/monitoring/alerts#where-do-i-manage-my-created-alerts
- [supported, minor] controls[3].ui; Governance controls table; Governance guidance: After rollout / admin-path: Microsoft 365 rules are managed under Apps > Monitor > Alert rules. | Found: You can manage your alert rules by going to Monitor under Apps and then selecting the Alert rules tab. You can turn your alert rules on or off and edit and delete them. To edit or delete, select the menu option and select the desired action. | Fix: Retain the route and append to controls[3].note and its rendered counterpart: 'On Alert rules, turn rules on or off; to edit or delete a rule, open its menu and select the desired action.' | Source: https://learn.microsoft.com/microsoft-365/admin/manage/apps/alerts#how-to-manage-alert-rules
- [supported, minor] controls[4].ui; Governance controls table / admin-path: Managed Environments is enabled through Manage > Environments > environment > Enable Managed Environments. | Found: In the navigation pane, select Manage, and then in the Manage pane, select Environments. Select the ellipsis next to an environment, and then in the menu, select Enable Managed Environments. | Fix: Replace controls[4].ui.path and its rendered counterpart with 'Manage > Environments > environment ellipsis > Enable Managed Environments'. The omitted ellipsis is not a blocker. | Source: https://learn.microsoft.com/power-platform/admin/managed-environment-enable
- [supported, minor] Risk assessment: Change & support; Governance guidance: Before rollout / behaviour: The documented hourly Microsoft 365 alert sender is azure-noreply@microsoft. | Found: azure-noreply@microsoft for alerts with a 1 hour review period. ... Ensure recipients can receive emails from azure-noreply@microsoft.com and microsoft-noreply@microsoft.com. | Fix: Keep the quoted sender wording, but add: 'The same Microsoft 365 alerts page lists azure-noreply@microsoft.com in its Validate email routing guidance.' Include that complete address in the Before rollout mail-routing check. | Source: https://learn.microsoft.com/microsoft-365/admin/manage/apps/alerts
-->
