---
title: "Viva Glint: export the Heat Map report to editable PowerPoint slides"
slug: "microsoft-viva-viva-glint-export-heat-map-report-in-viva-glint-to-editable-powerpoint-slid"
roadmapId: 560821
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Microsoft's roadmap says managers can export the Heat Map report's default sections to editable PowerPoint slides, not only screenshots. Learn does not yet list Heat Map for this export. Check which roles can see Heat Map."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Web"]
targetDate: "July CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's Viva Glint licensing page says a Viva Suite or Viva Glint subscription plan is required for using Viva Glint, and that individual user licence assignment isn't required. No price specific to this export is published."
audiences: ["service-owner","m365-admin","change-adoption"]
tags: ["viva-glint","powerpoint","data-export","analytics","gcc"]
sources:
  - title: "Export to PowerPoint"
    url: "https://learn.microsoft.com/viva/glint/reports/export-to-ppt"
    kind: "learn"
  - title: "Use the Viva Glint Heat Map Report"
    url: "https://learn.microsoft.com/viva/glint/reports/heat-map"
    kind: "learn"
  - title: "Viva Glint reports"
    url: "https://learn.microsoft.com/viva/glint/reports/survey-reports-overview"
    kind: "learn"
  - title: "Viva Glint Reporting setup"
    url: "https://learn.microsoft.com/viva/glint/setup/reporting-setup"
    kind: "learn"
  - title: "Viva Glint survey Communications setup"
    url: "https://learn.microsoft.com/viva/glint/setup/program-summary-communications"
    kind: "learn"
  - title: "Set up Viva Glint User Roles"
    url: "https://learn.microsoft.com/viva/glint/setup/set-up-user-roles"
    kind: "learn"
  - title: "Viva Glint licensing"
    url: "https://learn.microsoft.com/viva/glint/setup/glint-order-teams"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 560821"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=560821"
    kind: "roadmap"
videos: []
related: ["microsoft-viva-viva-glint-enhanced-multi-attribute-report-exports","sensitivity-labels"]
controls:
  - governs: "Which reports, including Heat Map, a User Role can view in a survey program"
    scope: "other"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > Survey Programs > survey > Program Summary > Reporting > Program roles > role > Report Template Access"
      docs: "https://learn.microsoft.com/viva/glint/setup/reporting-setup"
    api: null
    note: "Set per survey program and per User Role. Governs access to the report, not the export option itself."
  - governs: "Which attributes a User Role can use for report sections and filters"
    scope: "other"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > Employees > User Roles > role > Report Attributes > Report sections"
      docs: "https://learn.microsoft.com/viva/glint/setup/set-up-user-roles"
    api: null
    note: "Set per User Role. Learn advises one filterable attribute for manager roles to protect confidentiality."
  - governs: "Tenant or role switch for the editable PowerPoint export"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (November 2026)."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-08-10T22:43:02"
changes:
  - date: "2026-11-29"
    note: "New briefing: roadmap reports Heat Map editable PowerPoint export as launched; Learn still lists only Team Summary and Executive Summary."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 55 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 55
  confirmed: 54
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "8d3c9c952228e3fdfb053785f8d694c2"
---

## What's changing

Microsoft's roadmap item states that managers will be able to export the default sections of the Viva Glint Heat Map report directly to editable PowerPoint slides. The item describes the previous export method as static screenshots. The Heat Map report shows survey scores for each question broken down by attributes such as team, location or tenure, colour-coded so high and low scoring groups stand out.

Microsoft Learn describes two PowerPoint exports from the **Export and Share** menu of a report. **Export screenshots to PowerPoint** puts static screenshots of the report into a .pptx file and is documented as available for all reports. **Export Report to PowerPoint** produces a native PowerPoint file that supports all native PowerPoint editing. At the time of writing (November 2026), the Learn page says that editable export is available for the Team Summary and Executive Summary reports only, and its Heat Map guidance still refers to exporting Heat Map screenshots. So the roadmap reports the Heat Map case as launched while Learn does not yet list it.

For the editable export Learn does document, a modal lists the report's sections, selected by default, and the user can deselect any before selecting **Generate PPT**. Slide size follows the PowerPoint template the admin selected for the survey, sections without data and custom sections aren't included, and the file's sensitivity label is set to General and can be changed in PowerPoint. Whether the Heat Map export behaves the same way is not yet documented.

The roadmap item is **Launched**, released to General Availability with a July CY2026 target, on the Web platform, for Worldwide (Standard Multi-Tenant) and GCC.

## Why it matters

Heat Map results let a reader compare teams side by side, and an editable deck is easier to pass on, rework and present than screenshots. Once exported, the slides are a PowerPoint file that can be forwarded and edited like any other, so figures can be changed before they reach an audience. For the editable export Learn documents today, the file arrives labelled General.

Microsoft has not stated whether the option appears for every user who can open the Heat Map report or needs anything switched on. No source says existing access changes: who can open the Heat Map is still set by each survey program's Report Template Access and each User Role's attributes, so those settings are what to check.

## Risk assessment

**Data exposure**
- The export holds the Heat Map results the user's role can see. Learn says Heat Map results are only available when confidentiality thresholds are met, and that Heat Maps can be generated for any attribute the user has permission for, so the **Report sections** attributes on the User Role decide how finely results can be cut before export.
- For the editable export Learn documents, the exported file's sensitivity label is set to General. Whether Heat Map exports get the same label is not yet documented.

**Security & identity**
- No change: the roadmap describes a new export format within a report users already open, not new access.

