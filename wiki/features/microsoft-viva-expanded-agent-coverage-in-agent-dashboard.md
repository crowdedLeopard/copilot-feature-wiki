---
title: "Viva Insights: Agent 365 Dashboard adds reporting for third-party platform agents"
slug: "microsoft-viva-expanded-agent-coverage-in-agent-dashboard"
roadmapId: 573169
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Microsoft plans to extend the Agent 365 Dashboard in Viva Insights to agents from third-party platforms. Learn does not yet describe it; regional Agent 365 prerequisites also apply. No switch specific to it is documented, so review access."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "October CY2026"
previewDate: "October CY2026"
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "The Agent 365 Dashboard view needs at least 50 Microsoft Copilot licences assigned and agent activity; in Austria, Chile, Denmark, Indonesia, Israel, Malaysia, Mexico, Qatar, Spain and Taiwan, also an Agent 365 trial or valid licence and acceptance of its Terms of Use. No price or licence specific to the third-party expansion is yet published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["agent-365","viva-insights","analytics","agents","agent-registry","viva-feature-access-management","adoption","monitoring"]
sources:
  - title: "Microsoft 365 Roadmap item 573169"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=573169"
    kind: "roadmap"
  - title: "Connect to the Agent Dashboard (preview)"
    url: "https://learn.microsoft.com/viva/insights/org-team-insights/agent-dashboard"
    kind: "learn"
  - title: "Manage settings for the Microsoft Copilot Dashboard, Agent Dashboard, Consumption Dashboard, and Viva Insights web app"
    url: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Control who can access features in Microsoft Viva using the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/viva/control-access-admin-center"
    kind: "learn"
  - title: "Add-VivaModuleFeaturePolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy"
    kind: "learn"
  - title: "Connected platforms in Microsoft Agent 365 (preview)"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/connected-platforms"
    kind: "learn"
  - title: "Create and manage connected platform connections in Microsoft Agent 365 (preview)"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/manage-platform-connections"
    kind: "learn"
  - title: "Connect existing agents to Microsoft Agent 365"
    url: "https://learn.microsoft.com/microsoft-agent-365/connect-existing-agents"
    kind: "learn"
  - title: "Monitor third-party agent activity in Microsoft Agent 365 (preview)"
    url: "https://learn.microsoft.com/microsoft-agent-365/admin/third-party-agent-observability"
    kind: "learn"
  - title: "How to use the Agent 365 Business Analytics Agents page (Frontier)"
    url: "https://learn.microsoft.com/a365-business-analytics/services/agents"
    kind: "learn"
  - title: "Overview of Microsoft Agent 365"
    url: "https://learn.microsoft.com/microsoft-agent-365/overview"
    kind: "learn"
  - title: "Microsoft Agent 365"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-agent-365/microsoft-agent-365"
    kind: "learn"
  - title: "Connect to the Microsoft Copilot Dashboard"
    url: "https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard"
    kind: "learn"
videos: []
related: ["microsoft-viva-copilot-analytics-agent-dashboard","microsoft-viva-copilot-analytics-agent-365-reporting-availability-for-microsoft-platform-a","microsoft-agent-365-registry-sync","m365-copilot-agent-365-business-analytics-experience","microsoft-viva-copilot-analytics-export-metrics-from-agent-dashboard"]
controls:
  - governs: "Whether the Agent Dashboard is available, for the tenant, groups or users"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Viva > Viva Insights > Set up and management > Access Management > Turn Advanced Insights on or off > Feature access management > Agent Dashboard > Add policy"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId AgentDashboard -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    note: "Preview. Learn lists the AI Administrator; Global Administrators can manage all settings. The Viva Insights web app control must also be on."
  - governs: "Whether the Viva Insights web app that hosts the dashboard is available"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Viva > Viva Insights > Set up and management > Microsoft Copilot Dashboard > Manage access settings for Microsoft Copilot Dashboard > Users > Add"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId \"Viva Insights web app\" -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    note: "Turning the web app off disables the whole app, not only the Agent Dashboard. The AI Administrator does not get automatic access."
  - governs: "Whether the Agent 365 view includes non-public agents or only public agents"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Manage feature access > Create a policy > app > feature > Access setting"
      docs: "https://learn.microsoft.com/viva/control-access-admin-center"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId Agent365DashboardNonPublicAgentsVisibility -Name <policy name> -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    note: "Settable at tenant, group or user level. Non-public means creator type Your org or user; public means Microsoft and third parties. Select the Viva Insights non-public-agent reporting feature; choose Off to exclude non-public agents."
  - governs: "Switch for third-party platform agents in the Agent 365 Dashboard"
    scope: "tenant"
    ui: null
    api: null
    note: "No control specific to third-party coverage is documented at the time of writing (November 2026)."
