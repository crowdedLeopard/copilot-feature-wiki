---
title: "Microsoft Teams: fuller town hall usage data in the Teams admin center usage reports"
slug: "microsoft-teams-town-hall-usage-reports-in-tac-will-have-all-the-relevant-usage-data-relat"
roadmapId: 486706
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Microsoft is adding the town hall usage data that was missing from the Teams admin center usage reports. Teams administrators see more per-event detail; nothing needs configuring, but check who can see organiser and presenter names."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "June CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "none"
licensing:
  model: "unknown"
  notes: "Not yet published. The Teams events usage report page names no licence, and the Teams events licensing overview lists organiser capabilities by licence without listing the admin usage report."
audiences: ["m365-admin","change-adoption"]
tags: ["teams","teams-events","usage-reports","reporting-roles"]
sources:
  - title: "Microsoft Teams events usage report"
    url: "https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/teams-events-usage-report"
    kind: "learn"
  - title: "Microsoft Teams analytics and reporting"
    url: "https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/teams-reporting-reference"
    kind: "learn"
  - title: "Teams events licensing overview"
    url: "https://learn.microsoft.com/microsoftteams/events-licensing"
    kind: "learn"
  - title: "Microsoft Teams live event usage report"
    url: "https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/teams-live-event-usage-report"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 486706"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=486706"
    kind: "roadmap"
  - title: "Whether user names are concealed in usage reports across the tenant (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/adminreportsettings-update"
    kind: "learn"
  - title: "Whether organisers can create events optimised for a large audience (town halls) (Teams admin center)"
    url: "https://learn.microsoft.com/microsoftteams/set-up-events"
    kind: "learn"
videos: []
related: ["microsoft-teams-teams-events-attendance-and-engagement-report-policy","usage-reports"]
controls:
  - governs: "Whether user names are concealed in usage reports across the tenant"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Org Settings > Services > Reports > Display concealed user, group, and site names in all reports"
      docs: "https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/teams-reporting-reference"
    api:
      kind: "graph"
      call: "PATCH /v1.0/admin/reportSettings"
      docs: "https://learn.microsoft.com/graph/api/adminreportsettings-update"
    note: "Global administrator required for the UI setting. The request body sets displayConcealedNames. Learn lists three Teams reports it de-identifies; effect on the events usage report not documented."
  - governs: "Whether organisers can create events optimised for a large audience (town halls)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Events policies > policy > Events optimized for a large audience"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    api:
      kind: "powershell"
      call: "Set-CsTeamsEventsPolicy -Identity <policy name> -AllowTownhalls Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-events"
    note: "Existing control over who runs town halls, the events this report describes. It does not change the report's content."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2025-06-03T23:15:26"
changes:
  - date: "2026-12-03"
    note: "New briefing: what the Teams events usage report shows, who can see organiser names, and the report-name concealment setting."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 70 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-03"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 70
  confirmed: 64
  unconfirmed: 3
  contradicted: 3
  attempts: 1
  hash: "139638a13abef3bc8fe2ef17d40f0821"
---

## What's changing

Microsoft is filling gaps in the town hall usage reporting that Teams administrators get in the Teams admin center. The roadmap item states that when town hall was released, some columns and data for each town hall event were missing from the admin usage reports, and that all the relevant usage data is now added to the town hall usage reports in the Teams admin center.

Microsoft Learn documents the report for events under **Analytics & reports > Usage reports** as the [Teams events usage report](https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/teams-events-usage-report), an activity overview of events created in the organisation. Its table lists, for each event: Event ID, Event Title, Status, Start Time (UTC), End Time (UTC), Organizer, Co-Organizers, Presenters, Event Access Type, Total Attendees, Registration Enabled, Discoverable, Recording, Recording views and RTMP (whether an external encoder produced the event). The roadmap calls it the town hall usage report; Microsoft Learn does not say which of these columns this roadmap item added.

The roadmap item describes no setting to switch the new data on: it says the data is added to the reports available to admins. The report shows up to 100 events matching the criteria, and the Recording, Recording views, Total Attendees and RTMP columns appear only for events that started, had at least three participants and ran for at least 900 seconds (15 minutes); they can take up to 28 hours after the event ends to appear.

The roadmap record lists the item as **Rolling out**, General Availability, on the web, for Worldwide (Standard Multi-Tenant), with a target of June CY2025. The record was last modified in June 2025, so the target has passed while the status still reads Rolling out.

## Why it matters

This is the admin-side record of who runs town halls in the tenant, how many people attend and whether events are recorded. Teams live events retired on June 30, 2026, so tenants that have moved their large broadcasts to town halls will look to this report for the event-level figures the live event usage report gave for live events. Expect communications and event teams to ask administrators for these numbers, since organisers' own attendance reports cover the events they create, while this report covers events across the organisation.

