---
title: "Power Platform Monitor: route alert notifications to Teams, SMS or work items through a Power Automate trigger"
slug: "microsoft-power-platform-governance-and-administration-route-monitor-alert-notifications-t"
roadmapId: 581767
topic: "power-platform"
products: ["Microsoft Power Platform governance and administration"]
summary: "A new When an alert fires trigger lets tenant admins send Power Platform Monitor custom alerts to any connector destination through a cloud flow. Nothing is routed until an admin opts a rule in and builds the flow."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2027"
previewDate: "November CY2026"
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "The trigger's connector is Standard class, and Microsoft 365 seeded licences entitle users to run cloud flows with standard connectors. Premium destination connectors, or running the flow in a Managed Environment, need a qualifying user licence such as Power Automate Premium, or allocated per-flow capacity."
audiences: ["power-platform-admin","service-owner"]
tags: ["power-platform","power-automate","monitoring","power-platform-admin-center","connectors","managed-environments","data-policies"]
sources:
  - title: "Microsoft 365 Roadmap 581767"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=581767"
    kind: "roadmap"
  - title: "Create alerts for your resources"
    url: "https://learn.microsoft.com/power-platform/admin/monitoring/alerts"
    kind: "learn"
  - title: "Power Platform for Admins V2"
    url: "https://learn.microsoft.com/connectors/powerplatformadminv2/"
    kind: "docs"
  - title: "Monitoring Hub - On Alert Triggered"
    url: "https://learn.microsoft.com/rest/api/power-platform/monitoringhub/monitoring-hub/on-alert-triggered"
    kind: "docs"
  - title: "Monitoring Hub"
    url: "https://learn.microsoft.com/rest/api/power-platform/monitoringhub/monitoring-hub"
    kind: "docs"
  - title: "Deep dive on specific licenses"
    url: "https://learn.microsoft.com/power-platform/admin/power-automate-licensing/deep-dive-on-specific-license"
    kind: "learn"
  - title: "Licensing requirements for managed environments"
    url: "https://learn.microsoft.com/power-platform/admin/managed-environment-licensing"
    kind: "learn"
  - title: "Implement a data policy strategy"
    url: "https://learn.microsoft.com/power-platform/guidance/adoption/dlp-strategy"
    kind: "learn"
  - title: "Tutorial: Land Copilot Credit usage reports in a Microsoft Fabric lakehouse (preview)"
    url: "https://learn.microsoft.com/power-platform/admin/programmability-tutorial-copilot-credit-fabric"
    kind: "learn"
  - title: "Power Platform inventory schema reference"
    url: "https://learn.microsoft.com/power-platform/admin/inventory-schema"
    kind: "learn"
  - title: "Which connectors a flow can combine with Power Platform for Admins V2 (data policy group) (Power Platform admin center)"
    url: "https://learn.microsoft.com/power-platform/admin/prevent-data-loss"
    kind: "learn"
  - title: "Which connectors a flow can combine with Power Platform for Admins V2 (data policy group) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/add-connectorstopolicy"
    kind: "learn"
  - title: "Which cloud flows are started by the Power Platform for Admins V2 connector (Power Platform admin center)"
    url: "https://learn.microsoft.com/power-platform/admin/power-platform-inventory"
    kind: "learn"
  - title: "Which cloud flows are started by the Power Platform for Admins V2 connector (Power Platform API)"
    url: "https://learn.microsoft.com/power-platform/admin/inventory-api"
    kind: "learn"
