---
title: "Planner: track task progress with a Completion (%) column"
slug: "planner-track-task-progress-with-the-completion-field"
roadmapId: 569610
topic: "modern-work"
products: ["Planner"]
summary: "Planner for the web gets a Completion (%) column so users can record task progress as a percentage. It is task editing within existing Planner licences; no admin setting is documented for it, so the main work is user guidance."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "October CY2026"
previewDate: null
risk: "low"
cost: "none"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "The Planner service description lists percent complete among the fields in simple task editing, available with Planner included in Microsoft 365, Planner Plan 1, Planner and Project Plan 3 and Microsoft 365 Copilot. Nothing specific to the Completion (%) column is published."
audiences: ["service-owner","change-adoption","end-user"]
tags: ["planner","views","microsoft-graph","auditing","user-experience"]
sources:
  - title: "Microsoft 365 Roadmap item 569610"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=569610"
    kind: "roadmap"
  - title: "Microsoft Planner service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description"
    kind: "learn"
  - title: "Update plannerTask"
    url: "https://learn.microsoft.com/graph/api/plannertask-update"
    kind: "learn"
  - title: "Introducing unified tasks and plans for Copilot and Microsoft 365"
    url: "https://techcommunity.microsoft.com/blog/plannerblog/introducing-unified-tasks-and-plans-for-copilot-and-microsoft-365/4573958"
    kind: "blog"
  - title: "Manage the Planner app for your organization in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/manage-planner-app"
    kind: "learn"
  - title: "Turn off Planner for your organization"
    url: "https://learn.microsoft.com/planner/disable-planner"
    kind: "learn"
  - title: "Audit log activities"
    url: "https://learn.microsoft.com/purview/audit-log-activities"
    kind: "learn"
  - title: "Search the audit log"
    url: "https://learn.microsoft.com/purview/audit-search"
    kind: "learn"
  - title: "Search-UnifiedAuditLog"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog"
    kind: "learn"
videos: []
related: ["planner-local-custom-fields-columns","planner-custom-views-for-plans","planner-task-hierarchy-for-unified-plans","auditing"]
controls:
  - governs: "Whether the Completion (%) column is shown or editable, separately from Planner itself"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no column-level or tenant setting for this field at the time of writing (December 2026)."
  - governs: "Whether the Planner app is available in Teams (coarse alternative; not specific to the Completion (%) column)"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > Planner > Block"
      docs: "https://learn.microsoft.com/microsoftteams/manage-planner-app"
    api:
      kind: "powershell"
      call: "Set-PlannerConfiguration -IsPlannerAllowed $false"
      docs: "https://learn.microsoft.com/planner/disable-planner"
    note: "The Teams path blocks the Planner app in Teams; the cmdlet turns off Planner for basic plans in Teams and web and is documented for a global admin. Both remove all of Planner."
  - governs: "Searching audit records of Planner task changes (TaskModified, TaskCompleted)"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Search"
      docs: "https://learn.microsoft.com/purview/audit-search"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog -StartDate <ExDateTime> -EndDate <ExDateTime> -Operations TaskModified"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog"
    note: "Needs the Audit Logs or View-Only Audit Logs role. The cmdlet is an Exchange Online cmdlet."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-08-26T22:50:58"
changes:
  - date: "2026-12-06"
    note: "First briefing for this roadmap item: licensing from the Planner service description, Graph percentComplete behaviour and audit controls."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 51 statements contradicted, 4 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 46
  unconfirmed: 4
  contradicted: 1
  attempts: 1
  hash: "2648cf6ec07ef56faa89a8d977b82e82"
---

## What's changing

Microsoft plans a **Completion (%)** column in Microsoft Planner that lets users view and update how far a task has progressed as a percentage, rather than only as a status. The roadmap item says this gives teams a more precise view of progress and helps them communicate incremental progress.

Microsoft Learn does not describe this column yet, so what follows about its behaviour is the roadmap's description. Two Microsoft sources give context. The Planner service description already lists "percent complete" among the fields users edit in simple task editing, separately from "status". Microsoft's Planner blog post introducing unified plans shows Completion (%) among the fields offered by **Conditional Coloring** in Grid view of unified plans. For integrations, the Microsoft Graph **Update plannerTask** operation documents a `percentComplete` property: "Percentage of task completion. When set to 100, the task is considered completed." Microsoft has not said whether the new column reads and writes that property.