If nobody acts, the additional data appears in the report for administrators who already have access to it. The exposure to watch is names: the report lists organisers, co-organisers and presenters by name, so whoever holds a role that opens it sees who runs every event in the tenant.

## Risk assessment

**Data exposure**
- The report lists the names of organisers, co-organisers and presenters for each event, and per-event attendee totals and recording views. The tenant-wide setting to conceal user names in reports is described as applying to usage reports in both admin centres, but its note lists only the Teams user activity, device usage and Teams usage reports; whether it conceals names in the events usage report is not documented.

**Security & identity**
- Access is by admin role: the reporting page names Teams or Skype for Business administrator, and Global reader with tenant-level aggregate data only and no per-user or team data. Review who holds the Teams administrator role, because that role sees the per-event names.

**Autonomy & actions**
- No change: the report is read-only and takes no action on events or recordings.

**Change & support**
- Report figures lag: the attendance, recording and RTMP columns can take up to 28 hours after an event ends to appear, and do not appear for events with fewer than three participants or shorter than 15 minutes. Expect questions from event owners whose short test events show blank columns.

## Cost and licensing

**Licence.** Not yet published for the report itself. The [Teams events usage report](https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/teams-events-usage-report) page names no licence, and the [Teams events licensing overview](https://learn.microsoft.com/microsoftteams/events-licensing) lists what organisers get under foundational and advanced event licences without listing the admin usage report.

**Meter.** No meter is documented for this report at the time of writing (December 2026).

**Indirect costs.** Administrator time to run and export the report, and to answer requests from event owners for figures. Town halls with engagement for more than 3,000 attendees need Attendee Capacity Pack add-on licences under the events licensing page, but that concerns running events, not reporting on them.

## Scope

- **Who sees it:** administrators who can open Teams admin center reports. The [reporting page](https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/teams-reporting-reference) names Teams or Skype for Business administrator, and Global reader for tenant-level aggregate data only.
- **Where:** Teams admin center > Analytics & reports > Usage reports > View reports > Teams events usage reports. Date ranges of 7 or 28 days, or a custom range up to 90 days before and after the current date; the report can be filtered by participant and role.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant). The Learn reporting reference lists the Teams events usage report as available in Public and not in GCC, GCC High or DoD.
- **Platform:** Web, per the roadmap record.
- **Events covered:** the Learn page says the report covers events created in the organisation; what counts as a town hall row versus a webinar row is not described.

## Governance guidance

### Before rollout
- Check who holds the Teams administrator role, since that role sees organiser and presenter names for every event in the report.
- Check the **Display concealed user, group, and site names in all reports** setting in the Microsoft 365 admin center, and confirm with a test run whether it affects names in the events usage report.

### At rollout
- Run the Teams events usage report for the last 28 days and note which columns are present, to see what this change added in your tenant.
- Tell communications and event teams that tenant-wide town hall figures are available from Teams administrators, and that figures can take up to 28 hours after an event to appear.

### After rollout
- Review the Organizer column against the Events policies that allow **Events optimized for a large audience**, and tighten the policy if town halls are being run by people who should not run them.
- Export the report regularly if you need history, because the report shows up to 100 events per query and ranges up to 90 days either side of the current date.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether user names are concealed in usage reports across the tenant</strong><br><small>Tenant</small><br><small class="controls__note">Global administrator required for the UI setting. The request body sets displayConcealedNames. Learn lists three Teams reports it de-identifies; effect on the events usage report not documented.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org Settings › Services › Reports › Display concealed user, group, and site names in all reports <a href="https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/teams-reporting-reference" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/admin/reportSettings</code> <a href="https://learn.microsoft.com/graph/api/adminreportsettings-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether organisers can create events optimised for a large audience (town halls)</strong><br><small>User</small><br><small class="controls__note">Existing control over who runs town halls, the events this report describes. It does not change the report's content.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Events optimized for a large audience <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -AllowTownhalls Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/set-up-events" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The report itself has no switch: it is read by any administrator whose role opens Teams admin center reports. The reporting page names Teams or Skype for Business administrator, and Global reader for tenant-level aggregate data only, with no per-user or team data. Changing the concealed-names setting needs the Global administrator role, per the same page, and the setting also applies to Microsoft 365 admin center reports, Microsoft Graph and Power BI. The Events policies row governs which organisers can create town halls; it does not change what the report shows.

## Open questions

