---
title: "Viva Insights: export de-identified agent metrics from the Agent Dashboard"
slug: "microsoft-viva-copilot-analytics-export-metrics-from-agent-dashboard"
roadmapId: 560538
topic: "m365-copilot"
products: ["Microsoft Viva","Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft is rolling out an export of de-identified, per-user agent metrics from the Viva Insights Agent Dashboard to leaders, analysts and admins with company-level access. It is on by default; admins can switch it off in VFAM."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "November CY2026"
previewDate: "May CY2026"
risk: "medium"
cost: "low"
impact: "low"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "MC1288531 says the feature requires at least 50 Microsoft 365 Copilot licenses. Learn's export page (Agent 365 view) lists at least 50 Microsoft Copilot licenses, at least one Agent 365 license and at least one active agent. No separate export price is published."
audiences: ["m365-admin","security","compliance","change-adoption"]
tags: ["viva-insights","viva-feature-access-management","copilot-analytics","data-export","agents","usage-reports","adoption","privacy","copilot-control-system","m365-copilot"]
sources:
  - title: "Microsoft 365 Roadmap 560538"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=560538"
    kind: "roadmap"
  - title: "MC1288531: (Updated) Microsoft Viva - Copilot Analytics: Export agent data from the Agent Dashboard"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1288531"
    kind: "message-center"
  - title: "Export data from the Agent Dashboard (preview)"
    url: "https://learn.microsoft.com/viva/insights/org-team-insights/export-agent-data"
    kind: "learn"
  - title: "Connect to the Agent Dashboard (preview)"
    url: "https://learn.microsoft.com/viva/insights/org-team-insights/agent-dashboard"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Identification in Copilot Analytics"
    url: "https://learn.microsoft.com/viva/insights/identification-copilot-analytics"
    kind: "learn"
  - title: "Manage settings for the Microsoft Copilot Dashboard, Agent Dashboard, Consumption Dashboard, and Viva Insights web app"
    url: "https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard"
    kind: "learn"
  - title: "Audit log activities"
    url: "https://learn.microsoft.com/purview/audit-log-activities"
    kind: "learn"
  - title: "Whether the Agent Metrics Export feature is on, and for whom (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/viva/control-access-admin-center"
    kind: "learn"
  - title: "Whether the Agent Metrics Export feature is on, and for whom (PowerShell)"
    url: "https://learn.microsoft.com/viva/manage-access-policies"
    kind: "learn"
  - title: "Whether the export may include user identifiers (Agent 365 view) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchange/add-vivamodulefeaturepolicy"
    kind: "learn"
videos: []
related: ["microsoft-viva-copilot-analytics-agent-dashboard","microsoft-viva-copilot-analytics-agent-365-dashboard-in-insights","m365-copilot-export-copilot-metrics-in-the-copilot-dashboard","microsoft-viva-copilot-analytics-identifiable-export-metrics-in-the-copilot-dashboard","viva-feature-access-management"]
controls:
  - governs: "Whether the Agent Metrics Export feature is on, and for whom"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Manage feature access > Create a policy > app and feature > Access setting > Apply access settings to"
      docs: "https://learn.microsoft.com/viva/control-access-admin-center"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId <featureId> -Name <policyName> -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/viva/manage-access-policies"
    note: "Choose Viva Insights and Agent Metrics Export. Get the featureId with Get-VivaModuleFeature -ModuleId VivaInsights. Role: Global admin per the feature table; the export page also names AI admins."
  - governs: "Whether the export may include user identifiers (Agent 365 view)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Manage feature access > Create a policy > app and feature > Access setting > Apply access settings to"
      docs: "https://learn.microsoft.com/viva/control-access-admin-center"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId <featureId> -Name <policyName> -IsFeatureEnabled $true -Everyone"
      docs: "https://learn.microsoft.com/powershell/module/exchange/add-vivamodulefeaturepolicy"
    note: "IdentifiableExport is documented for the Agent 365 export (preview), off by default; Global or AI Administrators manage it. Not stated whether it applies to the notice's Copilot agent export."
confidence: "medium"
created: "2026-11-17"
updated: "2026-12-08"
roadmapModified: "2026-10-20T23:00:34"
changes:
  - date: "2026-11-17"
    note: "New briefing: agent metrics export from the Viva Insights Agent Dashboard, on by default with a VFAM switch; Learn documents the Agent 365 view only."
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 80 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-17"
    note: "Corrected VFAM policy precedence and the feature ID note, replaced an unsupported claim about controls over downloaded files, noted the Private Preview listing, and removed two checklist items that had no controls-table row."
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 97 statements not yet confirmed"
  - date: "2026-11-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 105 statements not yet confirmed"
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 89 statements not yet confirmed"
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 94 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-07"
    note: "Added Microsoft's 15 January 2027 end of the Copilot Agent Dashboard preview and its export, with a step to keep historical data; set licensing to included; qualified export ranges; corrected admin paths and a cmdlet reference link."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 98 statements confirmed"
  - date: "2026-12-08"
    note: "MC1288531 updated on 8 December 2026: general availability rollout now runs to the end of December 2026. Added the identification role, the exclusion list and the audit log gap."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 100 statements not yet confirmed"
version: 4
verification:
  status: "verified-with-gaps"
  date: "2026-12-08"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 100
  confirmed: 99
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "0560ba6367544fff26723fe0c1700427"
---

## What's changing

Microsoft plans to add an export to the Agent Dashboard in the Viva Insights web app. The roadmap item says eligible users can export de-identified, row-level agent metrics and attributes, with personal identifiers removed.

Microsoft's notice MC1288531 says the export covers user-level Copilot agent metrics and agent attributes, aggregated by user and week, for up to the past six months. It lists several data tables: Copilot agent metadata (agent name, creator type and publishing source), usage metrics including the number of responses generated, Copilot agent credit usage and user retention metrics, and people metadata including organisation and function type. The notice says the feature is on by default for all eligible users: senior leaders as identified in Microsoft Entra ID, admin-assigned company-level users, delegates with company-level access, and global analysts and admins. Group managers whose data access is limited to their own teams will not have access.

Microsoft Learn's page "Export data from the Agent Dashboard (preview)" describes the export for the Agent 365 Dashboard view rather than the Copilot agent data the notice lists. It documents a .zip package of .csv files generated on request, with week-level data for up to the past six months or day-level data for up to the past 28 days, each subject to Agent 365 data availability, and says you can only export data from within the Agent 365 Dashboard view. Separately, the Agent Dashboard page says the public preview of the Copilot Agent Dashboard view ends on January 15, 2027; after that, the view and its associated export will no longer be available, and agent reporting continues through the Agent 365 Dashboard. Treat the Learn export page as the closest documentation, not as a description of the notice's export.

The roadmap item is In development, with a preview target of May CY2026 and a general availability target of November CY2026, for Worldwide (Standard Multi-Tenant) on the web. MC1288531, updated 8 December 2026, gives public preview rollout from late May 2026 to early June 2026, and general availability (Worldwide) rollout from mid-November 2026 (previously late October) to the end of December 2026 (previously end of November). The notice sets no act-by date.

## Why it matters

General availability is rolling out now, and the export is on by default, so every user who qualifies can download per-user agent data as rollout reaches the tenant, without an admin doing anything. MC1288531 says no action is required to enable it, that admins who do not want it on by default can disable it at tenant or group level in Viva Feature Access Management (VFAM, the Microsoft 365 policy system that switches individual Viva features on or off), and asks admins to review which users have full company-level access to the Agent Dashboard and to tell eligible users about the change.

The files leave the dashboard once downloaded, and they combine per-user rows with organisation and function type. Microsoft says identifiers are removed, but the wiki's view is that this still needs a data-handling decision from your privacy owner before analysts start sharing exports. The January 15, 2027 end of the Copilot Agent Dashboard view also gives anyone relying on its data a short window to keep a copy.

## Risk assessment

**Data exposure**

- The export holds user-level rows by agent and week, with agent name, creator type, publishing source and people metadata such as organisation and function type (MC1288531). Once downloaded, the files are outside the dashboard's access model; agree how they may be stored and shared.
- Learn says de-identified output replaces direct user identifiers with protected identifiers, and that exports honour applicable admin exclusion policies, so agents or users excluded from reporting do not appear in the output. The unified exclusion list for the dashboards is managed through VFAM ([Manage settings](https://learn.microsoft.com/viva/insights/advanced/admin/manage-settings-copilot-dashboard)).
- A separate identifiable export, which includes Microsoft Entra user identifiers, is controlled by the IdentifiableExport VFAM setting and is off by default, as documented for the Agent 365 view. Microsoft's identification overview lists Agent Dashboard data export identification as Private Preview.

**Security & identity**

- Access follows the Agent Dashboard's existing access, not a new role. Learn's export page lists senior leaders and their delegates, Global Viva Insights Analysts, Microsoft 365 Global Administrators and Viva Insights AI Administrators, and the notice includes delegates with company-level access, so delegations made by leaders widen who can export.

**Autonomy & actions**

- No change: the export is generated when a user requests it, and Learn says it can take up to 30 minutes. The notice describes no agent action.

**Change & support**

- Expect questions from leaders who find a new Export data icon, and from analysts whose export totals differ from the dashboard: Learn says week-level exports use completed weeks only, while the dashboard can include a partial current week.
- VFAM changes take up to 24 hours to take effect, so a policy set today will not stop exports immediately.

## Cost and licensing

**Licence.** MC1288531 says the feature requires at least 50 Microsoft 365 Copilot licenses and applies to the Viva Insights web app. Learn's [export page](https://learn.microsoft.com/viva/insights/org-team-insights/export-agent-data), written for the Agent 365 view, lists at least 50 Microsoft Copilot licenses, at least one Agent 365 license and at least one active agent. The [Agent Dashboard page](https://learn.microsoft.com/viva/insights/org-team-insights/agent-dashboard) requires at least 50 Microsoft Copilot licenses assigned and agent activity for the Copilot Agent Dashboard view.

**Meter.** The notice and the export page publish no separate price or meter for the export. The notice lists Copilot agent credit usage as data inside the export; it does not say that exporting consumes credits.

**Indirect costs.** Admin time to set VFAM policies, review company-level access and brief eligible users, and privacy review of how exported files are handled.

## Scope

**Who can export.** The notice limits the export to Agent Dashboard users with full company-level data access: senior leaders identified in Microsoft Entra ID, admin-assigned company-level users, delegates with company-level access, and global analysts and admins. Learn's export page adds Viva Insights AI Administrators and says users with non-global access, such as group managers with team-level views, cannot export data.

**Where.** The Viva Insights web app, on the web. The roadmap lists Worldwide (Standard Multi-Tenant) only.

**Prerequisites.** At least 50 Microsoft 365 Copilot licenses (the notice). For the Agent 365 view, Learn also lists at least one Agent 365 license and at least one active agent.

**Rollout.** On by default for eligible users. General availability rollout runs from mid-November 2026 to the end of December 2026, per MC1288531. Learn says the Copilot Agent Dashboard view and its associated export will no longer be available after January 15, 2027.

## Governance guidance

### Before rollout

- Decide whether Agent Metrics Export should be on for everyone eligible, for specific groups, or off, and have a Global admin record the decision as a VFAM policy (first row of the controls table).
- Export historical Copilot Agent Dashboard data before January 15, 2027 if you need to keep it, as the [Agent Dashboard page](https://learn.microsoft.com/viva/insights/org-team-insights/agent-dashboard) advises.
- Agree with your privacy owner where exported .zip and .csv files may be stored and who may receive them.

### At rollout

- Create a VFAM policy for Viva Insights, feature Agent Metrics Export, with Access setting Off for Everyone or for specific groups, if you do not want the export on by default.
- Confirm no IdentifiableExport policy turns on identifiable export for anyone you have not approved (second row).
- Tell eligible users what the export contains and what it is for, as MC1288531 suggests.

### After rollout

- Test with an eligible account and a group manager account, allowing 24 hours after any policy change, to confirm the policy and the group manager exclusion behave as described.
- Compare an export with the dashboard before analysts rely on it, because week-level exports cover completed weeks only.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Agent Metrics Export feature is on, and for whom</strong><br><small>Tenant</small><br><small class="controls__note">Choose Viva Insights and Agent Metrics Export. Get the featureId with Get-VivaModuleFeature -ModuleId VivaInsights. Role: Global admin per the feature table; the export page also names AI admins.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › Create a policy › app and feature › Access setting › Apply access settings to <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId &lt;featureId&gt; -Name &lt;policyName&gt; -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/manage-access-policies" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the export may include user identifiers (Agent 365 view)</strong><br><small>Tenant</small><br><small class="controls__note">IdentifiableExport is documented for the Agent 365 export (preview), off by default; Global or AI Administrators manage it. Not stated whether it applies to the notice's Copilot agent export.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › Create a policy › app and feature › Access setting › Apply access settings to <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaInsights -FeatureId &lt;featureId&gt; -Name &lt;policyName&gt; -IsFeatureEnabled $true -Everyone</code> <a href="https://learn.microsoft.com/powershell/module/exchange/add-vivamodulefeaturepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Both rows use Viva Feature Access Management (VFAM). Learn says changes take effect within 24 hours, that a feature can have up to 10 policies assigned to users and groups with up to 20 users or groups each, plus one tenant-wide policy, and that user or group policies take precedence over the tenant policy, with the most restrictive enablement policy applying within the same scope level.

The notice says admins can manage or disable the feature at tenant or group level. Learn's export page says global admins and AI admins can enable or disable export for the tenant, groups or individual users, while the VFAM feature table lists Global admin for Agent Metrics Export (Preview); the two pages differ on the role. Identification policies can be managed by a Microsoft 365 Global Administrator or an AI Administrator. The export page names the VFAM control "AgentMetricsExport"; confirm the feature ID in your tenant with Get-VivaModuleFeature -ModuleId VivaInsights before scripting.

The VFAM change logs in Microsoft Purview record policy creation, updates and deletions, not export downloads. Microsoft Learn's list of Viva Insights audit log activities includes no event for generating or downloading an Agent Dashboard export at the time of writing (December 2026).

## Open questions

- Is the export in MC1288531 (Copilot agent data, including credit usage) the same feature as the Agent 365 export on Learn, and does it need an Agent 365 license? Watch MC1288531 and the Learn page "Export data from the Agent Dashboard".
- When the Copilot Agent Dashboard view ends on January 15, 2027, will the Copilot agent credit usage data the notice lists remain exportable from the Agent 365 view?
- Which role manages Agent Metrics Export: Global admin only, as the VFAM feature table lists, or Global admins and AI admins, as the export page says?
- Will Microsoft add an audit event for who generates or downloads an Agent Dashboard export?
- Will the identifiable option documented for the Agent 365 view apply to the Copilot agent export the notice describes?

<!-- rationale
risk: Medium. The export is on by default for eligible users and puts per-user agent data into downloadable files; Microsoft says user identifiers are removed, and Viva Feature Access Management can switch it off.
cost: Low. No separate price or meter for the export is published; the notice requires at least 50 Microsoft 365 Copilot licenses, so the known cost is admin time to set access and brief users.
impact: Low. Only users with full company-level Agent Dashboard access can export; Microsoft says group managers limited to their own teams will not have access.
-->

<!-- verifier-findings (2026-12-08, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Change & support / behaviour: The policy propagation warning says a policy set today will not stop exports immediately. | Found: Searched: Viva Agent Metrics Export VFAM policy immediate disable 24 hours. Read Learn export-agent-data, feature-access-management and control-access-admin-center. They give an allowance of up to 24 hours, not a guaranteed minimum delay. | Fix: Replace "so a policy set today will not stop exports immediately" with "so a policy set today may not stop exports immediately". Microsoft gives a maximum propagation window, not a guaranteed minimum delay.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Data exposure / availability: Microsoft's identification overview lists Agent Dashboard data export identification as Private Preview. | Found: Agent Dashboard data export (Private Preview) | Fix: After this sentence add: "The export page instead says identifiable export is for public preview customers only; Microsoft's pages differ on the preview designation (https://learn.microsoft.com/viva/insights/org-team-insights/export-agent-data)." | Source: https://learn.microsoft.com/viva/insights/identification-copilot-analytics
- [supported, minor] controls[1].ui; Governance controls: second table row / admin-path: Identification policies can be created through the same Settings > Viva > Settings > Manage feature access > Create a policy route. | Found: From the Microsoft 365 admin center, select Viva from the settings menu. Select the Settings tab and select Manage feature access. Select Create a policy. | Fix: Keep the cited general VFAM route. Append to the second row's note: "The identification overview gives different navigation: Settings > Viva > Feature access management, and its methods table gives Settings > Org settings > Viva feature access (https://learn.microsoft.com/viva/insights/identification-copilot-analytics)." | Source: https://learn.microsoft.com/viva/control-access-admin-center
-->
