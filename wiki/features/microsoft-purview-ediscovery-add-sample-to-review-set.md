---
title: "Microsoft Purview eDiscovery: add a statistical or percentage sample of search results to a review set"
slug: "microsoft-purview-ediscovery-add-sample-to-review-set"
roadmapId: 516578
topic: "governance"
products: ["Microsoft Purview"]
summary: "eDiscovery case members can now add a sample of search results to a review set instead of every item. It is a per-process choice; adding all results stays the default. No admin action is required, but legal teams should agree when sampling is acceptable."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "March CY2026"
previewDate: null
risk: "low"
cost: "variable"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "Review sets are a premium eDiscovery feature; eDiscovery (premium) is included in E5/A5/F5/G5, Microsoft Purview Suite, Microsoft 365 E5 eDiscovery and Audit and Office 365 E5 plans, and not in E3. Adding non-Microsoft 365 AI data to a review set is billed pay-as-you-go in Azure. Nothing specific to sampling is published."
audiences: ["compliance","service-owner"]
tags: ["ediscovery","purview","role-groups","auditing","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 516578"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=516578"
    kind: "roadmap"
  - title: "Add search results to a review set in eDiscovery"
    url: "https://learn.microsoft.com/purview/edisc-search-add-to-review-set"
    kind: "learn"
  - title: "Learn about eDiscovery"
    url: "https://learn.microsoft.com/purview/edisc"
    kind: "learn"
  - title: "Evaluate and refine search results in eDiscovery"
    url: "https://learn.microsoft.com/purview/edisc-search-results"
    kind: "learn"
  - title: "Assign permissions in eDiscovery"
    url: "https://learn.microsoft.com/purview/edisc-permissions"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Billing in eDiscovery"
    url: "https://learn.microsoft.com/purview/edisc-billing"
    kind: "learn"
  - title: "Use Process reports in eDiscovery"
    url: "https://learn.microsoft.com/purview/edisc-process-report-use"
    kind: "learn"
  - title: "ediscoveryReviewSet: addToReviewSet"
    url: "https://learn.microsoft.com/graph/api/security-ediscoveryreviewset-addtoreviewset?view=graph-rest-1.0"
    kind: "learn"
  - title: "Configure general settings in eDiscovery"
    url: "https://learn.microsoft.com/purview/edisc-settings-general"
    kind: "learn"
  - title: "Learn about review set settings in eDiscovery cases"
    url: "https://learn.microsoft.com/purview/edisc-settings-review-sets"
    kind: "learn"
  - title: "Audit log activities"
    url: "https://learn.microsoft.com/purview/audit-log-activities"
    kind: "learn"
  - title: "Search the audit log"
    url: "https://learn.microsoft.com/purview/audit-search"
    kind: "learn"
videos: []
related: ["ediscovery","microsoft-purview-ediscovery-review-set-limit-increase","microsoft-purview-compliance-portal-ediscovery-advanced-review-set-explorer","role-groups","auditing"]
controls:
  - governs: "Whether a search is added to a review set in full or as a confidence-based or percentage-based sample"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "eDiscovery > Cases > case > Searches > search > Add to review set > Configure sampling"
      docs: "https://learn.microsoft.com/purview/edisc-search-add-to-review-set"
    api: null
    note: "Chosen per add-to-review-set process by the case member. Available only after a current Generate statistics run. The Graph addToReviewSet action lists no sampling parameter."
  - governs: "Tenant-wide switch or default for sampling options"
    scope: "tenant"
    ui: null
    api: null
    note: "eDiscovery general settings cover the default licence level for new cases; case review set settings cover grouping. Neither documents a sampling setting."
  - governs: "Who can create and manage eDiscovery cases, run their searches and access case data"
    scope: "group"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Role groups > Role groups for Microsoft Purview solutions > eDiscovery Manager > Edit > Manage eDiscovery Manager > Choose users"
      docs: "https://learn.microsoft.com/purview/edisc-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember \"eDiscoveryManager\" -Member <name of security group>"
      docs: "https://learn.microsoft.com/purview/edisc-permissions"
    note: "Security & Compliance PowerShell; adds a mail-enabled security group to the eDiscovery Managers subgroup. Case access for non-administrators is limited to cases where the user is a member; see Scope."
  - governs: "Searching audit records of add-to-review-set processes"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Search"
      docs: "https://learn.microsoft.com/purview/audit-search"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog"
      docs: "https://learn.microsoft.com/purview/audit-search"
    note: "Operation PurviewSearchAddToReviewSetJobSubmitted. Portal search needs Audit Logs or View-Only Audit Logs in Purview; audit cmdlets need one of those roles in the Exchange admin center and run in Exchange Online PowerShell."
confidence: "high"
created: "2026-11-28"
updated: "2026-11-28"
roadmapModified: "2026-04-28T22:45:03"
changes:
  - date: "2026-11-28"
    note: "New briefing: sampling options for adding eDiscovery search results to a review set, with licensing, roles and audit controls."
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 62 statements contradicted, 4 unconfirmed; taken offline until corrected"
  - date: "2026-11-28"
    note: "Corrected: cost is now variable, as non-Microsoft 365 AI data added to review sets is billed pay-as-you-go; removed unsupported role and interface statements; the process report's sampling fields replace an open question; role and licence wording aligned with Learn."
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 85 statements not yet confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 83 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 89 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 82 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 82
  confirmed: 82
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "5c01baf4632ab0473a97f2fa2be971ee"
---

## What's changing

When an eDiscovery case member adds search results to a review set, they can now add a sample rather than every matching item. The **Add items to review set** flyout in the Microsoft Purview portal has a **Configure sampling** section with three options, documented on [Add search results to a review set in eDiscovery](https://learn.microsoft.com/purview/edisc-search-add-to-review-set):

- **Add all search results to review set** (the default): every item that matches the query is added.
- **Add samples to review set based on confidence**: a statistically derived sample set by a **Confidence level** (default 95%) and **Confidence interval** (default 5%). Higher confidence and tighter intervals produce larger samples.
- **Add samples to review set based on percentage**: a **Sample size** between 1 and 99 per cent of the estimated items (default 50%).

Sampling options appear only after the **Generate statistics** process has completed on the search. If statistics have not been generated, are outdated, or the query or data sources changed since they were run, the sampling options are disabled and only adding all results is available. Search statistics expire after 14 days. Microsoft notes that the actual number of items added may differ slightly from the calculated sample size, because items are expanded and extracted during the process.

The roadmap item lists the feature as Launched, at General Availability, with a target of March CY2026, for Worldwide, GCC, GCC High and DoD, on the web. One Microsoft page disagrees: the [Learn about eDiscovery](https://learn.microsoft.com/purview/edisc) overview still states, under notable changes, that "Adding only a sample of the collection into review set and deleting a search is removed in eDiscovery", while the add-to-review-set page documents the sampling options above.

## Why it matters

Every item added to a review set is copied out of mailboxes and sites into case storage and reindexed, so adding a full result set for a broad search moves a large amount of organisational content into a case. Sampling lets a legal or investigations team test relevance or estimate review effort on a fraction of that content first. Because adding all results remains the default and sampling is picked per process, nothing changes for a team that does not choose it.

The service-owner concern is defensibility rather than exposure. A review set built from a sample is not the full result set, so tagging, analytics and exports run on that review set cover only the sampled items. Teams need a shared rule on when a sample is acceptable and how it is recorded, so a sampled review set is not later treated as complete.

## Risk assessment

**Data exposure**
- Sampling draws from the same search results and copies fewer items into the Microsoft-managed Azure Storage location dedicated to the case. It reaches no new data; who can open the review set is still set by case membership and eDiscovery roles.

**Security & identity**
- The eDiscovery Manager role group and case membership continue to decide who can run searches and access case data.

**Autonomy & actions**
- No change: sampling runs only when a case member selects it in the add-to-review-set process.

**Change & support**
- Without a naming or case-notes convention, later reviewers may not know a review set holds a subset, and items outside the sample are not in it to be tagged or exported from it.
- Sampling is disabled whenever statistics are missing, stale or out of step with the query, and statistics expire after 14 days, so expect support questions from case members who cannot see the options.
- The eDiscovery overview page still says sampling into review sets was removed, which may confuse teams reading the documentation.

## Cost and licensing

**Licence.** The feature table on [Learn about eDiscovery](https://learn.microsoft.com/purview/edisc) marks review sets as supported under premium eDiscovery feature support, not under eDiscovery feature support, and the page says organisations with Office 365 E5 or Microsoft 365 E5 (or related E5 add-on subscriptions) can use premium eDiscovery features. The [Microsoft Purview service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description#microsoft-purview-ediscovery) lists eDiscovery (premium) as included in E5/A5/F5/G5, Microsoft Purview Suite, Microsoft 365 E5/A5/F5/G5 eDiscovery and Audit and Office 365 E5/A5/G5, and not included in Office 365 E3 or Microsoft 365 E3. [Assign permissions in eDiscovery](https://learn.microsoft.com/purview/edisc-permissions) adds that a user whose data is analysed with premium features must hold an E5 licence or an eligible add-on, while case members who collect and analyse the data do not need an E5 licence. The Microsoft Purview service description instead says that both the user whose data is analysed and the administrator performing the analysis must have the appropriate licence or add-on.

**Meter and storage.** Review set content is held in Microsoft-owned, Microsoft-managed storage that, in Microsoft's words, customers do not see, manage or pay for directly. The [eDiscovery billing page](https://learn.microsoft.com/purview/edisc-billing#billing-details-for-non-microsoft-365-enterprise-and-cloud-ai-application-data) qualifies the storage entitlement: Microsoft 365 data and Microsoft 365 AI data storage are included, but adding non-Microsoft 365 AI data to review sets incurs pay-as-you-go storage charges in Azure. Microsoft publishes no separate licence, price or meter for sampling at the time of writing (November 2026).

**Indirect cost.** Case-member time to generate current statistics before sampling, and legal time to agree when a sample is acceptable.

## Scope

- **Who uses it:** eDiscovery case members adding search results to a review set in the Microsoft Purview portal. Review sets require premium eDiscovery features on the case.
- **Roles:** the eDiscovery Manager role group (with its eDiscovery Manager and eDiscovery Administrator subgroups) can create and manage cases, run searches and access case data. The permissions page says eDiscovery Managers access only cases they create, but its RBAC note says non-administrator case visibility is limited to cases where the user is a member; the [Microsoft Purview service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description#microsoft-purview-ediscovery) likewise describes access by case membership.
- **Prerequisite:** a completed, current **Generate statistics** process on the search.
- **Clouds:** Worldwide, GCC, GCC High and DoD, per the roadmap record.
- **Platform:** web (Microsoft Purview portal).
- **Automation:** the Microsoft Graph addToReviewSet action documents no sampling parameter at the time of writing (November 2026), so sampling is a portal option.

## Governance guidance

### Before rollout
- Agree with the legal team which matters may use a sample, and whether confidence-based or percentage-based sampling is the standard, with default parameters (the portal defaults are 95% confidence, 5% interval, or 50%).
- Review membership of the eDiscovery Manager role group, since its members can create cases, run searches and add results to review sets.
- Brief case managers that sampling needs a current Generate statistics run and that statistics expire after 14 days.

### At rollout
- Set a naming convention that marks review sets built from a sample, and record the option and parameters used in the case's own notes.
- Tell reviewers that the eDiscovery overview page still describes sampling as removed, and point them to the add-to-review-set page instead.

### After rollout
- Search the audit log for the PurviewSearchAddToReviewSetJobSubmitted operation to see who started add-to-review-set processes and with which settings.
- Compare the item count in each sampled review set with the calculated sample size, allowing for the small variance Microsoft documents.
- Watch the Microsoft Graph addToReviewSet reference for a sampling parameter before building scripted collections that depend on it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a search is added to a review set in full or as a confidence-based or percentage-based sample</strong><br><small class="controls__note">Chosen per add-to-review-set process by the case member. Available only after a current Generate statistics run. The Graph addToReviewSet action lists no sampling parameter.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>eDiscovery › Cases › case › Searches › search › Add to review set › Configure sampling <a href="https://learn.microsoft.com/purview/edisc-search-add-to-review-set" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch or default for sampling options</strong><br><small>Tenant</small><br><small class="controls__note">eDiscovery general settings cover the default licence level for new cases; case review set settings cover grouping. Neither documents a sampling setting.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can create and manage eDiscovery cases, run their searches and access case data</strong><br><small>Group</small><br><small class="controls__note">Security &amp; Compliance PowerShell; adds a mail-enabled security group to the eDiscovery Managers subgroup. Case access for non-administrators is limited to cases where the user is a member; see Scope.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Role groups › Role groups for Microsoft Purview solutions › eDiscovery Manager › Edit › Manage eDiscovery Manager › Choose users <a href="https://learn.microsoft.com/purview/edisc-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember &quot;eDiscoveryManager&quot; -Member &lt;name of security group&gt;</code> <a href="https://learn.microsoft.com/purview/edisc-permissions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Searching audit records of add-to-review-set processes</strong><br><small>Tenant</small><br><small class="controls__note">Operation PurviewSearchAddToReviewSetJobSubmitted. Portal search needs Audit Logs or View-Only Audit Logs in Purview; audit cmdlets need one of those roles in the Exchange admin center and run in Exchange Online PowerShell.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Search <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog</code> <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Sampling is a choice made in each add-to-review-set process by whoever runs it; Microsoft Learn documents no tenant or case setting that turns sampling on, off or fixes its parameters at the time of writing (November 2026). The practical controls are who can work in cases (the eDiscovery Manager role group and case membership) and what the audit log records afterwards. Portal searches require the Audit Logs or View-Only Audit Logs role in Microsoft Purview; access to audit cmdlets requires one of those roles in the Exchange admin center. The cmdlet runs in Exchange Online PowerShell. The audit record for an add-to-review-set process includes the relevant process settings; whether those show the sampling option and parameters is not spelled out.

## Open questions

- Will Microsoft add sampling parameters to the Microsoft Graph addToReviewSet action, so scripted collections can sample? Watch the Graph eDiscovery API reference.
- Does the PurviewSearchAddToReviewSetJobSubmitted audit record show the sampling option, confidence level, interval or percentage used? Check a test record and the Audit log activities page.
- Will the Learn about eDiscovery overview be corrected, given it still says adding a sample to a review set was removed?
- Does the review set interface itself mark a review set as sampled? The Settings CSV [process report](https://learn.microsoft.com/purview/edisc-process-report-use#download-report) already records Sampling mode (All items, Percentage or Confidence), Sample percentage for Percentage mode, and Confidence level and Confidence interval for Confidence mode.

<!-- rationale
risk: Low. Sampling is chosen by a case member each time results are added, draws only from the search's own results and copies fewer items into review set storage; access stays governed by existing eDiscovery roles and case membership.
cost: Variable. Microsoft 365 data and Microsoft 365 AI data storage are included in the enterprise subscription, but non-Microsoft 365 AI data added to a review set uses the Azure pay-as-you-go data storage meter.
impact: Low. Only eDiscovery case members who add search results to review sets see the new Configure sampling section; other users notice nothing.
-->

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The sampling route is Purview portal > eDiscovery > Cases > case > Searches > search > Add to review set > Configure sampling. | Found: Select a search on the Searches tab, and then select Add to review set. ... On the Add items to review set flyout ... In the Configure sampling section, choose one of the following options | Fix: Set controls[0].ui.path and the rendered path to 'eDiscovery > Cases > case > Searches > search > Add to review set > Add items to review set > Configure sampling'. Add https://learn.microsoft.com/purview/edisc-search-query to sources; its Run a search query section documents eDiscovery > Cases > case > Searches > search. The omitted flyout name is a heading, and selecting a destination review set is target selection, not a different navigation route. | Source: https://learn.microsoft.com/purview/edisc-search-add-to-review-set
-->
