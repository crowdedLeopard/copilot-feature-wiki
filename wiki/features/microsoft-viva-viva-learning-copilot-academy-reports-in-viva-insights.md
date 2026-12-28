---
title: "Viva Insights: Copilot Academy usage reports in the analyst workbench"
slug: "microsoft-viva-viva-learning-copilot-academy-reports-in-viva-insights"
roadmapId: 479750
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Microsoft plans Copilot Academy usage reports in the Viva Insights analyst workbench, opened in Excel or Power BI. Still in development; review who holds the Insights Analyst role before employees' training activity reaches analysts."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "June CY2026"
previewDate: "May CY2025"
risk: "medium"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "add-on"
  notes: "Viva Insights, where the reports will sit, is licensed as an add-on to Microsoft 365 subscriptions, and employees with Microsoft Copilot licences are automatically assigned a Viva Insights licence. Licensing specific to Copilot Academy reports is not yet published."
audiences: ["m365-admin","service-owner","compliance","change-adoption"]
tags: ["viva-insights","viva-learning","copilot-analytics","power-bi","adoption","m365-copilot"]
sources:
  - title: "Microsoft 365 Roadmap 479750"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=479750"
    kind: "roadmap"
  - title: "Microsoft Copilot Academy"
    url: "https://learn.microsoft.com/viva/learning/academy-copilot"
    kind: "learn"
  - title: "Learning Culture report"
    url: "https://learn.microsoft.com/viva/insights/advanced/analyst/templates/learning-culture"
    kind: "learn"
  - title: "Assign licenses for Viva Insights"
    url: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/assign-licenses"
    kind: "learn"
  - title: "Assign roles"
    url: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/assign-user-roles"
    kind: "learn"
  - title: "Microsoft Copilot reporting options for admins"
    url: "https://learn.microsoft.com/copilot/manage/copilot-admin-reports"
    kind: "learn"
  - title: "Overview of Reports in Viva Learning"
    url: "https://learn.microsoft.com/viva/learning/reports"
    kind: "learn"
  - title: "Microsoft Copilot latest usage snapshot report (preview)"
    url: "https://learn.microsoft.com/viva/insights/advanced/analyst/templates/copilot-latest-usage"
    kind: "learn"
  - title: "Control access to features in Microsoft 365 using PowerShell"
    url: "https://learn.microsoft.com/viva/manage-access-policies"
    kind: "learn"
  - title: "Who can run reports in the Viva Insights analyst workbench (Insights Analyst role) (Microsoft Graph)"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    kind: "learn"
videos: []
related: ["microsoft-viva-agent-metrics-for-custom-reporting-in-insights-analyst-workbench","microsoft-viva-fresh-copilot-metrics-in-custom-person-queries-and-reports-viva-advanced-an","microsoft-viva-ability-for-leaders-to-publish-power-bi-reports","microsoft-viva-access-management-for-copilot-analytics"]
controls:
  - governs: "Who can run reports in the Viva Insights analyst workbench (Insights Analyst role)"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Viva Insights > Add-on Plan > Insights Analyst > Add users"
      docs: "https://learn.microsoft.com/viva/insights/advanced/setup-maint/assign-user-roles"
    api:
      kind: "graph"
      call: "POST /v1.0/roleManagement/directory/roleAssignments"
      docs: "https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal"
    note: "Admin centre steps need the Global Administrator. Insights Analyst is assignable as a Microsoft Entra role; the request body sets principalId and roleDefinitionId."
  - governs: "Whether Viva Learning data is shared with Viva Insights"
    scope: "tenant"
    ui:
      surface: "Viva Learning (Admin tab)"
      path: "Admin > Settings > Share Learning data to Viva Insights"
      docs: "https://learn.microsoft.com/viva/insights/advanced/analyst/templates/learning-culture"
    api: null
    note: "Set by the Knowledge admin. Documented for the Learning Culture report; not stated whether Copilot Academy reports depend on it."
  - governs: "Switch for Copilot Academy reports in Viva Insights"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no control specific to these reports at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2025-09-24T23:15:27"
changes:
  - date: "2026-12-03"
    note: "New briefing: planned Copilot Academy reports in the Viva Insights analyst workbench, with the Insights Analyst role and the Viva Learning data-share setting as today's controls."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 52 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 59 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 61 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 61
  confirmed: 60
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "03b00e90827488e30b1bf9cdaa33be15"
---

## What's changing

The roadmap item states that usage reporting for Copilot Academy will be available in Viva Insights through the Analyst Workbench, and that users can open these reports in Excel or in a Power BI dashboard. Microsoft Learn does not describe this feature yet (December 2026), so what follows about its behaviour is the roadmap's description.

