---
title: "Viva Glint: Survey Owner role gives named people access to a program's survey results"
slug: "microsoft-viva-viva-glint-new-survey-owner-role-provides-access-to-survey-results"
roadmapId: 570444
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Microsoft plans a Survey Owner option in Glint program setup: people named as Survey Owners can manage parts of the program and see results when a survey closes. Glint admins should decide who may be named before using it."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Web"]
targetDate: "October CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "The Viva Glint licensing page states that a Viva Suite or Viva Glint subscription plan is required to use Viva Glint and that individual user licence assignment isn't required. Nothing specific to the Survey Owner role is published."
audiences: ["service-owner","m365-admin","compliance"]
tags: ["viva-glint","admin-controls","auditing","survey-results-access","gcc"]
sources:
  - title: "Complete Program Setup for a Viva Glint survey"
    url: "https://learn.microsoft.com/viva/glint/setup/program-set-up"
    kind: "learn"
  - title: "Viva Glint Reporting setup"
    url: "https://learn.microsoft.com/viva/glint/setup/reporting-setup"
    kind: "learn"
  - title: "Set up a Microsoft Viva Glint Onboarding survey"
    url: "https://learn.microsoft.com/viva/glint/setup/program-summary-setup-lifecycle"
    kind: "learn"
  - title: "Viva Glint licensing"
    url: "https://learn.microsoft.com/viva/glint/setup/glint-order-teams"
    kind: "learn"
  - title: "Assign Viva Glint Service and Tenant Administrators"
    url: "https://learn.microsoft.com/viva/glint/setup/post-provisioning-next-steps"
    kind: "learn"
  - title: "Viva Glint Activity Audit Log"
    url: "https://learn.microsoft.com/viva/glint/setup/activity-audit-log"
    kind: "learn"
  - title: "Key roles for Viva Glint"
    url: "https://learn.microsoft.com/viva/glint/start/role-definitions"
    kind: "learn"
  - title: "Introduction to Microsoft Viva Glint"
    url: "https://learn.microsoft.com/viva/glint/introduction-viva-glint"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 570444"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=570444"
    kind: "roadmap"
videos: []
related: ["microsoft-viva-viva-glint-custom-confidentiality-statements","viva-glint-action-taking-report-public-preview","microsoft-viva-viva-glint-remove-users-from-closed-survey"]
controls:
  - governs: "Tenant-wide switch to allow or block Survey Owner designation"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for the Survey Owner role at the time of writing (December 2026)."
  - governs: "Which User Roles can view a program's survey results"
    scope: "other"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > Surveys > Survey Programs > program > Reporting > Program roles > Add role"
      docs: "https://learn.microsoft.com/viva/glint/setup/reporting-setup"
    api: null
    note: "Existing control for role-based results access; not documented to govern what Survey Owners see."
  - governs: "Who administers a survey program"
    scope: "other"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > Surveys > Survey Programs > program > Program Setup > Administrators"
      docs: "https://learn.microsoft.com/viva/glint/setup/program-set-up"
    api: null
    note: "Manage Programs must be enabled for a name to appear in the search box."
  - governs: "Who holds the Viva Glint Service Admin role, which sees all survey data"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Viva Glint > Assign Glint service admin > Add users"
      docs: "https://learn.microsoft.com/viva/glint/setup/post-provisioning-next-steps"
    api: null
    note: "Assigned by a Microsoft 365 Global Administrator or a Viva Glint Tenant Administrator."
  - governs: "Review of Glint admin activity, including User Role changes"
    scope: "tenant"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > Service Configuration > Activity Audit Log"
      docs: "https://learn.microsoft.com/viva/glint/setup/activity-audit-log"
    api: null
    note: "Service Admins have access. Keeps a rolling year of activity. No Survey Owner event is listed at the time of writing."
confidence: "low"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-09-01T22:59:38"
changes:
  - date: "2026-12-06"
    note: "New briefing on the planned Viva Glint Survey Owner role and the existing results-access controls around it."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 56 statements contradicted, 4 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Corrected after the independent check: replaced 'no meter applies' and 'Service Admins only' with what Microsoft states, removed the claim about who the role extends access to, restated Autonomy & actions and reworded two checklist items."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 68 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-06"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 68
  confirmed: 67
  unconfirmed: 0
  contradicted: 1
  attempts: 2
  hash: "ecb14ff61cc5406cadd8453e03cfe59a"
---

## What's changing

