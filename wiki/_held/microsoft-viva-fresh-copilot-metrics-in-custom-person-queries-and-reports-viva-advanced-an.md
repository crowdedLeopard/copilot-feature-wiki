---
title: "Viva Insights advanced analysis: Microsoft 365 Copilot metrics two to three days old in custom person queries and reports"
slug: "microsoft-viva-fresh-copilot-metrics-in-custom-person-queries-and-reports-viva-advanced-an"
roadmapId: 562017
topic: "m365-copilot"
products: ["Microsoft Viva","Microsoft Copilot (Microsoft 365)"]
summary: "Copilot metrics in Viva Insights custom person queries and report templates now run up to two to three days before today. Only Insights Analysts notice; tell them recent days can show zeroes or incomplete values."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "August CY2026"
previewDate: null
risk: "low"
cost: "none"
impact: "low"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft Copilot plans include manager, leader and advanced analysis for employees with an assigned Copilot licence, and at least 50 assigned Viva Insights licences are required for advanced analysis (Environment requirements for Viva Insights). Nothing separate is published for this change."
audiences: ["service-owner","m365-admin","change-adoption","compliance"]
tags: ["viva-insights","copilot-analytics","m365-copilot","analytics","privacy","adoption"]
sources:
  - title: "Microsoft 365 Roadmap item 562017"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=562017"
    kind: "roadmap"
  - title: "Data freshness and availability for Microsoft 365 Copilot metrics in reports and queries"
    url: "https://learn.microsoft.com/viva/insights/advanced/reference/metric-availability"
    kind: "learn"
  - title: "Advanced analysis metrics"
    url: "https://learn.microsoft.com/viva/insights/advanced/reference/metrics"
    kind: "learn"
  - title: "Create a custom person query"
    url: "https://learn.microsoft.com/viva/insights/advanced/analyst/person-query"
    kind: "learn"
  - title: "Environment requirements for Viva Insights"
    url: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/environment-requirements"
    kind: "learn"
  - title: "Power BI report templates"
    url: "https://learn.microsoft.com/viva/insights/advanced/analyst/templates/introduction-to-templates"
    kind: "learn"
  - title: "Roles in Viva Insights"
    url: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/user-roles"
    kind: "learn"
  - title: "Technical privacy guide for organization insights and advanced analysis"
    url: "https://learn.microsoft.com/viva/insights/advanced/privacy/privacy"
    kind: "learn"
  - title: "Microsoft Entra built-in roles"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/permissions-reference"
    kind: "learn"
  - title: "Which users or groups hold the Insights Analyst role and can run Copilot queries in advanced analysis (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/assign-user-roles"
    kind: "learn"
  - title: "Which users or groups hold the Insights Analyst role and can run Copilot queries in advanced analysis (Microsoft Graph)"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    kind: "learn"
videos: []
related: ["microsoft-viva-access-management-for-copilot-analytics","microsoft-viva-agent-metrics-for-custom-reporting-in-insights-analyst-workbench","microsoft-viva-copilot-analytics-export-metrics-in-the-copilot-dashboard-at-day-level","microsoft-viva-copilot-dashboard-trendline-additions"]
controls:
  - governs: "Which users or groups hold the Insights Analyst role and can run Copilot queries in advanced analysis"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Viva Insights > Add-on Plan > Insights Analyst > Add users"
      docs: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/assign-user-roles"
    api:
      kind: "graph"
      call: "POST /v1.0/roleManagement/directory/roleAssignments"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    note: "Admin centre steps: Global Administrator, per the Viva page. The request body sets roleDefinitionId (the Insights Analyst role), principalId and directoryScopeId."
confidence: "high"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-09-21T23:04:49"
changes:
  - date: "2026-11-29"
    note: "New briefing: Copilot metrics in Viva Insights advanced analysis now reach two to three days before today, with the Insights Analyst role as the control."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 52 statements not yet confirmed"
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 57 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-03"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 57
  confirmed: 54
  unconfirmed: 0
  contradicted: 3
  attempts: 1
  hash: "bb012ad750695247b7aa2ff11ee590dc"
---

## What's changing

Microsoft 365 Copilot metrics in Viva Insights advanced analysis are now available up to two to three days before the current date. The Learn page on data freshness says this applies to any report or query that uses Copilot metrics, such as a custom person query or a pre-existing report template, and that it holds "under normal circumstances". When an analyst customises a query's time period, the most recent allowed **To** date shows the latest day for which Copilot data is available.

The timelines differ by grouping. Day-level queries and reports have Copilot data up to two to three days before today; week-level (Sunday to Saturday) and month-level results for a completed period arrive two to three days after that period ends. Copilot for Sales metrics are the exception: their most recent data is up to six days old. Copilot metrics keep up to 13 months of history. For comparison, the custom person query page gives up to two days for collaboration data.

