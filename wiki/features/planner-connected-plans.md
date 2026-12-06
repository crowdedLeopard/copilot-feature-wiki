---
title: "Planner: Connected Plans link related plans across projects"
slug: "planner-connected-plans"
roadmapId: 569929
topic: "modern-work"
products: ["Planner"]
summary: "Microsoft plans to let teams link related Planner plans. The Planner service description lists connected plans as a Planner and Project Plan 3 capability, view only with Microsoft 365 or Planner Plan 1. No dedicated admin switch is documented."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Teams and Surface Devices","Web"]
targetDate: "September CY2026"
previewDate: null
risk: "low"
cost: "medium"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "add-on"
  notes: "The Planner service description lists connected plans as Yes for Planner and Project Plan 3, View only for Planner included in Microsoft 365 and for Planner Plan 1, and No for Microsoft 365 Copilot. Existing Planner and Project Plan 5 subscriptions include all Plan 3 capabilities. It is currently available only in unified plans."
audiences: ["m365-admin","service-owner","finops"]
tags: ["planner","licensing","teams","powershell"]
sources:
  - title: "Microsoft 365 Roadmap: Planner: Connected Plans"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=569929"
    kind: "roadmap"
  - title: "Microsoft Planner service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description"
    kind: "learn"
  - title: "Microsoft Planner for admins"
    url: "https://learn.microsoft.com/planner/planner-for-admins"
    kind: "learn"
  - title: "Turn off Planner for your organization"
    url: "https://learn.microsoft.com/planner/disable-planner"
    kind: "learn"
  - title: "Manage the Planner app for your organization in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/manage-planner-app"
    kind: "learn"
  - title: "Buy or remove licenses for a Microsoft business subscription"
    url: "https://learn.microsoft.com/microsoft-365/commerce/licenses/buy-licenses?view=o365-worldwide"
    kind: "learn"
  - title: "Update-M365TeamsApp"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "learn"
  - title: "Turn off Outlook calendar sync in Planner for your organization"
    url: "https://learn.microsoft.com/planner/turn-off-outlook-calendar-sync"
    kind: "learn"
  - title: "Disable the creation of Roster containers in your organization's Planner tenant"
    url: "https://learn.microsoft.com/planner/disable-roster-containers"
    kind: "learn"
  - title: "Disable Planner tab in shared and private channels"
    url: "https://learn.microsoft.com/planner/disable-planner-tab-shared-private-channels"
    kind: "learn"
  - title: "Turn off or restrict access to Planner Agent and Planner Agent chat in Planner"
    url: "https://learn.microsoft.com/planner/turn-off-planner-agent"
    kind: "learn"
  - title: "Which users hold Planner and Project Plan 3, listed as Yes for connected plans (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold Planner and Project Plan 3, listed as Yes for connected plans (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["planner-sprints-and-backlogs-in-unified-plans","planner-task-hierarchy-for-unified-plans","planner-local-custom-fields-columns","licensing","planner-capacity-view"]
controls:
  - governs: "Which users hold Planner and Project Plan 3, listed as Yes for connected plans"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Service description: Yes for Planner and Project Plan 3; View only for Microsoft 365 and Planner Plan 1; No for Microsoft 365 Copilot. Existing Plan 5 subscriptions include all Plan 3 capabilities."
  - governs: "Tenant-wide switch for connected plans"
    scope: "tenant"
    ui: null
    api: null
    note: "Not documented at the time of writing (December 2026); Set-PlannerConfiguration has no documented connected-plans parameter."
  - governs: "Whether basic plans in Planner in Teams and Web, and all plans in other Planner endpoints, are available"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-PlannerConfiguration -IsPlannerAllowed $false"
      docs: "https://learn.microsoft.com/planner/disable-planner"
    note: "Global admin. Applies to basic plans in Teams and web and other Planner endpoints; premium plans are covered by Project for the web."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-08-25T23:13:41"
changes:
  - date: "2026-12-06"
    note: "New briefing: connected plans are listed in the Planner service description as a Planner and Project Plan 3 capability; no dedicated admin switch is documented."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 47 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Corrected: Planner and Project Plan 5 noted as including all Plan 3 capabilities; licence assignment no longer described as a spending cap; IsPlannerAllowed scope narrowed; Teams app block row removed."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 55 statements confirmed"
