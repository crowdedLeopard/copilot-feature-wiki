---
kind: "concept"
title: "Survey results access in Viva Glint: who sees which employee feedback, and when?"
slug: "survey-results-access"
summary: "The Viva Glint rules that decide who sees survey results: User Roles, each program's reporting roles, Live or Phased release, confidentiality thresholds and raw response export. Admins use them to keep feedback confidential."
created: "2026-12-08"
updated: "2026-12-08"
version: 2
tags: ["survey-results-access","viva-glint","privacy","least-privilege","data-export"]
covers: []
sources:
  - title: "Set up Viva Glint User Roles"
    url: "https://learn.microsoft.com/viva/glint/setup/set-up-user-roles"
    kind: "learn"
  - title: "Viva Glint Reporting setup"
    url: "https://learn.microsoft.com/viva/glint/setup/reporting-setup"
    kind: "learn"
  - title: "Release Microsoft Viva Glint feedback results to User Roles"
    url: "https://learn.microsoft.com/viva/glint/setup/live-versus-phased-access"
    kind: "learn"
  - title: "Manage Viva Glint confidentiality thresholds"
    url: "https://learn.microsoft.com/viva/glint/setup/manage-confidentiality-thresholds"
    kind: "learn"
  - title: "Access Viva Glint raw survey responses"
    url: "https://learn.microsoft.com/viva/glint/setup/employee-raw-data-export"
    kind: "learn"
  - title: "Assign Viva Glint Service and Tenant Administrators"
    url: "https://learn.microsoft.com/viva/glint/setup/post-provisioning-next-steps"
    kind: "learn"
  - title: "Viva Glint survey Communications setup"
    url: "https://learn.microsoft.com/viva/glint/setup/program-summary-communications"
    kind: "learn"
  - title: "Viva Glint licensing"
    url: "https://learn.microsoft.com/viva/glint/setup/glint-order-teams"
    kind: "learn"
  - title: "Viva Glint Activity Audit Log"
    url: "https://learn.microsoft.com/viva/glint/setup/activity-audit-log"
    kind: "learn"
  - title: "Microsoft Entra built-in roles"
    url: "https://learn.microsoft.com/entra/identity/role-based-access-control/permissions-reference"
    kind: "learn"
  - title: "Create unifiedRoleAssignment"
    url: "https://learn.microsoft.com/graph/api/rbacapplication-post-roleassignments?view=graph-rest-1.0"
    kind: "learn"
  - title: "Key roles for Viva Glint"
    url: "https://learn.microsoft.com/viva/glint/start/role-definitions"
    kind: "learn"
