---
title: "Microsoft Purview Data Security Investigations: soft purge moves Exchange items to Recoverable Items"
slug: "microsoft-purview-data-security-investigations-introducing-new-soft-purge-mitigation-actio"
roadmapId: 558109
topic: "governance"
products: ["Microsoft Purview"]
summary: "Investigators can now soft purge Exchange mailbox items from a Data Security Investigation, moving them to the Recoverable Items folder rather than deleting them. Nothing changes until an investigator chooses it; check who holds purge rights."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "variable"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "consumption"
  notes: "Data Security Investigations is billed on a pay-as-you-go storage meter and Data Security Investigations compute units, not on a plan or licence. Microsoft states that purge processing uses the compute unit."
audiences: ["security","compliance","m365-admin","finops"]
tags: ["data-security-investigations","purview","exchange","retention","role-groups","auditing","pay-as-you-go"]
sources:
  - title: "Take mitigation actions in Data Security Investigations"
    url: "https://learn.microsoft.com/purview/data-security-investigations-mitigation-actions"
    kind: "learn"
  - title: "Billing in Data Security Investigations"
    url: "https://learn.microsoft.com/purview/data-security-investigations-billing"
    kind: "learn"
  - title: "Assign permissions in Data Security Investigations"
    url: "https://learn.microsoft.com/purview/data-security-investigations-permissions"
    kind: "learn"
  - title: "Limits in Data Security Investigations"
    url: "https://learn.microsoft.com/purview/data-security-investigations-ref-limits"
    kind: "learn"
  - title: "Audit log activities"
    url: "https://learn.microsoft.com/purview/audit-log-activities"
    kind: "learn"
  - title: "Change how long permanently deleted items are kept for an Exchange Online mailbox"
    url: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-user-mailboxes/change-deleted-item-retention"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 558109"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=558109"
    kind: "roadmap"
  - title: "Who can create and run purge queries, including soft purge (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    kind: "learn"
  - title: "Searching audit records of DSI purge jobs (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/audit-search"
    kind: "learn"
  - title: "Searching audit records of DSI purge jobs (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog"
    kind: "learn"
videos: []
related: ["microsoft-purview-data-security-investigations-role-based-access-simplification","role-groups","auditing","ediscovery"]
controls:
  - governs: "Who can create and run purge queries, including soft purge"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and groups > Role groups > role group > Edit > Choose users"
      docs: "https://learn.microsoft.com/purview/data-security-investigations-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember -Identity \"<role-group>\" -Member \"<user-UPN>\""
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    note: "Data Security Investigations Admins and Investigators can create and run purge queries; Reviewers cannot."
  - governs: "Whether soft purge is available in the tenant"
    scope: "tenant"
    ui: null
    api: null
    note: "No tenant-wide switch for purge or soft purge is documented; access follows the role groups above."
  - governs: "Choice of soft or hard purge for a purge query"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Security Investigations > Investigations > investigation > Mitigation > Purge queue > purge query > Run > Soft purge"
      docs: "https://learn.microsoft.com/purview/data-security-investigations-mitigation-actions"
    api: null
    note: "Chosen by the investigator for each purge. Unavailable if the query includes Teams messages or OneDrive and SharePoint files."
  - governs: "How long permanently deleted items are kept in an Exchange Online mailbox"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-Mailbox -Identity \"<mailbox>\" -RetainDeletedItemsFor 30"
      docs: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-user-mailboxes/change-deleted-item-retention"
    note: "Default 14 days, maximum 30. Litigation hold overrides the limit. Applies to existing mailboxes only."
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
roadmapModified: "2026-04-07T23:15:03"
changes:
  - date: "2026-11-29"
    note: "New briefing: soft purge in Data Security Investigations, with purge permissions, deleted item retention, audit and compute-unit billing."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 75 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 76 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 79 statements not yet confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 75 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-24"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 75
  confirmed: 74
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "82543537f3916e4367d37fcb07fcb32b"
---

## What's changing

Microsoft Purview Data Security Investigations (DSI, the Purview tool for investigating data security incidents with AI analysis) adds **soft purge** as a second way to remove content an investigation has found. Soft purge moves items to the recoverable items folder and keeps them according to your retention settings; the existing **hard purge** permanently deletes items and can't be undone ([Take mitigation actions](https://learn.microsoft.com/purview/data-security-investigations-mitigation-actions#purge)).

