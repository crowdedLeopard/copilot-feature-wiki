---
kind: "concept"
title: "Microsoft Purview Audit: what the unified audit log records, how long it keeps it and what it costs"
slug: "auditing"
summary: "Microsoft Purview Audit records user, admin, Copilot and agent activity in one searchable log. Administrators use it to confirm logging is on, set how long records are kept, search them and see which resources Copilot or an agent touched."
created: "2026-11-18"
updated: "2026-12-13"
version: 4
tags: ["auditing","purview","retention","m365-copilot","agents","dataverse","pay-as-you-go","powershell","microsoft-graph"]
covers: []
sources:
  - title: "Learn about auditing solutions in Microsoft Purview"
    url: "https://learn.microsoft.com/purview/audit-solutions-overview"
    kind: "learn"
  - title: "Search the audit log"
    url: "https://learn.microsoft.com/purview/audit-search"
    kind: "learn"
  - title: "Turn auditing on or off"
    url: "https://learn.microsoft.com/purview/audit-log-enable-disable"
    kind: "learn"
  - title: "Audit logs for Copilot and AI applications"
    url: "https://learn.microsoft.com/purview/audit-copilot"
    kind: "learn"
  - title: "Manage audit log retention policies"
    url: "https://learn.microsoft.com/purview/audit-log-retention-policies"
    kind: "learn"
  - title: "Get started with auditing solutions"
    url: "https://learn.microsoft.com/purview/audit-get-started"
    kind: "learn"
  - title: "Learn about Microsoft Purview billing models"
    url: "https://learn.microsoft.com/purview/purview-billing-models"
    kind: "learn"
  - title: "Enable Microsoft Purview pay-as-you-go features for new customers"
    url: "https://learn.microsoft.com/purview/purview-payg-subscription-based-enablement"
    kind: "learn"
  - title: "Search-UnifiedAuditLog"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog"
    kind: "learn"
  - title: "Create auditLogQuery"
    url: "https://learn.microsoft.com/graph/api/security-auditcoreroot-post-auditlogqueries"
    kind: "learn"
  - title: "Manage Dataverse auditing"
    url: "https://learn.microsoft.com/power-platform/admin/manage-dataverse-auditing"
    kind: "learn"
  - title: "Configure auditing"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/auditing/configure"
    kind: "learn"
related: ["agent-identity","data-policies","role-groups","retention","microsoft-teams-external-bot-detection-and-activity-reports-in-admin-center"]
controls:
  - governs: "Whether the unified audit log records user and admin activity for the organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Start recording user and admin activity"
      docs: "https://learn.microsoft.com/purview/audit-log-enable-disable"
    api:
      kind: "powershell"
      call: "Set-AdminAuditLogConfig -UnifiedAuditLogIngestionEnabled $true"
      docs: "https://learn.microsoft.com/purview/audit-log-enable-disable"
    note: "Exchange Online PowerShell; $false turns auditing off, which is documented in PowerShell only. The portal banner shows only while auditing is off. Needs the Audit Logs role in Exchange Online."
  - governs: "Searching and exporting audit records"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Search"
      docs: "https://learn.microsoft.com/purview/audit-search"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog -StartDate <start date> -EndDate <end date> -RecordType <record type> -Operations <operations>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog"
    note: "Needs the Audit Logs or View-Only Audit Logs role. A restricted admin sees only user-generated logs within their administrative units."
  - governs: "Programmatic audit search through Microsoft Graph"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Search"
      docs: "https://learn.microsoft.com/purview/audit-search"
    api:
      kind: "graph"
      call: "POST /v1.0/security/auditLog/queries"
      docs: "https://learn.microsoft.com/graph/api/security-auditcoreroot-post-auditlogqueries"
    note: "Creates an audit log query. Least privileged permission AuditLogsQuery-Entra.Read.All; AuditLogsQuery.Read.All covers more."
  - governs: "How long audit records are retained (Audit (Premium) retention policies)"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Create audit retention policy"
      docs: "https://learn.microsoft.com/purview/audit-log-retention-policies"
    api:
      kind: "powershell"
      call: "New-UnifiedAuditLogRetentionPolicy -Name <name> -RecordTypes <record types> -RetentionDuration <duration> -Priority <priority>"
      docs: "https://learn.microsoft.com/purview/audit-log-retention-policies"
    note: "Security & Compliance PowerShell. Needs the Organization Configuration role. Up to 50 policies; the default policy can't be modified."
  - governs: "Whether Dataverse auditing is on for an environment, and its retention"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Security > Compliance > Auditing > environment > Set up auditing > Turn on auditing"
      docs: "https://learn.microsoft.com/power-platform/admin/manage-dataverse-auditing"
    api:
      kind: "rest"
      call: "PATCH [Organization URI]/api/data/v9.2/organizations([Organization ID])"
      docs: "https://learn.microsoft.com/power-apps/developer/data-platform/auditing/configure"
    note: "Dataverse Web API: the request body sets organization columns such as isauditenabled and auditretentionperiodv2. Needs System Administrator or System Customizer. Table and column auditing are set separately."
