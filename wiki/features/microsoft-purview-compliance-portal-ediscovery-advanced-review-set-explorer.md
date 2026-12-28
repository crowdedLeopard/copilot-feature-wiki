---
title: "Microsoft Purview eDiscovery: Advanced review set explorer for KQL queries"
slug: "microsoft-purview-compliance-portal-ediscovery-advanced-review-set-explorer"
roadmapId: 484086
topic: "governance"
products: ["Microsoft Purview"]
summary: "A KQL query tab in eDiscovery (Premium) review sets, on by default per MC1221453 and documented as a preview. General availability: July 2027 per the notice, December CY2027 per the roadmap. Admins brief reviewers and check who holds review access."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2027"
previewDate: "February CY2026"
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Learn lists review set KQL queries (preview) as a premium eDiscovery feature, available with Office 365 E5 or Microsoft 365 E5 (or related E5 add-ons such as Microsoft Purview Suite or Microsoft 365 eDiscovery and Audit). No separate explorer price is published."
audiences: ["compliance","security","change-adoption"]
tags: ["ediscovery","purview","auditing","role-groups","analytics"]
sources:
  - title: "Microsoft 365 Roadmap 484086"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=484086"
    kind: "roadmap"
  - title: "MC1221453: (Updated) Microsoft Purview | eDiscovery – Advanced review set explorer"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1221453"
    kind: "message-center"
  - title: "Search content in a review set with the Advanced review set explorer (preview)"
    url: "https://learn.microsoft.com/purview/edisc-review-set-explorer"
    kind: "learn"
  - title: "Learn about eDiscovery"
    url: "https://learn.microsoft.com/purview/edisc"
    kind: "learn"
  - title: "Assign permissions in eDiscovery"
    url: "https://learn.microsoft.com/purview/edisc-permissions"
    kind: "learn"
  - title: "Learn about case settings in eDiscovery"
    url: "https://learn.microsoft.com/purview/edisc-settings-cases"
    kind: "learn"
  - title: "Configure general settings in eDiscovery"
    url: "https://learn.microsoft.com/purview/edisc-settings-general"
    kind: "learn"
  - title: "Learn about review set settings in eDiscovery cases"
    url: "https://learn.microsoft.com/purview/edisc-settings-review-sets"
    kind: "learn"
  - title: "Use the Microsoft Purview eDiscovery API"
    url: "https://learn.microsoft.com/graph/api/resources/security-ediscovery-apioverview?view=graph-rest-1.0"
    kind: "learn"
  - title: "Search for eDiscovery activities in the audit log"
    url: "https://learn.microsoft.com/purview/edisc-ref-audit-log"
    kind: "learn"
  - title: "Audit log activities"
    url: "https://learn.microsoft.com/purview/audit-log-activities"
    kind: "learn"
  - title: "Get started with auditing solutions"
    url: "https://learn.microsoft.com/purview/audit-get-started"
    kind: "learn"
  - title: "Whether a case uses premium eDiscovery features, including review set KQL queries (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/security-ediscoverycasesettings-update?view=graph-rest-1.0"
    kind: "learn"
  - title: "Searching eDiscovery review activity in the audit log (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps"
    kind: "learn"
