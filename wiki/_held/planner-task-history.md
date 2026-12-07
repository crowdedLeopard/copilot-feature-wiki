---
title: "Planner: task history shows what changed on a task, when and by whom"
slug: "planner-task-history"
roadmapId: 569933
topic: "modern-work"
products: ["Planner"]
summary: "Planner adds Task History for users licensed for it (Planner and Project Plan 3 or Microsoft 365 Copilot). No task-history switch is documented; the licence and Plan 3 trial settings decide who gets it."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Teams and Surface Devices","Web"]
targetDate: "October CY2026"
previewDate: null
risk: "low"
cost: "medium"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "add-on"
  notes: "The Planner service description lists task history as included with Planner and Project Plan 3 and with Microsoft 365 Copilot, and not with Planner in Microsoft 365 suites or Planner Plan 1. A 30-day Plan 3 trial also includes it."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["planner","licensing","license-requests","m365-copilot","microsoft-graph"]
sources:
  - title: "Microsoft Planner service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description"
    kind: "learn"
  - title: "Microsoft Planner for admins"
    url: "https://learn.microsoft.com/planner/planner-for-admins"
    kind: "learn"
  - title: "Understand Planner trials and license assignments"
    url: "https://learn.microsoft.com/planner/understand-planner-trial-and-license-assignments"
    kind: "learn"
  - title: "List historyItems"
    url: "https://learn.microsoft.com/graph/api/plannerplan-list-historyitems?view=graph-rest-beta"
    kind: "learn"
  - title: "plannerHistoryItem resource type"
    url: "https://learn.microsoft.com/graph/api/resources/plannerhistoryitem?view=graph-rest-beta"
    kind: "learn"
  - title: "taskHistoryItem resource type"
    url: "https://learn.microsoft.com/graph/api/resources/taskhistoryitem?view=graph-rest-beta"
    kind: "learn"
  - title: "Manage self-service purchases and organizational trials for Microsoft Project"
    url: "https://learn.microsoft.com/project-for-the-web/manage-self-service-purchases-org-trials-for-msproject"
    kind: "learn"
  - title: "Self-service purchase FAQ"
    url: "https://learn.microsoft.com/microsoft-365/commerce/subscriptions/self-service-purchase-faq"
    kind: "learn"
  - title: "Microsoft 365 Roadmap: Planner: Task History"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=569933"
    kind: "roadmap"
  - title: "Which users hold a licence that includes task history (Planner and Project Plan 3 or Microsoft 365 Copilot) (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a licence that includes task history (Planner and Project Plan 3 or Microsoft 365 Copilot) (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Whether users can start a Planner and Project Plan 3 trial or buy it themselves (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/commerce/subscriptions/manage-self-service-purchases-admins"
    kind: "learn"
  - title: "Whether users can start a Planner and Project Plan 3 trial or buy it themselves (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/admin-block-viral-signups"
    kind: "learn"
  - title: "Whether Planner is available at all (coarse alternative; not specific to task history) (Teams admin center)"
    url: "https://learn.microsoft.com/microsoftteams/manage-planner-app"
    kind: "learn"
  - title: "Whether Planner is available at all (coarse alternative; not specific to task history) (PowerShell)"
    url: "https://learn.microsoft.com/planner/disable-planner"
    kind: "learn"