Copilot Academy is the Microsoft-curated Copilot training experience in Viva Learning. Its Learn page says it is enabled by default and discoverable on the **Academies** menu for all Microsoft 365 users, and that Knowledge Administrators can restrict it to users with a Microsoft Copilot licence. Viva Insights already offers a related report: the **Learning Culture** Power BI report in the analyst workbench covers Viva Learning usage, and needs a Knowledge admin to turn on **Share Learning data to Viva Insights** first. Microsoft has not said whether the Copilot Academy reports will use that data share or that report's prerequisites.

The roadmap record lists the item as In development, with a preview date of May CY2025 and a general availability target of June CY2026, for the Worldwide (Standard Multi-Tenant) cloud on Desktop and Web. The June CY2026 target has passed while the record still shows In development; it was last modified on 24 September 2025.

## Why it matters

Organisations that use Copilot Academy to train people on Copilot would get training activity in the same analyst workbench that already holds the Copilot adoption and impact reports. That is useful for adoption programmes, and it is also a new set of employee activity data in an analytics tool whose output can be downloaded to Excel or published as Power BI reports.

Microsoft has not stated what happens on arrival. No source says existing behaviour changes for employees, and the analyst workbench is reached through Viva Insights roles, so the decision that matters now is who holds those roles and whether HR and privacy contacts are content for training activity to be analysed there.

## Risk assessment

**Data exposure**
- The reports would show Copilot Academy activity to Insights Analysts, and the roadmap says they can be taken out as Excel or Power BI. Microsoft has not documented whether the output is aggregated or person-level, or which minimum group size applies. For comparison, the existing Learning Culture report applies a minimum group size that must be at least 10 people.
- The Learning Culture report can be published to a Power BI workspace and shared from there; expect the same question for these reports, and decide where the files may live.

**Security & identity**
- People can work with Viva Insights only after being assigned the Insights Administrator, Insights Analyst or Group Manager role, or given delegate access. Microsoft documents the Insights Analyst role as the role that runs analyst workbench reports, which makes its assignment the access control for these reports as planned (see the controls table).

**Autonomy & actions**
- No change: the roadmap item describes reports only, with no actions taken on users or content.

**Change & support**
- Viva Learning already has its own reports in the Viva Learning admin tab for Knowledge admins, Knowledge managers and Global administrators. Learning teams who work from those reports will need an Insights Analyst, or the role themselves, to see reports in the analyst workbench.

## Cost and licensing

**Licence.** The Assign licenses for Viva Insights page says Viva Insights is licensed as an add-on to existing Microsoft 365 subscriptions, and that employees with Microsoft Copilot licences are automatically assigned a Viva Insights licence. The same page says a user appears in analyst query results only if licensed at the time the query runs. Copilot Academy itself is open to users with the Viva Learning Seeded or Viva Learning service plan, and the Seeded plan is part of Microsoft 365, Business and Office 365 products (Microsoft Copilot Academy page).

**Related requirement.** The Learning Culture report, the existing Viva Learning report in the analyst workbench, needs at least one Viva Learning Premium licence in the tenant (included only in Viva Suite, not in the Microsoft Copilot licence) and at least 50 assigned Viva Insights licences. Whether the Copilot Academy reports carry the same requirements is not yet published.

**Indirect costs.** Analyst time to run and maintain the reports, and admin time for role assignment. Other Power BI templates in the analyst workbench require Power BI Desktop to be installed.

**Not yet published.** A price, licence or prerequisite specific to Copilot Academy reports.

## Scope

- **Cloud:** Worldwide (Standard Multi-Tenant) on the roadmap record; no US Government clouds are listed.
- **Platforms:** Desktop and Web, per the record.
- **Who runs the reports:** the roadmap places them in the analyst workbench; Microsoft documents the Insights Analyst role as the role that uses it. The Microsoft 365 Global Administrator assigns Viva Insights roles in the Microsoft 365 admin center, or a Privileged Role Administrator through Microsoft Entra Privileged Identity Management.
- **Whose activity is reported:** users of Copilot Academy, which Knowledge Administrators can open to everyone or restrict to Microsoft Copilot licensed users. Which of them appear in the reports is not yet documented.
- **Rollout:** In development, preview May CY2025, general availability target June CY2026.

## Governance guidance

### Before rollout
- Review who holds the Insights Analyst role in the Microsoft 365 admin center, because that role is the route into the analyst workbench where these reports will sit.
- Agree with HR, privacy and, where relevant, employee representatives whether Copilot training activity may be analysed by department or person before the first report is run.
- Check whether **Share Learning data to Viva Insights** is already on in Viva Learning, and who turned it on; it is the documented consent for the Learning Culture report and may matter here.

### At rollout
- Read the new report's Learn page for its prerequisites (data-sharing consent, licences, minimum group size) before an analyst runs it.
- Decide where Excel downloads and published Power BI reports built from it may be stored and with whom they may be shared.