version: 2
verification:
  status: "verified"
  date: "2026-12-06"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 55
  confirmed: 55
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "2a9f186ff6dce085a39b0e44afc6a3a1"
---

## What's changing

Microsoft plans to let teams link related Planner plans together as Connected Plans, so that people can move from one plan to another and find related work across projects and initiatives. The roadmap item lists Teams and Surface Devices and Web as platforms, the Worldwide (Standard Multi-Tenant) cloud, and General Availability as the release phase.

Microsoft Learn has no page that describes how a connection is made, who can make one, or what a person sees in a connected plan they are not a member of, so what follows about behaviour is the roadmap's description. The [Microsoft Planner service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description) already lists **Connected plans** in its feature table: **Yes** for Planner and Project Plan 3, **View only** for Planner included in Microsoft 365 and for Planner Plan 1, and **No** for Microsoft 365 Copilot. Its footnote says the capability is currently available only in unified plans; [Microsoft Planner for admins](https://learn.microsoft.com/planner/planner-for-admins) says basic plans are now unified plans.

The roadmap record gives the status as In development, with a target of September CY2026. That target has passed (this briefing is dated December 2026) and the status has not moved, while the service description already lists the capability. Treat the service description as Microsoft's statement of who is entitled, and the roadmap status as the signal for whether it has reached tenants.

## Why it matters

The decision this change puts in front of a service owner is licensing more than risk. Linking plans is listed as a Planner and Project Plan 3 capability, so project managers who want to group related plans will ask for that licence, and those who already hold it may start linking plans that colleagues on Microsoft 365 licences can only view. Planner for admins says a unified plan doesn't require every member to have the same licence and that each user's capabilities depend on their assigned licence, so expect mixed teams in which only some members can change connections.

Microsoft has not stated what happens on arrival: whether connected plans appear for licensed users automatically, or whether any tenant setting governs them. No source says existing plans change. Microsoft Learn documents no setting specific to connected plans at the time of writing (December 2026), so the controls available are licence assignment and the switches that govern Planner more broadly.

## Risk assessment

**Data exposure**
- A connection points from one plan to another. Microsoft has not documented whether someone who can open one plan sees the name or tasks of a connected plan they are not a member of. Confirm how access is checked before teams link plans whose names or contents are sensitive.

**Security & identity**
- No change described: the roadmap item covers linking and navigation between plans, and names no new sign-in, sharing or permission setting.

**Autonomy & actions**
- No change: the roadmap item describes something a person does (linking plans), with nothing that runs on its own.

**Change & support**
- Users with Microsoft 365 or Planner Plan 1 licences are listed as view only for connected plans. Expect questions from people who can see a connection but cannot create or change one, and route them to the licence decision in the first row of the controls table.

## Cost and licensing

**Licence.** The [Microsoft Planner service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description) lists connected plans as **Yes** for Planner and Project Plan 3, **View only** for Planner included in Microsoft 365 and for Planner Plan 1, and **No** for Microsoft 365 Copilot. The same page describes Planner Plan 1 and Planner and Project Plan 3 as subscriptions that bring additional capabilities beyond those included with Microsoft 365 and Office 365 suites. Connected plans are included with Planner and Project Plan 3; existing Planner and Project Plan 5 subscriptions also include all Plan 3 capabilities.

**Meter.** The service description lists connected plans as a licence entitlement and names no meter for it.