The roadmap item is **In development**, targeted for **October CY2026** as General Availability, for Planner on the Web in the Worldwide (Standard Multi-Tenant) cloud. That target month has passed while the status still reads In development, so expect the date to move. No Message center post has been supplied for this item.

## Why it matters

This is a reporting change more than a governance one. Teams that already judge progress from Status, checklists or a custom field will meet a second measure, and two measures of progress on one task invite inconsistent reporting unless plan owners agree which one counts. Anything downstream that reads task progress through Graph (Power Automate flows, Power BI reports, line-of-business sync) may start to see values between 0 and 100 if the column writes `percentComplete`; that is worth testing rather than assuming.

Microsoft has not stated whether the column appears in every plan on arrival or has to be added by users. No source says existing task data or Status behaviour changes, so treat it as an optional capability to evaluate and communicate.

## Risk assessment

**Data exposure**
- No change described: the roadmap describes a value users type on a task, not data drawn from elsewhere. Whoever can already see the plan sees the percentage.

**Security & identity**
- No change described: the roadmap item mentions no new permission, connector or identity.

**Autonomy & actions**
- Graph treats `percentComplete` of 100 as a completed task. If the column writes that property, setting 100% may complete the task and fire flows that trigger on completion; confirm this in a test plan before relying on it.

**Change & support**
- The service description lists status and percent complete as separate editable fields. Expect questions on which to use and how they relate; settle team guidance before the column lands.
- In premium plans kept in a separate Planner environment, Microsoft 365 Business Basic users have view-only access, while E3, E5, Business Standard and Business Premium users can update percent complete on tasks assigned to them. Helpdesk should know this before users report that they cannot edit the value.

## Cost and licensing

**Licence.** Microsoft's [Planner service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description) lists "percent complete" in simple task editing, and marks Task editing as available with Planner included in Microsoft 365, Planner Plan 1, Planner and Project Plan 3 and Microsoft 365 Copilot. Nothing specific to the Completion (%) column is published.

**Meter.** None is described for this column. The service description notes that some Planner APIs in Microsoft Graph are metered; integrations that read the value through Graph fall under that page's terms.

**Indirect costs.** Time to agree progress-reporting conventions with plan owners and to retest flows or reports that read task progress.

## Scope

- **Users:** Planner users on the web who can edit tasks in a plan. The roadmap record lists the Web platform only.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the record lists it.
- **Release phase:** General Availability, targeted for October CY2026; status In development.
- **Premium plans:** where an admin has set up a separate Planner environment, the service description says Business Basic users have view-only access and E3, E5, Business Standard and Business Premium users can update percent complete on tasks assigned to them.
- **Admin roles:** none needed to receive the column. Turning off Planner itself with PowerShell is documented for a global admin.

## Governance guidance

### Before rollout
- Agree with project leads whether progress is reported by Completion (%), by Status or by checklist, and publish that in the plan templates or team guidance they use.
- List Power Automate flows, Power BI reports and Graph integrations that read `percentComplete` on Planner tasks, and plan to test each against values between 0 and 100.
- Brief the helpdesk on the premium-plan editing rule for Business Basic users in a separate Planner environment.

### At rollout
- Open a unified plan on the web and check whether the column shows by default or must be added, and whether 100% marks the task completed.
- Watch Message center for a post on this roadmap item giving the rollout window and default.

