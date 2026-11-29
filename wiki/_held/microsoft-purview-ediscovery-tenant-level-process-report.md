---
title: "Microsoft Purview eDiscovery: tenant-level process report across cases"
slug: "microsoft-purview-ediscovery-tenant-level-process-report"
roadmapId: 551164
topic: "governance"
products: ["Microsoft Purview"]
summary: "eDiscovery gains an organisation-wide process report listing searches, exports, holds and other processes across cases. It is read-only and limited to eDiscovery role holders; no admin action is required beyond checking who holds those roles."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "none"
impact: "low"
defaultState: "on"
action: "none"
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
version: 1
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 67
  confirmed: 59
  unconfirmed: 5
  contradicted: 3
  attempts: 1
  hash: "12bd15d9caacc51579a464f235f59aa9"
---

## What's changing

Microsoft Purview eDiscovery now has a process report for the whole organisation, in addition to the **Process manager** that lists processes for a single case, search or hold. Microsoft Learn describes it as a report that lists all processes in the organisation that count towards eDiscovery's process concurrency and daily limits, opened from **Dashboards > Process report** in eDiscovery.

A process is a background job started by a user action: generating statistics or a sample for a search, adding items to a review set, exporting, applying or updating a hold, tagging, redacting, running analytics and importing external data. The roadmap item states that the report shows process type, status, duration, timestamps and who started each process. Process statuses on Learn are Abandoned, Canceled, Complete, Failed and In progress. Learn also states that processes on the **Process manager** page can't be deleted or removed, and that long-running processes time out after seven days.

Who sees what follows the eDiscovery roles. eDiscovery Administrators see processes across all cases; eDiscovery Managers see only the processes for the cases they are assigned to. Learn's process report page lists both roles without qualification, while the eDiscovery features page marks access for eDiscovery Managers as preview.

The roadmap record lists the item as Launched, General Availability, targeted for February CY2026, on the web, in Worldwide, GCC, GCC High and DoD.

## Why it matters

eDiscovery throttles work at tenant level: Learn sets a maximum of 50 concurrent processes in the organisation for eDiscovery feature support (200 with premium features), 5 concurrent tenant-wide processes (50 premium) and 500 jobs per day (1,000 premium). This report puts every process that counts towards those limits in one list, so an eDiscovery lead can see which processes are running when a search or export is slow to start, without opening each case.

The report is available to eDiscovery role holders without any admin step, according to Learn. It also exposes metadata about other people's cases (process type, who started it, when) to anyone who is an eDiscovery Administrator. That is consistent with what eDiscovery Administrators can already do, but it is a reason to keep that list short.

## Risk assessment

**Data exposure**
- The report lists process metadata, not content. eDiscovery Administrators see processes for every case, including case activity they are not working on; Learn already gives them access to all cases and recommends limiting the number of eDiscovery Administrators.
- eDiscovery Managers see only processes for cases they are assigned to, so the report does not widen a manager's view beyond their cases.

**Security & identity**
- Access is governed by membership of the eDiscovery Manager role group and its eDiscovery Administrator subgroup (see the controls table). The roadmap item names no new role.

**Autonomy & actions**
- No change: the report shows processes and does not start, stop or delete them. Learn states processes listed on the Process manager page can't be deleted or removed.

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
- Confirm that eDiscovery Managers who need the report are assigned to the right cases, since the report shows them only those cases.

### At rollout
- Tell eDiscovery leads that Dashboards > Process report shows every process counting towards the concurrency and daily limits.
- Agree who in the eDiscovery team watches the report for Failed or Abandoned processes.

### After rollout
- Use the report when searches or exports queue, and check the counts against the published process limits before raising a support case.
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

The report has no switch of its own; access to it follows the eDiscovery role groups. eDiscovery Administrators are added in two steps in PowerShell: the user must first be a member of the eDiscovery Manager role group, then be added with Add-eDiscoveryCaseAdmin. Mail-enabled security groups can be added to the eDiscovery Managers subgroup but not to the eDiscovery Administrators subgroup. Assigning these permissions needs the Organization Management role group or the Role Management role. eDiscovery activities are logged in the audit log; see [/concepts/ediscovery/](/concepts/ediscovery/) and [/concepts/role-groups/](/concepts/role-groups/).

## Open questions

- Is eDiscovery Manager access to the tenant-level process report still in preview, as the eDiscovery features page says, or generally available as the process report page implies? Watch both Learn pages.
- Is opening or exporting the tenant-level process report itself recorded as an audit event? Watch the eDiscovery activities list in Learn.
- Does the report honour administrative units assigned to an eDiscovery Administrator, or always show every case? Watch the eDiscovery permissions page.
- Will the tenant-wide process list be exposed through Microsoft Graph for monitoring scripts? Watch the Microsoft Graph eDiscovery reference.