confidence: "medium"
created: "2026-11-20"
updated: "2026-12-11"
roadmapModified: "2026-10-08T23:04:12"
changes:
  - date: "2026-11-20"
    note: "New briefing: Agent 365 Dashboard in Viva Insights to report on third-party platform agents; Learn does not yet describe it, and its October CY2026 target has passed."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 77 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-11-21"
    note: "Corrected after the independent check: qualified who gets automatic leader access, removed an unsupported claim about employee records and the Connected platforms checklist step, and said admins can also read the dashboard."
  - date: "2026-11-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 88 statements not yet confirmed"
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 93 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-26"
    note: "Corrected after the independent check: added the Microsoft 365 admin center path for the non-public agents reporting control, and removed an unsupported remark about dashboard use from the impact rationale."
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 81 statements not yet confirmed"
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 97 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Corrected after the independent check: the Agent 365 Dashboard view's licensing now matches Learn (50 Copilot licences and agent activity), cost set to low and licensing model to included; added the Copilot Agent Dashboard view's January 15, 2027 end date."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 93 statements confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 94 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-09"
    note: "Corrected after the independent check: Connected platforms can use secretless workload identity federation rather than always needing a key, the connection path now reads Agents > All agents > Manage connected platforms > + Add connection, and noted platforms are in public preview."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 97 statements confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 86 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-11"
    note: "Corrected after the independent check: added the Agent 365 trial or licence and Terms of Use requirement for tenants in ten named countries to the summary, licensing and checklist, and cited the Copilot Dashboard licence table."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 95 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-11"
    note: "Corrected after the independent check: the step comparing dashboard sessions with a third-party agent's registry Activity tab now states its prerequisites, including a Microsoft E7 or Agent 365 licence."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 100 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 109 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 100 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 102 statements not yet confirmed"
version: 7
verification:
  status: "verified-with-gaps"
  date: "2026-12-26"
  version: 7
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 102
  confirmed: 101
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "86a45f1a3ecf510b8d3734c43c28cf16"
---

## What's changing

The roadmap item says customers can view reporting for agents from third-party platforms in the Agent 365 Dashboard in Microsoft Viva Insights (Copilot Analytics), giving a more comprehensive view of agent activity across the organisation. The roadmap lists the status as In development, with a target date and a preview date of October CY2026, release phases General Availability and Preview, platform Web and cloud Worldwide (Standard Multi-Tenant). Those October dates have passed at the time of writing (20 November 2026) while the status is still In development, and the description is worded as if the capability is already available.

Microsoft Learn does not yet describe this expansion: it names no third-party platforms, metrics or setup steps for the dashboard, so what follows about its behaviour is the roadmap's description plus background from Learn's pages on the existing dashboard.

