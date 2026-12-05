---
title: "Viva Glint: Action Taking report shows which managers viewed results, held Team Conversations and created Focus Areas"
slug: "viva-glint-action-taking-report-public-preview"
roadmapId: 498923
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "A new Viva Glint report counts, per survey cycle, which managers viewed results, marked Team Conversations done and created Focus Areas. Admins choose which roles are counted and who can open it; its activity metrics skip survey confidentiality rules."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "November CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft states that a Viva Suite or Viva Glint subscription plan is required for using Viva Glint, and that individual user licence assignment isn't required. The Action Taking report page names no separate licence."
audiences: ["service-owner","compliance","change-adoption"]
tags: ["viva-glint","adoption","privacy","analytics"]
sources:
  - title: "Action Taking report"
    url: "https://learn.microsoft.com/viva/glint/reports/action-taking-report"
    kind: "learn"
  - title: "Viva Glint Reporting setup"
    url: "https://learn.microsoft.com/viva/glint/setup/reporting-setup"
    kind: "learn"
  - title: "Viva Glint reports"
    url: "https://learn.microsoft.com/viva/glint/reports/survey-reports-overview"
    kind: "learn"
  - title: "Viva Glint survey Communications setup"
    url: "https://learn.microsoft.com/viva/glint/setup/program-summary-communications"
    kind: "learn"
  - title: "Viva Glint licensing"
    url: "https://learn.microsoft.com/viva/glint/setup/glint-order-teams"
    kind: "learn"
  - title: "Assign Viva Glint Service and Tenant Administrators"
    url: "https://learn.microsoft.com/viva/glint/setup/post-provisioning-next-steps"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 498923"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=498923"
    kind: "roadmap"
videos: []
related: ["microsoft-viva-viva-glint-enhanced-multi-attribute-report-exports","microsoft-viva-viva-glint-export-heat-map-report-in-viva-glint-to-editable-powerpoint-slid"]
controls:
  - governs: "Which roles' users are counted in the Action Taking report population"
    scope: "other"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > Survey Programs > program > Program Summary > Reporting > Program roles > role"
      docs: "https://learn.microsoft.com/viva/glint/reports/action-taking-report"
    api: null
    note: "Per survey program. Turn on the role's setting to include it in the Action Taking report; at least one role must be included for the report to generate. Public Preview."
  - governs: "Which roles can open the Action Taking report"
    scope: "other"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > Survey Programs > program > Program Summary > Reporting > Program roles > role > Report Template Access"
      docs: "https://learn.microsoft.com/viva/glint/setup/reporting-setup"
    api: null
    note: "Add the Action Taking report here. New programs give the Service Admin role access automatically; existing and historical programs are unchanged."
  - governs: "Who holds the Viva Glint Service Admin role, which gets the report in new programs"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Viva Glint > Assign Glint service admin > Add users"
      docs: "https://learn.microsoft.com/viva/glint/setup/post-provisioning-next-steps"
    api: null
    note: "Only a Microsoft 365 Global Administrator or Viva Glint Tenant Administrator can add or remove Service Admins."
confidence: "high"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-09-28T22:58:08"
changes:
  - date: "2026-12-05"
    note: "New briefing: Action Taking report in Public Preview, its per-role population and access settings, and its individual-level metrics outside confidentiality rules."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 60 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-05"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 58
  unconfirmed: 2
  contradicted: 0
  attempts: 0
  hash: "252c5a98076f2bdeb497e0817dab1ad5"
---

## What's changing

Viva Glint gains an **Action Taking report** that shows whether managers and leaders act on survey results. For one completed survey cycle at a time, it counts the users in the report population, how many met the reporting threshold, how many viewed at least one report with results, how many selected "Mark as done" on the final Team Conversation slide, and how many created at least one Focus Area. Each user is counted once per metric. A Cycle Overview section adds the key outcome score and response rate for those users' downline.

Two separate settings decide how it works. Admins and program owners choose, per role in a survey program's Reporting section, which roles are included in the report population; at least one role must be included for the report to generate. Access to the report is granted separately through **Report Template Access**. For new programs created after release, the Viva Glint Service Admin role gets the report in Report Template Access automatically; Microsoft says this default does not change settings for existing or historical programs. Microsoft does not state whether any role is included in the population by default.