related: ["microsoft-viva-viva-glint-new-survey-owner-role-provides-access-to-survey-results","microsoft-viva-viva-glint-survey-designer-role","microsoft-viva-viva-glint-new-permissions","microsoft-viva-viva-glint-topic-assignments-included-in-comment-report-export","auditing"]
controls:
  - governs: "Who holds Viva Glint Service Admin, with access to all survey data"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Viva Glint > Assign Glint service admin > Add users"
      docs: "https://learn.microsoft.com/viva/glint/setup/post-provisioning-next-steps"
    api: null
    note: "Only a Global Administrator or Viva Glint Tenant Administrator can add or remove Service Admins. Do not add support users this way."
  - governs: "Who holds Viva Glint Tenant Administrator, which can assign or remove Service Admins"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Roles > Role assignments > Viva Glint Tenant Administrator > Assigned > Add users"
      docs: "https://learn.microsoft.com/viva/glint/setup/post-provisioning-next-steps"
    api:
      kind: "graph"
      call: "POST /v1.0/roleManagement/directory/roleAssignments"
      docs: "https://learn.microsoft.com/graph/api/rbacapplication-post-roleassignments?view=graph-rest-1.0"
    note: "Assigned by the Global Administrator. With PIM, assign directly, not through a group. Body: roleDefinitionId for the Viva Glint Tenant Administrator role, principalId for the assignee, directoryScopeId / for tenant-wide scope."
  - governs: "Who is a member of a User Role"
    scope: "other"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > Employees > User Roles > role > Add/Edit Employees"
      docs: "https://learn.microsoft.com/viva/glint/setup/set-up-user-roles"
    api: null
    note: "Members are added by attribute rules, which change with employee data uploads, or by CSV or XLSX import."
  - governs: "Which Viva Glint features a role's members can use, including viewing dashboards and reports"
    scope: "other"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > Employees > User Roles > role > Permissions"
      docs: "https://learn.microsoft.com/viva/glint/setup/set-up-user-roles"
    api: null
    note: "Without the View Dashboard and Reports permission, users cannot view dashboards and reports."
  - governs: "Which attributes a role can filter results and comments by"
    scope: "other"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > Employees > User Roles > role > Report Attributes"
      docs: "https://learn.microsoft.com/viva/glint/setup/set-up-user-roles"
    api: null
    note: "Microsoft advises one filterable attribute for managers."
  - governs: "Which User Roles can view a survey program's results"
    scope: "other"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > Survey Programs > program > Program Summary > Reporting > Program roles > Add role"
      docs: "https://learn.microsoft.com/viva/glint/setup/reporting-setup"
    api: null
    note: "Only User Roles already set up in Viva Glint can be added."
  - governs: "Whether a role sees results live or only after release (Live or Phased access)"
    scope: "other"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > Survey Programs > program > Program Summary > Reporting > Program roles > role > Reporting view"
      docs: "https://learn.microsoft.com/viva/glint/setup/reporting-setup"
    api: null
    note: "Default is Live. Can't be switched while a survey is live. Service Admins always have Live access."
  - governs: "Whether a role can export verbatim comments from reports"
    scope: "other"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > Survey Programs > program > Program Summary > Reporting > Program roles > role > Export comments"
      docs: "https://learn.microsoft.com/viva/glint/setup/reporting-setup"
    api: null
    note: "On by default. Off hides the Export and Share button in reports."
  - governs: "Minimum responses before scores, response rates and comments display (overall thresholds)"
    scope: "tenant"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > Service Configuration > Advanced Configuration > Details"
      docs: "https://learn.microsoft.com/viva/glint/setup/manage-confidentiality-thresholds"
    api: null
    note: "Changes to overall thresholds do not apply to closed and active surveys. Survey-level values (Advanced Configuration > Surveys > survey > Survey Details) override them and are fixed once a program collects responses."
  - governs: "Whether admins can export raw survey responses for a program"
    scope: "other"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > Survey Programs > program > Program Summary > Program Setup > Confidentiality > Enable Raw Survey Response Export"
      docs: "https://learn.microsoft.com/viva/glint/setup/employee-raw-data-export"
    api: null
    note: "YES by default for each new program. Applies to future cycles only; can't be enabled while the program is Approved."
confidence: "high"
dependents: 6
changes:
  - date: "2026-12-08"
    note: "New page: how Viva Glint User Roles, program reporting roles, Live or Phased release, confidentiality thresholds and raw response export decide who sees survey results."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 98 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-08"
    note: "Corrected: the overall-threshold note now says changes to thresholds don't apply to closed and active surveys; removed the claim that the admin center governs only Service Admins; added the raw export path's Program Summary step and the Graph request body; trimmed two checklist items."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 106 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 113 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 109 statements not yet confirmed"
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 109
  confirmed: 109
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "b07b9fa32a62b4cab65125f2ddd78578"
---

## What it is

Survey results access in Microsoft Viva Glint is the set of rules that decides which people can see which employee survey results, in how much detail and from when. It is built from Viva Glint User Roles, each survey program's reporting settings, and confidentiality thresholds that hide results for groups that are too small.

### How it works

| Layer | What it decides | Where it is set |
|---|---|---|
| User Role | The features members can use (permissions), whose results they see (data access) and which attributes they can filter by | Viva Glint admin dashboard, User Roles |
| Program roles | Which User Roles see a program's results, which reports and questions, Live or Phased release, comment export | Each survey program's Reporting section |
| Confidentiality thresholds | How many responses a group needs before scores, response rates and comments display | Advanced Configuration, overall or per survey |
| Raw response export | Whether admins can export unaggregated responses tied to a survey taker | Each program's Program Setup |