The roadmap item calls these "key" Copilot metrics; the Learn page says Microsoft 365 Copilot metrics except Copilot for Sales metrics. The roadmap record lists the item as Launched, General Availability, with a target of August CY2026, on the web, for Worldwide (Standard Multi-Tenant). No Message center post was supplied with this item.

## Why it matters

With data two to three days old, advanced analysis can track short-term Copilot adoption, such as take-up in the week after a training push or a licence wave. Access still rests on the Insights Analyst role.

The practical catch is incomplete recent data. Microsoft's metrics page says that a day-level query run before the two-to-three-day window has passed shows zeroes or incomplete values for the most recent days, and a week-level query run too soon shows incomplete values for the latest week. Analysts who report those days as real drops in usage will mislead leaders. Expect to tell analysts to stop their date range at the allowed **To** date, or to drop the last few days, before sharing results.

## Risk assessment

**Data exposure**
- The roadmap describes fresher values for existing Copilot metrics, not new metrics. Insights Analysts see de-identified, individual-level data, but Microsoft's privacy guide notes that if personal data is provided in organisational data, the analyst can discern whose metrics are being computed. Expect fresher day-level data to make recent activity easier to match to a person, so the organisational attributes uploaded by the Insights Administrator matter more, not less.

**Security & identity**
- Access rests on the Insights Analyst role, assigned in the Microsoft 365 admin centre or through Microsoft Entra Privileged Identity Management (see the controls table).

**Autonomy & actions**
- Queries run when an analyst runs them, or on auto-refresh, which the person query page says is off by default.

**Change & support**
- Day-level and week-level results for the most recent days can contain zeroes or incomplete values if run early, and Copilot for Sales metrics lag by up to six days. Mixed queries will show different cut-off points per metric, which is a likely source of questions to the service owner.
- Microsoft states the timelines for "normal circumstances"; plan for occasional longer delays.

## Cost and licensing

- **Licence:** Environment requirements for Viva Insights states that Microsoft Copilot plans include manager, leader and advanced analysis for all employees with an assigned Copilot licence, and that at least 50 assigned Viva Insights licences (which can combine Copilot and Viva Insights licences) are required to access advanced analysis and the Microsoft Copilot Dashboard.
- **Analysts:** the Power BI report templates page says an employee needs only the Insights Analyst role to use analyst features, and that Power BI Desktop, needed for the templates, needs no licence.
- **Meter:** the Environment requirements page publishes no meter for advanced analysis queries at the time of writing (November 2026).
- **Indirect cost:** analyst time to adjust date ranges and recurring reports, and a short note to report consumers about incomplete recent days.

## Scope

- **Who sees it:** people with the Insights Analyst role in the Viva Insights web app, in custom person queries and Copilot report templates that include Copilot metrics.
- **Who is measured:** employees with a Microsoft 365 Copilot licence; the metrics page says "NULL" values indicate employees without one.
- **Metrics covered:** Microsoft 365 Copilot metrics except Copilot for Sales metrics, which stay at up to six days.
- **Tenant prerequisite:** at least 50 assigned Viva Insights licences for advanced analysis.
- **Clouds and platforms:** the roadmap record lists Worldwide (Standard Multi-Tenant) and Web.
- **Rollout:** Launched, target August CY2026, per the roadmap record.

## Governance guidance

### Before rollout
- Confirm the tenant meets the 50 assigned Viva Insights licence minimum for advanced analysis.
- Check who holds the Insights Analyst role (Microsoft 365 admin center > Settings > Viva > Viva Insights > Add-on Plan > Insights Analyst), since they are the only audience for this data.
- Keep the Insights Administrator and Insights Analyst roles with different people, as the Assign roles page recommends.

### At rollout
- Tell Insights Analysts that Copilot metrics now reach two to three days before today, that Copilot for Sales metrics reach six days, and that earlier days in a day-level or week-level query may show zeroes or incomplete values.
- Ask analysts to end custom date ranges at the most recent allowed **To** date in the query setup.

### After rollout
- Review recurring Copilot adoption reports for dips in the last two or three days before they reach leaders.
- Review Insights Analyst role assignments periodically, and use time-bound assignments in Privileged Identity Management where your organisation uses it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users or groups hold the Insights Analyst role and can run Copilot queries in advanced analysis</strong><br><small>Tenant</small><br><small class="controls__note">Admin centre steps: Global Administrator, per the Viva page. The request body sets roleDefinitionId (the Insights Analyst role), principalId and directoryScopeId.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Viva Insights › Add-on Plan › Insights Analyst › Add users <a href="https://learn.microsoft.com/viva/insights/advanced/setup-maint/assign-user-roles" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/roleManagement/directory/roleAssignments</code> <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The control that bears on this change is the one that decides who can run the queries.