videos: []
related: ["ediscovery","microsoft-purview-ediscovery-advanced-review-set-explorer","role-groups","auditing","microsoft-purview-compliance-portal-ediscovery-generate-keyword-query-language-from-natura"]
controls:
  - governs: "Who can open review sets, and so the explorer, through the eDiscovery Manager role group"
    scope: "user"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Role groups > Role groups for Microsoft Purview solutions > eDiscovery Manager > Edit > Manage eDiscovery Manager > Choose users"
      docs: "https://learn.microsoft.com/purview/edisc-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember \"eDiscoveryManager\" -Member <name of security group>"
      docs: "https://learn.microsoft.com/purview/edisc-permissions"
    note: "The Review role lets users access review sets; the Reviewer role group also holds it. The cmdlet takes a mail-enabled security group."
  - governs: "Whether a case uses premium eDiscovery features, including review set KQL queries"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "eDiscovery > Cases > case > Case settings > Premium features > eDiscovery (Premium)"
      docs: "https://learn.microsoft.com/purview/edisc-settings-cases"
    api:
      kind: "graph"
      call: "PATCH /v1.0/security/cases/ediscoveryCases/{ediscoveryCaseId}/settings"
      docs: "https://learn.microsoft.com/graph/api/security-ediscoverycasesettings-update?view=graph-rest-1.0"
    note: "Per case. The request body sets caseType (standard or premium). Not an explorer-only switch: it covers every premium feature, review sets included."
  - governs: "Default licence level (premium or standard) for new eDiscovery cases"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "eDiscovery > Settings > eDiscovery > General > eDiscovery (Premium)"
      docs: "https://learn.microsoft.com/purview/edisc-settings-general"
    api: null
    note: "eDiscovery Administrators only. Affects new cases only; not available for organisations with a Microsoft 365 Enterprise E3 subscription."
  - governs: "Tenant or case switch for the Advanced review set explorer on its own"
    scope: "tenant"
    ui: null
    api: null
    note: "MC1221453 says the feature is enabled by default. Today's alternatives are the role groups and the case's premium setting above."
  - governs: "Searching eDiscovery review activity in the audit log"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Search > Activities - friendly names > eDiscovery activities"
      docs: "https://learn.microsoft.com/purview/edisc-ref-audit-log"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog -Operations <String[]>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps"
    note: "Records review activities in eDiscovery cases; no activity is named for explorer queries at the time of writing (December 2026)."
confidence: "high"
created: "2026-11-19"
updated: "2026-12-12"
roadmapModified: "2026-12-11T23:02:19"
changes:
  - date: "2026-11-19"
    note: "First briefing: Learn documents the explorer as a preview; MC1221453 moved general availability to late December 2026."
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 57 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-20"
    note: "Corrected: the explorer route now starts at eDiscovery > Cases in the Microsoft Purview portal, the impact rationale says opening it requires eDiscovery permissions, and the role-group path and audit-role note are completed."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 60 statements confirmed"
  - date: "2026-11-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 63 statements confirmed"
  - date: "2026-12-11"
    note: "MC1221453 now puts general availability in July 2027 (was late December 2026); added the premium eDiscovery licensing from Learn's feature table and the case and tenant eDiscovery (Premium) settings."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 81 statements confirmed"
  - date: "2026-12-12"
    note: "The roadmap now targets general availability for December CY2027, later than MC1221453's July 2027; added a row showing no explorer-only switch is documented."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 97 statements confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 92 statements confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 83 statements confirmed"
version: 4
verification:
  status: "verified"
  date: "2026-12-28"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 83
  confirmed: 83
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "ceaec3a9db383054d24ea8014df73f21"
---

## What's changing

The Advanced review set explorer adds a Kusto Query Language (KQL) query tab to review sets in Microsoft Purview eDiscovery (Premium). Reviewers write queries to filter, aggregate and extract text from review set items, and show the results as a table or a bar, column or pie chart. Microsoft's notice MC1221453 says reviewers can keep using KeyQL (Keyword Query Language, the existing query language in review sets) without change, and that no existing queries or workflows are modified.

Microsoft Learn documents the feature as a preview. In the Microsoft Purview portal it opens from eDiscovery > Cases > case > Review sets > review set > **Advanced review set explorer (preview)**. Learn says queries are read-only and run against the review set's indexed items, that a query returning more than 10,000 results returns only the first 10,000, and that the explorer doesn't support all Kusto operators and properties. Older review sets may lack some properties and return a column-not-found error; Learn's fix is to create a new review set and use the **Add to review set** process.

The roadmap record shows status In development, a preview date of February CY2026 and a general availability target of December CY2027, for Worldwide (Standard Multi-Tenant) on the web. MC1221453, updated on 11 December 2026, gives a different date: public preview rollout in February 2026 for Worldwide excluding government clouds, and general availability for Worldwide, GCC, GCC High and DoD starting in early July 2027 and expected to complete in late July 2027 (previously late December 2026). The two sources disagree on the general availability date, and the roadmap record lists only the Worldwide cloud. The notice sets no act-by date.

## Why it matters

MC1221453 says the feature is enabled by default and that users with eDiscovery review permissions can run KQL queries. If nobody acts, reviewers find a new tab in their review sets; the notice names no admin setting for the explorer itself, so the work is communication and a check of who holds review access.