confidence: "medium"
dependents: 165
changes:
  - date: "2026-11-18"
    note: "New concept page on Microsoft Purview Audit, with Dataverse auditing as the second sense of the tag."
  - date: "2026-11-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 98 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-11-18"
    note: "Corrected after the independent check: the Dataverse REST row is now described as read-only, licensing and search-job limits are narrowed to what Microsoft documents, and unsupported statements and two checklist items without a control row are removed."
  - date: "2026-11-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 105 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-18"
    note: "Corrected the Dataverse row: anyone can view the audit configuration, but changing it needs System Administrator or System Customizer."
  - date: "2026-11-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 108 statements confirmed"
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 110 statements confirmed"
  - date: "2026-12-13"
    note: "Re-checked against Microsoft Learn: the Dataverse row now gives the Web API call that changes audit settings, and the page adds Copilot record properties, pay-as-you-go enablement, cmdlet result limits and which workloads the one-year default covers."
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 134 statements not yet confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 138 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 144 statements not yet confirmed"
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 144
  confirmed: 143
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "24a73f4f161b1ff997219a01cd8c3816"
---

## What it is

Microsoft Purview Audit records the operations that users and admins perform across Microsoft services in one store, the unified audit log, so that authorised people can search it. Each audited activity produces an audit record.

Records are reached through the Audit search tool in the Microsoft Purview portal, the Search-UnifiedAuditLog cmdlet in Exchange Online PowerShell and the Audit Search Graph API. To download audit data programmatically, for example into a SIEM, Microsoft points to the Office 365 Management Activity API.

### Two tiers

| | Audit (Standard) | Audit (Premium) |
| --- | --- | --- |
| Retention | 180 days | Up to one year; up to 10 years with an add-on |
| Audit log retention policies | No | Yes |
| Intelligent insights | No | Yes |
| Office 365 Management Activity API | Baseline bandwidth | About twice the bandwidth |

### Copilot and agent records

Interactions with Copilot, Cowork and AI applications are logged automatically as part of Audit (Standard); once auditing is on, nothing else needs configuring. A record says which user interacted, when and where, and its AccessedResources property lists the files, emails and other resources Copilot accessed. AgentId, AgentName and AgentVersion identify the agent involved. Admin activity on Copilot settings, plugins, promptbooks and workspaces is logged too. For whose permissions an agent uses, see [Agent identity](/concepts/agent-identity/).

### Dataverse auditing is a separate log

Dataverse auditing logs changes to records, and user access, in an environment with a Dataverse database. Dataverse stores these logs, which consume log storage capacity. User access and activity logging is sent to Purview for production environments only.

## Why it matters

Audit is where an organisation answers who did what, when and to which item, including which files a Copilot or agent interaction read. Whether that answer exists depends on two things: whether audit ingestion is on, and the licence held by the person who acted, which sets how long the record is kept.

Microsoft states that auditing isn't enabled by default for Microsoft 365 Business Basic, Business Standard and Business Premium, or for unmanaged tenants on free trials of enterprise licences. With auditing off, audit searches in Purview and Search-UnifiedAuditLog return no results, and the Office 365 Management Activity API and Microsoft Sentinel can't be used to access the audit data. A tenant that has not checked may find the gap only when an investigation needs the records.

## Cost and licensing

Microsoft lists the Office 365 and Microsoft 365 subscriptions that support unified audit logging on its subscription requirements page (aka.ms/M365EnterprisePlans). Retention then follows the licence of the user who performs the activity:

- **180 days**: users with any other (non-E5) Office 365 or Microsoft 365 licence, and guest users.
- **Up to one year**: users with Office 365 E5 or Microsoft 365 E5, or a Microsoft Purview Suite (formerly Microsoft 365 E5 Compliance) or E5 eDiscovery and Audit add-on licence.
- **10 years**: those users also need the per-user 10-Year Audit Log Retention add-on licence.

