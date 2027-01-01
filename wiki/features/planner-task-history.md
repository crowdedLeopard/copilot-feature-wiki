---
title: "Planner: task history shows what changed on a task and when"
slug: "planner-task-history"
roadmapId: 569933
topic: "modern-work"
products: ["Planner"]
summary: "Planner adds Task History for users licensed for it (Planner and Project Plan 3, Microsoft 365 Copilot, or existing Plan 5). No task-history switch is documented; the licence and Plan 3 trial settings decide who gets it."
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
  notes: "The Planner service description lists task history as included with Planner and Project Plan 3 and with Microsoft 365 Copilot, and not with Planner in Microsoft 365 suites or Planner Plan 1. Existing Plan 5 subscriptions include all Plan 3 capabilities. A 30-day Plan 3 trial also includes it."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["planner","licensing","license-requests","m365-copilot","microsoft-graph"]
sources:
  - title: "Microsoft Planner feature details"
    url: "https://learn.microsoft.com/planner/microsoft-planner-feature-details"
    kind: "learn"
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
  - title: "Metered APIs and services in Microsoft Graph"
    url: "https://learn.microsoft.com/graph/metered-api-list"
    kind: "learn"
  - title: "Turn off or restrict access to Planner Agent and Planner Agent chat in Planner"
    url: "https://learn.microsoft.com/planner/turn-off-planner-agent"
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
    note: "Per the Planner service description, existing Plan 5 subscriptions include all Plan 3 capabilities; Microsoft 365 suites and Planner Plan 1 do not include task history."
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
updated: "2026-12-21"
roadmapModified: "2026-10-26T23:15:50"
changes:
  - date: "2026-12-07"
    note: "New briefing: Task History licensing (Plan 3 or Microsoft 365 Copilot), the trial route to it, the beta Graph history API and the controls that decide who gets it."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 61 statements contradicted, 6 unconfirmed; taken offline until corrected"
  - date: "2026-12-07"
    note: "Corrected licensing to include existing Plan 5 subscriptions, removed unsupported claims about what the Planner view shows and whom it attributes edits to, qualified the Graph snapshots and cited Graph's metered API list."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 63 statements confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 61 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-21"
    note: "Corrected What's changing: Microsoft Learn now describes task history as recording edits, assignments and status updates, with who made each change and when."
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 74 statements confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 71 statements confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 78 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 78
  confirmed: 78
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "e04fd5cd85b150d4841b7db161b36045"
---

## What's changing

Planner is adding Task History, which, in the roadmap item's words, helps keep teams up to date on changes made to a task: people can view recent activity to see what changed, when it changed, and track progress over time. [Microsoft Learn](https://learn.microsoft.com/planner/microsoft-planner-feature-details) describes task history as recording edits, assignments and status updates, showing who made each change and when it occurred.

Microsoft's [Planner service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description) lists task history under monitoring, tracking and insights as included with Planner and Project Plan 3 and with Microsoft 365 Copilot, and not with the Planner capabilities included in Microsoft 365 suites or with Planner Plan 1. Existing Planner and Project Plan 5 subscriptions include all Plan 3 capabilities. The [Planner for admins](https://learn.microsoft.com/planner/planner-for-admins) page gives task history as an example of what users with Microsoft Copilot can use in unified plans, where the capabilities available to each member depend on their own licence. Microsoft has not stated whether Task History is on by default for licensed users when it reaches a tenant.