KQL makes it easy to build derived views of case data: Learn's own sample query lists the external recipient addresses on each item. Expect questions about KQL training and about how query results are quoted in legal work, because results reflect the review set's current state and change as data is added. General availability is months away on either source's date, but the preview tab is already documented on Learn.

## Risk assessment

**Data exposure**
- The explorer reads items already copied into a review set, and Learn says queries are read-only and don't modify review set content, so it adds no new data source. It does make derived views easy: Learn's "Emails sent externally" scenario lists external recipient addresses per item. Who holds the **Review** role is the control (first row of the table).

**Security & identity**
- Access follows eDiscovery permissions: Learn's steps start with an account assigned eDiscovery permissions, and MC1221453 says existing admin policies and permissions are unchanged. The Review role is held by the eDiscovery Manager & Administrator and Reviewer role groups.
- eDiscovery guest user access (preview) assigns guests the Reviewer role group permission, which holds the Review role. Check which guests are members of cases whose review sets hold sensitive content.

**Autonomy & actions**
- No change: Learn says queries are read-only and don't modify review set content.

**Change & support**
- The tab is enabled by default per MC1221453, and the Learn page is marked preview. Expect support questions from reviewers new to KQL: Learn lists common syntax errors, the column-not-found error on older review sets and the 10,000-result cut-off.
- Results reflect the current indexed state of the review set, so a figure from an earlier query may not match a later run after more data is added.

## Cost and licensing