videos: []
related: ["licensing","planner-local-custom-fields-columns","planner-track-task-progress-with-the-completion-field","planner-task-hierarchy-for-unified-plans"]
controls:
  - governs: "Switch that turns Task History on or off on its own, for the tenant or for users"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no task-history setting at the time of writing (December 2026). The licence rows below decide who gets it."
  - governs: "Which users hold a licence that includes task history (Planner and Project Plan 3 or Microsoft 365 Copilot)"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Per the Planner service description, Microsoft 365 suites and Planner Plan 1 do not include task history."
  - governs: "Whether users can start a Planner and Project Plan 3 trial or buy it themselves"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Org settings > Services > Self-service trials and purchases > product > Do not allow"
      docs: "https://learn.microsoft.com/microsoft-365/commerce/subscriptions/manage-self-service-purchases-admins"
    api:
      kind: "powershell"
      call: "Update-MSCommerceProductPolicy -PolicyId AllowSelfServicePurchase -ProductId <ProductId> -Enabled $False"
      docs: "https://learn.microsoft.com/microsoft-copilot-studio/admin-block-viral-signups"
    note: "Global Administrator required for the admin center steps. Changes can take up to 72 hours. Users can still request a licence."
  - governs: "Whether Planner is available at all (coarse alternative; not specific to task history)"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > Planner > Block"
      docs: "https://learn.microsoft.com/microsoftteams/manage-planner-app"
    api:
      kind: "powershell"
      call: "Set-PlannerConfiguration -IsPlannerAllowed $false"
      docs: "https://learn.microsoft.com/planner/disable-planner"
    note: "The Teams block covers Planner in Teams. The PowerShell switch covers basic plans in Teams and on the web and other Planner endpoints; premium plans have a separate page."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-10-26T23:15:50"
changes:
  - date: "2026-12-07"
    note: "New briefing: Task History licensing (Plan 3 or Microsoft 365 Copilot), the trial route to it, the beta Graph history API and the controls that decide who gets it."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 61 statements contradicted, 6 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-07"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 61
  confirmed: 54
  unconfirmed: 6
  contradicted: 1
  attempts: 1
  hash: "2900a6fa14f9f5f21bb98e3aecfea728"
---

## What's changing

Planner is adding Task History, which, in the roadmap item's words, helps keep teams up to date on changes made to a task: people can view recent activity to see what changed, when it changed, and track progress over time. Microsoft Learn does not yet describe the Task History screens, so what follows about what users see is the roadmap's description.

Microsoft's [Planner service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description) lists task history under monitoring, tracking and insights as included with Planner and Project Plan 3 and with Microsoft 365 Copilot, and not with the Planner capabilities included in Microsoft 365 suites or with Planner Plan 1. The [Planner for admins](https://learn.microsoft.com/planner/planner-for-admins) page gives task history as an example of what users with Microsoft Copilot can use in unified plans, where the capabilities available to each member depend on their own licence. Microsoft has not stated whether Task History is on by default for licensed users when it reaches a tenant.