### After rollout
- Re-check Insights Analyst assignments periodically; Microsoft calls it a best practice to give the admin and analyst roles to different people.
- Tell learning teams where Copilot Academy figures are reported and who runs them, since Viva Learning's admin-tab reports and the analyst workbench are reached through different roles.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can run reports in the Viva Insights analyst workbench (Insights Analyst role)</strong><br><small>User</small><br><small class="controls__note">Admin centre steps need the Global Administrator. Insights Analyst is assignable as a Microsoft Entra role; the request body sets principalId and roleDefinitionId.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Viva Insights › Add-on Plan › Insights Analyst › Add users <a href="https://learn.microsoft.com/viva/insights/advanced/setup-maint/assign-user-roles" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/roleManagement/directory/roleAssignments</code> <a href="https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Viva Learning data is shared with Viva Insights</strong><br><small>Tenant</small><br><small class="controls__note">Set by the Knowledge admin. Documented for the Learning Culture report; not stated whether Copilot Academy reports depend on it.</small></td><td data-label="Admin UI"><strong>Viva Learning (Admin tab)</strong><br>Admin › Settings › Share Learning data to Viva Insights <a href="https://learn.microsoft.com/viva/insights/advanced/analyst/templates/learning-culture" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Switch for Copilot Academy reports in Viva Insights</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no control specific to these reports at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Assigning the Insights Analyst role in the Microsoft 365 admin center must be done by the Microsoft 365 Global Administrator; organisations that use Privileged Identity Management can assign it there instead, as the Privileged Role Administrator.

The **Share Learning data to Viva Insights** setting is documented for the Learning Culture report; Microsoft has not said whether Copilot Academy reports depend on it. Microsoft Learn documents no PowerShell or Graph equivalent for it at the time of writing (December 2026), and the Viva feature access management module list (Engage, Glint, Insights, Pulse, Skills) does not include Viva Learning.

Knowledge Administrators decide who can use Copilot Academy itself (**Microsoft Copilot licensed users** or **Everyone**); that governs the academy, not who sees the reports.

## Open questions

- Will Copilot Academy reports need **Share Learning data to Viva Insights** turned on and a Viva Learning Premium licence, as the Learning Culture report does? Watch the Viva Insights report templates on Microsoft Learn.
- Is the Excel and Power BI output aggregated with a minimum group size, or does it contain one row per employee?
- Which employees are counted: everyone who uses Copilot Academy, or only those with a Viva Insights licence?
- Is there a setting to keep Copilot Academy activity out of Viva Insights while leaving the academy available?
- When will the feature ship, now that the June CY2026 target has passed with the item still In development? Watch Message center and the roadmap record.

<!-- rationale
risk: Medium. The reports would put employees' Copilot training activity in front of Insights Analysts, with Excel and Power BI output, and Microsoft has not documented the data-sharing consent or group-size rules that apply.
cost: Low. Viva Insights licences come automatically with Microsoft Copilot licences; the known cost is analyst and admin time. Licensing specific to these reports is not yet published.
impact: Low. Insights Analysts and the learning and HR teams they report to notice; the roadmap describes no change for employees using Copilot Academy.
-->

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Security & identity / role: People can work with Viva Insights only after receiving an Insights Administrator, Insights Analyst or Group Manager role, or delegate access. | Found: People can work with Microsoft Viva Insights only after ... assigns them the Insights Administrator, Insights Analyst, or Group Manager role. People who have been given "delegate access" can also work with Viva Insights. | Fix: Remove this broad sentence and retain the following sentence about Insights Analysts. https://learn.microsoft.com/viva/insights/advanced/setup-maint/environment-requirements also states that personal insights become accessible after applicable service-plan assignment, without these roles. | Source: https://learn.microsoft.com/viva/insights/advanced/setup-maint/assign-user-roles
- [supported, minor] controls[0].note; Governance controls table / role: Insights Analyst is an assignable Microsoft Entra built-in role. | Found: Insights Analyst | Access the analytical capabilities in Microsoft Viva Insights and run custom queries. | 25df335f-86eb-4119-b717-0ff02de207e9 | Fix: Add https://learn.microsoft.com/entra/identity/role-based-access-control/permissions-reference#insights-analyst to sources to support the statement that Insights Analyst is a Microsoft Entra built-in role. | Source: https://learn.microsoft.com/entra/identity/role-based-access-control/permissions-reference#all-roles
- [contradicted, minor] front matter: impact; rationale: impact / consistency: An impact rating of low fits the stated audience of Insights Analysts and their learning and HR stakeholders. | Found: impact: "low"; rationale: "Insights Analysts and the learning and HR teams they report to notice". The assessment scale defines medium as "specific roles such as makers, analysts or one business unit". | Fix: Set impact to "medium" and replace its rationale with: "Medium. Insights Analysts and the learning and HR teams they report to notice; the roadmap describes no change for employees using Copilot Academy."
-->
