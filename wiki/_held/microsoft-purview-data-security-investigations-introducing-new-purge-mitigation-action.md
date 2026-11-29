---
title: "Microsoft Purview Data Security Investigations: purge Exchange and Teams items from an investigation"
slug: "microsoft-purview-data-security-investigations-introducing-new-purge-mitigation-action"
roadmapId: 542930
topic: "governance"
products: ["Microsoft Purview"]
summary: "Investigators can delete Exchange mailbox items and Teams messages found in a Data Security Investigation, including irreversible hard purge. Nothing happens until an investigator runs a purge; check who holds the purge roles."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "March CY2026"
previewDate: "January CY2026"
risk: "medium"
cost: "variable"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "consumption"
  notes: "Data Security Investigations is billed on a pay-as-you-go storage meter and Data Security Investigations compute units, not on a plan or licence. Microsoft states that purge processing uses the compute unit; the billing page gives no compute-unit figure specific to purge."
audiences: ["security","compliance","m365-admin","finops"]
tags: ["data-security-investigations","purview","exchange","teams","retention","role-groups","auditing","pay-as-you-go"]
sources:
  - title: "Take mitigation actions in Data Security Investigations"
    url: "https://learn.microsoft.com/purview/data-security-investigations-mitigation-actions"
    kind: "learn"
  - title: "Assign permissions in Data Security Investigations"
    url: "https://learn.microsoft.com/purview/data-security-investigations-permissions"
    kind: "learn"
  - title: "Billing in Data Security Investigations"
    url: "https://learn.microsoft.com/purview/data-security-investigations-billing"
    kind: "learn"
  - title: "Limits in Data Security Investigations"
    url: "https://learn.microsoft.com/purview/data-security-investigations-ref-limits"
    kind: "learn"
  - title: "Audit log activities"
    url: "https://learn.microsoft.com/purview/audit-log-activities"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 542930"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=542930"
    kind: "roadmap"
  - title: "Who can create and run purge queries in Data Security Investigations (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    kind: "learn"
  - title: "Searching audit records of DSI purge jobs (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/audit-search"
    kind: "learn"
  - title: "Searching audit records of DSI purge jobs (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog"
    kind: "learn"
videos: []
related: ["microsoft-purview-data-security-investigations-introducing-new-soft-purge-mitigation-actio","microsoft-purview-data-security-investigations-role-based-access-simplification","role-groups","auditing","ediscovery"]
controls:
  - governs: "Who can create and run purge queries in Data Security Investigations"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and groups > Role groups > role group > Edit > Choose users"
      docs: "https://learn.microsoft.com/purview/data-security-investigations-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember -Identity \"<role-group>\" -Member \"<user-UPN>\""
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    note: "Admins and Investigators can create and run purge queries; Reviewers cannot. Compliance Administrator and Organization Management include the DSI Admin role."
  - governs: "Tenant-wide switch for purge in Data Security Investigations"
    scope: "tenant"
    ui: null
    api: null
    note: "No switch documented; access follows the role groups above."
  - governs: "Whether a purge query hard purges or soft purges its items"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Security Investigations > Investigations > investigation > Mitigation > Purge queue > purge query > Run"
      docs: "https://learn.microsoft.com/purview/data-security-investigations-mitigation-actions"
    api: null
    note: "The investigator picks Soft purge or Hard purge in the purge confirmation dialog. Soft purge is unavailable when the query includes Teams messages."
  - governs: "Searching audit records of DSI purge jobs"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Search"
      docs: "https://learn.microsoft.com/purview/audit-search"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog -StartDate <ExDateTime> -EndDate <ExDateTime> -Operations DSIPurgeStarted"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog"
    note: "DSIPurgeStarted records that a user started a purge job."
  - governs: "Storage and compute unit spend per investigation"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Security Investigations > Usage dashboard"
      docs: "https://learn.microsoft.com/purview/data-security-investigations-billing"
    api: null
    note: "Data Security Investigations Admin role only. Billing data can take up to 48 hours to appear."
confidence: "high"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-03-03T00:00:03"
changes:
  - date: "2026-11-29"
    note: "New briefing: DSI purge for Exchange and Teams items, the role groups that can run it, its compute-unit billing and audit event."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 67 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 67
  confirmed: 64
  unconfirmed: 1
  contradicted: 2
  attempts: 1
  hash: "4e585039d7ddc6f5d86717578e269376"
