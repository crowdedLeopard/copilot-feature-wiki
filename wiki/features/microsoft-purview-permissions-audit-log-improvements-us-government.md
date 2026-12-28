---
title: "Microsoft Purview: audit logs for role and scoped-role permission checks (GCC, GCC High and DoD)"
slug: "microsoft-purview-permissions-audit-log-improvements-us-government"
roadmapId: 573447
topic: "governance"
products: ["Microsoft Purview"]
summary: "Microsoft plans clearer Purview audit logs for role and scoped-role permission checks in GCC, GCC High and DoD; the roadmap lists it as Launched. No admin action is described and the default is not stated."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "October CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "The existing Audit (Standard) or Audit (Premium) organisation subscription and per-user licensing requirements apply. A licence requirement specific to this improvement is not yet published."
audiences: ["security","compliance","m365-admin"]
tags: ["purview","auditing","authorisation","monitoring","admin-controls","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 573447"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=573447"
    kind: "roadmap"
  - title: "Search the audit log"
    url: "https://learn.microsoft.com/purview/audit-search"
    kind: "learn"
  - title: "Get started with auditing solutions"
    url: "https://learn.microsoft.com/purview/audit-get-started"
    kind: "learn"
  - title: "Turn auditing on or off"
    url: "https://learn.microsoft.com/purview/audit-log-enable-disable"
    kind: "learn"
  - title: "Permissions in the Microsoft Purview portal"
    url: "https://learn.microsoft.com/purview/purview-permissions"
    kind: "learn"
  - title: "Audit log activities"
    url: "https://learn.microsoft.com/purview/audit-log-activities"
    kind: "learn"
  - title: "Search-UnifiedAuditLog"
    url: "https://learn.microsoft.com/powershell/module/exchange/search-unifiedauditlog"
    kind: "learn"
  - title: "Add-RoleGroupMember"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    kind: "learn"
  - title: "Roles across Microsoft services"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/m365-workload-docs"
    kind: "learn"
videos: []
related: ["microsoft-purview-permissions-audit-log-improvements","auditing"]
controls:
  - governs: "Searching the audit log for permission-check records"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Search"
      docs: "https://learn.microsoft.com/purview/audit-search"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog -StartDate <start> -EndDate <end> -Operations <operation names>"
      docs: "https://learn.microsoft.com/powershell/module/exchange/search-unifiedauditlog"
    note: "Operation names go in Activities - operations names. Run the cmdlet in Exchange Online PowerShell. Learn lists no operation names for this feature yet."
  - governs: "Who can search and export the audit log"
    scope: "user"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and scopes > Role groups > role group > Edit > Edit members of the role group > Choose users"
      docs: "https://learn.microsoft.com/purview/purview-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember -Identity <role group> -Member <user>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    note: "Audit Reader and Audit Manager hold the audit roles by default. Viewing role groups needs Global Administrator or the Role Management role."
  - governs: "Whether the tenant records unified audit log activity"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Start recording user and admin activity"
      docs: "https://learn.microsoft.com/purview/audit-log-enable-disable"
    api:
      kind: "powershell"
      call: "Set-AdminAuditLogConfig -UnifiedAuditLogIngestionEnabled $true"
      docs: "https://learn.microsoft.com/purview/audit-log-enable-disable"
    note: "General audit control, not specific to this feature. The banner appears only if auditing is off. Needs the Audit Logs role in Exchange Online."
confidence: "medium"
created: "2026-11-20"
updated: "2026-12-15"
roadmapModified: "2026-12-15T00:07:57"
changes:
  - date: "2026-11-20"
    note: "First briefing for the GCC, GCC High and DoD roadmap item; status Rolling out, with no Learn page yet for the new audit records."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 58 statements not yet confirmed"
  - date: "2026-11-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 53 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Corrected minor findings: action set to prepare, licensing model set to included under existing Audit licensing, role-group path extended to Choose users, removed an Entra-role checklist step without a control row; status now Launched per the roadmap."
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 69 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-15"
    note: "Corrected the open question on the Worldwide item: both items are Launched, with targets of October CY2026 here and September CY2026 for item 569363; added the Edit members of the role group step to the role-group path."
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 59 statements not yet confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 58 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 62 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 62
  confirmed: 62
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "35cabfb1610539ebe73e157d28d717b2"
---

## What's changing

Microsoft plans to improve the permission checks that run when users access the Microsoft Purview portal, and to make the audit logs clearer about the outcome. The roadmap item says enhanced audit logs will give visibility into role and scoped-role access decisions, to help administrators troubleshoot access issues and monitor authorisation outcomes.

This page covers roadmap item 573447, which lists GCC, GCC High and DoD, on the web, at General Availability. Microsoft lists the same feature under a separate roadmap item, 569363, for Worldwide (Standard Multi-Tenant), with status Launched and a target of September CY2026. See [the Worldwide briefing](/features/microsoft-purview-permissions-audit-log-improvements/).

Item 573447 has status Launched and a target of October CY2026. The record was last modified on 15 December 2026. The roadmap text is the only source about this feature: Microsoft Learn does not describe it yet, so what follows about its behaviour is the roadmap's description. The roadmap record does not name the audit operations, fields or default state, and Learn's list of Microsoft Purview permission activities covers changes to role groups and assignments, not access checks (at the time of writing, November 2026).

## Why it matters

If you run Purview in a US Government cloud, this is aimed at one recurring support question: why a person can or cannot reach part of the Purview portal. Better audit records of role and scoped-role decisions should shorten that investigation. This is the wiki's reading of the roadmap's stated purpose.

Microsoft has not stated whether the records are on by default or need setup, so plan on no action being required while you confirm. The practical work is to be sure auditing is on, that the right people can read the audit log, and that any saved searches or reports can take new operation names once Microsoft publishes them.

## Risk assessment

**Data exposure**

- The new records concern authorisation decisions in the Purview portal. Microsoft has not published their fields, so check a sample record before widening who may search the audit log. Searching needs the *Audit Logs* or *View-Only Audit Logs* role in the Microsoft Purview portal.
- Learn says a restricted admin can only search and export user-generated audit logs within their assigned administrative units, while an unrestricted admin has access to all audit logs, including those from non-user and system accounts. Which group sees the new records is not stated.

**Security & identity**

- The roadmap describes better visibility, not new access. When an Entra role and a scoped Microsoft Purview role group assignment overlap, Learn says the Entra role takes precedence at runtime and the user's effective permissions are unscoped, so expect some access decisions to reflect that precedence.

**Autonomy & actions**

- No change described: the roadmap item covers audit logging and permission checks, and names no automated action.

**Change & support**

- Saved audit searches, SIEM filters and runbooks that select operations by name may need new entries once Microsoft publishes the operation names.

## Cost and licensing

A licence requirement, price or meter specific to this feature is not yet published. The roadmap item mentions no charge.

The existing Audit (Standard) or Audit (Premium) organisation subscription and per-user licensing requirements apply. Learn says licensing for Audit (Standard) and Audit (Premium) requires the appropriate organisation subscription that provides access to the audit log search tool and per-user licensing that is required to log and retain audit records ([Get started with auditing solutions](https://learn.microsoft.com/purview/audit-get-started)). Learn also says how long a record is retained and searchable depends on the Office 365 or Microsoft 365 Enterprise subscription and the licence assigned to specific users ([Search the audit log](https://learn.microsoft.com/purview/audit-search)). Which retention rule applies to the new records is not stated.

The indirect cost is admin time to review audit searches, reports and access-troubleshooting procedures.

## Scope

- **Clouds:** the roadmap record lists GCC, GCC High and DoD for this item. Worldwide (Standard Multi-Tenant) is a separate roadmap item, 569363.
- **Platform and phase:** web; General Availability. Status Launched, target October CY2026.
- **Who is affected:** the roadmap names administrators who troubleshoot access issues and monitor authorisation outcomes.
- **Prerequisite:** Learn says audit logging is on by default for Microsoft 365 organisations, and that when auditing is turned off, audit log searches in the Microsoft Purview portal return no results.
- **Roles:** searching needs the *Audit Logs* or *View-Only Audit Logs* role, which Learn says the *Audit Manager* and *Audit Reader* role groups hold by default.

## Governance guidance

### Before rollout

- Confirm auditing is on by running `Get-AdminAuditLogConfig | Format-List UnifiedAuditLogIngestionEnabled` in Exchange Online PowerShell (third row of the controls table).
- Check who holds the *Audit Logs* and *View-Only Audit Logs* roles through the *Audit Manager* and *Audit Reader* role groups, so only intended people can read the new records (second row).

### At rollout

- Search the audit log from the Audit page over the rollout period and open a sample record to see which operation names and fields appear (first row), since Learn lists none for access checks.
- Test with a restricted administrator account to see whether administrative-unit scoping hides the new records.
- Tell the security and compliance teams that the roadmap lists audit visibility of role and scoped-role decisions as launched for this item.

### After rollout

- Update saved searches, SIEM filters and runbooks that select audit operations by name, once the operation names are published.
- Watch the Learn page Audit log activities and Message center for the operation names, the default state and any licensing statement.
- Compare against the Worldwide briefing for the same feature, and treat it as a lead for what to check, not as a description of this item.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Searching the audit log for permission-check records</strong><br><small>Tenant</small><br><small class="controls__note">Operation names go in Activities - operations names. Run the cmdlet in Exchange Online PowerShell. Learn lists no operation names for this feature yet.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Search <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -StartDate &lt;start&gt; -EndDate &lt;end&gt; -Operations &lt;operation names&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchange/search-unifiedauditlog" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can search and export the audit log</strong><br><small>User</small><br><small class="controls__note">Audit Reader and Audit Manager hold the audit roles by default. Viewing role groups needs Global Administrator or the Role Management role.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and scopes › Role groups › role group › Edit › Edit members of the role group › Choose users <a href="https://learn.microsoft.com/purview/purview-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &lt;role group&gt; -Member &lt;user&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the tenant records unified audit log activity</strong><br><small>Tenant</small><br><small class="controls__note">General audit control, not specific to this feature. The banner appears only if auditing is off. Needs the Audit Logs role in Exchange Online.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Start recording user and admin activity <a href="https://learn.microsoft.com/purview/audit-log-enable-disable" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-AdminAuditLogConfig -UnifiedAuditLogIngestionEnabled $true</code> <a href="https://learn.microsoft.com/purview/audit-log-enable-disable" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Learn documents no setting specific to this feature at the time of writing (November 2026), so the rows are the existing audit controls an administrator uses to read the records and to decide who may read them.

Searching the audit log needs the *Audit Logs* or *View-Only Audit Logs* role in the Microsoft Purview portal; the cmdlet route needs the same roles in the Exchange admin center. Turning auditing on or off needs the *Audit Logs* role in Exchange Online. Viewing role groups in the portal needs the Global Administrator role or the *Role Management* role. Turning auditing off makes audit searches return no results, so it is not a way to switch off this feature alone.

## Open questions

- Which operation names, fields and record type will carry the permission-check records, and when will Learn's Audit log activities page list them?
- Are the records on by default in GCC, GCC High and DoD, or do they need configuration? Neither the roadmap nor Learn says.
- Do restricted administrators scoped to administrative units see the new records, or only unrestricted administrators?
- Does this rollout match the Worldwide item 569363 in content and timing, given that both items are Launched but the roadmap gives October CY2026 for this item and September CY2026 for the Worldwide item?

<!-- rationale
risk: Low. The roadmap describes better audit visibility of permission decisions in the Purview portal, not a change to who can access what; no source says existing behaviour changes.
cost: Low. The only cost the sources show is admin time; no licence or meter specific to this feature is published, and the existing Audit licensing requirements apply.
impact: Low. The roadmap names administrators who troubleshoot access issues and monitor authorisation outcomes; it does not describe any change for ordinary users.
-->

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Scope: Prerequisite / default: Learn says general audit logging is on by default for Microsoft 365 organisations. | Found: Audit logging is on by default for Microsoft 365 organizations. ... Auditing isn't enabled by default for Small and Medium Business (SMB) licenses ... Additionally, unmanaged tenants that use free trials of enterprise licenses don't have auditing enabled by default. | Fix: Replace the prerequisite bullet with: 'Learn says Audit (Standard) is enabled by default for most Microsoft 365 organisations; verify the auditing status for your tenant. When auditing is turned off, audit log searches in the Microsoft Purview portal return no results.' See https://learn.microsoft.com/purview/audit-get-started and https://learn.microsoft.com/purview/audit-log-enable-disable. The exceptions do not change this briefing's government-enterprise control paths or roles. | Source: https://learn.microsoft.com/purview/audit-log-enable-disable
-->