**Pay-as-you-go for non-Microsoft AI applications.** Audit logs for interactions with non-Microsoft AI applications are not included in the enterprise subscription. They use Purview pay-as-you-go billing, are retained for 180 days and are turned on by enabling pay-as-you-go features. The Copilot audit page charges by audit records ingested; the billing models page names the unit as audit records processed. Billing is Azure based, with an Azure bill at the end of the month, so the tenant must be associated with an active Azure subscription. Microsoft applications, including Security Copilot, Copilot in Microsoft Fabric and custom applications built with Copilot Studio and Microsoft Foundry, are included in Audit (Standard). The audit pages give no per-record rate; the billing models page links to Microsoft's Purview pricing page.

**Dataverse auditing** consumes Dataverse log storage capacity.

## Risks and limits

- **Checking in the wrong shell gives a false alarm.** In Security & Compliance PowerShell the UnifiedAuditLogIngestionEnabled property is always False; check in Exchange Online PowerShell.
- **E5 does not lengthen every record.** The default one-year policy covers Exchange Online, SharePoint, OneDrive and Microsoft Entra records only. Records for all other activities, Copilot interactions among them, are kept 180 days unless a custom policy covers them.
- **A custom policy can shorten retention.** Custom policies take priority over the default, so a policy shorter than one year for Exchange mailbox activity shortens how long those records are kept.
- **Retention is fixed when a record is written.** Licence or policy changes don't update items already committed, and a 10-year policy is not retroactive.
- **Non-user records get one year.** Records from service principal actions, system events and application activities are kept for a fixed year that isn't configurable; custom policies don't apply to them.
- **Records are not immediate.** Core services typically appear 60 to 90 minutes after an event, Microsoft doesn't commit to a time, and broadly scoped search jobs in large tenants may take up to 48 hours.
- **Search has ceilings.** A search covers at most 180 days; each user can run 10 search jobs at once, one of them unfiltered; export stops at 50,000 rows for Audit (Standard) and 1,000,000 for Audit (Premium). Search-UnifiedAuditLog returns at most 5,000 results per ResultSize call and 50,000 by paging with ReturnLargeSet.
- **Administrative units narrow what an admin sees.** A restricted admin can only search and export user-generated logs within their units.
- **Dataverse auditing misses reads.** It doesn't support retrieve or export operations, table or column definition changes, or authentication; activity logging covers retrieve and export.
- **Dataverse retention is stamped on each record.** Changing the period in environment settings doesn't change existing records. The admin guide says the Security page auditing option can apply retention to existing logs, while the developer reference marks ApplyRetentionToExistingLogs as ignored.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the unified audit log records user and admin activity for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Exchange Online PowerShell; $false turns auditing off, which is documented in PowerShell only. The portal banner shows only while auditing is off. Needs the Audit Logs role in Exchange Online.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Start recording user and admin activity <a href="https://learn.microsoft.com/purview/audit-log-enable-disable" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-AdminAuditLogConfig -UnifiedAuditLogIngestionEnabled $true</code> <a href="https://learn.microsoft.com/purview/audit-log-enable-disable" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Searching and exporting audit records</strong><br><small>Tenant</small><br><small class="controls__note">Needs the Audit Logs or View-Only Audit Logs role. A restricted admin sees only user-generated logs within their administrative units.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Search <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -StartDate &lt;start date&gt; -EndDate &lt;end date&gt; -RecordType &lt;record type&gt; -Operations &lt;operations&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Programmatic audit search through Microsoft Graph</strong><br><small>Tenant</small><br><small class="controls__note">Creates an audit log query. Least privileged permission AuditLogsQuery-Entra.Read.All; AuditLogsQuery.Read.All covers more.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Search <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/security/auditLog/queries</code> <a href="https://learn.microsoft.com/graph/api/security-auditcoreroot-post-auditlogqueries" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>How long audit records are retained (Audit (Premium) retention policies)</strong><br><small>Tenant</small><br><small class="controls__note">Security &amp; Compliance PowerShell. Needs the Organization Configuration role. Up to 50 policies; the default policy can't be modified.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Create audit retention policy <a href="https://learn.microsoft.com/purview/audit-log-retention-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-UnifiedAuditLogRetentionPolicy -Name &lt;name&gt; -RecordTypes &lt;record types&gt; -RetentionDuration &lt;duration&gt; -Priority &lt;priority&gt;</code> <a href="https://learn.microsoft.com/purview/audit-log-retention-policies" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Dataverse auditing is on for an environment, and its retention</strong><br><small>Environment</small><br><small class="controls__note">Dataverse Web API: the request body sets organization columns such as isauditenabled and auditretentionperiodv2. Needs System Administrator or System Customizer. Table and column auditing are set separately.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Security › Compliance › Auditing › environment › Set up auditing › Turn on auditing <a href="https://learn.microsoft.com/power-platform/admin/manage-dataverse-auditing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>PATCH [Organization URI]/api/data/v9.2/organizations([Organization ID])</code> <a href="https://learn.microsoft.com/power-apps/developer/data-platform/auditing/configure" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