**Autonomy & actions**
- No change: export runs only when a user selects it.

**Change & support**
- Editable slides can be altered after export, so a figure shown in a meeting may not match Viva Glint. Expect questions about why a deck differs from the live report.
- Learn and the roadmap disagree on whether Heat Map supports the editable export, so expect support questions from users who do or do not see the option.

## Cost and licensing

Microsoft's [Viva Glint licensing](https://learn.microsoft.com/viva/glint/setup/glint-order-teams) page says a Viva Suite or Viva Glint subscription plan is required for using Viva Glint, that the total number of active licences should be greater than or equal to the number of active users in the app, and that individual user licence assignment isn't required. The export is part of Viva Glint reporting; that page publishes no separate price or meter for it.

Indirect costs are admin time to review report access for each survey program and to brief report users on handling exported decks.

## Scope

- **Who:** the roadmap names managers. Learn lists the Heat Map report as intended for senior leaders, HR business partners and admins.
- **Access:** users see only the reports their User Role is given under **Report Template Access** in each survey program's Reporting step, and only the attributes their role allows.
- **Clouds:** Worldwide (Standard Multi-Tenant) and GCC, as the roadmap record lists them.
- **Platform:** Web.
- **Configuring roles:** Viva Glint Service Admins create and modify User Roles.

## Governance guidance

### Before rollout
- Check, for each survey program, which User Roles have the Heat Map report under **Report Template Access** in the program's Reporting step.
- Review the **Report sections** attributes on manager roles in **User Roles**; Learn advises giving managers access to only one filterable attribute to protect confidentiality.
- Test the **Export and Share** menu on a Heat Map report with a test account in a manager role to see whether **Export Report to PowerPoint** is offered, and check the label on the file it produces.

### At rollout
- Tell Heat Map users that exported slides are editable copies of survey results, and that the live report in Viva Glint is the reference.
- Tell users how your organisation expects exported decks to be labelled, given that Learn documents the editable export's label as General.

### After rollout
- Re-check **Report Template Access** when a new survey cycle is set up or a role's purpose changes.
- Watch the [Export to PowerPoint](https://learn.microsoft.com/viva/glint/reports/export-to-ppt) page for the Heat Map report to be added to the editable export.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which reports, including Heat Map, a User Role can view in a survey program</strong><br><small class="controls__note">Set per survey program and per User Role. Governs access to the report, not the export option itself.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › Survey Programs › survey › Program Summary › Reporting › Program roles › role › Report Template Access <a href="https://learn.microsoft.com/viva/glint/setup/reporting-setup" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which attributes a User Role can use for report sections and filters</strong><br><small class="controls__note">Set per User Role. Learn advises one filterable attribute for manager roles to protect confidentiality.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › Employees › User Roles › role › Report Attributes › Report sections <a href="https://learn.microsoft.com/viva/glint/setup/set-up-user-roles" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Tenant or role switch for the editable PowerPoint export</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Viva Glint governs this export through what each User Role can see, not through a switch on the export. Microsoft Learn documents no setting that turns the editable PowerPoint export on or off, and the Viva feature access management table lists Copilot in Viva Glint as the only Viva Glint feature at the time of writing (November 2026). Report Template Access is set per survey program and role; Report Attributes are set per role and apply wherever the role reports. Learn notes that a user with several roles gets the union of their access, so review combined access for users in more than one role.

## Open questions

- Does the Heat Map report now offer **Export Report to PowerPoint**, as the roadmap says, while the Learn page lists only Team Summary and Executive Summary? Watch the Export to PowerPoint page.
- Which Heat Map sections count as the default sections the roadmap says are exported, and are attribute sections added with **Add section** included?
- Does a Heat Map export carry the General sensitivity label that Learn documents for the editable export of other reports?
- Will Microsoft add an admin setting, or a Viva feature access management policy, to turn PowerPoint export off for a role?

<!-- rationale
risk: Low. The export carries Heat Map results that a User Role can already see and can already export as screenshots; which roles see the report is set per survey program under Report Template Access.
cost: Low. Viva Glint needs a Viva Suite or Viva Glint subscription plan, and Microsoft publishes no separate price for this export; the cost is admin time to review role access and brief report users.
impact: Medium. Managers, HR business partners and senior leaders who use the Heat Map report notice a new export format; employees who only take surveys see no change.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].governs; Governance controls table / applicability: The Report sections control governs which attributes a User Role can use for both report sections and filters. | Found: **Report filters**: Attributes members of this role can filter with at the top level of reporting. - **Report sections**: Attributes members of this role can use to see more sections in specific reporting components | Fix: Change controls[1].governs and the corresponding rendered table label to 'Which attributes a User Role can use for report sections'. The existing path ends at Report sections; Report filters is a separate selection documented at https://learn.microsoft.com/viva/glint/setup/set-up-user-roles. | Source: https://learn.microsoft.com/viva/glint/setup/set-up-user-roles
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls / admin-path: Configuration > Employees > User Roles > role > Report Attributes > Report sections reaches the role's Report sections attributes. | Found: In the **Employees** section, select **User Roles**. / From the **User Roles** page, select a role to view or edit. / On the **Role Settings** page, select **Report Attributes**. / Report sections | Fix: Include the omitted page heading in controls[1].ui.path and its rendered table: 'Configuration > Employees > User Roles > role > Role Settings > Report Attributes > Report sections'. The heading is documented at https://learn.microsoft.com/viva/glint/setup/set-up-user-roles. | Source: https://learn.microsoft.com/viva/glint/setup/set-up-user-roles
-->
