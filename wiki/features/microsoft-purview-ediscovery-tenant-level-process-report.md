---
title: "Microsoft Purview eDiscovery: tenant-level process report across cases"
slug: "microsoft-purview-ediscovery-tenant-level-process-report"
roadmapId: 551164
topic: "governance"
products: ["Microsoft Purview"]
summary: "eDiscovery gains an organisation-wide process report listing searches, exports, holds and other processes across cases, limited to eDiscovery role holders. Microsoft does not state what happens on arrival; check who holds those roles."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Included with eDiscovery. The eDiscovery features page says both admins and users working with eDiscovery cases require a Microsoft 365 Enterprise E3 or E5 licence. Nothing specific to the process report is published."
audiences: ["compliance","m365-admin","security"]
tags: ["ediscovery","purview","role-groups","auditing","monitoring","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 551164"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=551164"
    kind: "roadmap"
  - title: "Use Process reports in eDiscovery"
    url: "https://learn.microsoft.com/purview/edisc-process-report-use"
    kind: "learn"
  - title: "Process reports in eDiscovery"
    url: "https://learn.microsoft.com/purview/edisc-process-report"
    kind: "learn"
  - title: "Learn about eDiscovery features and components"
    url: "https://learn.microsoft.com/purview/edisc-features-components"
    kind: "learn"
  - title: "Learn about eDiscovery"
    url: "https://learn.microsoft.com/purview/edisc"
    kind: "learn"
  - title: "Limits in eDiscovery"
    url: "https://learn.microsoft.com/purview/edisc-ref-limits"
    kind: "learn"
  - title: "Assign permissions in eDiscovery"
    url: "https://learn.microsoft.com/purview/edisc-permissions"
    kind: "learn"
  - title: "Search the audit log"
    url: "https://learn.microsoft.com/purview/audit-search"
    kind: "learn"
  - title: "Who is an eDiscovery Administrator and sees processes across all cases (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-ediscoverycaseadmin"
    kind: "learn"
videos: []
related: ["ediscovery","microsoft-purview-compliance-portal-ediscovery-premium-hold-reports","microsoft-purview-ediscovery-in-product-diagnostics-to-troubleshoot-common-challenges","role-groups","auditing"]
controls:
  - governs: "Who is an eDiscovery Administrator and sees processes across all cases"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Role groups > Role groups for Microsoft Purview solutions > eDiscovery Manager > Edit > Manage eDiscovery Manager > Choose users"
      docs: "https://learn.microsoft.com/purview/edisc-permissions"
    api:
      kind: "powershell"
      call: "Add-eDiscoveryCaseAdmin -User <String>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-ediscoverycaseadmin"
    note: "In the portal, use the second Choose users step for the eDiscovery Administrator subgroup. In PowerShell the user must already be in the eDiscovery Manager role group. Individual users only."
  - governs: "Who is an eDiscovery Manager and sees processes for their assigned cases"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Role groups > Role groups for Microsoft Purview solutions > eDiscovery Manager > Edit > Manage eDiscovery Manager > Choose users"
      docs: "https://learn.microsoft.com/purview/edisc-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember \"eDiscoveryManager\" -Member <name of security group>"
      docs: "https://learn.microsoft.com/purview/edisc-permissions"
    note: "Security & Compliance PowerShell; accepts a mail-enabled security group. Assigning needs Organization Management or the Role Management role."
  - governs: "Searching audit records of eDiscovery activities"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Search"
      docs: "https://learn.microsoft.com/purview/audit-search"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog"
      docs: "https://learn.microsoft.com/purview/audit-search"
    note: "Needs the Audit Logs or View-Only Audit Logs role. Run the cmdlet in Exchange Online PowerShell."
confidence: "high"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-03-16T23:00:10"
changes:
  - date: "2026-11-29"
    note: "New briefing: tenant-level eDiscovery process report, who can see it, and the role groups that control access."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 67 statements contradicted, 5 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected held statements: removed read-only and no-admin-step claims, default state now Not stated, cost rated low, action set to review, and checklist steps without a control row removed."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 75 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 67 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 62 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 62
  confirmed: 62
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "1a46d821f194224b2a9cece35617c5c5"
---

## What's changing

Microsoft Purview eDiscovery now has a process report for the whole organisation, in addition to the **Process manager** that lists processes for a single case, search or hold. Microsoft Learn describes it as a report that lists all processes in the organisation that count towards eDiscovery's process concurrency and daily limits, opened from **Dashboards > Process report** in eDiscovery.

A process is a background job started by a user action: generating statistics or a sample for a search, adding items to a review set, exporting, applying or updating a hold, tagging, redacting, running analytics and importing external data. The roadmap item states that the report shows process type, status, duration, timestamps and who started each process. Process statuses on Learn are Abandoned, Canceled, Complete, Failed and In progress. Learn also states that processes on the **Process manager** page can't be deleted or removed, and that long-running processes time out after seven days.

Who sees what follows the eDiscovery roles. eDiscovery Administrators see processes across all cases; eDiscovery Managers see only the processes for the cases they are assigned to. Learn's process report page lists both roles without qualification, while the eDiscovery features page marks access for eDiscovery Managers as preview.

The roadmap record lists the item as Launched, General Availability, targeted for February CY2026, on the web, in Worldwide, GCC, GCC High and DoD.

## Why it matters

eDiscovery throttles work at tenant level: Learn sets a maximum of 50 concurrent processes in the organisation for eDiscovery feature support (200 with premium features), 5 concurrent tenant-wide processes (50 premium) and 500 jobs per day (1,000 premium). This report puts every process that counts towards those limits in one list, so an eDiscovery lead can see which processes are running when a search or export is slow to start, without opening each case.

Microsoft documents access for eDiscovery Administrators and eDiscovery Managers, but does not state what happens on arrival. It also exposes metadata about other people's cases (process type, who started it, when) to anyone who is an eDiscovery Administrator. That is consistent with what eDiscovery Administrators can already do, but it is a reason to keep that list short.

## Risk assessment

**Data exposure**
- The roadmap lists process type, status, duration, timestamps and who initiated each process. eDiscovery Administrators see processes for every case, including case activity they are not working on; Learn already gives them access to all cases and recommends limiting the number of eDiscovery Administrators.
- eDiscovery Managers see only processes for cases they are assigned to, so the report does not widen a manager's view beyond their cases.

**Security & identity**
- Access is governed by membership of the eDiscovery Manager role group and its eDiscovery Administrator subgroup (see the controls table). The roadmap item names no new role.

**Autonomy & actions**
- The report lists processes; Learn states that processes listed on the Process manager page cannot be deleted or removed.

**Change & support**
- Expect eDiscovery teams to use the report to triage throttling against the process limits, and to raise fewer support cases about queued jobs. Learn's two pages differ on whether eDiscovery Manager access is in preview, so managers may see different behaviour from administrators.

## Cost and licensing

**Licence.** The eDiscovery features page states that both admins and users working with eDiscovery cases require a Microsoft 365 Enterprise E3 or E5 licence, and that some eDiscovery capabilities also require pay-as-you-go billing configuration. The process report is a view inside eDiscovery, so that requirement applies. Microsoft publishes no separate licence, meter or charge for the process report.

**Meters.** The processes the report lists can depend on billing: Learn's process report guidance notes that without an active pay-as-you-go subscription, data isn't exported or added to a review set.

**Indirect cost.** Admin time to review who holds the eDiscovery Administrator role.

## Scope

- **Who sees it:** eDiscovery Administrators (processes across all cases) and eDiscovery Managers (processes for their assigned cases only). Learn's features page marks eDiscovery Manager access as preview.
- **Who assigns access:** members of the Organization Management role group or holders of the Role Management role, per the eDiscovery permissions page.
- **Where:** eDiscovery in the Microsoft Purview portal, under Dashboards > Process report.
- **Clouds (roadmap record):** Worldwide (Standard Multi-Tenant), GCC, GCC High, DoD.
- **Platform:** Web.
- **Status:** Launched, General Availability, target February CY2026.

## Governance guidance

### Before rollout
- Review the members of the eDiscovery Administrator subgroup, because they see processes for every case in the tenant.

### At rollout
- Tell eDiscovery leads that Dashboards > Process report shows every process counting towards the concurrency and daily limits.

### After rollout
- Search the audit log for eDiscovery activities when you need a durable record of who ran which process; see [/concepts/auditing/](/concepts/auditing/).

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who is an eDiscovery Administrator and sees processes across all cases</strong><br><small>Tenant</small><br><small class="controls__note">In the portal, use the second Choose users step for the eDiscovery Administrator subgroup. In PowerShell the user must already be in the eDiscovery Manager role group. Individual users only.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Role groups › Role groups for Microsoft Purview solutions › eDiscovery Manager › Edit › Manage eDiscovery Manager › Choose users <a href="https://learn.microsoft.com/purview/edisc-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-eDiscoveryCaseAdmin -User &lt;String&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-ediscoverycaseadmin" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who is an eDiscovery Manager and sees processes for their assigned cases</strong><br><small>Tenant</small><br><small class="controls__note">Security &amp; Compliance PowerShell; accepts a mail-enabled security group. Assigning needs Organization Management or the Role Management role.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Role groups › Role groups for Microsoft Purview solutions › eDiscovery Manager › Edit › Manage eDiscovery Manager › Choose users <a href="https://learn.microsoft.com/purview/edisc-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember &quot;eDiscoveryManager&quot; -Member &lt;name of security group&gt;</code> <a href="https://learn.microsoft.com/purview/edisc-permissions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Searching audit records of eDiscovery activities</strong><br><small>Tenant</small><br><small class="controls__note">Needs the Audit Logs or View-Only Audit Logs role. Run the cmdlet in Exchange Online PowerShell.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Search <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog</code> <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Access to it follows the eDiscovery role groups. eDiscovery Administrators are added in two steps in PowerShell: the user must first be a member of the eDiscovery Manager role group, then be added with Add-eDiscoveryCaseAdmin. Mail-enabled security groups can be added to the eDiscovery Managers subgroup but not to the eDiscovery Administrators subgroup. Assigning these permissions needs the Organization Management role group or the Role Management role. eDiscovery activities are logged in the audit log; see [/concepts/ediscovery/](/concepts/ediscovery/) and [/concepts/role-groups/](/concepts/role-groups/).

## Open questions

- Is eDiscovery Manager access to the tenant-level process report still in preview, as the eDiscovery features page says, or generally available as the process report page implies? Watch both Learn pages.
- Is opening or exporting the tenant-level process report itself recorded as an audit event? Watch the eDiscovery activities list in Learn.
- Does the report honour administrative units assigned to an eDiscovery Administrator, or always show every case? Watch the eDiscovery permissions page.
- Will the tenant-wide process list be exposed through Microsoft Graph for monitoring scripts? Watch the Microsoft Graph eDiscovery reference.

<!-- rationale
risk: Low. Learn limits the report to eDiscovery Administrators (all cases) and eDiscovery Managers (only the cases they are assigned to), so it stays inside existing eDiscovery permissions.
cost: Low. The known cost is administrator time to review report access; Microsoft publishes no separate licence, meter or charge specific to the process report.
impact: Low. Only members of the eDiscovery Manager role group (managers and administrators) see the report; end users notice nothing.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model and notes; Cost and licensing: Licence / licensing: The process report is included within eDiscovery licensing rather than separately licensed. | Found: Both admins and users working with eDiscovery cases require a Microsoft 365 Enterprise E3 or E5 license. | Fix: Keep licensing.model as included. Append to licensing.notes and the Licence paragraph: "Learn's capability table lists 'Full reporting for all processes' under premium eDiscovery feature support, without distinguishing the tenant-level dashboard from individual process reports." The table is at https://learn.microsoft.com/purview/edisc#features-and-capabilities, already cited. | Source: https://learn.microsoft.com/purview/edisc-features-components
- [supported, minor] Cost and licensing: Meters / cost: The process-report article states that without an active pay-as-you-go subscription data is not exported or added to a review set. | Found: If you don't have an active pay-as-you-go subscription, data isn't exported or added to a review set. | Fix: Replace the sentence after 'Meters.' with: "The process-report article says data isn't exported or added to a review set without an active pay-as-you-go subscription; the billing article scopes portal export and review-set storage billing to non-Microsoft 365 AI data, and also requires pay-as-you-go for E3 Graph API use." Add https://learn.microsoft.com/purview/edisc-billing to sources. | Source: https://learn.microsoft.com/purview/edisc-process-report
-->
