---
title: "Power Automate: direct triggers for desktop flows"
slug: "power-automate-direct-triggers-for-desktop-flows"
roadmapId: 579975
topic: "power-platform"
products: ["Power Automate"]
summary: "Microsoft plans direct triggers for desktop flows (preview target January 2027). Learn documents a Scheduled triggers preview that starts desktop flows without a cloud flow; makers opt in per trigger. No direct-trigger-specific licensing change is published."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "March CY2027"
previewDate: "January CY2027"
risk: "medium"
cost: "variable"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "mixed"
  notes: "Scheduled triggers (preview) require the licensing and capacity for the selected attended or unattended run mode. Power Automate Premium includes attended desktop automation; the licensing overview directs unattended desktop flows to Process licenses or pay-as-you-go. No direct-trigger-specific licensing change is published."
audiences: ["power-platform-admin","maker","finops"]
tags: ["power-automate","desktop-flows","triggers","automation","data-policies"]
sources:
  - title: "Microsoft 365 Roadmap 579975"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=579975"
    kind: "roadmap"
  - title: "Schedule desktop flows with Scheduled triggers (preview)"
    url: "https://learn.microsoft.com/power-automate/schedule-desktop-flows"
    kind: "learn"
  - title: "Types of Power Automate licenses"
    url: "https://learn.microsoft.com/power-platform/admin/power-automate-licensing/types"
    kind: "learn"
  - title: "Pay-as-you-go meters"
    url: "https://learn.microsoft.com/power-platform/admin/pay-as-you-go-meters"
    kind: "learn"
  - title: "Trigger desktop flows from cloud flows"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/trigger-desktop-flows"
    kind: "learn"
  - title: "Manage desktop flow connections"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/desktop-flow-connections"
    kind: "learn"
  - title: "Data loss prevention (DLP) policy creation"
    url: "https://learn.microsoft.com/power-automate/prevent-data-loss"
    kind: "learn"
  - title: "Manage data policies"
    url: "https://learn.microsoft.com/power-platform/admin/prevent-data-loss"
    kind: "learn"
  - title: "Add-ConnectorsToPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/add-connectorstopolicy"
    kind: "learn"
  - title: "Run desktop flows via URL or desktop shortcuts"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/run-desktop-flows-url-shortcuts"
    kind: "learn"
videos: []
related: ["power-automate-schedule-desktop-flows-directly-with-scheduled-triggers","data-policies","power-automate-cloud-flows-share-process-license-capacity-across-workflows"]
controls:
  - governs: "Whether direct triggers can be used, or switched off"
    scope: "tenant"
    ui: null
    api: null
    note: "No tenant-wide availability switch for direct triggers is documented at the time of writing (November 2026)."
  - governs: "Which desktop flow modules and connectors can be used in an environment (data policy)"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Security > Settings > Data and privacy > Data policy"
      docs: "https://learn.microsoft.com/power-platform/admin/prevent-data-loss"
    api:
      kind: "powershell"
      call: "Add-ConnectorsToPolicy -PolicyName <policy-guid> -Connectors <connector-objects> -Classification Blocked"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/add-connectorstopolicy"
    note: "This call assigns the specified connectors or desktop flow modules to Blocked; each connector object requires id, type and name. Microsoft has not documented whether desktop flow connector policies govern the new triggering route."