### After rollout
- Run a test audit search for TaskModified and TaskCompleted (Microsoft Purview portal > Audit > Search) and check whether the record shows the completion value.
- Recheck the Planner service description for any change to which licences can edit the field.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Completion (%) column is shown or editable, separately from Planner itself</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no column-level or tenant setting for this field at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the Planner app is available in Teams (coarse alternative; not specific to the Completion (%) column)</strong><br><small>Tenant</small><br><small class="controls__note">The Teams path blocks the Planner app in Teams; the cmdlet turns off Planner for basic plans in Teams and web and is documented for a global admin. Both remove all of Planner.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › Planner › Block <a href="https://learn.microsoft.com/microsoftteams/manage-planner-app" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PlannerConfiguration -IsPlannerAllowed $false</code> <a href="https://learn.microsoft.com/planner/disable-planner" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Searching audit records of Planner task changes (TaskModified, TaskCompleted)</strong><br><small>Tenant</small><br><small class="controls__note">Needs the Audit Logs or View-Only Audit Logs role. The cmdlet is an Exchange Online cmdlet.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Search <a href="https://learn.microsoft.com/purview/audit-search" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -StartDate &lt;ExDateTime&gt; -EndDate &lt;ExDateTime&gt; -Operations TaskModified</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft documents no setting for the Completion (%) column itself at the time of writing (December 2026): Planner's tenant settings in `Set-PlannerConfiguration` cover turning Planner off, Copilot in Planner, data flow to Dataverse, roster creation, Teams channel access and mobile push notifications, and the Teams admin center offers Allow or Block for the whole Planner app. Blocking Planner removes far more than the column, so it is listed only as the coarse alternative.

Turning off Planner with PowerShell is documented for a global admin and applies to basic plans in Teams and on the web; premium plans are turned off through Project for the web. Audit search needs the Audit Logs or View-Only Audit Logs role. The Planner audit activity TaskModified is described only as "A task was modified by a user or an app", without the fields changed.

## Open questions

- Does the Completion (%) column appear in every plan's Grid view on arrival, or does each user or plan owner add it? Watch Message center and Planner support pages.
- Does the column read and write the same `percentComplete` value that Microsoft Graph exposes, and does setting 100% mark the task completed and change its Status?
- Is the column limited to unified plans on the web, or will it reach premium plans, Planner in Teams, Outlook and mobile?
- Does the TaskModified audit record show the old and new completion value?
- Will Microsoft add a `Set-PlannerConfiguration` switch or plan-level option for the column?

