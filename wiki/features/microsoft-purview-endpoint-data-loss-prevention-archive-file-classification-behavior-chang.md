---
title: "Microsoft Purview Endpoint DLP: archive files classified as one object on Windows"
slug: "microsoft-purview-endpoint-data-loss-prevention-archive-file-classification-behavior-chang"
roadmapId: 570965
topic: "governance"
products: ["Microsoft Purview"]
summary: "Endpoint DLP on Windows now classifies .zip and .rar files as one object and reports only the outer archive, not each file inside. No admin action is required, but event reports, queries and alert rules may change."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "October CY2026"
previewDate: "September CY2026"
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "The Microsoft Purview service description lists Endpoint DLP as included in Microsoft 365 E5/A5/G5, Microsoft Purview Suite and the other plans named there. A licence or charge specific to this change is not published."
audiences: ["security","compliance","m365-admin"]
tags: ["purview","dlp","endpoint-dlp","auditing","activity-explorer","monitoring"]
sources:
  - title: "Microsoft 365 Roadmap 570965"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=570965"
    kind: "roadmap"
  - title: "MC1474107: Microsoft Purview: Archive file classification behavior change for Endpoint Data Loss Prevention on Windows endpoints"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1474107"
    kind: "message-center"
  - title: "Learn about Endpoint data loss prevention"
    url: "https://learn.microsoft.com/purview/endpoint-dlp-learn-about"
    kind: "learn"
  - title: "Configure endpoint data loss prevention settings"
    url: "https://learn.microsoft.com/purview/dlp-configure-endpoint-settings"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Get started with activity explorer"
    url: "https://learn.microsoft.com/purview/data-classification-activity-explorer"
    kind: "learn"
  - title: "Search the audit log"
    url: "https://learn.microsoft.com/purview/audit-search"
    kind: "learn"
  - title: "Search-UnifiedAuditLog"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog"
    kind: "learn"
videos: []
related: ["endpoint-dlp","microsoft-purview-data-loss-prevention-endpoint-dlp-now-detects-sensitivity-labels-on-file","auditing","microsoft-purview-compliance-portal-data-loss-prevention-for-endpoints-optical-character-r"]
controls:
  - governs: "Search of Endpoint DLP audit records before and after the change"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Search"
      docs: "https://learn.microsoft.com/purview/audit-search"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog -StartDate <ExDateTime> -EndDate <ExDateTime>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog"
    note: "Read-only review, not a switch for the change. Needs the Audit Logs or View-Only Audit Logs role; the cmdlet runs in Exchange Online PowerShell."
confidence: "medium"
created: "2026-11-19"
updated: "2026-12-08"
roadmapModified: "2026-12-08T00:18:46"
changes:
  - date: "2026-11-19"
    note: "First briefing: Endpoint DLP on Windows will classify archives as one object and report only the outer archive file."
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 47 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-19"
    note: "Corrected after verification: the affected audience is now limited to organisations with archive file classification enabled, and three checklist items match Microsoft's notice."
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 52 statements confirmed"
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 52 statements confirmed"
  - date: "2026-11-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 49 statements confirmed"
  - date: "2026-12-08"
    note: "Status moved to Launched; added Activity explorer's 30-day window and the admin-unit limit on Endpoint DLP audit records, and a question on macOS."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 50 statements confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 55 statements confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 60 statements confirmed"
version: 3
verification:
  status: "verified"
  date: "2026-12-28"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 60
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "9672dce4fc259dcae486d122fe76043f"
---

## What's changing

Microsoft Purview Endpoint Data Loss Prevention (DLP) on Windows endpoints now classifies archive files such as .zip and .rar as a single object and reports only the outer archive in Endpoint DLP events. According to Microsoft's notice MC1474107, archive files are classified directly, as a single, atomic operation, and individual files contained within an archive no longer generate separate classification events. Microsoft says the change aligns Windows endpoints with classification behaviour across its cloud workloads, improves consistency, reduces event-reporting noise and improves performance when processing archive files.

The notice says context-based and sensitivity label-based policy evaluation continue to apply to content within archive files, and that existing DLP policy behaviour for evaluating content within archive files is unchanged. It says no administrator configuration changes and no user action are required, and names organisations using Endpoint DLP on Windows endpoints with archive file classification enabled as those affected. Microsoft Learn's Endpoint DLP page lists archive formats among the monitored file types but does not describe the new behaviour at the time of writing (December 2026), so what follows about behaviour is the notice's description.

The roadmap item (ID 570965) now has status Launched, with a preview target of September CY2026 and a general availability target of October CY2026. MC1474107, published 2026-09-18, gives a Public Preview beginning in late September 2026 and expected to complete in mid-October 2026, and a Worldwide General Availability rollout beginning in late October 2026 and expected to complete in early November 2026. The notice sets no act-by date; its end date was 2026-12-07.

## Why it matters

The change reaches affected tenants without anyone choosing it, and it alters what analysts see rather than what policies decide. Anything built on one event per file inside an archive (saved Activity explorer filters, SIEM queries, alert thresholds, incident write-ups) now sees a single event for the outer archive. Expect lower event counts for archive activity from the rollout onwards, and read them as the notice's intended behaviour rather than a change in what users do.