Viva Glint (Microsoft's employee engagement survey service) is getting a Survey Owner role that can be assigned while a new survey program is being set up. The roadmap item states that people added as Survey Owners "will be able to view and manage certain aspects of the program, as well as see the results when a survey in the program closes".

Microsoft Learn does not describe this role yet, so what follows about its behaviour is the roadmap's description. The current [Program Setup](https://learn.microsoft.com/viva/glint/setup/program-set-up) page lists an **Administrators** field, a role that "can set up, manage, edit, and report on all surveys in the entire program", and no Survey Owner field at the time of writing (December 2026). Which parts of a program a Survey Owner can manage, and whether they see results through the same reporting settings as other roles, is not yet documented.

The roadmap item is **In development**, with a target of October CY2026 for general availability on the web, in Worldwide (Standard Multi-Tenant) and GCC. That target has passed while the status is still In development, so treat the date as slipped until Microsoft updates the record.

## Why it matters

Glint results are confidential employee feedback, and today a Glint admin decides who sees a program's results by adding User Roles under **Program roles** in the program's Reporting setup, where settings such as **Reporting view**, **Export comments** and **Question reporting access** apply per role. A Survey Owner is described as a person designated on the program itself, which is a second route to results that may not pass through those per-role settings. Until Microsoft documents what a Survey Owner sees, plan on the role granting results access you cannot yet tune.

The roadmap describes Survey Owner as an option offered when a new program is set up, so no one holds the role until a program's setup names them. The decision sits with whoever sets up programs, usually Glint Service Admins and program Administrators, rather than with a Microsoft 365 admin.

## Risk assessment

**Data exposure**
- Survey Owners are to see results when a survey in the program closes. Microsoft has not documented whether that includes verbatim comments, comment export or all questions, so a Survey Owner may see more than the User Roles you restricted under Reporting setup.
- Viva Glint Service Admins already have "access to all administrative functionality and all survey data within the app".

**Security & identity**
- No change to sign-in is described. Who may be named a Survey Owner (any Glint user, or only roles with a given permission) is not yet documented.

**Autonomy & actions**
- The roadmap describes Survey Owner designation during program setup; autonomous actions are not described.

**Change & support**
- Program owners outside the Glint admin team may ask to be added, and HR or works councils that agreed who sees results may need telling before anyone is named.
- The Activity Audit Log lists events such as "User role created" and Service Admin changes but no Survey Owner event at the time of writing (December 2026), so designations may not be traceable there.

## Cost and licensing

The [Viva Glint licensing](https://learn.microsoft.com/viva/glint/setup/glint-order-teams) page states that "The purchase of a Viva Suite or Viva Glint subscription plan is required for using Microsoft Viva Glint" and that individual user licence assignment isn't required. The same page says the total number of active licences should be greater than or equal to the number of active users in the app, with a 45 day grace period if that is exceeded.

Microsoft has not published a meter specific to the Survey Owner role at the time of writing (December 2026). A licence, price or charge specific to the Survey Owner role is not yet published. The indirect cost is Glint admin time to agree who may be a Survey Owner and to brief them on confidentiality.

## Scope

- **Who**: people designated as Survey Owners on a new Glint survey program, per the roadmap item.
- **Who configures**: the role is chosen during program setup; program setup today is done by Glint admins, and the program's **Administrators** field requires the *Manage Programs* permission for a name to appear.
- **Clouds**: Worldwide (Standard Multi-Tenant) and GCC, as the roadmap record lists them.
- **Platform**: Web.
- **Rollout**: In development, target October CY2026, release phase General Availability.
- **Not stated**: whether Survey Owners can be added to programs that already exist.

## Governance guidance

### Before rollout
- Agree with HR and privacy owners who may be named a Survey Owner, and record it alongside the program's existing results-access decisions.
- Review which User Roles each program grants results to under Reporting > **Program roles**, so you know the baseline the new role adds to.
- Check who holds the Viva Glint Service Admin role in the Microsoft 365 admin center, since Service Admins have access to all administrative functionality and all survey data.
- Check each program's **Administrators** field, because program Administrators can set up and manage programs.

### At rollout
- Confirm on the Program Setup page what the Survey Owner field allows and which results it grants once Microsoft documents it.
- Agree which programs need Survey Owners.

### After rollout
- Check the Activity Audit Log for an event that records Survey Owner changes, and keep a manual record if none appears.
- Review the agreed ownership at each survey cycle.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch to allow or block Survey Owner designation</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for the Survey Owner role at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which User Roles can view a program's survey results</strong><br><small class="controls__note">Existing control for role-based results access; not documented to govern what Survey Owners see.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › Surveys › Survey Programs › program › Reporting › Program roles › Add role <a href="https://learn.microsoft.com/viva/glint/setup/reporting-setup" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who administers a survey program</strong><br><small class="controls__note">Manage Programs must be enabled for a name to appear in the search box.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › Surveys › Survey Programs › program › Program Setup › Administrators <a href="https://learn.microsoft.com/viva/glint/setup/program-set-up" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who holds the Viva Glint Service Admin role, which sees all survey data</strong><br><small>Tenant</small><br><small class="controls__note">Assigned by a Microsoft 365 Global Administrator or a Viva Glint Tenant Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Viva Glint › Assign Glint service admin › Add users <a href="https://learn.microsoft.com/viva/glint/setup/post-provisioning-next-steps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Review of Glint admin activity, including User Role changes</strong><br><small>Tenant</small><br><small class="controls__note">Service Admins have access. Keeps a rolling year of activity. No Survey Owner event is listed at the time of writing.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › Service Configuration › Activity Audit Log <a href="https://learn.microsoft.com/viva/glint/setup/activity-audit-log" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

All program-level settings live inside the Viva Glint admin dashboard, not in a Microsoft 365 admin centre. Microsoft Learn documents no PowerShell or Graph operation for Glint programs, User Roles or reporting access at the time of writing (December 2026). Service Admin assignment is the one control here that runs from the Microsoft 365 admin center, by a Global Administrator or Viva Glint Tenant Administrator. How the Survey Owner role interacts with the per-role Reporting settings (Live or Phased view, Export comments, Question reporting access) is not yet documented.

## Open questions

- Does a Survey Owner see results through a User Role's Reporting settings, or with its own access to comments, exports and all questions? Watch the Glint Reporting setup and Program Setup pages.
- Which Glint users can be named a Survey Owner, and does naming one require a permission such as *Manage Programs*?
- Can Survey Owners be added to existing programs, or only to programs created after the change?
- Will Survey Owner changes appear in the Activity Audit Log or in Microsoft Purview audit?
- With the October CY2026 target passed, when will the roadmap item move to Rolling out? Watch the roadmap item and Message center.

<!-- rationale
risk: Medium. The role opens a new route to confidential employee survey results, and Microsoft has not yet documented which results, comments or exports a Survey Owner sees.
cost: Low. Viva Glint needs a Viva Suite or Viva Glint subscription; no separate licence or charge for Survey Owners is published, so the known cost is admin time.
impact: Low. Only Glint program administrators and the people they name as Survey Owners notice the change.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[4].api; Governance controls: Activity Audit Log row / absence: No API or automation is documented for reviewing Glint admin activity, including User Role changes. | Found: Assigned User Role | AssignRole | A user is assigned to a new role. Created User Role | RoleCreated | Glint User Role creation activity. | Fix: Set controls[4].api to {"call":"Search-UnifiedAuditLog -Operations RoleCreated,AssignRole,UnassignRole","docs":"https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps"}. Append to its note: 'Automation searches Viva Glint User Role events in the Microsoft 365 unified audit log, not the in-app Activity Audit Log; it requires audit permissions.' Add https://learn.microsoft.com/purview/audit-log-activities#viva-glint-activities to sources. The cmdlet reference and the Viva Glint activities table were both read; the reference documents -Operations as String[] and the table lists these operation names. | Source: https://learn.microsoft.com/purview/audit-log-activities#viva-glint-activities
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls: results access row; Governance guidance: Before rollout / admin-path: Results access is configured in Viva Glint at Configuration > Surveys > Survey Programs > program > Reporting > Program roles > Add role. | Found: In the Program roles section, view which roles have access and use the Add role option to add User Roles to view this survey's results. | Fix: Keep the path. Add https://learn.microsoft.com/viva/glint/setup/employee-raw-data-export to sources: it documents selecting an existing survey from Survey Programs and opening its Program Summary. The cited Onboarding page supplies Configuration > Surveys > Survey Programs, and Reporting setup supplies the final steps. | Source: https://learn.microsoft.com/viva/glint/setup/reporting-setup
- [supported, minor] controls[2].ui; Governance controls: program administration row / admin-path: Program administrators are configured in Viva Glint at Configuration > Surveys > Survey Programs > program > Program Setup > Administrators. | Found: The Program Setup page is the first section in Program Summary for a Microsoft Viva Glint survey. Administrators: This role can set up, manage, edit, and report on all surveys in the entire program | Fix: Keep the path. Add https://learn.microsoft.com/viva/glint/setup/employee-raw-data-export to sources: its Configure raw survey response exports section says to select the survey and then Program Setup on the Program Summary page. The cited Onboarding page supplies the dashboard navigation prefix. | Source: https://learn.microsoft.com/viva/glint/setup/program-set-up
-->