Soft purge is supported for Exchange mailbox items only. If a purge query includes Teams messages or OneDrive and SharePoint files, the soft purge option isn't available, and selecting SharePoint sites or OneDrive accounts disables purge actions altogether. The investigator picks the method each time: in the purge confirmation dialog when running a saved purge query, or when purging a single item from the purge queue. Microsoft's guidance is to use soft purge as the default purge method for most investigation-driven workflows. A purge query can cover up to 10,000 items ([Limits](https://learn.microsoft.com/purview/data-security-investigations-ref-limits)).

Both purge methods respect litigation holds, eDiscovery holds and retention policies: items under a hold or retention policy are preserved in the recoverable items folder until the hold is removed or the retention period expires. Purging does not remove the copy held in the investigation scope; that stays until the investigation is deleted.

The roadmap item lists the feature as Launched, General Availability, with a target of April CY2026, for the Worldwide (Standard Multi-Tenant) cloud on the web. The roadmap states that soft-purged content is retained until the deleted item retention period expires.

## Why it matters

Soft purge gives incident responders a reversible way to take sensitive or overshared email out of users' mailboxes, for example after a leak or a termination, without committing to permanent deletion while the scope of an investigation is still moving. For a service owner, the questions are who can run it, how long the purged items stay recoverable, and whether the mailbox owner can bring them back.

If nobody acts, nothing is purged: soft purge is an option an investigator selects when running a purge. What does matter is that purge rights come with several role groups, including Compliance Administrator and Organization Management, and that each purge is charged in pay-as-you-go Data Security Investigations compute units.

## Risk assessment

**Data exposure**
- Purging removes items from their source but not from the investigation scope: a copy stays in the Azure storage account associated with DSI until the investigation is deleted, and storage is billed until then.
- Whether a mailbox owner can restore a soft-purged item through Recover Deleted Items in Outlook is not documented for DSI; confirm before relying on soft purge to keep content from the user.

**Security & identity**
- Creating and running purge queries is granted to the Data Security Investigations Admins and Investigators role groups. Compliance Administrator and Organization Management include the Data Security Investigation Admin role, so their members get purge rights without a DSI-specific assignment.

**Autonomy & actions**
- A saved purge query is re-run against current data. Microsoft warns that running it later could purge substantially more items than first estimated, and advises reviewing for purge again immediately before running it. Soft purge narrows the damage of such a mistake for Exchange items; hard purge does not.

**Change & support**
- The roadmap states that soft-purged content is kept until the deleted item retention period expires. In Exchange Online that period is 14 days by default, up to a maximum of 30 days, and litigation hold overrides it, so plan restores inside that window.

## Cost and licensing

**Licence.** DSI billing isn't based on a dedicated enterprise plan or licence ([Billing in Data Security Investigations](https://learn.microsoft.com/purview/data-security-investigations-billing)). It uses two pay-as-you-go models: a storage meter charged per GB per month for data held in investigations, and Data Security Investigations compute units for processing.

**Meter.** The mitigation page states that you pay for the processing needed to purge the volume of data resulting from your search query, using the Data Security Investigations compute unit. The billing page's list of processing types (add to scope, vector searches, categorisation, examination) does not include purge, and no compute-unit figure for a purge is published.

**Spend controls.** The billing page recommends Azure budgets and spending alerts on the DSI resource group, and the **Usage dashboard** (Admin role only) for tracking. These report and alert; the page does not describe them as stopping consumption.

**Indirect costs.** Storage for the investigation scope continues until the investigation is deleted, including the copies of purged items.

## Scope

- **Who can purge:** members of the Data Security Investigations Admins or Investigators role groups; Reviewers cannot create or run purge queries. Compliance Administrator and Organization Management include the Data Security Investigation Admin role.
- **Data sources:** soft purge covers Exchange mailbox items only. Hard purge covers Exchange mailbox items and Teams messages. Microsoft states that only items in Exchange mailboxes and Microsoft Teams currently support purge.
- **Limit:** 10,000 items per purge search query.
- **Prerequisites:** DSI set up with pay-as-you-go storage billing linked to an Azure subscription and AI capacity configured.
- **Cloud and platform:** Worldwide (Standard Multi-Tenant), web, as the roadmap record lists them.

## Governance guidance

### Before rollout
- List the members of Data Security Investigations Admins, Investigators, Compliance Administrator and Organization Management in the Microsoft Purview portal, and remove anyone who should not purge mailbox content.
- Decide with legal and records owners when investigators use soft purge and when hard purge, and write it into the incident runbook.
- Check the deleted item retention period on the mailboxes most likely to be investigated, and raise it with `Set-Mailbox -RetainDeletedItemsFor` if 14 days is too short for your restore process.

### At rollout
- Tell investigators that soft purge is unavailable once a query includes Teams messages or OneDrive and SharePoint files, so they split mixed queries.
- Require investigators to select Review for purge again immediately before running any saved purge query.

### After rollout
- Search the audit log for the DSIPurgeStarted operation each month and match each purge to an approved investigation.
- Download the purge report after each purge and keep it with the incident record.
- Review compute-unit and storage use on the DSI Usage dashboard, and delete closed investigations to stop storage charges.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can create and run purge queries, including soft purge</strong><br><small>Tenant</small><br><small class="controls__note">Data Security Investigations Admins and Investigators can create and run purge queries; Reviewers cannot.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and groups › Role groups › role group › Edit › Choose users <a href="https://learn.microsoft.com/purview/data-security-investigations-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &quot;&lt;role-group&gt;&quot; -Member &quot;&lt;user-UPN&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether soft purge is available in the tenant</strong><br><small>Tenant</small><br><small class="controls__note">No tenant-wide switch for purge or soft purge is documented; access follows the role groups above.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Choice of soft or hard purge for a purge query</strong><br><small class="controls__note">Chosen by the investigator for each purge. Unavailable if the query includes Teams messages or OneDrive and SharePoint files.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Security Investigations › Investigations › investigation › Mitigation › Purge queue › purge query › Run › Soft purge <a href="https://learn.microsoft.com/purview/data-security-investigations-mitigation-actions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>How long permanently deleted items are kept in an Exchange Online mailbox</strong><br><small>User</small><br><small class="controls__note">Default 14 days, maximum 30. Litigation hold overrides the limit. Applies to existing mailboxes only.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Mailbox -Identity &quot;&lt;mailbox&gt;&quot; -RetainDeletedItemsFor 30</code> <a href="https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-user-mailboxes/change-deleted-item-retention" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Searching audit records of DSI purge jobs</strong><br><small>Tenant</small><br><small class="controls__note">DSIPurgeStarted records that a user started a purge job.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Search <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -StartDate &lt;ExDateTime&gt; -EndDate &lt;ExDateTime&gt; -Operations DSIPurgeStarted</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Storage and compute unit spend per investigation</strong><br><small>Tenant</small><br><small class="controls__note">Data Security Investigations Admin role only. Billing data can take up to 48 hours to appear.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Security Investigations › Usage dashboard <a href="https://learn.microsoft.com/purview/data-security-investigations-billing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant-wide setting that turns soft purge, or purge, on or off at the time of writing (November 2026); the control is who holds the purge permission. Role group changes can take up to 30 minutes to apply. The Usage dashboard is limited to the Data Security Investigations Admin role. Both purge methods respect litigation holds, eDiscovery holds and retention policies.

## Open questions

- Can a mailbox owner restore a soft-purged item through Recover Deleted Items in Outlook, or is it placed beyond the user's reach? Watch the DSI mitigation actions page.
- How many compute units does a soft purge consume, and does it appear as its own process on the Usage dashboard?
- Does the Data Security Investigation Contributor role, included in the Data Security Management and Insider Risk Management role groups, allow running purges?
- Will soft purge extend to Teams messages, as hard purge does? Watch Message center and the roadmap.
- Can an administrator restrict an investigator to soft purge only?

<!-- rationale
risk: Low. Soft purge moves Exchange mailbox items to the Recoverable Items folder instead of deleting them, it respects holds and retention policies, and only Data Security Investigations role holders can run purges.
cost: Variable. Microsoft says you pay for the processing needed to purge through the Data Security Investigations compute unit, a pay-as-you-go meter; no compute-unit figure for a purge is published.
impact: Low. Investigators and Data Security Investigations administrators use it; mailbox owners notice only when an investigator purges items from their mailbox.
-->

<!-- verifier-findings (2026-12-24, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: The checklist recommends investigation deletion as a storage-spending control without a corresponding controls-table row. | Found: Review compute-unit and storage use on the DSI Usage dashboard, and delete closed investigations to stop storage charges. Storage and compute unit spend per investigation Data Security Investigations > Usage dashboard | Fix: Replace the final After rollout bullet with 'Review compute-unit and storage use on the DSI Usage dashboard.' Keep the deletion and storage-charge explanation in Cost and licensing; do not add a control row.
-->