videos: []
related: ["microsoft-power-platform-governance-and-administration-export-monitor-metrics-via-api-or-p","managed-environments","connectors","microsoft-power-platform-governance-and-administration-operational-health-metrics-for-powe"]
controls:
  - governs: "Which alert rules send their firings to the When an alert fires trigger (notification type)"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Monitor > Alerts > + Alert rule > Notification type"
      docs: "https://learn.microsoft.com/power-platform/admin/monitoring/alerts"
    api: null
    note: "Choose Connector or Email and connector. Custom rules with a 24-hour data review period in Managed Environments only; preview."
  - governs: "Which connectors a flow can combine with Power Platform for Admins V2 (data policy group)"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Security > Settings > Data and privacy > Data policy > + New Policy > Pre-built connectors > connector > Move to Business"
      docs: "https://learn.microsoft.com/power-platform/admin/prevent-data-loss"
    api:
      kind: "powershell"
      call: "Add-ConnectorsToPolicy -PolicyName <policy name GUID> -Classification Confidential -Connectors <connector objects>"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/add-connectorstopolicy"
    note: "Confidential is the Business group, General the Non-business group. A resource using a business connector can't use any non-business connector."
  - governs: "Which cloud flows are started by the Power Platform for Admins V2 connector"
    scope: "tenant"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Inventory"
      docs: "https://learn.microsoft.com/power-platform/admin/power-platform-inventory"
    api:
      kind: "power-platform-api"
      call: "POST {PowerPlatformAPI url}/resourcequery/resources/query?api-version=2024-10-01"
      docs: "https://learn.microsoft.com/power-platform/admin/inventory-api"
    note: "Read-only visibility. The cloud flow record's properties.trigger field gives the connector that starts the flow; the grid shows a Connectors column. Delegated user authentication only."
confidence: "high"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2026-12-01T23:59:32"
changes:
  - date: "2026-12-02"
    note: "New briefing: the preview When an alert fires trigger, its tenant-admin requirement, connector licensing, data policy grouping and inventory checks."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 64 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-02"
    note: "Corrected premium-connector and Managed Environment licensing to include Process licences and per-flow capacity as alternatives to user licences; completed the data policy path to Move to Business."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 62 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 65 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 67 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 72 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 72 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 72
  confirmed: 71
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "05add95f8a55536ae9d4383714a85e2e"
---

## What's changing

Power Platform Monitor custom alerts can now start a Power Automate cloud flow, so an alert can reach a Microsoft Teams channel, a text message, an Azure DevOps work item or any other connector-backed destination instead of only an inbox. The **When an alert fires** trigger on the **Power Platform for Admins V2** connector starts the flow, and the flow's own connector actions deliver the notification.

An alert rule takes part only when an admin sets its **Notification type** to **Connector** or **Email and connector** in the Power Platform admin center. By default the trigger listens to every custom alert rule within the connected account's scope that uses either option; it is not bound to one rule, so flows filter on fields such as `alertRuleId` or `severity` to route different alerts to different places. The triggered alert body carries the alert and rule identifiers, severity, metric, threshold, the affected resources with their metric values and environment IDs, and the tenant ID. Routing through Power Automate does not change how often rules are evaluated or metrics collected.

The Learn page documents the feature as a preview. The trigger and its connection currently require a tenant-admin account; Microsoft says environment-admin support is coming soon. Predefined alert rules and rules with a 1-hour data review period cannot be opted in yet, and the page says Microsoft expects to support hourly alerts by January 2027. The Power Platform API lists a matching preview operation, **On Alert Triggered**.

The roadmap item is **In development**, with preview targeted for November CY2026 and general availability for February CY2027, in the Worldwide (Standard Multi-Tenant) cloud on the web. Learn already documents the preview procedure.

## Why it matters

The roadmap item says Monitor alerts no longer have to reach teams only by email; until a rule is routed, the response depends on whoever reads the mailbox. Routing alerts into the channel, ticketing or paging tool a team already watches shortens the gap between a production app failing and someone acting on it, and lets severity decide who is woken up.

The cost of that is a new admin-owned automation: a flow holding a tenant-admin connection that receives every opted-in alert in its scope and copies resource and environment details into other systems. If nobody acts, nothing changes: alert rules keep their current notification type until an admin opts them in. Plan who owns these flows, which destinations are acceptable under your data policies, and what happens to an alert if the flow fails.

## Risk assessment

**Data exposure**
- The alert body includes the tenant ID, environment IDs, resource IDs and metric values. A flow can post these to destinations outside Microsoft 365, such as an SMS provider or a third-party service desk. Data policy groups decide which connectors can sit in the same flow as Power Platform for Admins V2 (controls table, row 2).
- Each flow built on the trigger receives every opted-in rule in its connected account's scope unless it filters them, so two flows can act on the same alert.

**Security & identity**
- The trigger connection must be authenticated with a tenant-admin account. The connector reference lists the OAuth connection as not shareable. The same connector exposes Power Platform administrative actions, so treat a flow holding this connection as an admin tool and confirm who can edit it before adding co-owners.