<!-- rationale
risk: Low. The roadmap describes a progress value users enter on their own tasks; it reads no new data and acts on nothing by itself.
cost: None. Microsoft's Planner service description lists percent complete in the task editing included with Planner in Microsoft 365, Planner Plan 1, Planner and Project Plan 3 and Microsoft 365 Copilot.
impact: Medium. Plan owners and team members who track work in Planner on the web notice a new way to report progress; administrators have nothing to switch.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].note; rendered controls table / applicability: Both the Teams Block action and Set-PlannerConfiguration remove all of Planner. | Found: This article applies to: ... Basic plans in the Planner app in Teams and Web ... premium plans, see Disable Project for the web or Roadmap from Microsoft 365. | Fix: Replace 'Both remove all of Planner.' in the row note and rendered table with 'Neither is a column-specific control: the Teams path blocks the Planner app in Teams, while the cmdlet covers basic plans in Teams and on the web; premium plans require the separate Project for the web procedure.' Keep https://learn.microsoft.com/planner/disable-planner as the reference. | Source: https://learn.microsoft.com/planner/disable-planner
- [unsupported, blocker] Scope: Admin roles / role: No admin role is needed to receive the column. | Found: Searched: Planner Completion (%) column default automatically add users admin setting permissions view task percentage; "Planner" "Completion" column "admin". Opened the service description, Planner for admins and unified-plans blog; none states this column's rollout prerequisites. | Fix: Remove 'none needed to receive the column.' Keep the sourced sentence 'Turning off Planner itself with PowerShell is documented for a global admin.'
- [unsupported, blocker] Risk assessment: Data exposure / availability: Everyone who can already see a plan sees the new percentage column. | Found: Searched: Planner task plan members see percent complete permissions assigned tasks completion column administrator; "Planner" "Completion (%)" "permissions" "data". Read the roadmap, service description and unified-plans blog; none states who sees the new column. | Fix: Remove 'Whoever can already see the plan sees the percentage.' The roadmap establishes percentage viewing and editing but does not establish the column's visibility for every existing viewer.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Cost and licensing: Meter / cost: The Planner service description says some Planner APIs in Microsoft Graph are metered. | Found: Some Planner APIs in Microsoft Graph are metered. | Fix: Replace the Meter paragraph with: 'No meter is described specifically for this column. The Planner service description says some Planner APIs in Microsoft Graph are metered, but the current Graph metered API list names only SharePoint and OneDrive assignSensitivityLabel, not a Planner API.' Cite https://learn.microsoft.com/graph/metered-api-list. | Source: https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description
- [supported, minor] controls[2].note / role: Access to the audit cmdlet needs the Audit Logs or View-Only Audit Logs role. | Found: To access audit cmdlets, you must be assigned the Audit Logs or View-Only Audit Logs roles in the Exchange admin center. | Fix: Replace the row note with 'Portal search needs the Audit Logs or View-Only Audit Logs role in Microsoft Purview; access to audit cmdlets needs one of those roles in the Exchange admin center. Run Search-UnifiedAuditLog in Exchange Online PowerShell.' Reference https://learn.microsoft.com/purview/audit-search. | Source: https://learn.microsoft.com/purview/audit-search
- [supported, minor] Governance controls / behaviour: Set-PlannerConfiguration has a tenant setting governing Copilot in Planner. | Found: To turn off Planner Agent and Planner Agent chat for all users: ... Set-PlannerConfiguration -AllowPlannerCopilot $false | Fix: Cite https://learn.microsoft.com/planner/turn-off-planner-agent for the sentence listing Planner tenant settings. | Source: https://learn.microsoft.com/planner/turn-off-planner-agent
- [supported, minor] Governance controls / behaviour: Set-PlannerConfiguration has a setting governing data flow to Dataverse. | Found: Set-PlannerConfiguration -AllowDataFlowToDataverse $false ... The AllowDataFlowToDataverse value returned by this command indicates whether users can convert basic plans. | Fix: Cite https://learn.microsoft.com/planner/allow-data-flow-to-dataverse for the sentence listing Planner tenant settings. | Source: https://learn.microsoft.com/planner/allow-data-flow-to-dataverse
- [supported, minor] Governance controls / behaviour: Set-PlannerConfiguration has a tenant setting governing roster creation. | Found: run the following command to disable the creation of Roster containers in your tenant ... Set-PlannerConfiguration -AllowRosterCreation $false | Fix: Cite https://learn.microsoft.com/planner/disable-roster-containers for the sentence listing Planner tenant settings. | Source: https://learn.microsoft.com/planner/disable-roster-containers
- [supported, minor] Governance controls / behaviour: Set-PlannerConfiguration has a tenant setting governing Teams channel access. | Found: run the following command to disable the Planner tab for shared and private channels in your tenant. ... Set-PlannerConfiguration -AllowTeamsChannelContainerAccess $false | Fix: Cite https://learn.microsoft.com/planner/disable-planner-tab-shared-private-channels for the sentence listing Planner tenant settings. | Source: https://learn.microsoft.com/planner/disable-planner-tab-shared-private-channels
- [supported, minor] Governance controls / behaviour: Set-PlannerConfiguration has a setting governing mobile push notifications. | Found: ## Disable direct-push notifications ... Set-PlannerConfiguration -AllowPlannerMobilePushNotifications $false | Fix: Cite https://learn.microsoft.com/planner/disabling-direct-push-planner-mobile-notifications for the sentence listing Planner tenant settings. | Source: https://learn.microsoft.com/planner/disabling-direct-push-planner-mobile-notifications
- [unsupported, minor] rationale: risk / behaviour: The new column reads no new data. | Found: Searched: "Planner" "Completion (%)" "permissions" "data"; Planner Completion column percentComplete Graph mapping Status existing tasks. Opened the roadmap, service description, Graph update reference and unified-plans blog; none states the new column's data-access boundaries. | Fix: Replace 'it reads no new data' with 'the roadmap describes no new data access'.
- [unsupported, minor] rationale: risk / behaviour: The new column acts on nothing by itself. | Found: Searched: Planner Completion column percentComplete Graph mapping Status existing tasks. Read the roadmap, Graph update reference and unified-plans blog; none describes the new column's autonomous behaviour or side effects. | Fix: Replace 'and acts on nothing by itself' with 'and no autonomous actions'. Together with the data-access correction, write 'Low. The roadmap describes a progress value users enter on tasks; it describes no new data access and no autonomous actions.'
-->