That background: the Agent Dashboard in the Viva Insights web app has two views. The Copilot Agent Dashboard view and its associated export end on January 15, 2027; Microsoft advises exporting historical data before that date. Agent reporting will continue through the Agent 365 Dashboard. Selecting **All agents** at the top right shows the Agent 365 Dashboard, which Learn describes as reporting on agent adoption and sessions for all supported agents used across Microsoft 365 apps, with history starting from when your organisation accepted the Agent 365 licensing terms of use. The Learn page is marked as a preview. Its **Agent creator type** filter already has a **Third party** option, defined as admin-approved agents built by a third party.

Separately, in public preview, Microsoft Agent 365 can connect supported third-party agent platforms, such as Amazon Bedrock or Google Vertex AI, and sync their agents into the Microsoft 365 agent registry. Learn does not say whether the dashboard's new coverage draws on those connections. A Frontier-preview Agents page in Agent 365 Business Analytics also brings together reporting previously split between the Copilot Agent Dashboard and the Agent 365 Dashboard in the Viva Insights web app.

## Why it matters

Agent adoption figures that leaders quote will change if third-party agent activity starts to be counted alongside Microsoft agents. Active agents, sessions and the Third party creator-type counts are the numbers to expect to move, and senior leaders and analysts are among the people reading them.

Microsoft has not stated what the expansion does on arrival. Learn does say the Agent Dashboard is on by default as part of the Viva Insights web app, so plan as though anyone who already has dashboard access could see the wider coverage without an admin acting, and use the access controls below if you want to decide that first.

## Risk assessment

**Data exposure**
- The dashboard reports adoption metrics aggregated at the user level. Learn does not say which telemetry fields the dashboard takes from third-party platforms.
- Group-level metrics appear only for groups that meet the minimum group size, which is 10 employees by default, and agents whose users fall below it are left out of the agent list.

**Security & identity**
- Access to the dashboard follows existing rules. Automatic leader access requires a tenant with at least 2,500 Entra ID users and a majority in one reporting line; eligible leaders must be in the top three organisational levels and have a significant portion of the organisation reporting to them. The Agent Dashboard and Viva Insights web app controls decide who else can.
- If the coverage relies on Connected platforms, supported platforms can use secretless workload identity federation; stored credentials are an alternative, and some platforms still require them. Learn does not say whether the dashboard depends on those connections.

**Autonomy & actions**
- This is reporting. For connected platforms, Learn says connections are read-only by design and that Agent 365 never invokes, executes or interacts with agents in the source platform.

**Change & support**
- Numbers can shift when coverage widens, and the roadmap date has slipped past October CY2026 while the status is In development, so expect questions from leaders about changed figures.
- In preview, registry observability user counts are unavailable for third-party agents when the source platform does not provide Microsoft Entra user identities. Whether the dashboard behaves the same way is not stated.

## Cost and licensing

The current Agent 365 Dashboard view has the same licensing requirements as the Copilot Agent Dashboard: at least 50 Microsoft Copilot licences assigned and agent activity. If the organisation does not have at least 50 Microsoft Copilot licences assigned and agent activity, the **All agents** toggle does not appear. For tenants in Austria, Chile, Denmark, Indonesia, Israel, Malaysia, Mexico, Qatar, Spain and Taiwan, seeing data also requires beginning an Agent 365 trial or purchasing a valid Agent 365 licence and accepting the Agent 365 Terms of Use. The Business Analytics Agents page (Frontier preview) says that seeing agent sessions and registry insights for third-party agents needs Agent 365 licensing.

Learn says Microsoft Agent 365 is licensed on a per-user basis. The Agent 365 service description says it is available as a stand-alone subscription for use with eligible Microsoft 365 subscriptions and is also included with Microsoft 365 E7.

Not yet published: any price, meter or licence specific to the third-party coverage in this dashboard. Indirect cost is admin time to review access and to explain changed figures.

## Scope

Who: leaders and analysts with Agent Dashboard access. Learn says automatic leader access requires a tenant with at least 2,500 Entra ID users and a majority in one reporting line; eligible leaders must be in the top three organisational levels and have a significant portion of the organisation reporting to them. Viva Insights Analysts with global partition access and users with delegate access can also view it. Admin roles: the AI Administrator, and Microsoft 365 Global Administrators for all settings.