A User Role's data access is one of four options: **All** (the entire population of respondents), **Custom** (a population the admin defines), **Manager Roll-Up Hierarchy** (respondents who report into the member's team or organisation) or **Attribute** (people who share the member's value for a chosen attribute, such as Region). Viva Glint preconfigures roles including Viva Glint Service Admin, Managers and Survey Designers, who can create surveys and see results for the surveys they created; Survey Designers is granted to nobody automatically.

A user with several roles gets the union of their access, not the overlap. Thresholds then apply on top: by default, scores for rated questions are hidden for respondent groups smaller than five and comments for groups smaller than ten, and further groups are suppressed to prevent hidden scores being worked out with simple maths.

Viva Glint Service Admins sit above all of this. They have access to all survey data in the app, always see results live, and only a Microsoft 365 Global Administrator or a Viva Glint Tenant Administrator can add or remove them, from the Microsoft 365 admin center.

## Why it matters

Survey programmes depend on employees trusting that their answers stay confidential, and each widening of access is a chance to identify a respondent. This mechanism is how an organisation decides that managers see only their own team, only after the survey closes, filtered by one attribute and without exporting comments. Several settings start on the side of access: a program role's reporting view defaults to Live, comment export is on by default, and raw response export is enabled by default for each new program.

Several decisions cannot be taken back. Phased access, once granted, can't be revoked; survey-level thresholds can't be changed once a program collects responses; a closed cycle keeps the raw export setting it launched with; and Viva Glint does not currently support deleting role definitions. The design therefore has to be settled before the first survey launches. Microsoft notes that Human Resources, Privacy and Legal teams may have input on thresholds.

## Cost and licensing

Survey results access is part of Viva Glint. The [Viva Glint licensing](https://learn.microsoft.com/viva/glint/setup/glint-order-teams) page states that a Viva Suite or Viva Glint subscription plan is required to use Viva Glint, that individual user licence assignment isn't required, and that the number of active licences should be greater than or equal to the number of active users in the app. Support users don't count toward the organisation's Viva Glint licences. The licensing page publishes no separate charge or meter for User Roles, reporting access or thresholds. The indirect cost is admin time: designing roles before the first survey and releasing Phased results in time for the results notification email.

## Risks and limits

- **Access adds up.** A user in two roles gets the union of both: comment access for a small population plus score-only access for a wider one becomes comment access across the combined population. Microsoft advises auditing users with multiple roles.
- **Filters identify people.** Microsoft advises giving managers one filterable attribute, because each extra attribute increases the chance a manager can deduce who gave a response.
- **Release is one-way.** Phased roles see nothing for a cycle until the survey ends and an admin grants access; once granted it can't be revoked. Previous-cycle results are released automatically when the latest cycle closes, whatever their phased or live status.
- **Thresholds are fixed early.** Changes to overall thresholds don't apply to closed and active surveys, and survey-level thresholds can be adjusted only before a program launches its first survey. The documented minimums are three for ad hoc or recurring programs and one for Employee Lifecycle or always-on surveys.
- **Identifiable surveys.** Setting **Confidential Responses** to No in Program Setup makes a Lifecycle or Always-On survey identifiable and updates its thresholds.
- **Raw responses leave the aggregate.** Admins can export responses tied to a survey taker unless export is disabled. Disabling it is permanent for those cycles, and even then an organisation that determines Extreme Circumstances exist can have Microsoft identify a survey taker; the organisation alone makes that determination.
- **Service Admins see everything.** Each holds all survey data and always has Live access; Microsoft recommends typically no more than five.
- **Roles cannot be deleted.** A role no longer needed keeps its definition: remove its members and stop using it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who holds Viva Glint Service Admin, with access to all survey data</strong><br><small>Tenant</small><br><small class="controls__note">Only a Global Administrator or Viva Glint Tenant Administrator can add or remove Service Admins. Do not add support users this way.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Viva Glint › Assign Glint service admin › Add users <a href="https://learn.microsoft.com/viva/glint/setup/post-provisioning-next-steps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who holds Viva Glint Tenant Administrator, which can assign or remove Service Admins</strong><br><small>Tenant</small><br><small class="controls__note">Assigned by the Global Administrator. With PIM, assign directly, not through a group. Body: roleDefinitionId for the Viva Glint Tenant Administrator role, principalId for the assignee, directoryScopeId / for tenant-wide scope.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Roles › Role assignments › Viva Glint Tenant Administrator › Assigned › Add users <a href="https://learn.microsoft.com/viva/glint/setup/post-provisioning-next-steps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/roleManagement/directory/roleAssignments</code> <a href="https://learn.microsoft.com/graph/api/rbacapplication-post-roleassignments?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who is a member of a User Role</strong><br><small class="controls__note">Members are added by attribute rules, which change with employee data uploads, or by CSV or XLSX import.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › Employees › User Roles › role › Add/Edit Employees <a href="https://learn.microsoft.com/viva/glint/setup/set-up-user-roles" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which Viva Glint features a role's members can use, including viewing dashboards and reports</strong><br><small class="controls__note">Without the View Dashboard and Reports permission, users cannot view dashboards and reports.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › Employees › User Roles › role › Permissions <a href="https://learn.microsoft.com/viva/glint/setup/set-up-user-roles" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which attributes a role can filter results and comments by</strong><br><small class="controls__note">Microsoft advises one filterable attribute for managers.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › Employees › User Roles › role › Report Attributes <a href="https://learn.microsoft.com/viva/glint/setup/set-up-user-roles" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which User Roles can view a survey program's results</strong><br><small class="controls__note">Only User Roles already set up in Viva Glint can be added.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › Survey Programs › program › Program Summary › Reporting › Program roles › Add role <a href="https://learn.microsoft.com/viva/glint/setup/reporting-setup" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a role sees results live or only after release (Live or Phased access)</strong><br><small class="controls__note">Default is Live. Can't be switched while a survey is live. Service Admins always have Live access.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › Survey Programs › program › Program Summary › Reporting › Program roles › role › Reporting view <a href="https://learn.microsoft.com/viva/glint/setup/reporting-setup" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a role can export verbatim comments from reports</strong><br><small class="controls__note">On by default. Off hides the Export and Share button in reports.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › Survey Programs › program › Program Summary › Reporting › Program roles › role › Export comments <a href="https://learn.microsoft.com/viva/glint/setup/reporting-setup" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Minimum responses before scores, response rates and comments display (overall thresholds)</strong><br><small>Tenant</small><br><small class="controls__note">Changes to overall thresholds do not apply to closed and active surveys. Survey-level values (Advanced Configuration &gt; Surveys &gt; survey &gt; Survey Details) override them and are fixed once a program collects responses.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › Service Configuration › Advanced Configuration › Details <a href="https://learn.microsoft.com/viva/glint/setup/manage-confidentiality-thresholds" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether admins can export raw survey responses for a program</strong><br><small class="controls__note">YES by default for each new program. Applies to future cycles only; can't be enabled while the program is Approved.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › Survey Programs › program › Program Summary › Program Setup › Confidentiality › Enable Raw Survey Response Export <a href="https://learn.microsoft.com/viva/glint/setup/employee-raw-data-export" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- Viva Glint Service Admins create and edit User Roles and program reporting settings inside Viva Glint. Service Admins are assigned in the Microsoft 365 admin center, and the Viva Glint Tenant Administrator role governs who may assign them.
- Each role's data access (All, Custom, Manager Roll-Up Hierarchy or Attribute) is part of the role definition; see [Set up Viva Glint User Roles](https://learn.microsoft.com/viva/glint/setup/set-up-user-roles).
- Program roles can only add User Roles that already exist. Within a program role, **Report Template Access** sets the reports the role can view and **Question reporting access** hides chosen questions, though Key outcomes and questions in aggregate indices can't be removed.
- Survey-level thresholds override overall ones. The **Advanced Configuration** permission that reaches thresholds can cause permanent changes to the app and needs further permissions alongside it.
- Microsoft Learn documents no API or PowerShell for these Viva Glint settings at the time of writing (December 2026); bulk role membership is by CSV or XLSX import.
- **Monitoring:** the Activity Audit Log (Configuration > Service Configuration > Activity Audit Log), open to Service Admins, records User Role changes, raw data exports and View as user activity, and keeps a rolling year. Support user activity doesn't appear in it. Further Viva Glint activity can be audited in Microsoft Purview; see [Microsoft Purview Audit](/concepts/auditing/).

## What to check

- List who holds Viva Glint Service Admin in the Microsoft 365 admin center and reduce it to the people who need all survey data.
- Review each User Role's permissions and report attributes, and find users who hold more than one role.
- Open each active program's Program roles and check Reporting view and Export comments for every role.
- Check the overall thresholds in Advanced Configuration, and any survey-level values, before the next program launches.
- Decide on Enable Raw Survey Response Export for each new program before its first cycle launches.

## Open questions

- Will Microsoft publish an API or PowerShell for Viva Glint User Roles, program roles and thresholds?
- Is a grant of Phased access, or a change to a program's Program roles, recorded in the Activity Audit Log? Its event list names neither.
- Is an Extreme Circumstances disclosure request recorded anywhere an administrator can audit it?

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[5].ui / admin-path: Program results access is at Configuration > Survey Programs > program > Program Summary > Reporting > Program roles > Add role. | Found: In the Program roles section, view which roles have access and use the Add role option to add User Roles to view this survey's results. | Fix: Include the Surveys heading: Viva Glint admin dashboard > Configuration > Surveys > Survey Programs > program > Program Summary > Reporting > Program roles > Add role. The entry route is documented at https://learn.microsoft.com/viva/glint/setup/program-summary-overview. | Source: https://learn.microsoft.com/viva/glint/setup/reporting-setup
- [supported, minor] controls[6].ui / admin-path: Reporting view is at Configuration > Survey Programs > program > Program Summary > Reporting > Program roles > role > Reporting view. | Found: After adding a new role, it expands to reveal role settings: ... Reporting view | Choose whether the role is granted Live View or Phased access. | Fix: Include the Surveys heading: Viva Glint admin dashboard > Configuration > Surveys > Survey Programs > program > Program Summary > Reporting > Program roles > role > Reporting view. The entry route is documented at https://learn.microsoft.com/viva/glint/setup/program-summary-overview. | Source: https://learn.microsoft.com/viva/glint/setup/reporting-setup
- [supported, minor] Risks and limits: Release is one-way; What it is: Program roles layer / behaviour: Phased roles see no cycle results until the survey ends and an administrator grants access. | Found: Prohibits reporting access during that cycle until the survey ends and the admin grants access | Fix: Replace the sentence with: 'Phased access withholds a role's own cycle results until the survey ends and an admin grants access; Broader Team Insights can nevertheless give a small-team manager access to a leader's live results even when the manager's own access is Phased.' The cited release page supports the general rule, but https://learn.microsoft.com/viva/glint/reports/broader-team-insights#live-and-phased-access-in-broader-team-insights documents the override: 'The small team manager's access changes to Live, even if their own access is set to Phased.' | Source: https://learn.microsoft.com/viva/glint/setup/live-versus-phased-access
- [supported, minor] controls[7].ui / admin-path: Comment export permission is at Configuration > Survey Programs > program > Program Summary > Reporting > Program roles > role > Export comments. | Found: After adding a new role, it expands to reveal role settings: ... Export comments | The setting is on by default and allows users to export verbatim comments | Fix: Include the Surveys heading: Viva Glint admin dashboard > Configuration > Surveys > Survey Programs > program > Program Summary > Reporting > Program roles > role > Export comments. The entry route is documented at https://learn.microsoft.com/viva/glint/setup/program-summary-overview. | Source: https://learn.microsoft.com/viva/glint/setup/reporting-setup
- [supported, minor] controls[9].ui / admin-path: Raw export is controlled at Configuration > Survey Programs > program > Program Summary > Program Setup > Confidentiality > Enable Raw Survey Response Export. | Found: Select Survey Programs in the Survey section. ... Select the survey and then Program Setup on the Program Summary page. ... Find the Confidentiality section ... Here you find a control entitled Enable Raw Survey Response Export. | Fix: Include the navigation heading: Viva Glint admin dashboard > Configuration > Surveys > Survey Programs > program > Program Summary > Program Setup > Confidentiality > Enable Raw Survey Response Export. The cited article calls the heading Survey; https://learn.microsoft.com/viva/glint/setup/program-summary-overview calls it Surveys. | Source: https://learn.microsoft.com/viva/glint/setup/employee-raw-data-export
- [supported, minor] sources / behaviour: The complete survey navigation and the qualification of Phased access rely on Microsoft pages missing from sources. | Found: From your admin dashboard, select Configuration. ... In the Surveys section, choose Survey Programs. | Fix: Add these sources together: https://learn.microsoft.com/viva/glint/setup/program-summary-overview for survey navigation, and https://learn.microsoft.com/viva/glint/reports/broader-team-insights for the documented override of a manager's own Phased setting by a leader's Live access. | Source: https://learn.microsoft.com/viva/glint/setup/program-summary-overview
-->
