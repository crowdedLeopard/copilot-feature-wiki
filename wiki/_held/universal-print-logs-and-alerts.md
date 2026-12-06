---
title: "Universal Print: send printer, job and billing logs to Azure Monitor for queries and alerts"
slug: "universal-print-logs-and-alerts"
roadmapId: 396782
topic: "modern-work"
products: ["Universal Print"]
summary: "Universal Print can stream printer health, print job and billing telemetry to a Log Analytics workspace you own. Nothing is sent until an admin enables it; once on, Azure Monitor ingestion and retention charges apply."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: "June CY2026"
risk: "low"
cost: "variable"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's overview states no additional Universal Print licence is required beyond the standard Universal Print subscription. The telemetry is billed as Azure Monitor ingestion and retention in your own Azure subscription."
audiences: ["m365-admin","security","finops"]
tags: ["universal-print","azure-monitor","monitoring","diagnostics","telemetry","azure-rbac","gcc","gcc-high"]
sources:
  - title: "Microsoft 365 Roadmap 396782"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=396782"
    kind: "roadmap"
  - title: "Universal Print Logs and Alerting overview (Preview)"
    url: "https://learn.microsoft.com/universal-print/reference/logs-and-alerting/overview-logs-and-alerting"
    kind: "learn"
  - title: "Set up Universal Print Logs and Alerting (Preview)"
    url: "https://learn.microsoft.com/universal-print/reference/logs-and-alerting/set-up-logs-and-alerting"
    kind: "learn"
  - title: "Universal Print Logs and Alerting frequently asked questions (Preview)"
    url: "https://learn.microsoft.com/universal-print/reference/logs-and-alerting/faq-logs-and-alerting"
    kind: "learn"
  - title: "Universal Print Logs and Alerting data reference (Preview)"
    url: "https://learn.microsoft.com/universal-print/reference/logs-and-alerting/log-schema-reference"
    kind: "learn"
  - title: "Troubleshoot Universal Print Logs and Alerting (Preview)"
    url: "https://learn.microsoft.com/universal-print/reference/logs-and-alerting/troubleshoot-logs-and-alerting"
    kind: "learn"
  - title: "Monitor and report on print activity (Preview)"
    url: "https://learn.microsoft.com/universal-print/reference/logs-and-alerting/monitor-and-report-on-print-activity"
    kind: "learn"
  - title: "printSettings resource type"
    url: "https://learn.microsoft.com/graph/api/resources/printsettings?view=graph-rest-beta"
    kind: "learn"
  - title: "Who can read the Log Analytics workspace that holds the print telemetry (Azure portal)"
    url: "https://learn.microsoft.com/azure/azure-monitor/logs/manage-table-access"
    kind: "learn"
  - title: "Who can read the Log Analytics workspace that holds the print telemetry (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/az.resources/new-azroleassignment"
    kind: "learn"
  - title: "How long print job records are kept in the workspace (Azure portal)"
    url: "https://learn.microsoft.com/azure/azure-monitor/logs/data-retention-configure"
    kind: "learn"
  - title: "How long print job records are kept in the workspace (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/az.operationalinsights/update-azoperationalinsightstable"
    kind: "learn"
  - title: "Daily data volume limit for the workspace (Azure portal)"
    url: "https://learn.microsoft.com/azure/azure-monitor/logs/daily-cap"
    kind: "learn"
  - title: "Daily data volume limit for the workspace (Azure CLI)"
    url: "https://learn.microsoft.com/azure/azure-monitor/app/create-workspace-resource"
    kind: "learn"