The Learn page describes the report as currently in Public Preview, with limits: report-viewing data is available only from August 24, 2026, the report covers a single cycle with no trends, deltas or benchmarks, export to the new PowerPoint experience is unavailable and export to .csv is limited, and labels and metric definitions may change before general availability.

The roadmap item lists the status as In development, a target of November CY2026, Worldwide (Standard Multi-Tenant) and the web platform. Its release phase reads General Availability while its title reads Public Preview; the Learn page says Public Preview.

## Why it matters

The report measures what managers do with results rather than what employees answered, and Microsoft states that its activity metrics are not protected by Glint's confidentiality and suppression rules: they use individual telemetry and may identify which users completed each action, regardless of team size. Within their data access, users with Report Template Access may therefore be able to see which individual managers did or did not view their results or follow up. In many organisations that is manager performance data, and HR, privacy or employee representatives will want a say in which roles are counted and who sees it.

Microsoft has not stated whether roles are counted by default, so the report may or may not be populated in a new program without an admin choosing roles. The safest reading is to treat both the population setting and Report Template Access as decisions to take deliberately in each survey program before the next cycle closes.

## Risk assessment

**Data exposure**
- Action-taking metrics (report views, Team Conversations marked done, Focus Areas created) are calculated per user and are not subject to survey confidentiality or suppression; report authorisation and data-access controls still apply. The controls are the role-level population setting and Report Template Access (rows 1 and 2).
- The Cycle Overview section does follow Glint confidentiality: it uses the survey-level threshold, or the tenant-level threshold when no survey-level one is set.

**Security & identity**
- In new programs the Service Admin role gets the report automatically. Service Admins already have access to all survey data in the app, and only a Global Administrator or Viva Glint Tenant Administrator can add or remove them (row 3).

**Autonomy & actions**
- No change: the report reads activity and takes no action.

**Change & support**
- Counts will differ from other Glint reports because the denominator is the role-level population, saved report views and dashboard visits without results are not counted, and viewing before August 24, 2026 is missing. Expect questions from HR business partners comparing figures.
- Preview labels, metric definitions and sections may change before general availability, so avoid building recurring KPIs on them yet.

## Cost and licensing