**Roles.** Searching or exporting needs the View-Only Audit Logs or Audit Logs role in the Microsoft Purview portal, which the Audit Reader and Audit Manager role groups hold by default; the cmdlets need the same roles in the Exchange admin center. See [Microsoft Purview role groups](/concepts/role-groups/). Turning auditing on or off needs the Audit Logs role in Exchange Online, held by default by the Compliance Management and Organization Management role groups. Retention policies need the Organization Configuration role. Changing Dataverse audit settings needs System Administrator or System Customizer; anyone can view them.

**How they interact.** Policy priority runs from 1 (highest) to 10000, and any custom policy beats the default. The default policy is not shown on the dashboard or returned by Get-UnifiedAuditLogRetentionPolicy. Changes to the auditing status are themselves audited.

**Pay-as-you-go.** Only a Global Administrator can enable it, by associating the tenant with an Azure subscription and resource group in the Microsoft Purview portal (also reachable from Settings > Account details); Microsoft marks this enablement flow as preview.

**What they do not do.** These controls decide what is recorded, kept and searchable. They do not restrict the activity itself; for agents, see [Data policies](/concepts/data-policies/).

## What to check

- Run Get-AdminAuditLogConfig | Format-List UnifiedAuditLogIngestionEnabled in Exchange Online PowerShell and confirm it returns True.
- Search for the Set-AdminAuditLogConfig operation to see who last changed the auditing status.
- Compare your users' licences with the retention your investigations need, and list custom policies and their priorities with Get-UnifiedAuditLogRetentionPolicy.
- Search a recent CopilotInteraction record and confirm AccessedResources and AgentName show what you expect.
- Review each production Dataverse environment under Security > Compliance > Auditing, and its retention period.

## Open questions

- What is the default Dataverse audit retention? The admin guide gives Forever; the developer reference for the organization table gives 30 days.
- Does the Security page option really apply a new Dataverse retention period to existing logs, given that ApplyRetentionToExistingLogs is documented as ignored?
- What does pay-as-you-go audit for non-Microsoft AI applications cost per record, and are records ingested and records processed the same count?

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Governance controls: What they do not do / behaviour: These auditing controls do not restrict the activity itself. | Found: Searched: Microsoft Purview Audit auditing retention search controls do not restrict prevent activity. Read audit-solutions-overview, audit-search, audit-log-enable-disable, audit-log-retention-policies and manage-dataverse-auditing; none states this nonrestriction. | Fix: Remove 'They do not restrict the activity itself'; retain the description that the controls decide what is recorded, kept and searchable and the link to Data policies.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[4].ui / admin-path: Dataverse auditing and retention are configured at Power Platform admin center > Security > Compliance > Auditing > environment > Set up auditing > Turn on auditing. | Found: Select Set up auditing. In the Auditing pane, select Turn on auditing. ... Review and update the Event log retention by selecting the dropdown menu. | Fix: For retention, extend the path in the front matter and rendered table to 'Security > Compliance > Auditing > environment > Set up auditing > Turn on auditing > Event log retention'. The printed route reaches the correct pane but omits its retention selector. | Source: https://learn.microsoft.com/power-platform/admin/manage-dataverse-auditing
- [supported, minor] Cost and licensing: Pay-as-you-go / licensing: Microsoft applications, including Security Copilot, Fabric Copilot and custom applications built using Copilot Studio and Foundry, are included in Audit (Standard). | Found: All Microsoft applications, including Microsoft Copilots like Microsoft Security Copilot, Copilot in Microsoft Fabric, and custom applications built using Microsoft Copilot Studio and Microsoft Foundry are included in Audit Standard. | Fix: After this sentence add: 'Microsoft documentation disagrees: the getting-started page says auditing non-Microsoft 365 AI data requires pay-as-you-go and explicitly includes Fabric, Security Copilot and Copilot Studio (https://learn.microsoft.com/purview/audit-get-started). Confirm the applicable billing treatment before relying on the exemption.' | Source: https://learn.microsoft.com/purview/audit-copilot
-->