videos: []
related: ["universal-print-audit-logging"]
controls:
  - governs: "Whether Universal Print sends telemetry, and to which workspace and Data Collection Rule"
    scope: "tenant"
    ui:
      surface: "Azure portal"
      path: "Universal Print > Monitor > Logs and alerts > Enable Logs and Alerts > Configure & Enable > Configure log destination"
      docs: "https://learn.microsoft.com/universal-print/reference/logs-and-alerting/set-up-logs-and-alerting"
    api: null
    note: "Printer Administrator or Global Administrator, plus Reader on the workspace and DCR. Preview, allow-listed tenants. Billing starts on Save."
  - governs: "Which telemetry categories are sent (Printer activity, Job Activity, Billing Event)"
    scope: "tenant"
    ui:
      surface: "Azure portal"
      path: "Universal Print > Monitor > Logs and alerts > Enable Logs and Alerts > Configure & Enable > Select log categories"
      docs: "https://learn.microsoft.com/universal-print/reference/logs-and-alerting/set-up-logs-and-alerting"
    api: null
    note: "At least one category is required. Deselecting a category stops new records for it; existing records remain."
  - governs: "Stopping telemetry delivery without deleting the Azure resources"
    scope: "tenant"
    ui:
      surface: "Azure portal"
      path: "Universal Print > Logs and alerts > Overview > Disable Logs and Alerts"
      docs: "https://learn.microsoft.com/universal-print/reference/logs-and-alerting/set-up-logs-and-alerting"
    api: null
    note: "Already-ingested data stays in the workspace and remains billable until it ages out or is deleted."
  - governs: "Who can read the Log Analytics workspace that holds the print telemetry"
    scope: "other"
    ui:
      surface: "Azure portal"
      path: "Log Analytics workspaces > workspace > Access control (IAM) > Add role assignment"
      docs: "https://learn.microsoft.com/azure/azure-monitor/logs/manage-table-access"
    api:
      kind: "powershell"
      call: "New-AzRoleAssignment -ObjectId <String> -RoleDefinitionName \"Log Analytics Reader\" -Scope <workspace resource ID>"
      docs: "https://learn.microsoft.com/powershell/module/az.resources/new-azroleassignment"
    note: "Azure RBAC on the workspace, set by an Azure role holder. Universal Print's guide names Reader or Log Analytics Reader as the role to query."
  - governs: "How long print job records are kept in the workspace"
    scope: "other"
    ui:
      surface: "Azure portal"
      path: "Log Analytics workspaces > workspace > Tables > table > Manage table > Data retention settings"
      docs: "https://learn.microsoft.com/azure/azure-monitor/logs/data-retention-configure"
    api:
      kind: "powershell"
      call: "Update-AzOperationalInsightsTable -ResourceGroupName <String> -WorkspaceName <String> -TableName UniversalPrintJob_CL -RetentionInDays <Int32> -TotalRetentionInDays <Int32>"
      docs: "https://learn.microsoft.com/powershell/module/az.operationalinsights/update-azoperationalinsightstable"
    note: "Applies per table; repeat for UniversalPrintPrinterHealth_CL and UniversalPrintBillingSummary_CL, which otherwise inherit workspace retention."
  - governs: "Daily data volume limit for the workspace"
    scope: "other"
    ui:
      surface: "Azure portal"
      path: "Log Analytics workspaces > workspace > Usage and estimated costs > Daily Cap"
      docs: "https://learn.microsoft.com/azure/azure-monitor/logs/daily-cap"
    api:
      kind: "azure-cli"
      call: "az monitor log-analytics workspace update --resource-group <ResourceGroupName> --workspace-name <WorkspaceName> --set workspaceCapping.dailyQuotaGb=<DailyCapInGb>"
      docs: "https://learn.microsoft.com/azure/azure-monitor/app/create-workspace-resource"
    note: "Whole workspace, not only print data. Not precise: data above the cap is still billed, and collection resumes at the daily reset hour."
confidence: "high"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-08-28T21:59:29"
changes:
  - date: "2026-12-06"
    note: "New briefing: Universal Print Logs and Alerting preview, its Azure Monitor costs, the data it records and the workspace controls."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 94 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 94
  confirmed: 89
  unconfirmed: 1
  contradicted: 4
  attempts: 1
  hash: "fe31a925f000b43801eebb7817d42770"
---

## What's changing

Universal Print gains a **Logs and Alerting** feature that streams printer health, print job and billing telemetry into an Azure Monitor Log Analytics workspace in your own Azure subscription. There you can query it with Kusto (KQL), build dashboards and workbooks, set alert rules, or export to Excel and Power BI. In the Universal Print admin portal the page is called **Logs and alerts**.

Set-up has three parts. You deploy a Log Analytics workspace, three custom tables (`UniversalPrintPrinterHealth_CL`, `UniversalPrintJob_CL`, `UniversalPrintBillingSummary_CL`) and a Data Collection Rule (DCR) using Microsoft's PowerShell script, Bicep or ARM template, or the Azure portal. The deployment grants the Universal Print service principal the **Monitoring Metrics Publisher** role on the DCR. A Printer Administrator then turns the feature on in Universal Print and picks which categories to send: **Printer activity**, **Job Activity** and **Billing Event**. Data is captured from that point on, with no historical backfill, and Microsoft says it usually appears within a few minutes; billing records arrive on a periodic roll-up.

