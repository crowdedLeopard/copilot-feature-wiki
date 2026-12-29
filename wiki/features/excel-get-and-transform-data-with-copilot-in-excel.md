---
title: "Excel for the web: Copilot get data skill builds Power Query queries from a description"
slug: "excel-get-and-transform-data-with-copilot-in-excel"
roadmapId: 577745
topic: "modern-work"
products: ["Excel"]
summary: "Copilot in Excel for the web can connect to a data source, shape the data and load it into a workbook as a refreshable Power Query query. It is rolling out now; no admin switch specific to the skill is documented."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "October CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "act-now"
licensing:
  model: "unknown"
  notes: "Not yet published for this skill. Microsoft's Copilot overview says Microsoft 365 Copilot (Basic) users can use Copilot in Word, Excel, PowerPoint and OneNote, and Microsoft 365 Copilot add-on holders get the full experience; it does not say which tier includes get data."
audiences: ["m365-admin","security","service-owner","change-adoption"]
tags: ["excel","m365-copilot","power-query","connected-experiences","auditing"]
sources:
  - title: "Microsoft 365 Roadmap 577745"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=577745"
    kind: "roadmap"
  - title: "What's New in Excel (October 2026)"
    url: "https://techcommunity.microsoft.com/blog/excelblog/whats-new-in-excel-october-2026/4549758"
    kind: "blog"
  - title: "Beyond Analysis: Copilot Gets to Work in Excel"
    url: "https://techcommunity.microsoft.com/blog/excelblog/beyond-analysis-copilot-gets-to-work-in-excel/4517581"
    kind: "blog"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Privacy controls available for Office products"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/products-versions-privacy-controls"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Minimum versions for sensitivity labels in Office apps"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-versions"
    kind: "learn"
  - title: "Audit logs for Copilot and AI applications"
    url: "https://learn.microsoft.com/purview/audit-copilot"
    kind: "learn"
  - title: "Searching audit records of Copilot interactions, Excel included (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/copilot/manage/copilot-admin-reports"
    kind: "learn"
  - title: "Searching audit records of Copilot interactions, Excel included (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog"
    kind: "learn"
videos: []
related: ["m365-copilot-agent-mode-in-excel","auditing","excel-excel-canvas","microsoft-purview-use-sensitivity-labels-to-block-all-connected-experiences-that-analyze-c"]
controls:
  - governs: "Whether the get data skill is available, for the tenant or for chosen users"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no switch specific to this skill at the time of writing (December 2026)."
  - governs: "Connected-experiences privacy control over Copilot in Excel for the web"
    scope: "tenant"
    ui: null
    api: null
    note: "The analyse-content control that removes Copilot from Excel is documented for Windows, Mac, iOS and Android; the Office for the web list names only optional connected experiences."
  - governs: "Searching audit records of Copilot interactions, Excel included"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Audit > Search > Workloads > Copilot"
      docs: "https://learn.microsoft.com/copilot/manage/copilot-admin-reports"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog -StartDate <date> -EndDate <date> -Operations CopilotInteraction"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog"
    note: "Records with AppHost Excel are Copilot in Excel. Needs a role that can search the audit log, such as Audit Reader."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-10-26T23:15:50"
changes:
  - date: "2026-12-07"
    note: "New briefing: Copilot get data skill in Excel for the web, rolling out, with the privacy and audit controls that apply."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 46 statements not yet confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 42 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 43 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 44 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 47 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 47
  confirmed: 45
  unconfirmed: 1
  contradicted: 1
  attempts: 0
  hash: "b27266861356c440862b75b2800f6b1d"
---

## What's changing

Copilot in Excel for the web gains a **get data** skill: a user describes the data they need and how it should be prepared, and Copilot connects to the source, transforms the data and loads the result into the workbook using Power Query. The roadmap item states that the result is a query the user can inspect, edit and refresh without building it by hand, and that, depending on the data source, authentication may be required.

Microsoft Learn does not describe this skill yet, so what follows about its behaviour comes from the roadmap item and Microsoft's Excel blog. The blog's October 2026 round-up lists it under Excel for web and says "This skill is currently available to web users." Users reach it by asking Copilot; Microsoft Learn documents no admin switch specific to the skill at the time of writing (December 2026).

The roadmap item is **Rolling out**, release phase General Availability, with a target of October CY2026, for the web platform in the Worldwide (Standard Multi-Tenant) cloud. Microsoft's Excel blog of 12 October 2026 said get data "will roll out to general availability mid-October" and "can be accessed via the web app".