**Licence.** The [Viva Glint licensing](https://learn.microsoft.com/viva/glint/setup/glint-order-teams) page says a Viva Suite or Viva Glint subscription plan is required for using Viva Glint, and that individual user licence assignment isn't required. The [Action Taking report](https://learn.microsoft.com/viva/glint/reports/action-taking-report) page names no separate licence or add-on for the report.

**Meter.** Neither page describes a meter or charge for the report.

**Indirect costs.** Admin time to set the population and Report Template Access in every survey program, and time to agree the reporting with HR and privacy owners.

**Not yet published.** Whether licensing changes at general availability.

## Scope

- **Who is counted:** users in roles an admin includes in the Action Taking report population, per survey program.
- **Who can see it:** roles given the report in Report Template Access; in new programs created after release, the Service Admin role automatically. Existing and historical programs keep their settings.
- **What is measured:** Team Conversation and Focus Area measures appear only when those features are enabled for the survey program.
- **Clouds and platforms:** Worldwide (Standard Multi-Tenant), web, per the roadmap record.
- **Data window:** report-viewing activity from August 24, 2026 onward.
- **Status:** Public Preview on Learn; In development on the roadmap, target November CY2026.

## Governance guidance

### Before rollout
- Agree with HR, privacy and employee representatives which manager roles may have individual action-taking activity reported, given that suppression rules do not apply to these metrics.
- Review who holds the Viva Glint Service Admin role in the Microsoft 365 admin center, because new programs give that role the report automatically.
- Tell managers in roles you plan to include that report views, completed Team Conversations and created Focus Areas are counted per person.

### At rollout
- Include the agreed roles in the Action Taking report population in each survey program's Reporting section; the report does not generate until at least one role is included.
- Add the Action Taking report to Report Template Access only for the roles that should see named activity.
- Remove the report from the Service Admin role's Report Template Access in new programs if that role should not see it.

### After rollout
- Review Report Template Access on existing programs separately, since the release default does not change them.
- Brief report users that counts use the role-level population and exclude viewing before August 24, 2026.
- Send preview feedback through Give feedback under the question mark icon before general availability.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which roles' users are counted in the Action Taking report population</strong><br><small class="controls__note">Per survey program. Turn on the role's setting to include it in the Action Taking report; at least one role must be included for the report to generate. Public Preview.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › Survey Programs › program › Program Summary › Reporting › Program roles › role <a href="https://learn.microsoft.com/viva/glint/reports/action-taking-report" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which roles can open the Action Taking report</strong><br><small class="controls__note">Add the Action Taking report here. New programs give the Service Admin role access automatically; existing and historical programs are unchanged.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › Survey Programs › program › Program Summary › Reporting › Program roles › role › Report Template Access <a href="https://learn.microsoft.com/viva/glint/setup/reporting-setup" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who holds the Viva Glint Service Admin role, which gets the report in new programs</strong><br><small>Tenant</small><br><small class="controls__note">Only a Microsoft 365 Global Administrator or Viva Glint Tenant Administrator can add or remove Service Admins.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Viva Glint › Assign Glint service admin › Add users <a href="https://learn.microsoft.com/viva/glint/setup/post-provisioning-next-steps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Both report settings are per survey program and per role, set in the program's Reporting section, and the Action Taking page says admins and program owners set the population. Including a role in the population counts its users but does not give them access; access comes separately through Report Template Access, and users with it still need to meet the survey, data access and threshold requirements. Service Admins themselves are assigned only from the Microsoft 365 admin center by a Global Administrator or Viva Glint Tenant Administrator. Microsoft Learn documents no PowerShell or Graph operation for Viva Glint program or role settings at the time of writing (December 2026).

## Open questions

- Are roles included in the Action Taking report population by default in new programs, or does every program need an admin to switch a role on? Watch the [Action Taking report](https://learn.microsoft.com/viva/glint/reports/action-taking-report) page.
- Will opening the Action Taking report, or changing its population and access settings, be recorded in the Viva Glint Activity Audit Log?
- Will the individual-level metrics stay outside confidentiality and suppression rules at general availability?
- When will the roadmap item move from In development, and will its General Availability release phase change the preview limits on exports, trends and benchmarks?

<!-- rationale
risk: Medium. The activity metrics use individual telemetry, may identify which users completed each action and are not subject to Viva Glint confidentiality or suppression rules, so who is counted and who can open the report need deciding.
cost: Low. Viva Glint needs a Viva Suite or Viva Glint subscription, and the report's page names no separate licence; the known cost is admin time to configure roles and agree the reporting with HR.
impact: Low. Only roles given the report in Report Template Access see it, so the people who notice are Glint admins and the report users they choose.
-->

<!-- verifier-findings (2026-12-05, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The report takes no action. | Found: Searched: Viva Glint Action Taking report Activity Audit Log automatic actions; "Viva Glint" "Action Taking report" automation actions PowerShell API. Opened Action Taking report; it describes reporting, but does not explicitly establish an absence of actions. | Fix: Replace 'No change: the report reads activity and takes no action.' with 'The report summarizes action-taking activity for a survey cycle.'
- [unsupported, major] title / behaviour: The report shows which managers held Team Conversations. | Found: Searched: "Viva Glint" "Action Taking report" automation actions PowerShell API; Viva Glint Action Taking report Activity Audit Log automatic actions. Opened Action Taking report; the documented metric counts selecting Mark as done, not independently verified conversations held. | Fix: Replace 'held Team Conversations' in the title with 'marked Team Conversations done'.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The population control is reached in the Viva Glint admin dashboard through Configuration > Survey Programs > program > Program Summary > Reporting > Program roles > role. | Found: Open the relevant survey program configuration. Go to the Reporting section. Find the role you want to configure. Turn on the setting to include that role in the Action Taking report. | Fix: The path is supported by the cited Communications setup, survey reports overview and Reporting setup pages, but stops at the role. Clarify the endpoint after the path: 'In the selected role, turn on the setting to include that role in the Action Taking report.' Learn does not publish an exact label for that setting. | Source: https://learn.microsoft.com/viva/glint/reports/action-taking-report
-->