**Autonomy & actions**
- The flow runs on each firing and acts without approval: it can post messages, create work items or start other workflows. Data policy groups decide which connectors the flow can combine with the trigger (row 2).

**Change & support**
- The page describes **Email and connector** as also sending email, and **Connector** as opting the rule into connector notifications. With **Connector** alone, a disabled or failing flow can leave nobody notified.
- Creating a rule starts an on-demand evaluation, so a rule can fire before the flow is on; test with a new firing.
- The feature is in preview, and the tenant-admin requirement and supported rule types are expected to change.

## Cost and licensing

**Licence a user needs.** The [Power Platform for Admins V2 connector reference](https://learn.microsoft.com/connectors/powerplatformadminv2/) lists the connector as **Standard** class in Power Automate. Microsoft's [seeded licences page](https://learn.microsoft.com/power-platform/admin/power-automate-licensing/deep-dive-on-specific-license#power-automate-seeded-licenses) says Microsoft 365 and other seeded licences "entitle the user to create and run cloud flows with standard connectors". A flow that uses only standard connectors is covered by those licences.

**Where a Premium licence comes in.** The destination decides the rest. For a cloud flow running under a user licence and not tied to an app, a premium destination connector requires Power Automate Premium. The same page separately documents the Power Automate Process licence: allocated to a cloud flow, it entitles the flow to use standard, premium and custom connectors, whatever the user licence of the people using it. Check each destination connector's class on its reference page. If the flow itself is built in a Managed Environment, the [Managed Environments licensing page](https://learn.microsoft.com/power-platform/admin/managed-environment-licensing) says every user running a cloud flow there needs Power Apps Premium, Power Automate Premium or a Dynamics 365 Enterprise licence that gives premium Power Apps usage rights. If you use capacity-based licences instead, the Managed Environment must have a Power Automate per flow plan, such as Flow per business process, allocated to it.

**Prerequisite cost.** Custom alerts work only on Managed Environments, so the monitored environments already carry that licensing condition (see [/concepts/managed-environments/](/concepts/managed-environments/)).

**Indirect cost.** Admin time to design routing, build and maintain the flows, and handle the added tickets or messages.

## Scope

- **Who can build it:** tenant admins only during the preview; the trigger connection requires a tenant-admin account. Tenant and environment admins can both create and manage alert rules.
- **Which alerts:** custom alert rules with a 24-hour data review period, on environments or resources in Managed Environments. All environment types are supported if they are managed. Predefined alerts and 1-hour (low-latency) rules are excluded for now.
- **Limits:** up to 50 alert rules with a 24-hour data review period.
- **Clouds and platforms:** the roadmap item lists Worldwide (Standard Multi-Tenant) and Web.
- **Timing:** preview targeted for November CY2026 and general availability for February CY2027 on the roadmap; Learn documents the preview now.

## Governance guidance

### Before rollout
- Decide, with each operations team, which alert rules and severities should reach which destination, and record the alert rule IDs the flows will filter on.
- Check the data policy that covers the environment where the flow will live, and place Power Platform for Admins V2 in the same data group as the destination connectors you approve (row 2).
- Choose the tenant-admin account that will own the trigger connection, and agree who may edit flows that hold it.
- Confirm the class of each destination connector on its reference page and, if any is premium and the flow runs under a user licence, or the flow sits in a Managed Environment, the qualifying user licence or allocated per-flow capacity the flow needs.

### At rollout
- Set **Notification type** to **Email and connector** on the 24-hour custom rules you are routing, so email remains a fallback while the flow is proven (row 1).
- Add conditions on `alertRuleId` or `severity` straight after the trigger, so each flow handles only the rules it was built for.
- Test each route with a new firing and check the flow's run history in Power Automate and the destination.

### After rollout
- Query the Power Platform inventory for cloud flows whose trigger is Power Platform for Admins V2, to find every flow receiving alerts (row 3).
- Switch rules to **Connector** only once the flow has delivered reliably, and keep **Email and connector** on rules for production-critical resources.
- Revisit the design when hourly alerts and environment-admin connections become supported.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which alert rules send their firings to the When an alert fires trigger (notification type)</strong><br><small>Environment</small><br><small class="controls__note">Choose Connector or Email and connector. Custom rules with a 24-hour data review period in Managed Environments only; preview.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Monitor › Alerts › + Alert rule › Notification type <a href="https://learn.microsoft.com/power-platform/admin/monitoring/alerts" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which connectors a flow can combine with Power Platform for Admins V2 (data policy group)</strong><br><small>Environment</small><br><small class="controls__note">Confidential is the Business group, General the Non-business group. A resource using a business connector can't use any non-business connector.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Security › Settings › Data and privacy › Data policy › + New Policy › Pre-built connectors › connector › Move to Business <a href="https://learn.microsoft.com/power-platform/admin/prevent-data-loss" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-ConnectorsToPolicy -PolicyName &lt;policy name GUID&gt; -Classification Confidential -Connectors &lt;connector objects&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/add-connectorstopolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which cloud flows are started by the Power Platform for Admins V2 connector</strong><br><small>Tenant</small><br><small class="controls__note">Read-only visibility. The cloud flow record's properties.trigger field gives the connector that starts the flow; the grid shows a Connectors column. Delegated user authentication only.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Inventory <a href="https://learn.microsoft.com/power-platform/admin/power-platform-inventory" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Power Platform API</strong><br><code>POST {PowerPlatformAPI url}/resourcequery/resources/query?api-version=2024-10-01</code> <a href="https://learn.microsoft.com/power-platform/admin/inventory-api" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- Creating and managing alert rules needs the tenant administrator or environment administrator role; authenticating the trigger needs a tenant-admin account during the preview.
- Microsoft Learn documents no Power Platform API or `pac` CLI operation for creating alert rules or setting their notification type at the time of writing (December 2026). The Monitoring Hub operation group lists only **On Alert Triggered**, which reads triggered alerts, so opting rules in is done in the admin centre.
- The trigger is not bound to one rule. Narrowing what a flow acts on is done inside the flow, by conditions the maker adds, not by an admin setting.
- Data policies apply at environment or tenant level, not per user, and decide which connectors can share a flow; they do not choose which alerts a flow receives.
- The inventory API accepts delegated user authentication only, not service principals.

## Open questions

- When environment admins can authenticate the trigger, will their flows receive only alerts for environments they administer? Watch the Learn alerts page.
- Will rules with a 1-hour data review period be accepted by the trigger by January 2027, as the Learn page expects?
- Will Microsoft add a Power Platform API or CLI operation to set a rule's notification type, so connector opt-in can be scripted across many rules?
- Will general availability, targeted for February CY2027, keep the tenant-admin requirement and the current licensing, or change either? Watch Message center and the roadmap item.
- Will the trigger reach the US Government clouds, which the roadmap item does not list?

<!-- rationale
risk: Low. Nothing is routed until a tenant admin opts an alert rule into connector notifications and turns on a flow; the exposure is alert details reaching whatever destination that flow writes to.
cost: Low. The Power Platform for Admins V2 connector is Standard class in Power Automate, which Microsoft 365 seeded licences cover; premium destination connectors in a flow running under a user licence, or a flow in a Managed Environment, need a qualifying user licence or allocated per-flow capacity.
impact: Low. Only tenant admins can build the flow today, and only the operations teams who receive the routed alerts notice the change.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] title; summary; What's changing / behaviour: The When an alert fires trigger on Power Platform for Admins V2 starts a cloud flow for Monitor custom alerts. | Found: Use the When an alert fires trigger on the Power Platform for Admins V2 connector to route custom alert notifications through Power Automate to any supported connector-backed destination. | Fix: After the first trigger name in What's changing, add '(called When an alert triggers (preview) in the connector reference, operation ID OnAlertTriggered)'. The alerts guide supports the existing name; https://learn.microsoft.com/connectors/powerplatformadminv2/#when-an-alert-triggers-preview uses the alternative name. | Source: https://learn.microsoft.com/power-platform/admin/monitoring/alerts
- [contradicted, minor] Governance guidance: At rollout; Governance controls / consistency: The checklist instruction to configure flow conditions is represented in the controls table. | Found: Add conditions on `alertRuleId` or `severity` straight after the trigger ... The table contains notification type, data policy grouping and inventory, but no flow-conditions control. | Fix: Remove the At rollout bullet 'Add conditions on `alertRuleId` or `severity` straight after the trigger, so each flow handles only the rules it was built for.' Keep the explanation of flow filtering in What's changing; do not add a controls row.
-->