- The Viva Insights Assign roles page says its admin centre steps must be performed by the Microsoft 365 Global Administrator; the same page names the Privileged Role Administrator for assignment through Microsoft Entra Privileged Identity Management, where assignments can be eligible or time-bound.
- Insights Analyst is a Microsoft Entra built-in role, which is why the Graph role assignment API sets it.
- Viva Insights logs all queries that analysts author, which Microsoft's privacy guide says lets you audit them against organisational policies and data protection impact assessments.

## Open questions

- Does the two-to-three-day window also apply to Copilot metrics used in other advanced analysis query types, or only to person queries and report templates? Watch the data freshness page on Microsoft Learn.
- How will analysts know when Copilot data is running later than "normal circumstances": is a delay shown in the web app, or announced in Message center?
- Will Copilot for Sales metrics move to the same two-to-three-day timeline? Watch the data freshness page.
- For queries on auto-refresh, are days that first appeared with incomplete values recalculated on the next refresh? Watch the custom person query page.

<!-- rationale
risk: Low. Analysts with the Insights Analyst role already see these de-identified Copilot metrics; the roadmap describes fresher values for the same Copilot metrics, seen by the same role.
cost: None. Microsoft Copilot plans include advanced analysis for employees with an assigned Copilot licence, and analysts need only the Insights Analyst role; the usual minimum of 50 assigned Viva Insights licences still applies.
impact: Low. Only people with the Insights Analyst role who build custom person queries or Copilot report templates in the Viva Insights web app notice the fresher data.
-->

<!-- verifier-findings (2026-12-03, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Scope: Who is measured / licensing: The measured population is employees with a Microsoft 365 Copilot licence, with unlicensed employees represented by NULL values. | Found: Active Copilot Chat users | The total number of users with a Microsoft 365 license but without a Copilot license, who have taken at least one action in Copilot Chat in the previous 28 days. | Y |  |  | Y | Fix: Remove the 'Who is measured' bullet from Scope. Although the reference's Expected values section still gives the quoted NULL rule, its metric table explicitly lists Active Copilot Chat users as available in advanced analysis for employees without a Copilot licence, so that rule cannot establish the scope of every metric. | Source: https://learn.microsoft.com/viva/insights/advanced/reference/metrics
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: defaultState / default: The fresher data is available in existing advanced analysis without a separate administrator opt-in. | Found: Advanced analysis is on by default, but users can't access advanced analysis until the Microsoft 365 global admin assigns the roles of Insights admin and Insights analyst. | Fix: Keep defaultState as on and add https://learn.microsoft.com/viva/insights/advanced/setup-maint/control-analysis-powershell to sources. The cited freshness page documents the new timelines for existing reports and queries. | Source: https://learn.microsoft.com/viva/insights/advanced/setup-maint/control-analysis-powershell
- [supported, minor] Cost and licensing: Licence, Microsoft Copilot Dashboard threshold / licensing: The Environment requirements page also states that the Microsoft Copilot Dashboard requires at least 50 assigned Viva Insights licences. | Found: At least 50 assigned Viva Insights licenses are required to access advanced analysis and the Microsoft Copilot Dashboard. | Fix: Remove 'and the Microsoft Copilot Dashboard' from this licensing bullet. The dashboard's own page, https://learn.microsoft.com/viva/insights/org-team-insights/copilot-dashboard, instead says: 'A minimum of 50 assigned Viva Insights licenses, or 1 assigned Copilot license (including the Viva Insights service plan), is required for data processing to kick off.' | Source: https://learn.microsoft.com/viva/insights/advanced/setup-maint/environment-requirements
- [contradicted, minor] What's changing; Open questions: first bullet / consistency: Whether the freshness window applies beyond person queries and report templates is still an open question. | Found: What's changing: 'this applies to any report or query that uses Copilot metrics'; Open questions: 'Does the two-to-three-day window also apply ... or only to person queries and report templates?' | Fix: Remove the first Open questions bullet. The cited https://learn.microsoft.com/viva/insights/advanced/reference/metric-availability explicitly says 'Any report or query that uses Copilot metrics'.
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: The controls table covers every control the governance checklist tells readers to configure. | Found: Checklist: 'use time-bound assignments in Privileged Identity Management'. The only table row gives 'Add users' and 'POST /v1.0/roleManagement/directory/roleAssignments', not assignment duration in PIM. | Fix: Replace the final After rollout bullet with 'Review Insights Analyst role assignments periodically.' This removes the instruction to configure PIM assignment duration, which has no control row, without adding a row.
-->