The feature table on [Learn about eDiscovery](https://learn.microsoft.com/purview/edisc) lists **Review set KQL queries (preview)** as a premium eDiscovery feature, alongside review sets themselves. That page says organisations with an Office 365 E5 or Microsoft 365 E5 subscription (or related E5 add-on subscriptions) can use premium eDiscovery features.

The [eDiscovery permissions page](https://learn.microsoft.com/purview/edisc-permissions) adds that, to analyse a user's data when premium eDiscovery features are enabled, the user must be assigned an Office 365 E5 or Microsoft 365 E5 licence; users with Office 365 E1, Office 365 E3 or Microsoft 365 E3 can instead be assigned a Microsoft Purview Suite (formerly Microsoft 365 E5 Compliance) or Microsoft 365 eDiscovery and Audit add-on. Administrators, compliance officers or legal personnel assigned to cases as members who use premium features to collect, view and analyse data don't need an E5 licence.

Microsoft publishes no separate price, meter or licence for the explorer at the time of writing (December 2026), and MC1221453 names none. The cost the notice points to is time: KQL training or reference material and updates to internal documentation.

## Scope

MC1221453 says organisations using Microsoft Purview eDiscovery (Premium) are affected, and that users with eDiscovery review permissions can run KQL queries. Learn describes the **Review** role as the one that lets users access review sets; it belongs to the eDiscovery Manager & Administrator and Reviewer role groups.

- **Platform:** web, in the Microsoft Purview portal.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant). MC1221453 excludes government clouds from the public preview and names Worldwide, GCC, GCC High and DoD for general availability.
- **Rollout:** public preview in February 2026; general availability early to late July 2027 per MC1221453, against the roadmap's December CY2027 target.
- **Premium cases:** Learn lists the explorer's queries as a premium eDiscovery feature. Case settings show whether premium features are on for a case, and Learn says they are enabled by default for tenants with premium feature access.

## Governance guidance

### Before rollout
- Review membership of the eDiscovery Manager and Reviewer role groups, which hold the **Review** role, and remove access that is no longer needed (first controls row).
- Decide whether cases that need no review sets should be standard cases, using the case's **eDiscovery (Premium)** toggle and the tenant default for new cases (second and third rows).
- Tell eDiscovery teams that KeyQL and KQL are both supported and that they choose per query, as MC1221453 asks.
- Prepare KQL reference material for reviewers, starting from the explorer's **Getting started** tab and **Sample queries**.

### At rollout
- Open the explorer on a test review set and run the sample queries to see what reviewers will see.
- Brief reviewers on the 10,000-result cut-off, the unsupported operators and the fact that results change as data is added.

### After rollout
- Search the audit log for eDiscovery review set activities to see what reviewer activity is recorded (fifth row).
- Recreate older review sets that return column-not-found errors, using **Add to review set** as Learn describes.
- Recheck MC1221453, the roadmap item and the Learn page for the general availability date and the preview label.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can open review sets, and so the explorer, through the eDiscovery Manager role group</strong><br><small>User</small><br><small class="controls__note">The Review role lets users access review sets; the Reviewer role group also holds it. The cmdlet takes a mail-enabled security group.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Role groups › Role groups for Microsoft Purview solutions › eDiscovery Manager › Edit › Manage eDiscovery Manager › Choose users <a href="https://learn.microsoft.com/purview/edisc-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember &quot;eDiscoveryManager&quot; -Member &lt;name of security group&gt;</code> <a href="https://learn.microsoft.com/purview/edisc-permissions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a case uses premium eDiscovery features, including review set KQL queries</strong><br><small class="controls__note">Per case. The request body sets caseType (standard or premium). Not an explorer-only switch: it covers every premium feature, review sets included.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>eDiscovery › Cases › case › Case settings › Premium features › eDiscovery (Premium) <a href="https://learn.microsoft.com/purview/edisc-settings-cases" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/security/cases/ediscoveryCases/{ediscoveryCaseId}/settings</code> <a href="https://learn.microsoft.com/graph/api/security-ediscoverycasesettings-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Default licence level (premium or standard) for new eDiscovery cases</strong><br><small>Tenant</small><br><small class="controls__note">eDiscovery Administrators only. Affects new cases only; not available for organisations with a Microsoft 365 Enterprise E3 subscription.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>eDiscovery › Settings › eDiscovery › General › eDiscovery (Premium) <a href="https://learn.microsoft.com/purview/edisc-settings-general" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Tenant or case switch for the Advanced review set explorer on its own</strong><br><small>Tenant</small><br><small class="controls__note">MC1221453 says the feature is enabled by default. Today's alternatives are the role groups and the case's premium setting above.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Searching eDiscovery review activity in the audit log</strong><br><small>Tenant</small><br><small class="controls__note">Records review activities in eDiscovery cases; no activity is named for explorer queries at the time of writing (December 2026).</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Search › Activities - friendly names › eDiscovery activities <a href="https://learn.microsoft.com/purview/edisc-ref-audit-log" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -Operations &lt;String[]&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

None of the rows with a path is an explorer-only switch: MC1221453 names no admin setting for the explorer, and Learn's steps to open it need only an account assigned eDiscovery permissions. The case settings Microsoft Graph documents (caseType, ocr, redundancyDetection, reviewSetSettings, topicModeling) include none for the explorer at the time of writing (December 2026). The role groups decide who can open review sets; the premium setting decides whether a case uses premium features at all, which Learn lists as including review sets and review set KQL queries (preview).

Learn says to use a mail-enabled security group with `Add-RoleGroupMember`; Exchange distribution groups and Microsoft 365 Groups aren't supported. Only users assigned to the eDiscovery Administrators role can change the tenant default for premium features; it affects new cases only and isn't available for organisations with a Microsoft 365 Enterprise E3 subscription.

Searching the audit log needs the Audit Logs or View-Only Audit Logs role in the Microsoft Purview portal, and the same roles in the Exchange admin center for the audit cmdlets. Learn's eDiscovery audit activities include **Viewed search results for a review set** (ReviewSetSearchRun); none is named for the explorer or for KQL queries at the time of writing (December 2026).

## Open questions

- Is a KQL query run in the explorer recorded in the audit log, and under which activity? Watch the Audit log activities page on Microsoft Learn.
- Will Microsoft add a tenant or case setting that turns the explorer off on its own, given MC1221453 says it is enabled by default? Watch Message center and the Learn page.
- Can eDiscovery guest users, who get the Reviewer role group permission, open the explorer tab? Watch the eDiscovery guest user settings page.
- Which general availability date holds: July 2027 in MC1221453 or December CY2027 on the roadmap, and will the roadmap item list GCC, GCC High and DoD?
- Will the 10,000-result limit and the supported operator list change at general availability? Watch the Learn page.

<!-- rationale
risk: Low. Queries are read-only against items already in a review set, and MC1221453 says existing admin policies and permissions are unchanged, so access follows today's eDiscovery review permissions.
cost: Low. Learn lists review set KQL queries as a premium eDiscovery feature, so it comes with eDiscovery (Premium) licensing; Microsoft publishes no separate price or meter, and the known cost is KQL training time.
impact: Medium. eDiscovery reviewers and managers get a new tab in review sets, on by default per MC1221453; opening it requires an account assigned eDiscovery permissions.
-->