The roadmap item is **In development**, with a preview date of June CY2026 and a general availability target of January CY2027. Microsoft Learn already documents the feature as a preview that is rolling out to tenants on an allow-list in the Azure Public (commercial) cloud. The roadmap lists Worldwide, GCC and GCC High, but Learn states that government and sovereign clouds are not supported during the current preview.

## Why it matters

This moves print telemetry out of the Universal Print portal's built-in **Reports**, which give aggregated summaries, into raw per-event records that your Azure team controls. That is useful for spotting printers that need attention and for print-volume reporting. It also creates a new store of personal data: every job row carries the submitter's user principal name, and printer rows carry location down to city and organisational hierarchy. Whoever can read the workspace can see who printed what size of document, on which printer and when.

Nothing happens if nobody acts: Microsoft's set-up guide has the feature start sending only after a Printer Administrator selects **Save** on the configuration page, and that is also when Azure Monitor billing starts. The decision is therefore about which workspace receives the data, who can read it, how long it is kept and how much ingestion you will pay for.

## Risk assessment

**Data exposure**
- `UniversalPrintJob_CL` records the user principal name of each job's submitter (`CreatedBy`), printer and share names, document size and timings; `UniversalPrintPrinterHealth_CL` holds printer location metadata. Microsoft states that you control who can read it with Azure role-based access control (RBAC) on the workspace, so existing Reader assignments there decide who sees print activity.
- Data stays in the workspace's Azure region and Universal Print keeps no separate copy, so the region you pick decides residency.

**Security & identity**
- The Universal Print service principal receives **Monitoring Metrics Publisher** on the DCR to write data. Deployment needs **Owner**, or **Contributor** plus **User Access Administrator**, on the resource group, which is more Azure privilege than many print administrators hold.
- The workspace and DCR must be in the same Microsoft Entra tenant as Universal Print.

**Autonomy & actions**
- No change: the feature writes telemetry and does not act on printers or jobs. Alert rules you build act only through the Azure Monitor action groups you attach.

**Change & support**
- If the DCR is deleted or the role on it is removed, delivery fails and the **Health information** status shows **Error**; Microsoft's troubleshooting page lists the fixes.
- Each tenant sends to one workspace and DCR at a time.

## Cost and licensing

**Licence.** The Logs and Alerting overview on Microsoft Learn states that no additional Universal Print licence is required beyond the standard Universal Print subscription.

**Meter.** Microsoft states there is no separate Universal Print charge for the telemetry; you pay Azure Monitor's standard ingestion and retention charges directly to Azure, on the subscription that holds the workspace. Billing starts when the configuration is saved and scales with volume ingested and retention kept. Microsoft points to [Azure Monitor Logs cost calculations and options](https://learn.microsoft.com/azure/azure-monitor/logs/cost-logs) for estimates.

**Retention.** The deployment sets retention for `UniversalPrintJob_CL`: interactive retention 30 to 730 days (default 30) and total retention 30 to 2,556 days (default 365). The printer-health and billing tables inherit the workspace default, which the overview gives as 30 days unless changed.

**Spend control.** A workspace **Daily Cap** (row 6) stops collection for the whole workspace once reached, but Azure Monitor states it cannot stop at precisely the cap, that data collected above it is still billed, and that collection resumes at the workspace's daily reset hour. Disabling the feature (row 3) stops new ingestion; data already ingested stays billable until it ages out or is deleted.

**Indirect costs.** Azure administrator time to deploy and maintain the workspace, DCR and role assignments.

## Scope