If nobody acts, policies keep evaluating archive content as before, according to the notice, but monitoring and audit evidence describe archives differently from older records. Activity explorer reports on up to 30 days of data, so by December 2026 it no longer shows events from before the late-October rollout window; a before-and-after comparison now has to come from Audit search.

## Risk assessment

**Data exposure**

- Microsoft's notice says existing DLP policy behaviour for evaluating content within archive files is unchanged, and describes the change as affecting how archives are classified and reported. It does not describe any new data being read.
- Event detail narrows: only the outer archive file is reported, so an investigator can no longer expect a separate event naming a sensitive file inside the archive. Which inner file matched is an open question below.

**Security & identity**

- No change to identity or roles is described. Searching the resulting audit records still needs the Audit Logs or View-Only Audit Logs role (see the controls table).

**Autonomy & actions**

- No new automated action is described. The notice says context-based and sensitivity label-based evaluation continue to apply to content within archive files.

**Change & support**

- Reports, saved filters and alert rules that count or match events for files inside archives can return fewer or different results. MC1474107 recommends updating operational and monitoring procedures that reference individual event generation for files contained within archives.
- Incident and helpdesk teams may be asked why events for files inside an archive stopped appearing. Point them at MC1474107, which describes this as the new behaviour.

## Cost and licensing

The Microsoft Purview service description lists Endpoint Data Loss Prevention (DLP) as included in Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW and Microsoft Defender + Purview Suite FLW, and Microsoft 365 E5/A5/F5/G5 Information Protection & Governance. That is the entitlement for Endpoint DLP as a whole; a licence or charge specific to this change is not published.

No meter or consumption charge is described in the roadmap record or MC1474107. The cost the sources show is indirect: admin time to update documentation, saved searches and alert rules, and to brief compliance and security teams.

## Scope

- **Who is affected:** per MC1474107, organisations using Endpoint DLP on Windows endpoints with archive file classification enabled. The notice gives .zip and .rar as examples.
- **Cloud:** the roadmap record lists Worldwide (Standard Multi-Tenant).
- **Platform:** the roadmap record lists Web, while MC1474107 describes Windows endpoints. Treat the notice as the more specific statement.
- **Release phase:** the roadmap record lists Preview and General Availability and status Launched; the notice gives the rollout windows above.
- **Configuration:** the notice says no administrator configuration changes and no user action are required.

## Governance guidance

### Before rollout

- Identify reports, SIEM queries and alert rules that depend on separate classification events for files inside .zip or .rar archives.
- Review internal documentation that describes archive file classification behaviour, as MC1474107 recommends.
- Tell compliance and security teams that Endpoint DLP reporting shows events for the outer archive file instead of the individual files within it.

### At rollout

- Run an Audit search (see the controls table) over a date range that spans late October 2026 and compare Endpoint DLP activity for archive files before and after the change.
- Confirm the results match what MC1474107 describes: one event for the outer archive and none for the files inside it.

### After rollout

- Update operational and monitoring procedures that reference individual event generation for files contained within archives, as the notice recommends.
- Record the date the change reached your tenant in your change log, so later reviewers read lower archive event counts against it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Search of Endpoint DLP audit records before and after the change</strong><br><small>Tenant</small><br><small class="controls__note">Read-only review, not a switch for the change. Needs the Audit Logs or View-Only Audit Logs role; the cmdlet runs in Exchange Online PowerShell.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Search <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -StartDate &lt;ExDateTime&gt; -EndDate &lt;ExDateTime&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

MC1474107 says no administrator configuration changes are required, and it names no setting for the new classification behaviour. Microsoft Learn's Configure endpoint data loss prevention settings page does not mention archive files at the time of writing (December 2026). The control that bears on this change is the audit trail.

Activity explorer, where analysts usually read endpoint events, takes its activity information from the Microsoft 365 unified audit logs and reports on up to 30 days of data, so use Audit search for comparisons that reach further back. The audit search page sets a maximum date range of 180 days per search. It also lists Endpoint DLP operations (FileCreated, FileCreatedOnNetworkShare, FileCreatedOnRemovableMedia, FileDeleted) among those only unrestricted admins can query, so an admin scoped to administrative units will not see them.

## Open questions

- Will the event for an outer archive still show which file inside it matched a rule or sensitive information type? Watch the Endpoint DLP pages on Microsoft Learn.
- Which setting does MC1474107 mean by "archive file classification enabled", and how can a tenant tell whether it is in scope? Watch the Configure endpoint data loss prevention settings page.
- Does the single-object behaviour cover archive formats other than .zip and .rar, such as .7z, .tar and .cab, which the Learn Endpoint DLP page lists as monitored? The notice gives .zip and .rar as examples.
- Will macOS devices, where Learn lists archive files as supported, get the same change? The notice covers Windows endpoints only.

<!-- rationale
risk: Low. Microsoft's notice says policy evaluation of content inside archives is unchanged; what changes is that events name the outer archive instead of the files inside it.
cost: Low. The only cost the sources show is admin time to update monitoring procedures and brief compliance teams; Endpoint DLP itself is listed as included in Microsoft 365 E5 and the other plans on the Purview service description.
impact: Medium. Security and compliance analysts who read Endpoint DLP events see one event for the outer archive where they may have seen events for files inside it; end users are asked to do nothing.
-->