Microsoft Graph already has a beta [List historyItems](https://learn.microsoft.com/graph/api/plannerplan-list-historyitems?view=graph-rest-beta) operation that gets the history of changes made to tasks within a plan. Each history item records the type of event (created, updated, deleted, undeleted or moved), when it occurred, the user or application that made the change, and snapshots of the task before and after it. The [before-state snapshot](https://learn.microsoft.com/graph/api/resources/taskhistoryitem?view=graph-rest-beta) is null for creation and undeletion events, and the after-state snapshot is null for deletion events. Microsoft does not support beta APIs in production applications.

The roadmap lists the item as Rolling out for General Availability, with a target of October CY2026, in the Worldwide (Standard Multi-Tenant) cloud, on the web and in Teams.

## Why it matters

Task History gives each task a record of recent task activity, which the roadmap describes as seeing what changed and when. That helps plan owners settle disputes about status without asking around. Confirm during rollout how the Planner view displays the identity of the person who made a change, and explain it to teams before they find it themselves.

The licence is the real control. Task history is included with Planner and Project Plan 3 and Microsoft 365 Copilot. Existing Planner and Project Plan 5 subscriptions include all Plan 3 capabilities; Microsoft 365 suites alone and Planner Plan 1 do not include task history. Expect questions from mixed-licence teams, and expect some users to start a Plan 3 trial to get it. Microsoft has not stated what happens on arrival; no source says behaviour changes for users without one of those licences.

## Risk assessment

**Data exposure**
- Through Microsoft Graph, each history item carries a snapshot of the task state before the change and after it (the before-state snapshot is null for creation and undeletion events; the after-state snapshot is null for deletion events), so a value someone overwrote remains readable to anyone or any app that can read the plan's history. Microsoft Learn does not describe whether the Task History view in Planner shows the same detail.
- The List historyItems reference gives Tasks.Read (delegated) and Tasks.Read.All (application) as its least privileged permissions, so apps already granted Tasks.Read.All meet the permission the reference lists for reading task history across plans.

**Security & identity**
- In the beta Graph history resource, actor identifies the user or application that performed the change; the Planner screen's treatment of application edits is not documented.

**Autonomy & actions**
- No change: Task History records and displays changes. The Graph resource lists only a List method, and neither the roadmap nor Learn describes it acting on tasks.

**Change & support**
- Task history is included with Planner and Project Plan 3 and Microsoft 365 Copilot. Existing Planner and Project Plan 5 subscriptions include all Plan 3 capabilities; Microsoft 365 suites alone and Planner Plan 1 do not include task history. Members of the same unified plan can hold different licences, and what each member can use depends on their own licence; expect helpdesk questions about why.
- Planner prompts users to start a 30-day Planner and Project Plan 3 trial, which includes task history, and at the end of the trial they can request a licence from their administrator. Self-service trials are enabled by default, so licence requests can follow without any admin decision.

## Cost and licensing

- **Licence.** The [Planner service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description) lists task history as "Yes" for Planner and Project Plan 3 and Microsoft 365 Copilot, and "No" for Planner included in Microsoft 365 and for Planner Plan 1. Existing Planner and Project Plan 5 subscriptions include all Plan 3 capabilities. The table "may change without notice".
- **Trials.** According to [Understand Planner trials and license assignments](https://learn.microsoft.com/planner/understand-planner-trial-and-license-assignments), users who follow the prompts in Planner get a 30-day Planner and Project Plan 3 trial at no cost, and Plan 3 includes task history. At the end of the trial they can request a Plan 3 licence from their administrator.
- **Meter.** The service description notes that some Planner APIs in Microsoft Graph are metered without naming them; the List historyItems reference does not say whether it is one of them. Microsoft Graph's [metered API list](https://learn.microsoft.com/graph/metered-api-list) currently lists only SharePoint and OneDrive assignSensitivityLabel, so these Microsoft pages do not give a consistent account of Planner API metering.
- **Indirect costs.** Admin time to answer licence requests and explain mixed-licence behaviour to plan owners.

## Scope

- **Users:** task history is included with Planner and Project Plan 3 and Microsoft 365 Copilot. Existing Planner and Project Plan 5 subscriptions include all Plan 3 capabilities; Microsoft 365 suites alone and Planner Plan 1 do not include task history. Users on a Planner and Project Plan 3 trial also get it.
- **Plans:** unified plans do not require every member to have the same licence; what each member can use depends on their own licence.
- **Cloud:** Worldwide (Standard Multi-Tenant), per the roadmap record. The beta List historyItems API is listed for the global service only, not US Government L4, US Government L5 (DOD) or China operated by 21Vianet.
- **Platforms:** Web, and Teams and Surface Devices, per the roadmap record.
- **Roles:** the self-service trials setting needs a Global Administrator, per its Learn page.

## Governance guidance

### Before rollout
- Count which users hold Planner and Project Plan 3, Microsoft 365 Copilot or an existing Planner and Project Plan 5 subscription in Microsoft 365 admin center > Billing > Licenses, since those are the users the service description covers for task history.
- Decide whether users may start Planner and Project Plan 3 trials, which include task history, and set the product under Settings > Org settings > Services > Self-service trials and purchases; allow up to 72 hours for the change.
- Tell plan owners that task history depends on each member's own licence in a unified plan, and confirm during rollout how the Planner view displays the identity of the person who made a change.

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
<tr><td data-label="Control"><strong>Which users hold a licence that includes task history (Planner and Project Plan 3 or Microsoft 365 Copilot)</strong><br><small>User</small><br><small class="controls__note">Per the Planner service description, existing Plan 5 subscriptions include all Plan 3 capabilities; Microsoft 365 suites and Planner Plan 1 do not include task history.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can start a Planner and Project Plan 3 trial or buy it themselves</strong><br><small>Tenant</small><br><small class="controls__note">Global Administrator required for the admin center steps. Changes can take up to 72 hours. Users can still request a licence.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org settings › Services › Self-service trials and purchases › product › Do not allow <a href="https://learn.microsoft.com/microsoft-365/commerce/subscriptions/manage-self-service-purchases-admins" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-MSCommerceProductPolicy -PolicyId AllowSelfServicePurchase -ProductId &lt;ProductId&gt; -Enabled $False</code> <a href="https://learn.microsoft.com/microsoft-copilot-studio/admin-block-viral-signups" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Planner is available at all (coarse alternative; not specific to task history)</strong><br><small>Tenant</small><br><small class="controls__note">The Teams block covers Planner in Teams. The PowerShell switch covers basic plans in Teams and on the web and other Planner endpoints; premium plans have a separate page.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › Planner › Block <a href="https://learn.microsoft.com/microsoftteams/manage-planner-app" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PlannerConfiguration -IsPlannerAllowed $false</code> <a href="https://learn.microsoft.com/planner/disable-planner" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no switch that turns Task History on or off on its own at the time of writing (December 2026); the Planner admin pages document a [separate switch for Planner Agent](https://learn.microsoft.com/planner/turn-off-planner-agent) but none for task history. Who gets task history is decided by licence: assign or remove Planner and Project Plan 3 or Microsoft 365 Copilot. Licence requests that follow a trial are accepted or denied on the Requests tab under Billing > Licenses, as described in [Understand Planner trials and license assignments](https://learn.microsoft.com/planner/understand-planner-trial-and-license-assignments).

The self-service setting is per product and covers both trials and purchases; [Microsoft's Project trials page](https://learn.microsoft.com/project-for-the-web/manage-self-service-purchases-org-trials-for-msproject) says that with trials disabled users can still request a licence. The Planner off switches remove Planner itself, not task history: the PowerShell switch applies to basic plans in Teams and on the web and to other Planner endpoints, with premium plans covered on a separate page, and blocking the app in the Teams admin center covers Planner in Teams.

## Open questions

- Is Task History on by default for every licensed user when it reaches the tenant, or does a plan owner or admin choose? Watch Message center and the Planner for admins page.
- How long does Planner keep task history, and do Microsoft Purview retention and eDiscovery for Planner cover it?
- Can a plan owner or administrator hide or clear the history of a task or plan?
- Does the Task History view show the same before-and-after values that the Graph historyItems snapshots carry?
- When will List historyItems reach Microsoft Graph v1.0, and the US Government clouds?

<!-- rationale
risk: Low. Task History records and shows changes to tasks inside plans users already work in and takes no actions. The roadmap describes viewing task changes, and the beta Graph history resources expose earlier task values and actor identities.
cost: Medium. The Planner service description includes task history with Planner and Project Plan 3 and Microsoft 365 Copilot, not with the Planner included in Microsoft 365 suites or Planner Plan 1, so extending it to users on those means buying one of those licences.
impact: Medium. Task history is included with Planner and Project Plan 3 and Microsoft 365 Copilot. Existing Planner and Project Plan 5 subscriptions include all Plan 3 capabilities; Microsoft 365 suites alone and Planner Plan 1 do not include task history. Mixed-licence plans will notice.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].api; Governance controls table / command: Update-MSCommerceProductPolicy -PolicyId AllowSelfServicePurchase -ProductId <ProductId> -Enabled $False disables a product's self-service trials and purchases. | Found: Update-MSCommerceProductPolicy -PolicyId AllowSelfServicePurchase -ProductId <ProductId> -Enabled $False When you disable self-service purchase for a product, users can't sign up for trials or purchase licenses independently for that product. | Fix: The MSCommerce reference instead uses -Value "Disabled". Replace controls[2].api.call and its rendered copy with 'Update-MSCommerceProductPolicy -PolicyId AllowSelfServicePurchase -ProductId <ProductId> -Value "Disabled"'; set its docs link to https://learn.microsoft.com/microsoft-365/commerce/subscriptions/allowselfservicepurchase-powershell and cite that page. | Source: https://learn.microsoft.com/microsoft-copilot-studio/admin-block-viral-signups
-->