- **Who configures it:** the **Printer Administrator** (or Global Administrator) Microsoft Entra role enables it, and also needs at least **Reader** on the workspace and DCR. Deploying the infrastructure needs **Owner**, or **Contributor** plus **User Access Administrator**, on the resource group. Querying needs **Reader** or **Log Analytics Reader** on the workspace; creating alert rules needs permission for alert rules and action groups (Microsoft gives **Monitoring Contributor** as an example).
- **Prerequisites:** a Universal Print subscription and an Azure subscription in the same Entra tenant.
- **Clouds:** the roadmap lists Worldwide (Standard Multi-Tenant), GCC and GCC High. Learn states the preview runs in the Azure Public (commercial) cloud only, with Azure US Government (GCC High, DoD) and Azure China planned for a future release.
- **Rollout:** preview on an allow-list; Microsoft asks tenants that do not see the page to contact their Microsoft or Universal Print representative.
- **Platform:** Web (Azure portal).

## Governance guidance

### Before rollout
- Choose the Log Analytics workspace and region that will hold print telemetry, and confirm it sits in the same Entra tenant as Universal Print.
- Decide who may read the workspace and assign **Log Analytics Reader** or **Reader** deliberately (row 4), because job rows carry user principal names.
- Set retention for `UniversalPrintJob_CL` to match your records policy, either at deployment with `-PrintJobRetentionInDays` and `-PrintJobTotalRetentionInDays` or later per table (row 5).
- Agree who in the Azure team holds Owner (or Contributor plus User Access Administrator) to run the deployment.

### At rollout
- Enable the feature as a Printer Administrator and select only the log categories you need (rows 1 and 2); deselecting **Job Activity** stops new job records, which carry the submitter's user principal name.
- Check that **Health information** shows **Active**, then run a test query against `UniversalPrintPrinterHealth_CL`.
- Set a workspace **Daily Cap** and an alert before it is reached if the workspace is shared with other data (row 6).

### After rollout
- Review Azure Monitor charges for the workspace after the first billing cycle.
- Recheck the **Monitoring Metrics Publisher** assignment on the DCR when Azure policies or resource groups change, since its removal stops delivery.
- Use **Disable Logs and Alerts** (row 3) if you stop using the data, and run Microsoft's clean-up script to remove the resources and their retention charges.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Universal Print sends telemetry, and to which workspace and Data Collection Rule</strong><br><small>Tenant</small><br><small class="controls__note">Printer Administrator or Global Administrator, plus Reader on the workspace and DCR. Preview, allow-listed tenants. Billing starts on Save.</small></td><td data-label="Admin UI"><strong>Azure portal</strong><br>Universal Print › Monitor › Logs and alerts › Enable Logs and Alerts › Configure &amp; Enable › Configure log destination <a href="https://learn.microsoft.com/universal-print/reference/logs-and-alerting/set-up-logs-and-alerting" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which telemetry categories are sent (Printer activity, Job Activity, Billing Event)</strong><br><small>Tenant</small><br><small class="controls__note">At least one category is required. Deselecting a category stops new records for it; existing records remain.</small></td><td data-label="Admin UI"><strong>Azure portal</strong><br>Universal Print › Monitor › Logs and alerts › Enable Logs and Alerts › Configure &amp; Enable › Select log categories <a href="https://learn.microsoft.com/universal-print/reference/logs-and-alerting/set-up-logs-and-alerting" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Stopping telemetry delivery without deleting the Azure resources</strong><br><small>Tenant</small><br><small class="controls__note">Already-ingested data stays in the workspace and remains billable until it ages out or is deleted.</small></td><td data-label="Admin UI"><strong>Azure portal</strong><br>Universal Print › Logs and alerts › Overview › Disable Logs and Alerts <a href="https://learn.microsoft.com/universal-print/reference/logs-and-alerting/set-up-logs-and-alerting" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can read the Log Analytics workspace that holds the print telemetry</strong><br><small class="controls__note">Azure RBAC on the workspace, set by an Azure role holder. Universal Print's guide names Reader or Log Analytics Reader as the role to query.</small></td><td data-label="Admin UI"><strong>Azure portal</strong><br>Log Analytics workspaces › workspace › Access control (IAM) › Add role assignment <a href="https://learn.microsoft.com/azure/azure-monitor/logs/manage-table-access" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-AzRoleAssignment -ObjectId &lt;String&gt; -RoleDefinitionName &quot;Log Analytics Reader&quot; -Scope &lt;workspace resource ID&gt;</code> <a href="https://learn.microsoft.com/powershell/module/az.resources/new-azroleassignment" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>How long print job records are kept in the workspace</strong><br><small class="controls__note">Applies per table; repeat for UniversalPrintPrinterHealth_CL and UniversalPrintBillingSummary_CL, which otherwise inherit workspace retention.</small></td><td data-label="Admin UI"><strong>Azure portal</strong><br>Log Analytics workspaces › workspace › Tables › table › Manage table › Data retention settings <a href="https://learn.microsoft.com/azure/azure-monitor/logs/data-retention-configure" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-AzOperationalInsightsTable -ResourceGroupName &lt;String&gt; -WorkspaceName &lt;String&gt; -TableName UniversalPrintJob_CL -RetentionInDays &lt;Int32&gt; -TotalRetentionInDays &lt;Int32&gt;</code> <a href="https://learn.microsoft.com/powershell/module/az.operationalinsights/update-azoperationalinsightstable" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Daily data volume limit for the workspace</strong><br><small class="controls__note">Whole workspace, not only print data. Not precise: data above the cap is still billed, and collection resumes at the daily reset hour.</small></td><td data-label="Admin UI"><strong>Azure portal</strong><br>Log Analytics workspaces › workspace › Usage and estimated costs › Daily Cap <a href="https://learn.microsoft.com/azure/azure-monitor/logs/daily-cap" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Azure CLI</strong><br><code>az monitor log-analytics workspace update --resource-group &lt;ResourceGroupName&gt; --workspace-name &lt;WorkspaceName&gt; --set workspaceCapping.dailyQuotaGb=&lt;DailyCapInGb&gt;</code> <a href="https://learn.microsoft.com/azure/azure-monitor/app/create-workspace-resource" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Enabling, category selection and disabling are done in the Universal Print **Logs and alerts** page in the Azure portal by a Printer Administrator or Global Administrator. Microsoft Learn documents no Microsoft Graph or PowerShell operation for these settings at the time of writing (December 2026); the Graph `printSettings` resource lists two properties, for document conversion and printer discovery.