---

## What's changing

Data Security Investigations (DSI, the Microsoft Purview solution for analysing content involved in a data security incident) now lets investigators delete the items an investigation finds, from inside the investigation. The roadmap item describes purge as a mitigation action for removing sensitive or overshared content during investigations, alongside DSI's categorisation, AI search and examination.

Microsoft Learn documents purge for Exchange mailbox items and Microsoft Teams messages. An investigator builds a search, selects **Review for purge**, saves the search as a purge query in the **Purge queue**, and later runs it, choosing **Hard purge** (permanent deletion, which can't be undone) or **Soft purge** (Exchange items only, moved to the Recoverable Items folder). Single items can also be sent to the purge queue from the investigation scope. Selecting SharePoint sites or OneDrive accounts as a data source disables purge actions. A purge query handles up to 10,000 items. After a purge completes, a .zip report of the purged items can be downloaded.

Both purge methods respect litigation holds, eDiscovery holds and retention policies: items under a hold or retention policy are kept in the Recoverable Items folder until the hold is removed or the retention period expires. Purging removes items from their source locations but not from the copy held in the investigation scope; that copy goes only when the investigation is deleted.

The roadmap item is **Launched**, with a preview date of January CY2026 and a general availability target of March CY2026, for the Worldwide (Standard Multi-Tenant) cloud on the web. The soft purge option arrived under a separate roadmap item; see [the soft purge briefing](/features/microsoft-purview-data-security-investigations-introducing-new-soft-purge-mitigation-actio/).

## Why it matters

With purge, DSI can delete the Exchange mailbox items and Teams messages an investigation finds, not only analyse them. The safeguards are the role groups that grant purge, the holds and retention policies that keep purged items recoverable, and the audit record of each purge job. A tenant that has not reviewed who sits in the Compliance Administrator and Organization Management role groups has granted purge to them already, because both include the Data Security Investigation Admin role.

Nothing is deleted until someone runs a purge query, so leaving the feature alone changes nothing in the tenant. The risk is a well-meaning hard purge: Microsoft warns that a saved purge query run later can match substantially more items than its estimate, and hard purge cannot be reversed where no hold applies.

## Risk assessment

**Data exposure**
- Purge reduces exposure rather than adding it, but the investigation scope keeps a copy of any item added to it in the Azure storage account linked to DSI, and purge does not remove that copy. Delete the investigation once the incident is closed to remove it.

**Security & identity**
- Data Security Investigations Admins and Investigators can create and run purge queries; Reviewers cannot. The Compliance Administrator and Organization Management role groups include the Data Security Investigation Admin role, so their members can purge without being added to a DSI group.
- Microsoft Learn does not state whether the Data Security Investigation Contributor role, held by the Data Security Management and Insider Risk Management role groups, can run purge queries.

**Autonomy & actions**
- Hard purge permanently deletes Exchange mailbox items and Teams messages from their sources. Microsoft warns that a saved query run later can purge substantially more items than first estimated, and advises reviewing for purge again immediately before running it.
- Litigation holds, eDiscovery holds and retention policies preserve purged items in the Recoverable Items folder until the hold is removed or the retention period expires. Content not covered by any of them has no recovery path after a hard purge.

**Change & support**
- Users may report missing email or chat messages after an investigation. Each purge job is recorded in the audit log as DSIPurgeStarted, which helpdesk and compliance staff can search.

## Cost and licensing

**Licence.** The [billing page](https://learn.microsoft.com/purview/data-security-investigations-billing) states that DSI billing is based on stored data and the computing capacity for AI analysis, and isn't based on a dedicated enterprise plan or licence.

**Meter.** The [mitigation actions page](https://learn.microsoft.com/purview/data-security-investigations-mitigation-actions) states that you pay for the processing needed to purge the volume of data returned by the search query, using the Data Security Investigations compute unit. Compute units are pay-as-you-go and charged through the Azure subscription and resource group linked when DSI billing was set up. Storage of the investigation scope is billed separately per GB per month; the billing page links to the Microsoft Purview pricing page for storage rates.

**Spend controls.** The billing page recommends Azure budgets for the DSI resource group and meter, alerts at spending thresholds and Azure Cost Analysis, and offers a **Usage dashboard** in DSI (row 5 of the controls table). It describes these as budgets, alerts and monitoring; it does not describe a limit at which purge processing stops.

**Not yet published.** The billing page's process types and usage dashboard categories list Add to scope, vector search, categorisation, examination and interactive AI, and do not list purge, so how purge compute appears in the dashboard and estimator is not documented.

## Scope

- **Who can purge:** members of the Data Security Investigations Admins and Data Security Investigations Investigators role groups, and of the Compliance Administrator and Organization Management role groups, which include the Data Security Investigation Admin role. Global Administrators must be assigned to a DSI role group to create and access investigations.
- **Content:** Exchange mailbox items and Teams messages. Soft purge covers Exchange mailbox items only. SharePoint and OneDrive sources disable purge.
- **Limit:** 10,000 items per purge search query.
- **Prerequisites:** DSI billing must be configured (an Azure subscription in the same tenant and a resource group) before DSI can be used.
- **Clouds and platforms:** Worldwide (Standard Multi-Tenant), web, as listed on the roadmap item.

## Governance guidance

### Before rollout
- Review membership of the Data Security Investigations Admins and Investigators role groups, and of Compliance Administrator and Organization Management, since all of them can run purge queries.
- Agree with legal and records owners which mailboxes need a litigation hold, eDiscovery hold or retention policy so that a mistaken hard purge stays recoverable.
- Set an Azure budget and alert thresholds on the DSI resource group, as the billing page recommends.

### At rollout
- Tell investigators to use soft purge for Exchange-only queries, as Microsoft's guidance advises, and to repeat **Review for purge** immediately before running a saved purge query.
- Require investigators to download the purge report after each job and keep it with the incident record.

### After rollout
- Search the audit log for DSIPurgeStarted and reconcile each job against an approved incident.
- Check the DSI **Usage dashboard** for compute unit use in investigations that ran purges.
- Delete closed investigations so that the copies in the investigation scope are removed and storage charges stop.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can create and run purge queries in Data Security Investigations</strong><br><small>Tenant</small><br><small class="controls__note">Admins and Investigators can create and run purge queries; Reviewers cannot. Compliance Administrator and Organization Management include the DSI Admin role.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and groups › Role groups › role group › Edit › Choose users <a href="https://learn.microsoft.com/purview/data-security-investigations-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &quot;&lt;role-group&gt;&quot; -Member &quot;&lt;user-UPN&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for purge in Data Security Investigations</strong><br><small>Tenant</small><br><small class="controls__note">No switch documented; access follows the role groups above.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a purge query hard purges or soft purges its items</strong><br><small class="controls__note">The investigator picks Soft purge or Hard purge in the purge confirmation dialog. Soft purge is unavailable when the query includes Teams messages.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Security Investigations › Investigations › investigation › Mitigation › Purge queue › purge query › Run <a href="https://learn.microsoft.com/purview/data-security-investigations-mitigation-actions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Searching audit records of DSI purge jobs</strong><br><small>Tenant</small><br><small class="controls__note">DSIPurgeStarted records that a user started a purge job.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Search <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -StartDate &lt;ExDateTime&gt; -EndDate &lt;ExDateTime&gt; -Operations DSIPurgeStarted</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Storage and compute unit spend per investigation</strong><br><small>Tenant</small><br><small class="controls__note">Data Security Investigations Admin role only. Billing data can take up to 48 hours to appear.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Security Investigations › Usage dashboard <a href="https://learn.microsoft.com/purview/data-security-investigations-billing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Purge rights follow DSI role-group membership. Microsoft Learn documents no setting that turns purge off separately from that membership at the time of writing (November 2026). The billing page's **Stop billing** procedure stops all of DSI, and it deletes every investigation irreversibly.

The choice between soft and hard purge is made by the investigator on each run, not set by an administrator. Holds and retention policies are the documented backstop: purged items under them are preserved in Recoverable Items. Role-group changes can take up to 30 minutes to apply. Only users assigned the Data Security Investigations Admin role can open the usage dashboard.

## Open questions

- Can holders of the Data Security Investigation Contributor role, granted through the Data Security Management and Insider Risk Management role groups, run purge queries? Watch the [permissions page](https://learn.microsoft.com/purview/data-security-investigations-permissions).
- How many compute units does a purge of a given size consume, and under which process does it appear in the usage dashboard and export? Watch the billing page.
- Will Microsoft add a setting, or an API, that limits hard purge separately from role membership?
- Will purge extend to SharePoint and OneDrive files, which today disable purge actions?

<!-- rationale
risk: Medium. Hard purge permanently deletes Exchange mailbox items and Teams messages with no recovery path, and the right to run it comes with the Compliance Administrator and Organization Management role groups as well as the dedicated investigator groups. Holds and retention policies still preserve items.
cost: Variable. Purge processing is charged on the pay-as-you-go Data Security Investigations compute unit, billed through the Azure subscription linked to Data Security Investigations.
impact: Low. Only members of the Data Security Investigations role groups run purges; the mailbox owners and chat members whose items are removed are the only others who notice.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] What's changing: separate soft purge roadmap item / behaviour: The soft purge option arrived under a separate roadmap item. | Found: Searched: "Data Security Investigations" "soft purge" roadmap; "Data Security Investigations" "soft purge" "roadmap" "new". Read mitigation actions, the supplied roadmap and What's new March 2026 excerpts; none identifies a separate roadmap record. | Fix: Replace 'The soft purge option arrived under a separate roadmap item; see' with 'For more on soft purge, see', retaining the existing briefing link. This removes the unverified roadmap-history assertion.
- [contradicted, blocker] rationale: impact; Risk assessment: Security & identity / consistency: Only members of the dedicated Data Security Investigations role groups run purges. | Found: Members of these role groups have Data Security Investigations access without needing explicit assignment to a Data Security Investigations-specific role group. ... Compliance Administrator | Data Security Investigation Admin | Full administrative access | Fix: Replace the impact rationale with 'Low. Users with purge permissions run purges; mailbox owners and chat members may notice when their items are removed.' The current 'Only members of the Data Security Investigations role groups' conflicts with the verified additional role-group access and the body's 'without being added to a DSI group'. | Source: https://learn.microsoft.com/purview/data-security-investigations-permissions
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: DSI definition / behaviour: DSI is a Microsoft Purview solution for analysing content involved in data security incidents. | Found: Microsoft Purview Data Security Investigations helps cybersecurity teams in your organization use generative artificial intelligence (AI) to analyze and respond to data security incidents, risky insiders, and data breaches. | Fix: Add https://learn.microsoft.com/purview/data-security-investigations to sources as 'Learn about Data Security Investigations' for the introductory product definition. | Source: https://learn.microsoft.com/purview/data-security-investigations
- [supported, minor] controls[2].ui; Governance controls table / admin-path: The purge-method route is DSI > Investigations > investigation > Mitigation > Purge queue > purge query > Run. | Found: On the Mitigation tab for the investigation, you're automatically directed to the Purge queue dashboard. ... On the purge query details page, review the query details and select Run. ... On the purge confirmation dialog, select the purge method for the query | Fix: The path stops at the dialog before its deciding control. Set controls[2].ui.path to 'Data Security Investigations > Investigations > investigation > Mitigation > Purge queue > purge query > Run > Soft purge or Hard purge', retaining the same docs URL and note. | Source: https://learn.microsoft.com/purview/data-security-investigations-mitigation-actions
- [supported, minor] Cost and licensing: Meter; rationale: cost / cost: Compute charges are Azure charges associated with the subscription and resource group linked during DSI billing setup. | Found: The billing mechanisms are Azure based, so you must associate your Microsoft 365 tenant with an active Azure subscription. ... An Azure bill is generated at the end of the month for the total number of pay-as-you-go charges across all Microsoft solutions. | Fix: Add https://learn.microsoft.com/purview/purview-billing-models to sources as 'Learn about Microsoft Purview billing models' and cite it for the Azure billing statement. The existing DSI billing source supplies the subscription and resource-group setup. | Source: https://learn.microsoft.com/purview/purview-billing-models
- [contradicted, minor] Governance guidance: Before rollout and After rollout / consistency: Every control the governance checklist tells readers to configure or use appears in the controls table. | Found: Agree with legal and records owners which mailboxes need a litigation hold, eDiscovery hold or retention policy ... Set an Azure budget and alert thresholds ... Delete closed investigations ... The table has permissions, switch, method, audit and dashboard rows only. | Fix: The checklist's holds/retention planning, Azure budget and alert configuration, and investigation-deletion steps have no control rows. Remove those three checklist bullets; retain the already verified explanations in the risk, cost and governance-controls prose. Do not add control rows.
-->