**Caps.** Licence assignment controls entitlement, not subscription spending. Subscription charges depend on licences purchased; unassigning a licence does not remove it from the subscription ([Buy or remove licenses for a Microsoft business subscription](https://learn.microsoft.com/microsoft-365/commerce/licenses/buy-licenses?view=o365-worldwide)).

**Indirect costs.** Admin time to decide who receives Planner and Project Plan 3 and to answer requests from view-only users.

## Scope

- **Licences:** Yes for Planner and Project Plan 3; View only for Planner included in Microsoft 365 and for Planner Plan 1; No for Microsoft 365 Copilot ([service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description)).
- **Plan type:** currently unified plans only, according to the service description's footnote.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** Teams and Surface Devices, and Web. The service description says Planner's Teams integration requires a Microsoft Teams licence.
- **Release:** General Availability, targeted for September CY2026; status In development.
- **Roles:** no role specific to connected plans is documented. Turning Planner off for the organisation is documented as a global admin task in PowerShell.

## Governance guidance

### Before rollout
- Identify which project managers already hold Planner and Project Plan 3 (Microsoft 365 admin center > Users > Active users > user > Licenses and Apps > Licenses), since the service description lists connected plans as Yes for that licence; existing Planner and Project Plan 5 subscriptions also include all Plan 3 capabilities.
- Decide how requests for Planner and Project Plan 3 licences made in order to link plans will be approved and charged.
- Tell plan owners that colleagues on Microsoft 365 or Planner Plan 1 licences are listed as view only for connected plans.

### At rollout
- Assign Planner and Project Plan 3 to the people who need to link plans and do not already have Plan 3 capabilities through an existing Planner and Project Plan 5 subscription, in the admin centre or with Set-MgUserLicense.
- Ask a licensed plan owner to test, on two plans with different members, what a non-member of one plan sees through a connection before teams link plans with sensitive names.

### After rollout
- Watch Message center and the Planner service description for a connected-plans setting or a change to the licence table.
- Review Planner and Project Plan 3 assignments with the project managers who requested them.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold Planner and Project Plan 3, listed as Yes for connected plans</strong><br><small>User</small><br><small class="controls__note">Service description: Yes for Planner and Project Plan 3; View only for Microsoft 365 and Planner Plan 1; No for Microsoft 365 Copilot. Existing Plan 5 subscriptions include all Plan 3 capabilities.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for connected plans</strong><br><small>Tenant</small><br><small class="controls__note">Not documented at the time of writing (December 2026); Set-PlannerConfiguration has no documented connected-plans parameter.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether basic plans in Planner in Teams and Web, and all plans in other Planner endpoints, are available</strong><br><small>Tenant</small><br><small class="controls__note">Global admin. Applies to basic plans in Teams and web and other Planner endpoints; premium plans are covered by Project for the web.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PlannerConfiguration -IsPlannerAllowed $false</code> <a href="https://learn.microsoft.com/planner/disable-planner" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant setting for connected plans at the time of writing (December 2026). The Set-PlannerConfiguration switches Microsoft documents cover turning Planner off and other named features, such as [Outlook calendar sync](https://learn.microsoft.com/planner/turn-off-outlook-calendar-sync), [Roster container creation](https://learn.microsoft.com/planner/disable-roster-containers), [the Planner tab in shared and private channels](https://learn.microsoft.com/planner/disable-planner-tab-shared-private-channels) and [Planner Agent](https://learn.microsoft.com/planner/turn-off-planner-agent), not connected plans. Licence assignment is therefore the practical control over who can create connections.

Turning Planner off (IsPlannerAllowed) or blocking the Planner app in Teams removes far more than connected plans. The turn-off page applies to basic plans in the Planner app in Teams and on the web and to all plans in other Planner endpoints, and points to Project for the web for premium plans. The Teams admin page says settings and policies configured for Planner for the web also apply to Planner in Teams. Microsoft's Update-M365TeamsApp reference does not consistently establish which Boolean blocks an app.

## Open questions

- Does a connection show a plan's name or tasks to people who are not members of that plan, and how are permissions checked? Watch Microsoft Planner for admins and the Planner support articles.
- Will Microsoft add a tenant or group setting for connected plans to Set-PlannerConfiguration? Watch Message center.
- Has the capability reached tenants, given that the service description lists it while the roadmap item still shows In development after its September CY2026 target?
- Are connections exposed through the Planner API in Microsoft Graph for reporting or clean-up? Watch the Graph beta Planner reference.
- What happens to connections when a linked plan is deleted, or converted between basic and premium plans?

<!-- rationale
risk: Low. The roadmap item describes linking and navigating between existing plans, with no new data source or automation; what a connection shows to people outside a linked plan is not yet documented.
cost: Medium. The Planner service description lists connected plans as Yes for Planner and Project Plan 3, and existing Planner and Project Plan 5 subscriptions include all Plan 3 capabilities; Microsoft 365 and Planner Plan 1 are listed as view only and Microsoft 365 Copilot as No.
impact: Medium. Project managers and teams running several related plans notice it; Microsoft 365 and Planner Plan 1 users are listed as view only for connected plans.
-->