confidence: "low"
created: "2026-11-18"
updated: "2026-12-18"
roadmapModified: "2026-11-12T01:35:00"
changes:
  - date: "2026-11-18"
    note: "New briefing: roadmap item 579975, direct triggers for desktop flows, In development with a January CY2027 preview target."
  - date: "2026-11-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 54 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-18"
    note: "Correction: data policy admin path now includes Settings; data policy caveat narrowed; absence of a meter replaced with the documented pay-as-you-go desktop flow meter; cloud-flow route no longer described as the only one; licensing qualified."
  - date: "2026-11-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 56 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-18"
    note: "Correction: cost rated variable with the pay-as-you-go flow-run meter named; the unattended licensing rule is stated as general, with direct-trigger licensing not yet published."
  - date: "2026-11-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 65 statements confirmed"
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 10 of 60 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-24"
    note: "Correction: now cites the Scheduled triggers (preview) page for the documented default, per-trigger disable, roles, prerequisites, identity and rollout; licensing model set to mixed and default to user-opt-in; tenant-wide switch gap narrowed."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 83 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-11-24"
    note: "Correction: default state set to unknown (user-opt-in kept for Scheduled triggers only); owner-review checklist step removed; Disable path now starts at environment selection; summary and risk rationale narrowed."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 79 statements not yet confirmed"
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 82 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 71 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-18"
    note: "Correction: the data policy row's PowerShell call is now Add-ConnectorsToPolicy with -Classification Blocked, which assigns connectors or desktop flow modules to a policy group, replacing New-DlpPolicy."
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 78 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 82 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 6
verification:
  status: "held"
  date: "2026-12-26"
  version: 6
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 82
  confirmed: 81
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "8e6f6ab3f69f574a5bb1b74ca60706a7"
---

## What's changing

Microsoft plans to add direct triggers to desktop flows, so that a desktop flow can start in response to a supported event without an intermediary cloud flow. The roadmap item says this "simplifies automation design and reduces the effort required to connect desktop flows to business processes".