## Why it matters

This skill turns building a Power Query query into a request to Copilot: a user of Copilot in Excel for the web can ask for data from a source and get a refreshable query in a workbook. Expect more workbooks that hold copies of data from other systems, and more queries whose source, credentials and refresh behaviour nobody in IT has seen.

If nobody acts, the skill reaches web users as it rolls out and each user decides whether to use it. The usual way to switch Copilot off in Excel on Windows, Mac, iOS and Android, the connected-experiences privacy control, is not among the controls Microsoft lists for Office for the web, so plan governance around licensing, auditing and user guidance rather than a switch.

## Risk assessment

**Data exposure**
- Copilot loads data from the source the user names into the workbook. Plan on the basis that people who can open the workbook can see what was loaded, and confirm how the query behaves for them on refresh. Microsoft Learn documents no control specific to this skill.
- Which data sources the skill can reach is not documented; the roadmap item says only that some sources may need authentication.

**Security & identity**
- Microsoft has not described whose credentials the skill uses for a source that needs sign-in, or where those credentials are kept. Confirm this before users connect to line-of-business systems.

**Autonomy & actions**
- Copilot builds the query and loads the result for the user; the roadmap item says the user can inspect and edit the query. Queries can be refreshed, so a workbook keeps pulling data after the conversation ends.
- Copilot interactions in Excel are recorded in the audit log as CopilotInteraction events with the Excel app host (see the controls table).

**Change & support**
- Users new to Power Query will meet sign-in prompts and refresh failures for the first time; expect helpdesk questions about credentials and refresh.

## Cost and licensing

**Licence.** Microsoft has not published which licence tier includes the get data skill. The Microsoft Copilot overview on Microsoft Learn says users with Microsoft 365 Copilot (Basic) "don't have the Microsoft 365 Copilot add-on license but can use Copilot in Word, Excel, PowerPoint, and OneNote", and that add-on licence holders have "access to the full experience of Copilot in Word, Excel, PowerPoint, and OneNote", with some features subject to fair use limits. Whether get data sits in the Basic or the full experience is not stated.

**Meter.** No meter or charge is published for this skill at the time of writing (December 2026).

**Indirect costs.** Admin time to review audit records and to write guidance on approved data sources, and support time for credential and refresh problems.

## Scope

- **Users:** people using Copilot in Excel for the web; the Copilot licence tier required for this skill is not yet published.
- **Platforms:** web, per the roadmap item; Microsoft's October 2026 Excel blog lists the skill under Excel for web.
- **Clouds:** Worldwide (Standard Multi-Tenant), per the roadmap item.
- **Rollout:** status Rolling out, General Availability, target October CY2026.
- **Prerequisites:** depending on the data source, authentication may be required (roadmap item).

## Governance guidance

### Before rollout
- Decide which data sources users may pull into workbooks with Copilot, and publish that list with the get data skill named.
- Confirm with Microsoft support or the Learn pages which Copilot licence tier includes get data before planning licence changes.
- Check that the Purview audit search for the Copilot workload returns records for your Excel users (Microsoft Purview portal > Solutions > Audit).

### At rollout
- Tell analysts that loaded data is stored in the workbook and shared with anyone who can open it.
- Brief the helpdesk on sign-in prompts and refresh failures in Power Query queries that Copilot created.

### After rollout
- Run Search-UnifiedAuditLog with -Operations CopilotInteraction and review records whose app host is Excel.
- Review shared workbooks in sensitive sites for new queries that pull from outside sources.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the get data skill is available, for the tenant or for chosen users</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no switch specific to this skill at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Connected-experiences privacy control over Copilot in Excel for the web</strong><br><small>Tenant</small><br><small class="controls__note">The analyse-content control that removes Copilot from Excel is documented for Windows, Mac, iOS and Android; the Office for the web list names only optional connected experiences.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Searching audit records of Copilot interactions, Excel included</strong><br><small>Tenant</small><br><small class="controls__note">Records with AppHost Excel are Copilot in Excel. Needs a role that can search the audit log, such as Audit Reader.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Audit › Search › Workloads › Copilot <a href="https://learn.microsoft.com/copilot/manage/copilot-admin-reports" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -StartDate &lt;date&gt; -EndDate &lt;date&gt; -Operations CopilotInteraction</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn lists one privacy control for Office in web browsers: *Allow the use of additional optional connected experiences in Office*. The control that removes Copilot from Excel by turning off connected experiences that analyse content is documented for Windows, Mac, iOS and Android, not for the web. The sensitivity label setting that keeps labelled files away from connected experiences also differs by platform: Microsoft's minimum versions page says "Prevent some connected experiences that analyze content" isn't available for the web. Searching the audit log needs a role such as **Audit Reader**. Microsoft has not documented whether the audit record shows which data source the skill connected to.