Microsoft Graph already has a beta [List historyItems](https://learn.microsoft.com/graph/api/plannerplan-list-historyitems?view=graph-rest-beta) operation that gets the history of changes made to tasks within a plan. Each history item records the type of event (created, updated, deleted, undeleted or moved), when it occurred, the user or application that made the change, and snapshots of the task before and after it. Microsoft does not support beta APIs in production applications.

The roadmap lists the item as Rolling out for General Availability, with a target of October CY2026, in the Worldwide (Standard Multi-Tenant) cloud, on the web and in Teams.

## Why it matters

Task History gives each task an attributed trail: who moved a due date, who marked a task complete, what a field said before. That helps plan owners settle disputes about status without asking around, and it also means colleagues can see each other's edits attributed by name, which is worth explaining to teams before they find it themselves.

The licence is the real control. In a unified plan, members with Planner and Project Plan 3 or Microsoft 365 Copilot get task history and others do not, so expect questions from mixed-licence teams, and expect some users to start a Plan 3 trial to get it. Microsoft has not stated what happens on arrival; no source says behaviour changes for users without either licence.

## Risk assessment

**Data exposure**
- Through Microsoft Graph, each history item carries a snapshot of the task state before the change and after it, so a value someone overwrote remains readable to anyone or any app that can read the plan's history. Microsoft Learn does not describe whether the Task History view in Planner shows the same detail.
- The List historyItems reference gives Tasks.Read (delegated) and Tasks.Read.All (application) as its least privileged permissions, so apps already granted Tasks.Read.All meet the permission the reference lists for reading task history across plans.

**Security & identity**
- Each history item identifies the user or application that made the change, which makes edits by connected apps and flows visible alongside edits by people.

**Autonomy & actions**
- No change: Task History records and displays changes. The Graph resource lists only a List method, and neither the roadmap nor Learn describes it acting on tasks.

**Change & support**
- Members of the same unified plan can hold different licences, so some see task history and some do not; expect helpdesk questions about why.
- Planner prompts users to start a 30-day Planner and Project Plan 3 trial, which includes task history, and at the end of the trial they can request a licence from their administrator. Self-service trials are enabled by default, so licence requests can follow without any admin decision.

## Cost and licensing

- **Licence.** The [Planner service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description) lists task history as "Yes" for Planner and Project Plan 3 and Microsoft 365 Copilot, and "No" for Planner included in Microsoft 365 and for Planner Plan 1. The table "may change without notice".
- **Trials.** According to [Understand Planner trials and license assignments](https://learn.microsoft.com/planner/understand-planner-trial-and-license-assignments), users who follow the prompts in Planner get a 30-day Planner and Project Plan 3 trial at no cost, and Plan 3 includes task history. At the end of the trial they can request a Plan 3 licence from their administrator.
- **Meter.** The service description notes that some Planner APIs in Microsoft Graph are metered without naming them; the List historyItems reference does not say whether it is one of them.
- **Indirect costs.** Admin time to answer licence requests and explain mixed-licence behaviour to plan owners.

## Scope

- **Users:** holders of Planner and Project Plan 3 or Microsoft 365 Copilot, per the service description, and users on a Planner and Project Plan 3 trial.
- **Plans:** unified plans do not require every member to have the same licence; what each member can use depends on their own licence.
- **Cloud:** Worldwide (Standard Multi-Tenant), per the roadmap record. The beta List historyItems API is listed for the global service only, not US Government L4, US Government L5 (DOD) or China operated by 21Vianet.
- **Platforms:** Web, and Teams and Surface Devices, per the roadmap record.
- **Roles:** the self-service trials setting needs a Global Administrator, per its Learn page.

## Governance guidance

### Before rollout
- Count which users hold Planner and Project Plan 3 or Microsoft 365 Copilot in Microsoft 365 admin center > Billing > Licenses, since those are the users the service description lists for task history.
- Decide whether users may start Planner and Project Plan 3 trials, which include task history, and set the product under Settings > Org settings > Services > Self-service trials and purchases; allow up to 72 hours for the change.
- Tell plan owners that task history depends on each member's own licence in a unified plan, and that it attributes each change to the person or app that made it.

### At rollout
- Open a task in Planner on the web and in Teams with a licensed account and an unlicensed one, and record what each sees, so the helpdesk can answer mixed-licence questions.
- Assign licences through Billing > Licenses > product > Assign licenses, or Set-MgUserLicense, to the teams that need task history, rather than relying on trials.

### After rollout
- Review the self-service trial setting again once trial users reach day 30 and start requesting Planner and Project Plan 3 licences.
- Recheck the Planner service description, which may change without notice, for changes to which licences include task history.
- Check whether List historyItems has reached Microsoft Graph v1.0 before building reports on it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Switch that turns Task History on or off on its own, for the tenant or for users</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no task-history setting at the time of writing (December 2026). The licence rows below decide who gets it.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users hold a licence that includes task history (Planner and Project Plan 3 or Microsoft 365 Copilot)</strong><br><small>User</small><br><small class="controls__note">Per the Planner service description, Microsoft 365 suites and Planner Plan 1 do not include task history.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can start a Planner and Project Plan 3 trial or buy it themselves</strong><br><small>Tenant</small><br><small class="controls__note">Global Administrator required for the admin center steps. Changes can take up to 72 hours. Users can still request a licence.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org settings › Services › Self-service trials and purchases › product › Do not allow <a href="https://learn.microsoft.com/microsoft-365/commerce/subscriptions/manage-self-service-purchases-admins" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-MSCommerceProductPolicy -PolicyId AllowSelfServicePurchase -ProductId &lt;ProductId&gt; -Enabled $False</code> <a href="https://learn.microsoft.com/microsoft-copilot-studio/admin-block-viral-signups" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Planner is available at all (coarse alternative; not specific to task history)</strong><br><small>Tenant</small><br><small class="controls__note">The Teams block covers Planner in Teams. The PowerShell switch covers basic plans in Teams and on the web and other Planner endpoints; premium plans have a separate page.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › Planner › Block <a href="https://learn.microsoft.com/microsoftteams/manage-planner-app" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PlannerConfiguration -IsPlannerAllowed $false</code> <a href="https://learn.microsoft.com/planner/disable-planner" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no switch that turns Task History on or off on its own at the time of writing (December 2026); the Planner admin pages document a separate switch for Planner Agent but none for task history. Who gets task history is decided by licence: assign or remove Planner and Project Plan 3 or Microsoft 365 Copilot. Licence requests that follow a trial are accepted or denied on the Requests tab under Billing > Licenses, as described in [Understand Planner trials and license assignments](https://learn.microsoft.com/planner/understand-planner-trial-and-license-assignments).

The self-service setting is per product and covers both trials and purchases; [Microsoft's Project trials page](https://learn.microsoft.com/project-for-the-web/manage-self-service-purchases-org-trials-for-msproject) says that with trials disabled users can still request a licence. The Planner off switches remove Planner itself, not task history: the PowerShell switch applies to basic plans in Teams and on the web and to other Planner endpoints, with premium plans covered on a separate page, and blocking the app in the Teams admin center covers Planner in Teams.

## Open questions

- Is Task History on by default for every licensed user when it reaches the tenant, or does a plan owner or admin choose? Watch Message center and the Planner for admins page.
- How long does Planner keep task history, and do Microsoft Purview retention and eDiscovery for Planner cover it?
- Can a plan owner or administrator hide or clear the history of a task or plan?
- Does the Task History view show the same before-and-after values that the Graph historyItems snapshots carry?
- When will List historyItems reach Microsoft Graph v1.0, and the US Government clouds?

<!-- rationale
risk: Low. Task History records and shows changes to tasks inside plans users already work in; it moves no data out and takes no actions, though it makes earlier values and who changed them easier to see.
cost: Medium. The Planner service description includes task history with Planner and Project Plan 3 and Microsoft 365 Copilot, not with the Planner included in Microsoft 365 suites, so extending it to other users means buying one of those licences.
impact: Medium. Plan members who hold Planner and Project Plan 3 or Microsoft 365 Copilot notice it; members without either licence do not get task history, which mixed-licence plans will notice.
-->

<!-- verifier-findings (2026-12-07, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters; Risk assessment: Change & support; Scope: Users; rationale: impact / licensing: Members without either Planner and Project Plan 3 or Microsoft 365 Copilot do not get task history. | Found: Existing customers may continue to use their subscriptions in line with applicable renewal and lifecycle policies. Plan 5 includes all Planner and Project Plan 3 capabilities, plus the following: | Fix: Replace the exclusive licensing statements, including Scope: Users and the impact rationale, with: 'Task history is included with Planner and Project Plan 3 and Microsoft 365 Copilot. Existing Planner and Project Plan 5 subscriptions include all Plan 3 capabilities; Microsoft 365 suites alone and Planner Plan 1 do not include task history.' Use the already-cited Planner service description. Do not direct existing Plan 5 holders to buy another licence. | Source: https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description
- [unsupported, major] Why it matters / behaviour: The new Planner Task History experience shows who changed a task's due date. | Found: Searched: Planner view task history due date completed changes author unified plans; "Planner" "task history" "screen". Read roadmap, Planner for admins and Graph history resources. Graph actor and dueDateTime properties do not document the new Planner screen. | Fix: Replace 'who moved a due date' with 'recent task activity', attributed to the roadmap. Do not describe due-date attribution in the new Planner screen as confirmed.
- [unsupported, major] Why it matters / behaviour: The new Planner Task History experience shows who marked a task complete. | Found: Searched: Planner view task history due date completed changes author unified plans. Read Planner for admins, service description, List historyItems and taskHistoryItem. The Graph snapshots document completion fields, not what the new Planner view displays. | Fix: Remove 'who marked a task complete' from the description of the new Planner experience. Keep the roadmap's narrower description of seeing what changed and when.
- [unsupported, major] Why it matters / behaviour: The new Planner Task History experience shows what a field said before. | Found: Searched: "Planner" "task history" "view" "changed"; "Planner" "task history" "screen". Read Planner for admins and taskHistoryItem. oldData documents a beta API snapshot, not the contents of the new Planner screen. | Fix: Remove 'what a field said before' from Why it matters. Retain the separately sourced beta Graph oldData description and the existing open question about UI parity.
- [unsupported, major] title; Why it matters; Governance guidance: Before rollout; rationale: risk / behaviour: The new Planner screen attributes colleagues' edits by name. | Found: Searched: "Planner" "task history" "by name"; Planner view task history changes author unified plans. Read roadmap, Planner for admins and Graph history references. The roadmap states what and when; Graph actor identity does not establish named attribution in the UI. | Fix: Remove 'and by whom' from the title. Replace named-attribution assertions in Why it matters, Before rollout and the risk rationale with: 'Confirm during rollout how the Planner view displays the identity of the person who made a change.'
- [unsupported, major] Risk assessment: Security & identity; Governance guidance: Before rollout / behaviour: Planner makes connected-app and flow edits visible alongside people's edits. | Found: Searched: Planner task history view changes author unified plans; "Planner" "task history" "by name". Read plannerHistoryItem, taskHistoryItem and Planner for admins. The API actor property supports application identity, not this claim about Planner's display. | Fix: Replace the display assertion with: 'In the beta Graph history resource, actor identifies the user or application that performed the change; the Planner screen's treatment of application edits is not documented.' Apply the same narrowing to Before rollout.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Risk assessment: Data exposure / behaviour: Task history items carry a snapshot of the task state before a change. | Found: oldData | plannerTaskData | A snapshot of the task state before the change. This property is `null` for creation and undeletion events. | Fix: Qualify the before-state statement with: 'The before-state snapshot is null for creation and undeletion events.' | Source: https://learn.microsoft.com/graph/api/resources/taskhistoryitem?view=graph-rest-beta
- [supported, minor] What's changing; Risk assessment: Data exposure / behaviour: Task history items carry a snapshot of the task state after a change. | Found: newData | plannerTaskData | A snapshot of the task state after the change. This property is `null` for deletion events. | Fix: Qualify the after-state statement with: 'The after-state snapshot is null for deletion events.' | Source: https://learn.microsoft.com/graph/api/resources/taskhistoryitem?view=graph-rest-beta
- [supported, minor] Cost and licensing: Meter / cost: The Planner service description says some Planner Graph APIs are metered without naming them. | Found: Some Planner APIs in Microsoft Graph are metered. For more information, see Microsoft Graph overview. | Fix: Keep the attribution but add: 'Microsoft Graph's metered API list currently lists only SharePoint and OneDrive assignSensitivityLabel, so these Microsoft pages do not give a consistent account of Planner API metering.' Cite https://learn.microsoft.com/graph/metered-api-list. Do not infer a rate or no charge for historyItems. | Source: https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description
- [supported, minor] Governance controls / behaviour: Microsoft documents a separate switch for Planner Agent. | Found: To turn off Planner Agent and Planner Agent chat for all users: Set-PlannerConfiguration -AllowPlannerCopilot $false | Fix: Cite https://learn.microsoft.com/planner/turn-off-planner-agent for the sentence about a separate Planner Agent switch, or remove that comparison. | Source: https://learn.microsoft.com/planner/turn-off-planner-agent
- [unsupported, minor] rationale: risk / behaviour: Task History moves no data out of existing plan boundaries. | Found: Searched: site:learn.microsoft.com/planner "task history" "data" "boundary". Read roadmap, Planner for admins, service description, Planner in Purview and Graph history references. No feature-specific statement establishes that data-boundary guarantee. | Fix: Remove 'it moves no data out' from the risk rationale. Retain the narrower documented premise: 'The roadmap describes viewing task changes, and the beta Graph history resources expose earlier task values and actor identities.'
-->