Learn now documents Scheduled triggers (preview), which run desktop flows on a recurring schedule without a cloud flow ([Schedule desktop flows with Scheduled triggers (preview)](https://learn.microsoft.com/power-automate/schedule-desktop-flows)). The roadmap description does not say which events will be supported or whether Scheduled triggers is the capability it describes, and Learn does not establish that every supported event contemplated by the roadmap is available.

For comparison, Learn documents a current route: a cloud flow uses the action **Run a flow built with Power Automate for desktop** to start a desktop flow on a registered machine or machine group, through a desktop flow connection.

The roadmap item is In development. Microsoft's targets are a preview in January CY2027 and general availability in March CY2027, for Worldwide (Standard Multi-Tenant) on the Desktop platform. These are targets, not commitments. Learn describes Scheduled triggers as a preview feature gradually rolling out across regions, which might not yet be available in your region.

## Why it matters

Today, Learn documents cloud flows as one way to trigger desktop flows, and several controls and licence checks are described around that route: the desktop flow connection, the machine, and the licence of the connection's creator. If desktop flows can start from events directly, the service owner needs to know which of those checks still apply. Microsoft has not said.

For Scheduled triggers (preview), users create a scheduled trigger and choose Enable to activate it; leaving Enable off saves it disabled. Microsoft has not stated arrival behaviour for any broader event-trigger capability beyond this documented scheduling preview, so no source says existing flows will change. Treat this as an optional capability to review: read the Scheduled triggers preview documentation, and decide who may use it and where.

## Risk assessment

**Data exposure**
- The roadmap does not say what data an event carries into a desktop flow or whether the flow can pass data back out. Check which inputs a trigger supplies once Microsoft documents them.
- Data policies govern desktop flow modules (see the controls table). Microsoft has not documented whether desktop flow connector policies govern the new triggering route.

**Security & identity**
- Scheduled triggers (preview) select an execution connection reference for a machine or machine group; connection creation selects authentication and supplies credentials or a Windows credential. Identity details for broader event-trigger cases remain unpublished. For cloud-triggered runs, Learn names the creator of the desktop flow connection as the user who needs the licence; confirm whether that rule carries over.
- For Scheduled triggers (preview), the schedule owner and users assigned the Power Automate Operator role can manage schedules. Operator permissions for Flow trigger and Flow trigger instance apply across the environment and do not grant permission to edit the desktop flow definition.
- Learn warns that before using a machine to run desktop flows from the cloud, the machine should be secured and its admins trusted. Confirm whether the same applies to direct triggers.

**Autonomy & actions**
- The roadmap describes automations that "start in response to supported events". An event could therefore start a flow without a person or a cloud flow initiating it. Scheduled triggers (preview) start a desktop flow on a recurrence the trigger's owner sets. Microsoft has not documented an approval step or a limit on trigger frequency.

**Change & support**
- Cloud-triggered runs are documented with a limit of 70 desktop flow runs per minute for every connection. Microsoft has not said whether a limit applies to direct triggers.
- No tenant-wide availability switch is documented at the time of writing (November 2026). For Scheduled triggers (preview), the Power Automate route is Power Automate > environment > Automation center > Manage > Scheduled triggers (Preview) > Overview > scheduled trigger > More commands > Disable; disabling stops future scheduled runs.

## Cost and licensing

Scheduled triggers (preview) require the licensing and capacity for the selected attended or unattended run mode (Learn page "Schedule desktop flows with Scheduled triggers (preview)"). Power Automate Premium includes attended desktop automation; the licensing overview directs unattended desktop flows to Process licenses or pay-as-you-go (Learn page "Types of Power Automate licenses"). No direct-trigger-specific licensing change is published, and the roadmap item names no licence or meter.

For desktop flows started from a cloud flow, the Learn page "Trigger desktop flows from cloud flows" lists a prerequisite of the appropriate licence for attended runs, or an unattended add-on for unattended runs, held by the creator of the connection. The licensing overview instead says to subscribe to Power Automate Process licenses or enable pay-as-you-go for unattended desktop flows. The overview states this rule for unattended desktop flows generally, not just cloud-triggered runs; direct-trigger-specific licensing changes have not been published.

Microsoft documents the Power Automate flow-run meter in preview for desktop flows in pay-as-you-go environments; attended charges depend on licence entitlements and unattended runs are charged per run (Learn page "Pay-as-you-go meters"). No direct-trigger-specific rate or exception is published. Indirect cost is admin and maker time to review the feature once it is documented.

## Scope

The roadmap lists Worldwide (Standard Multi-Tenant) as the cloud and Desktop as the platform, with release phases of Preview and General Availability. Other clouds are not listed on the roadmap item; that is a record fact, not a statement that the feature is unavailable elsewhere.

Scheduled triggers (preview) require a work or school account with access to the target environment, a published desktop flow the user owns or co-owns, a machine or machine group registered in the same environment, a connection reference, and the licensing and capacity for the selected run mode. The schedule owner and Power Automate Operator can manage Scheduled triggers (preview); Operator permissions for Flow trigger and Flow trigger instance apply throughout the environment, without granting permission to edit the underlying desktop flow. Learn describes Scheduled triggers as gradually rolling out across regions. User scope, roles, prerequisites and rollout mechanics for broader event-trigger cases are not yet published.

Learn also describes a cloud-flow route today, which needs a registered machine or machine group, a work or school account and a desktop flow connection.

## Governance guidance

### Before rollout
- Inventory the desktop flows and machines that cloud flows trigger today, so you know what a second way of starting them would affect.
- Check which data policy in your tenant covers desktop flow modules and the desktop flow connector (see the data policy row in the controls table), so you know where the existing rules sit.
- Brief makers and RPA developers that a roadmap item plans direct triggers, and that Learn describes Scheduled triggers as a preview feature not meant for production use; ask them to hold production use.

### At rollout
- Read the Scheduled triggers (preview) documentation, and the Learn page for direct triggers if one is published, and confirm which licence, role and machine prerequisites apply before anyone enables a trigger.
- Check whether the data policy row covers direct triggers once Microsoft documents how they are governed.

### After rollout
- Watch Message center and the roadmap item for the preview and general availability dates.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether direct triggers can be used, or switched off</strong><br><small>Tenant</small><br><small class="controls__note">No tenant-wide availability switch for direct triggers is documented at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which desktop flow modules and connectors can be used in an environment (data policy)</strong><br><small>Environment</small><br><small class="controls__note">This call assigns the specified connectors or desktop flow modules to Blocked; each connector object requires id, type and name. Microsoft has not documented whether desktop flow connector policies govern the new triggering route.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Security › Settings › Data and privacy › Data policy <a href="https://learn.microsoft.com/power-platform/admin/prevent-data-loss" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-ConnectorsToPolicy -PolicyName &lt;policy-guid&gt; -Connectors &lt;connector-objects&gt; -Classification Blocked</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.powerapps.administration.powershell/add-connectorstopolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

No tenant-wide availability switch for direct triggers is documented at the time of writing (November 2026), which is why the first row has no path or call. For Scheduled triggers (preview), Learn documents a per-trigger disable: Power Automate > environment > Automation center > Manage > Scheduled triggers (Preview) > Overview > scheduled trigger > More commands > Disable. Disabling stops future scheduled runs without deleting the configuration.

For Scheduled triggers (preview), the schedule owner and users assigned the Power Automate Operator role can manage schedules. Operator permissions for Flow trigger and Flow trigger instance apply across the environment and do not grant permission to edit the desktop flow definition.

Data policies are a general control. Learn says a data policy can manage desktop flow modules and cloud flow connectors, and that the desktop flow connector can be governed like any other connector. Microsoft has not documented whether desktop flow connector policies govern the new triggering route. Learn also warns that when desktop flow modules are added to a data policy, noncompliant desktop flows are evaluated against it and suspended.

Learn says tenant-level data policies need the Power Platform Administrator role, and environment-level policies need Environment Admin, or System Administrator where the environment has a Dataverse database.

## Open questions

- Which events beyond a recurring schedule will direct triggers support, and is Scheduled triggers (preview) the capability the roadmap item describes? Watch the roadmap item and the Scheduled triggers Learn page.
- Does any direct-trigger-specific licence or meter apply beyond the licensing and capacity for the selected run mode that Learn lists for Scheduled triggers, given that the licensing overview points to Process licenses or pay-as-you-go? Watch the Power Automate licensing pages.
- What happens on arrival for event triggers beyond the Scheduled triggers preview, where each user creates a trigger and chooses Enable? Watch Message center.
- Will a tenant-wide setting, data policy or API control direct triggers, and do existing data policies on the desktop flow connector apply?
- Which account and machine session does a directly triggered flow run under for event-trigger cases beyond Scheduled triggers?

<!-- rationale
risk: Medium. The roadmap describes events starting desktop flows with no cloud flow in between. Learn documents per-trigger disable for Scheduled triggers (preview) but no tenant-wide switch, and whether desktop flow connector policies govern the new triggering route is unconfirmed.
cost: Variable. The preview Power Automate flow-run meter charges desktop flows in pay-as-you-go environments; attended charges depend on licence entitlements and unattended runs are charged per run. No direct-trigger-specific rate or exception is published.
impact: Medium. Makers and RPA developers who build desktop flows are the people affected; the roadmap names no change for other users.
-->

<!-- verifier-findings (2026-12-26, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Autonomy & actions / absence: Microsoft has not documented a limit on trigger frequency. | Found: Here are the minimum and maximum intervals: - Month: 1-16 months - Week: 1-71 weeks - Day: 1-500 days - Hour: 1-12,000 hours - Minute: 1-72,000 minutes - Second: 1-9,999,999 seconds | Fix: Remove 'or a limit on trigger frequency' from the sentence, leaving 'Microsoft has not documented an approval step.' The cited Scheduled triggers page explicitly says 'Scheduled triggers use Azure Logic Apps recurrence scheduling' and links its underlying recurrence documentation; that reference publishes interval bounds. Do not extend the absence to the documented scheduling preview. | Source: https://learn.microsoft.com/azure/connectors/connectors-native-recurrence
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls table / admin-path: Power Platform admin center > Security > Settings > Data and privacy > Data policy reaches the data-policy page. | Found: Select Security in the navigation pane. In the Security pane, under Settings, select Data and privacy. In the Data protection and privacy screen, select the Data policy section. | Fix: Extend controls[1].ui.path to 'Security > Settings > Data and privacy > Data policy > policy > Edit Policy > Prebuilt connectors > connector > Block' and keep the rendered table consistent. The current route correctly reaches the policy list but stops before the classification control documented at https://learn.microsoft.com/power-platform/admin/prevent-data-loss. | Source: https://learn.microsoft.com/power-platform/admin/prevent-data-loss
-->