## Open questions

- Which Copilot tier, Microsoft 365 Copilot (Basic) or the Microsoft 365 Copilot add-on, includes the get data skill? Watch the Microsoft Copilot overview on Learn.
- Which data sources can the skill connect to from Excel for the web, and can an administrator restrict them?
- Whose credentials does the skill use for a source that requires authentication, and where are they stored?
- Will Microsoft add an admin control for Copilot in Excel for the web, or for this skill? Watch Message center.
- Does the CopilotInteraction audit record list the data source the skill connected to?

<!-- rationale
risk: Medium. Copilot builds and loads queries that pull outside data into workbooks, and the connected-experiences privacy control that turns Copilot off on desktop and mobile is not listed for Office for the web.
cost: Low. The known cost is admin and support time; Microsoft has not published which Copilot licence tier includes the get data skill.
impact: Medium. Analysts and other people who prepare data in Excel for the web notice it; other users are unaffected unless they ask Copilot for data.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Because queries can be refreshed, a workbook keeps pulling data after the conversation ends. | Found: Searched: '"get data" "Copilot" "refresh" Excel conversation'. Read roadmap, both Excel blogs and Learn results. They establish a user-refreshable query, not continuing retrieval after the conversation ends. | Fix: Replace 'Queries can be refreshed, so a workbook keeps pulling data after the conversation ends' with 'The roadmap says users can refresh the generated query.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; controls[1].api; Why it matters; Governance controls; rationale: risk / absence: The platform-specific documentation leaves a connected-experiences control over Copilot in Excel for the web undocumented. | Found: Searched: '"Copilot" "Excel" "web" "Analyze Content" Cloud Policy disable'. Read products-versions-privacy-controls, office-web-privacy-controls, Copilot privacy and compliance/anz/blueprint-copilot-reqconfig; the platform-specific list and ANZ guidance disagree. | Fix: Qualify controls[1].note and the matching prose and risk rationale with: 'The platform-specific privacy list documents only optional connected experiences for Office for the web. Microsoft's ANZ configuration guide instead says Analyze Content must be enabled for Copilot and web experiences are controlled exclusively by Cloud Policy; confirm this discrepancy before relying on the absence of a web control.' Cite https://learn.microsoft.com/compliance/anz/blueprint-copilot-reqconfig#connected-experiences.
- [supported, minor] front matter: licensing.model; licensing.notes; Cost and licensing; Scope; rationale: cost / licensing: The licensing model is unknown because a tier specific to get data has not been published. | Found: Microsoft 365 Copilot (Premium) is the full add-on licensed experience ... Microsoft 365 apps (Word, Excel, PowerPoint, and OneNote) | Fix: Set licensing.model to 'included'. Replace licensing.notes with 'Microsoft 365 Copilot (Premium) is the full add-on licensed Copilot experience in Excel, with some features subject to fair use limits. A requirement specific to the get data skill, including whether Basic includes it, is not yet published.' Align Cost and licensing, Scope and the cost rationale with that distinction; retain cost 'low' for known indirect costs. Source: https://learn.microsoft.com/copilot/plan/copilot-overview. | Source: https://learn.microsoft.com/copilot/plan/copilot-overview
- [supported, minor] Risk assessment: Data exposure; Governance guidance: At rollout / behaviour: People with permission to view the workbook can see the data loaded into it. | Found: Read | View pages and items in existing lists and document libraries and download documents. ... View Only | View pages, items, and documents. | Fix: Add https://learn.microsoft.com/sharepoint/understanding-permission-levels to sources for the workbook-viewing premise; the roadmap already supports loading the result into the workbook. | Source: https://learn.microsoft.com/sharepoint/understanding-permission-levels
- [contradicted, minor] front matter: action / consistency: The act-now rating fits this optional, user-requested capability. | Found: action: "act-now"; defaultState: "user-opt-in"; 'each user decides whether to use it'. The standard assigns review to an optional capability that changes nothing until someone chooses it. | Fix: Set action to 'review': this is an optional skill requested by users, no verified source says existing behaviour is replaced, and no Message Center act-by deadline was supplied.
-->