- Which columns did this roadmap item add to the report, and are they the ones now listed on the Teams events usage report page? Watch the Learn page and Message center.
- Does the **Display concealed user, group, and site names in all reports** setting hide organiser, co-organiser and presenter names in the events usage report? The Learn note lists three other Teams reports.
- How does the report distinguish town halls from webinars and other events, given the Learn page describes it as covering events in general?
- Will the report or its town hall data be available through Microsoft Graph for scripted export, and will it reach GCC, GCC High or DoD?

<!-- rationale
risk: Low. The change adds columns to an admin-only report about events already held in the tenant; it gives no new access to content and changes nothing for organisers or attendees.
cost: Low. The only cost the sources show is administrator time to learn the report; Microsoft has not published a licence requirement for the Teams admin center events usage report.
impact: Low. Only Teams administrators who run usage reports notice; organisers, presenters and attendees see no change.
-->

<!-- verifier-findings (2026-12-03, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Governance controls: 'The report itself has no switch' / absence: The report itself has no switch. | Found: Searched: '"Teams events usage report" "enable" "disable"' and '"Teams events usage report" "PowerShell" "disable"'. Read events usage report, reporting reference and events policy documentation; none establishes that no switch exists. | Fix: Replace 'The report itself has no switch: it is read by any administrator whose role opens Teams admin center reports.' with 'No report-specific enable or disable switch is documented in the sources checked as of December 2026.' The search supports an absence of documentation, not the categorical absence of a control.
- [contradicted, blocker] Why it matters: 'whoever holds a role that opens it'; Governance controls / role: Every administrator with a role that opens the report sees who runs every event in the tenant. | Found: To access the reports, you must be assigned one of the following roles: Teams or Skype for Business administrator. Global reader (only tenant-level aggregate and no per-user or team data). | Fix: Replace 'so whoever holds a role that opens it sees who runs every event in the tenant' with 'so review access held by Teams administrators; Global readers are restricted to tenant-level aggregate data, with no per-user or team data.' Remove the equivalent universal-access wording in Governance controls. Do not equate opening reporting with unrestricted access to names. | Source: https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/teams-reporting-reference
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The report is read-only and takes no action on events or recordings. | Found: Searched: '"Teams events usage report" "read-only" "export"'. Read the full events report and reporting reference; they document viewing information, not an explicit read-only or no-actions guarantee. | Fix: Replace 'No change: the report is read-only and takes no action on events or recordings.' with 'Microsoft documents the report as a way for administrators to view event usage information.'
- [contradicted, blocker] Cost and licensing: Indirect costs / licensing: Town halls with engagement for more than 3,000 attendees require Attendee Capacity Pack add-on licences without exception. | Found: Organizers with an active Teams Premium license purchased before April 1, 2026, can continue to host events for up to 100,000 attendees until their current Teams Premium term ends. | Fix: Replace the capacity-pack sentence with: 'Events with engagement for more than 3,000 attendees require Attendee Capacity Pack add-on licences, except that organisers with an active Teams Premium licence purchased before April 1, 2026 can continue hosting events for up to 100,000 attendees until their current term ends; this concerns running events, not reporting on them.' Source: https://learn.microsoft.com/microsoftteams/events-licensing. | Source: https://learn.microsoft.com/microsoftteams/events-licensing
- [unsupported, major] Cost and licensing: Indirect costs; Governance guidance: After rollout / behaviour: Administrators can export this events usage report to preserve history. | Found: Searched: '"Teams events usage report" "export"', '"Teams events usage report" "read-only" "export"', and Graph export query. Read the report and reporting reference; export instructions found concern other reports, not this report. | Fix: Remove 'and export' from the indirect-cost sentence. Replace the final After rollout bullet with 'If you need history, confirm how to retain the figures: the report shows up to 100 events per query and ranges up to 90 days either side of the current date.' Do not promise an export operation that these sources do not document.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model; Cost and licensing; rationale: cost / licensing: The licensing model is unknown because no licence specific to the admin report is published. | Found: Microsoft Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU. | Fix: Set licensing.model to included under the standard's rule for a new option inside a licensed product. Use: 'Teams is licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU; no licence specific to this admin report is published.' Cite https://learn.microsoft.com/office365/servicedescriptions/teams-service-description. Retain the low cost rating and the uncertainty about report-specific pricing. | Source: https://learn.microsoft.com/office365/servicedescriptions/teams-service-description
- [contradicted, minor] Governance guidance: Before rollout; Governance controls / consistency: The checklist asks readers to review Teams administrator role membership, but the controls table has no corresponding role-membership control. | Found: Before rollout: 'Check who holds the Teams administrator role'. The controls table lists only report-name concealment and Events optimized for a large audience. | Fix: The first Before rollout step's role-membership review has no control row. This is the checklist/table coverage mismatch; do not add an unverified role-management path or command as part of this correction.
-->