<!-- rationale
risk: Low. The report is read-only and Learn limits it to eDiscovery Administrators (all cases) and eDiscovery Managers (only the cases they are assigned to), so it stays inside existing eDiscovery permissions.
cost: None. The report is part of eDiscovery, which Learn says needs a Microsoft 365 Enterprise E3 or E5 licence for admins and users; Microsoft publishes no separate charge for the report.
impact: Low. Only members of the eDiscovery Manager role group (managers and administrators) see the report; end users notice nothing.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Data exposure / behaviour: The report exposes process metadata but no content. | Found: Searched: eDiscovery tenant process report default enabled switch read only cancel processes; eDiscovery process report read-only. Read edisc-process-report-use, edisc-process-report, edisc-process-managers and the roadmap; no tenant-report content-exclusion statement. | Fix: Replace 'The report lists process metadata, not content' with 'The roadmap lists process type, status, duration, timestamps and who initiated each process.'
- [unsupported, major] summary; Risk assessment: Autonomy & actions; rationale: risk / behaviour: The tenant-level report is read-only in that it cannot start processes. | Found: Searched: eDiscovery tenant process report default enabled switch read only cancel processes; eDiscovery process report read-only. Read edisc-process-report-use and edisc-process-managers; neither explicitly excludes starting processes from the tenant report. | Fix: Remove 'read-only' from the summary and risk rationale. Replace the Autonomy & actions sentence with 'The report lists processes; Learn states that processes listed on the Process manager page cannot be deleted or removed.'
- [unsupported, major] summary; Risk assessment: Autonomy & actions; rationale: risk / behaviour: The tenant-level report cannot stop processes. | Found: Searched: eDiscovery tenant process report default enabled switch read only cancel processes; eDiscovery process report read-only. Read edisc-process-report-use: Generate statistics and generate sample can be canceled, but no tenant-report cancellation surface is specified. | Fix: Remove the claim that the tenant-level report cannot stop processes, together with the unqualified 'read-only' wording. Retain only the documented Process manager deletion restriction.
- [unsupported, blocker] front matter: defaultState; summary; Why it matters / default: The report is on by default and Learn says no administrator step is required. | Found: Searched: eDiscovery process report enable default; eDiscovery tenant process report switch disable PowerShell Set ProcessReport. Read roadmap, edisc-process-report-use, edisc-features-components and edisc-permissions; access is documented, automatic/default enablement is not. | Fix: Set defaultState to 'unknown'. Replace the no-admin-step assurances with 'Microsoft documents access for eDiscovery Administrators and eDiscovery Managers, but does not state what happens on arrival.'
- [unsupported, blocker] front matter: cost; rationale: cost / cost: The report's cost is none. | Found: Searched: eDiscovery process report licensing price meter pay as you go reports. Read edisc-features-components, edisc-process-report-use, edisc-process-report and edisc-billing. General licensing is stated; no affirmative report inclusion or no-charge passage found. | Fix: Set cost to 'low'. Replace the cost rationale with 'Low. The known cost is administrator time to review report access; Microsoft publishes no separate licence, meter or charge specific to the process report.' Retain the existing eDiscovery licence requirement.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing / behaviour: Processes are background activities triggered by user actions. | Found: Processes in eDiscovery typically involve long-running activities that user actions trigger, such as adding custodians to a case, adding content to a review set, running analytics, and creating search queries. | Fix: Add https://learn.microsoft.com/purview/edisc to sources for the description of background, long-running activities. | Source: https://learn.microsoft.com/purview/edisc#features-and-capabilities
- [supported, minor] Cost and licensing: Meters / licensing: The process-report guidance says data is not exported or added to a review set without an active pay-as-you-go subscription. | Found: If you don't have an active pay-as-you-go subscription, data isn't exported or added to a review set. | Fix: After that sentence add: 'The billing page scopes portal export and review-set pay-as-you-go billing to non-Microsoft 365 AI data, and also requires pay-as-you-go for Microsoft Graph APIs in E3 tenants.' Cite https://learn.microsoft.com/purview/edisc-billing. | Source: https://learn.microsoft.com/purview/edisc-process-report
- [contradicted, minor] Governance controls: availability switch / consistency: The prose states an absent report-specific switch, but the controls table has no row showing that gap. | Found: The report has no switch of its own; access to it follows the eDiscovery role groups. / The table contains only Administrator membership, Manager membership and audit search. | Fix: Remove 'The report has no switch of its own' and retain 'Access to it follows the eDiscovery role groups.' Do not add a control row.
- [contradicted, minor] Governance guidance: Before rollout / consistency: The checklist tells administrators to confirm Manager case assignments, but the table has no case-membership control. | Found: Confirm that eDiscovery Managers who need the report are assigned to the right cases / The table covers tenant role-group membership and audit search, not case assignments. | Fix: Remove the Before rollout bullet beginning 'Confirm that eDiscovery Managers who need the report are assigned to the right cases'. Do not add a control row.
- [contradicted, minor] Governance guidance: At rollout and After rollout / consistency: The checklist directs process-report monitoring, but the table has no process-report monitoring row. | Found: Agree who in the eDiscovery team watches the report for Failed or Abandoned processes. / Use the report when searches or exports queue / The table contains role-group and audit controls only. | Fix: Remove the At rollout bullet beginning 'Agree who in the eDiscovery team watches the report' and the After rollout bullet beginning 'Use the report when searches or exports queue'. Do not add a control row.
-->