Clouds and platforms: the roadmap lists Worldwide (Standard Multi-Tenant) and the Web platform. Learn adds that the Agent Dashboard is not currently available for national or regional clouds, including Microsoft's U.S. Government clouds and Office 365 operated by 21Vianet.

Prerequisites and data: the Viva Insights web app and the Agent Dashboard control must both be enabled. Dashboard data covers the previous 28 days with up to a six-day delay. Rollout mechanics for the third-party expansion are not described by the roadmap or Learn.

## Governance guidance

### Before rollout
- Confirm with your licensing owner that the tenant has at least 50 Microsoft Copilot licences assigned and agent activity, since the **All agents** toggle does not appear without them, and, in the ten countries listed under Cost and licensing, confirm the Agent 365 trial or valid licence and acceptance of its Terms of Use.
- Decide which leaders and analysts should see third-party agent adoption, using the Agent Dashboard and Viva Insights web app access controls in the table below.

### At rollout
- Open the Agent Dashboard in the Viva Insights web app, select **All agents** and compare the **Third party** creator-type counts with what you expect.
- Decide whether the Agent 365 view should include non-public agents, using the visibility control in the table.
- Tell dashboard users that agent and session figures may change as coverage widens.

### After rollout
- Compare sessions shown in the dashboard with the **Activity** tab of a synced third-party agent in the Microsoft 365 agent registry, if your organisation has a Microsoft E7 or Agent 365 licence, you are an Agent 365 AI administrator, the platform supports observability, and collection and source-platform telemetry are enabled ([Monitor third-party agent activity](https://learn.microsoft.com/microsoft-agent-365/admin/third-party-agent-observability)).
- Track the roadmap item and the Agent Dashboard page for the platforms, metrics and licensing that Learn does not yet state.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Agent Dashboard is available, for the tenant, groups or users</strong><br><small>Tenant</small><br><small class="controls__note">Preview. Learn lists the AI Administrator; Global Administrators can manage all settings. The Viva Insights web app control must also be on.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Viva › Viva Insights › Set up and management › Access Management › Turn Advanced Insights on or off › Feature access management › Agent Dashboard › Add policy <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId AgentDashboard -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the Viva Insights web app that hosts the dashboard is available</strong><br><small>Tenant</small><br><small class="controls__note">Turning the web app off disables the whole app, not only the Agent Dashboard. The AI Administrator does not get automatic access.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Viva › Viva Insights › Set up and management › Microsoft Copilot Dashboard › Manage access settings for Microsoft Copilot Dashboard › Users › Add <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId &quot;Viva Insights web app&quot; -Name DisableFeatureForAll -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the Agent 365 view includes non-public agents or only public agents</strong><br><small>Tenant</small><br><small class="controls__note">Settable at tenant, group or user level. Non-public means creator type Your org or user; public means Microsoft and third parties. Select the Viva Insights non-public-agent reporting feature; choose Off to exclude non-public agents.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › Create a policy › app › feature › Access setting <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId Agent365DashboardNonPublicAgentsVisibility -Name &lt;policy name&gt; -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Switch for third-party platform agents in the Agent 365 Dashboard</strong><br><small>Tenant</small><br><small class="controls__note">No control specific to third-party coverage is documented at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The Agent Dashboard control and the Viva Insights web app control must both be enabled for someone to reach the dashboard. Learn lists the AI Administrator for these settings and says Global Administrators can manage all settings. The settings page lists AI Administrator for the web app, while the feature-access-management table lists Global admin for the Viva Insights web app. Changes to access policies take effect within 24 hours unless noted for a specific feature.

Learn documents no control specific to third-party agent coverage in the dashboard at the time of writing (November 2026), which is why the last row is empty. The non-public agents control changes which creator types the Agent 365 view reports. Learn defines public agents as those created by Microsoft and third parties, but does not say whether agents synced from a connected platform count as Third party.

Connections to third-party platforms are managed separately in the Microsoft 365 admin center under Agents > All agents > Manage connected platforms > + Add connection (preview). Learn does not say the dashboard's coverage depends on them.

## Open questions

- Which third-party platforms, agents and metrics will the Agent 365 Dashboard cover, and does coverage depend on Connected platforms connections? Watch the Agent Dashboard page and the roadmap item.
- What does the expanded coverage do on arrival, and is there a switch specific to it? Microsoft has not stated either.
- Will third-party agents whose platforms do not supply Microsoft Entra identities appear in active-user figures? In preview, registry observability user counts are unavailable for third-party agents when the source platform does not provide Microsoft Entra user identities.
- Do agents synced from a connected platform count as the Third party creator type and as public agents under the non-public agents control?
- Will any licence, meter or price apply specifically to the third-party coverage?

<!-- rationale
risk: Low. This is reporting inside an existing dashboard, but it widens whose agent activity is counted, and no source states what the expansion does on arrival.
cost: Low. The known cost of this expansion is admin time to review access and explain changed figures; no price or licence specific to the expansion is yet published.
impact: Medium. Leaders, analysts and admins with Agent Dashboard access would see third-party agent figures.
-->

<!-- verifier-findings (2026-12-26, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Autonomy & actions / behaviour: Connected platform connections are read-only by design. | Found: Connected platform connections are read-only by design: ... The only exceptions are lifecycle actions, such as delete or suspend, that an administrator takes on a synchronized agent in Agent 365. | Fix: After 'connections are read-only by design', add 'except administrator-initiated lifecycle actions such as delete or suspend, which require separate, optional source-platform permissions', as documented at https://learn.microsoft.com/microsoft-agent-365/admin/connected-platforms. | Source: https://learn.microsoft.com/microsoft-agent-365/admin/connected-platforms
- [supported, minor] licensing.notes; Cost and licensing; Governance guidance: Before rollout / licensing: The Agent Dashboard page requires at least 50 assigned Microsoft Copilot licences for the current Agent 365 Dashboard view. | Found: **Copilot Agent Dashboard**: Your organization must have at least 50 Microsoft Copilot licenses assigned and have agent activity. ... **Agent 365 Dashboard**: The same licensing requirements as the Copilot Agent Dashboard view. | Fix: After the requirement, add 'Microsoft's Copilot Dashboard licence table also lists Agent Dashboard access with at least 50 assigned Viva Insights licences, whereas the Agent Dashboard page specifies 50 Copilot licences.' Cite https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard, already in sources. | Source: https://learn.microsoft.com/viva/insights/org-team-insights/agent-dashboard
- [supported, minor] Governance guidance: After rollout / behaviour: Registry Activity monitoring requires a connected platform that supports observability. | Found: The platform supports observability. Check the [Management](connected-platforms#management) table and the platform's sign-in-method limitations. ... Amazon Bedrock | Stored-credential connections only. | Fix: Remove the After rollout bullet beginning 'Compare sessions shown in the dashboard with the Activity tab'. This removes an incompletely qualified recommendation for a separate monitoring surface and resolves the checklist/table mismatch without adding new controls. | Source: https://learn.microsoft.com/microsoft-agent-365/admin/third-party-agent-observability
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: Every monitoring control the governance checklist asks readers to check appears in the controls table. | Found: Checklist: 'Compare sessions shown in the dashboard with the Activity tab of a synced third-party agent'. Table: dashboard access, web-app access, non-public-agent visibility and a third-party-coverage switch; no registry Activity monitoring row. | Fix: Remove the After rollout bullet beginning 'Compare sessions shown in the dashboard with the Activity tab'. It asks readers to check a monitoring control that has no controls-table row.
-->