Everything downstream of the DCR is ordinary Azure Monitor: access, retention and the daily cap are set on the workspace by whoever holds Azure roles there, not by the Printer Administrator. The daily cap applies to every source writing to the workspace, so reaching it also stops other monitoring data in a shared workspace until the reset hour. Microsoft also documents table-level access for Log Analytics on the [Manage table-level access](https://learn.microsoft.com/azure/azure-monitor/logs/manage-table-access) page, which can narrow who reads `UniversalPrintJob_CL`.

## Open questions

- Will general availability (target January CY2027) end the allow-list and show **Logs and alerts** in every tenant's portal? Watch Message center and the Learn overview.
- When will GCC and GCC High, which the roadmap lists, be supported, given Learn says government clouds are not supported in the preview?
- Will Microsoft publish a Graph or PowerShell operation to enable the feature and choose categories, so the configuration can be scripted?
- Will the table columns documented for the preview, including `CreatedBy`, stay the same at general availability? Watch the Logs and Alerting data reference.

<!-- rationale
risk: Low. Nothing is sent until a Printer Administrator enables the feature; once on, the job table records each submitter's user principal name, so workspace access needs setting.
cost: Variable. No extra Universal Print licence is needed, but you pay Azure Monitor's standard ingestion and retention charges for your own Log Analytics workspace from the moment you save the configuration.
impact: Low. This is an administrator-side telemetry feed; the print and Azure administrators who query it and build alerts on it are the people who notice.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Cost and licensing: Spend control; Governance controls: paragraph after table / applicability: Reaching the daily cap stops collection for the whole workspace and every source writing to it. | Found: stopping collection of billable log data for tables in the Analytics or Basic table plans for the rest of a 24-hour period whenever your specified threshold is reached. Tables in the Auxiliary table plan are not subject to any daily cap. | Fix: Replace 'stops collection for the whole workspace once reached' with 'stops collection of billable log data in Analytics and Basic tables in the workspace once reached; Auxiliary tables are exempt'. Replace the Governance controls sentence beginning 'The daily cap applies to every source' with 'The daily cap applies to billable log data in Analytics and Basic tables, including other monitoring sources using those plans in a shared workspace; Auxiliary tables are exempt.' Retain the reset-hour and excess-billing caveats. Source: https://learn.microsoft.com/azure/azure-monitor/logs/daily-cap. | Source: https://learn.microsoft.com/azure/azure-monitor/logs/daily-cap
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature does not act on printers or jobs. | Found: Searched: 'Universal Print Logs Alerting telemetry acts on printers jobs action groups'. Opened overview, setup, FAQ, data reference, troubleshooting and monitor-and-report guide. These document telemetry delivery and alert setup, not an explicit guarantee of no printer or job actions. | Fix: Replace 'No change: the feature writes telemetry and does not act on printers or jobs.' with 'The feature writes telemetry to your Log Analytics workspace.' The overview directly states this narrower behaviour.
- [contradicted, blocker] Governance guidance: After rollout, final bullet / cost: Running Microsoft's cleanup script removes the Azure resources and their retention charges. | Found: By default the script deletes only the Data Collection Rule. Add one or more of the following switches to remove more: -DeleteWorkspace | The entire Log Analytics workspace (and everything in it). | Fix: Remove the clause ', and run Microsoft's clean-up script to remove the resources and their retention charges' from the final checklist bullet. Keep 'Use Disable Logs and Alerts (row 3) if you stop using the data.' The default cleanup removes only the DCR, leaving retained data and its charges; do not add an unqualified destructive workspace-deletion instruction. | Source: https://learn.microsoft.com/universal-print/reference/logs-and-alerting/clean-up-logs-and-alerting
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[3].ui; Governance controls: row 4 / admin-path: Workspace access is assigned through Azure portal > Log Analytics workspaces > workspace > Access control (IAM) > Add role assignment. | Found: From the Log Analytics workspace, select Access control (IAM). Select Add role assignment. | Fix: The printed path reaches the assignment wizard but stops before role selection. Extend it to 'Log Analytics workspaces > workspace > Access control (IAM) > Role assignments > Add > Add role assignment > Role > Job function roles > Log Analytics Reader > Members > User, group, or service principal > Select members'. Cite https://learn.microsoft.com/azure/role-based-access-control/role-assignments-portal for the wizard steps; member selection and Review + assign complete the assignment. | Source: https://learn.microsoft.com/azure/azure-monitor/logs/manage-table-access
- [supported, minor] controls[5].ui; Governance controls: row 6 / admin-path: The daily-cap path is Azure portal > Log Analytics workspaces > workspace > Usage and estimated costs > Daily Cap. | Found: From the Log Analytics workspaces menu, select your workspace, and then Usage and estimated costs. Select Daily Cap at the top of the page. Select ON and then set the data volume limit in GB/day. | Fix: Extend controls[5].ui.path and its rendered path to 'Log Analytics workspaces > workspace > Usage and estimated costs > Daily Cap > ON'. Add to its note: 'Set the data volume limit in GB/day.' The cited page documents this final enabling step. | Source: https://learn.microsoft.com/azure/azure-monitor/logs/daily-cap
- [supported, minor] Why it matters; Risk assessment: Data exposure / behaviour: Printer-health rows carry location metadata down to city and organisational hierarchy. | Found: Locality | string | City or locality. Organization | string | Organization the printer belongs to. Individual fields are populated only when the administrator has configured them, so most are optional. | Fix: Qualify the location statements as 'Printer-health rows can carry location metadata down to city and organisational hierarchy when an administrator has configured those fields.' The data reference explicitly makes these fields optional. | Source: https://learn.microsoft.com/universal-print/reference/logs-and-alerting/log-schema-reference
- [contradicted, minor] Governance guidance: At rollout, final bullet / consistency: The checklist's instruction to set an alert has a corresponding controls-table row. | Found: Checklist: 'Set a workspace Daily Cap and an alert before it is reached'. Controls: enable/destination, categories, disable, workspace access, retention and daily cap; no alert-rule row. | Fix: The 'Set a workspace Daily Cap and an alert before it is reached' checklist step names alert configuration without a corresponding controls-table row. No additional row is requested by this correction.
- [contradicted, minor] Governance guidance: After rollout, second bullet / consistency: The checklist's instruction to recheck the DCR ingestion-role assignment has a corresponding controls-table row. | Found: Checklist: 'Recheck the Monitoring Metrics Publisher assignment on the DCR'. Controls row 4 governs who reads the workspace, not the service principal's write role on the DCR; no DCR-role row. | Fix: The 'Recheck the Monitoring Metrics Publisher assignment on the DCR' checklist step names a DCR write-role control without a corresponding controls-table row. No additional row is requested by this correction.
-->
