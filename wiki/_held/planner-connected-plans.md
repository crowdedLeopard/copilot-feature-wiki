---
title: "Planner: Connected Plans link related plans across projects"
slug: "planner-connected-plans"
roadmapId: 569929
topic: "modern-work"
products: ["Planner"]
summary: "Connected Plans, now Launched on the roadmap, let teams link related Planner plans. The service description lists it as a Planner and Project Plan 3 capability, view only with Microsoft 365 or Planner Plan 1. No dedicated admin switch is documented."
status: "launched"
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
  notes: "The Planner service description lists connected plans as Yes for Planner and Project Plan 3, View only for Planner included in Microsoft 365 and for Planner Plan 1, and No for Microsoft 365 Copilot. Existing Planner and Project Plan 5 subscriptions include all Plan 3 capabilities; Plan 5 reached end of sale on May 1, 2026."
audiences: ["m365-admin","service-owner","finops"]
tags: ["planner","licensing","teams","powershell"]
sources:
  - title: "Microsoft 365 Roadmap: Planner: Connected Plans"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=569929"
    kind: "roadmap"
  - title: "Microsoft Planner feature details"
    url: "https://learn.microsoft.com/planner/microsoft-planner-feature-details"
    kind: "learn"
  - title: "Microsoft Planner service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description"
    kind: "learn"
  - title: "Microsoft Planner for admins"
    url: "https://learn.microsoft.com/planner/planner-for-admins"
    kind: "learn"
  - title: "Use the Planner REST API"
    url: "https://learn.microsoft.com/graph/api/resources/planner-overview?view=graph-rest-1.0"
    kind: "learn"
  - title: "Buy or remove licenses for a Microsoft business subscription"
    url: "https://learn.microsoft.com/microsoft-365/commerce/licenses/buy-licenses"
    kind: "learn"
  - title: "Turn off Planner for your organization"
    url: "https://learn.microsoft.com/planner/disable-planner"
    kind: "learn"
  - title: "Which users hold Planner and Project Plan 3, listed as Yes for connected plans (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold Planner and Project Plan 3, listed as Yes for connected plans (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["planner-sprints-and-backlogs-in-unified-plans","planner-task-hierarchy-for-unified-plans","licensing","planner-capacity-view","planner-local-custom-fields-columns"]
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
    note: "At least License or User Administrator. Service description: Yes for Planner and Project Plan 3; View only for Microsoft 365 and Planner Plan 1; No for Microsoft 365 Copilot."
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
updated: "2026-12-15"
roadmapModified: "2026-12-15T00:07:57"
changes:
  - date: "2026-12-06"
    note: "New briefing: connected plans are listed in the Planner service description as a Planner and Project Plan 3 capability; no dedicated admin switch is documented."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 47 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Corrected: Planner and Project Plan 5 noted as including all Plan 3 capabilities; licence assignment no longer described as a spending cap; IsPlannerAllowed scope narrowed; Teams app block row removed."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 55 statements confirmed"
  - date: "2026-12-15"
    note: "Status moved from In development to Launched; added Microsoft's feature description, the Plan 5 end of sale and the licence administrator role; dropped the Teams app notes."
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 48 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 3
verification:
  status: "held"
  date: "2026-12-15"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 48
  confirmed: 46
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "b2188176fe1f74cd9fba7e45e813e30d"
---

## What's changing

Connected Plans let teams link related Planner plans so that people can move between them and find related work across projects and initiatives. Microsoft's [Planner feature details](https://learn.microsoft.com/planner/microsoft-planner-feature-details) page describes the capability as linking related plans "so tasks and progress can be viewed together, giving teams visibility across dependent or related work without merging the plans."

The [Microsoft Planner service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description) lists **Connected plans** in its feature table: **Yes** for Planner and Project Plan 3, **View only** for Planner included in Microsoft 365 and for Planner Plan 1, and **No** for Microsoft 365 Copilot. Its footnote says the capability is currently available only in unified plans, and that the features available to each user in a unified plan depend on their licence. Microsoft Learn does not describe how a connection is made, who can make one, or what a person sees of a connected plan they are not a member of.

The roadmap record now gives the status as Launched, with a target of September CY2026, for the Worldwide (Standard Multi-Tenant) cloud on Teams and Surface Devices and Web, as General Availability. The previous version of this page showed it as In development.

## Why it matters

The decision this change puts in front of a service owner is licensing more than risk. Creating connections is listed as a Planner and Project Plan 3 capability, so project managers who want to group related plans will ask for that licence, and those who already hold it may start linking plans that colleagues on Microsoft 365 licences can only view. [Microsoft Planner for admins](https://learn.microsoft.com/planner/planner-for-admins) says a unified plan doesn't require every member to have the same licence and that each user's capabilities depend on their assigned licence, so expect mixed teams in which only some members can change connections.

Microsoft has not stated what happens on arrival: whether licensed users see connected plans without any admin step, or whether any tenant setting governs them. No source says existing plans change. Microsoft Learn documents no setting specific to connected plans at the time of writing (December 2026), so the controls available are licence assignment and the switch that turns Planner off more broadly.

## Risk assessment

**Data exposure**
- Connected plans are described as letting tasks and progress from related plans be viewed together. The Planner API overview says a plan's containing resource determines the authorisation rules of the plan and its tasks, but Microsoft has not documented whether a connection shows a plan's name or tasks to someone who is not a member of it. Confirm this before teams link plans whose names or contents are sensitive.

**Security & identity**
- No change described: the roadmap item covers linking and navigation between plans, and names no new sign-in, sharing or permission setting.

**Autonomy & actions**
- No change: the roadmap item describes something a person does (linking plans), with nothing that runs on its own.

**Change & support**
- Users with Microsoft 365 or Planner Plan 1 licences are listed as view only for connected plans. Expect questions from people who can see a connection but cannot create or change one, and route them to the licence decision in the first row of the controls table.

## Cost and licensing

**Licence.** The [Microsoft Planner service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description) lists connected plans as **Yes** for Planner and Project Plan 3, **View only** for Planner included in Microsoft 365 and for Planner Plan 1, and **No** for Microsoft 365 Copilot. The same page says Planner and Project Plan 5 includes all Planner and Project Plan 3 capabilities, that Plan 5 reached end of sale on May 1, 2026, and that customers moving off Plan 5 can transition to Planner and Project Plan 3.

**Meter.** The service description lists connected plans as a licence entitlement and names no meter for it.

**Spending.** Licence assignment decides who is entitled, not what the subscription costs. To reduce the number of licences, Microsoft's guidance is to unassign them from users and then remove them from the subscription ([Buy or remove licenses for a Microsoft business subscription](https://learn.microsoft.com/microsoft-365/commerce/licenses/buy-licenses)).

**Indirect costs.** Admin time to decide who receives Planner and Project Plan 3 and to answer requests from view-only users.

## Scope

- **Licences:** Yes for Planner and Project Plan 3; View only for Planner included in Microsoft 365 and for Planner Plan 1; No for Microsoft 365 Copilot ([service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description)).
- **Plan type:** currently unified plans only, according to the service description's footnote. Planner for admins says basic plans are now unified plans.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** Teams and Surface Devices, and Web. The service description says Planner's Teams integration requires a Microsoft Teams licence.
- **Release:** General Availability, status Launched, target September CY2026.
- **Roles:** no role specific to connected plans is documented. Assigning licences needs at least the License or User Administrator role; turning Planner off is documented as a global admin task in PowerShell.

## Governance guidance

### Before rollout
- Identify which project managers already hold Planner and Project Plan 3 (Microsoft 365 admin center > Users > Active users > user > Licenses and Apps > Licenses), since the service description lists connected plans as Yes for that licence.
- Decide how requests for Planner and Project Plan 3 licences made in order to link plans will be approved and charged, bearing in mind that Planner and Project Plan 5 is no longer sold.
- Tell plan owners that colleagues on Microsoft 365 or Planner Plan 1 licences are listed as view only for connected plans.

### At rollout
- Assign Planner and Project Plan 3 to the people who need to link plans and do not already have Plan 3 capabilities through an existing Plan 5 subscription, in the admin centre or with Set-MgUserLicense.
- Ask a licensed plan owner to test, on two plans with different members, what a non-member of one plan sees through a connection before teams link plans with sensitive names.

### After rollout
- Watch Message center and the Planner service description for a connected-plans setting or a change to the licence table.
- Review Planner and Project Plan 3 assignments with the project managers who requested them.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold Planner and Project Plan 3, listed as Yes for connected plans</strong><br><small>User</small><br><small class="controls__note">At least License or User Administrator. Service description: Yes for Planner and Project Plan 3; View only for Microsoft 365 and Planner Plan 1; No for Microsoft 365 Copilot.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for connected plans</strong><br><small>Tenant</small><br><small class="controls__note">Not documented at the time of writing (December 2026); Set-PlannerConfiguration has no documented connected-plans parameter.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether basic plans in Planner in Teams and Web, and all plans in other Planner endpoints, are available</strong><br><small>Tenant</small><br><small class="controls__note">Global admin. Applies to basic plans in Teams and web and other Planner endpoints; premium plans are covered by Project for the web.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PlannerConfiguration -IsPlannerAllowed $false</code> <a href="https://learn.microsoft.com/planner/disable-planner" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant setting for connected plans at the time of writing (December 2026), and the Set-PlannerConfiguration switches it documents do not include one. Licence assignment is therefore the practical control over who can create connections; assigning licences needs at least the License or User Administrator role.

Turning Planner off with IsPlannerAllowed removes far more than connected plans. The turn-off page applies to basic plans in the Planner app in Teams and on the web and to all plans in other Planner endpoints, and points to Project for the web for premium plans. It is documented as a global admin task.

## Open questions

- Does a connection show a plan's name or tasks to people who are not members of that plan, and how are permissions checked? Watch Microsoft Planner for admins and the Planner support articles.
- Will Microsoft add a tenant or group setting for connected plans to Set-PlannerConfiguration? Watch Message center.
- Are connections exposed through the Planner API in Microsoft Graph for reporting or clean-up? Watch the Graph Planner reference.
- What happens to connections when a linked plan is deleted, or when a member's licence changes from Planner and Project Plan 3 to Microsoft 365?

<!-- rationale
risk: Low. Linking plans is something a person does between existing plans, with nothing that runs on its own; what a connection shows to people outside a linked plan is not yet documented.
cost: Medium. The Planner service description lists connected plans as Yes only for Planner and Project Plan 3 (existing Plan 5 subscriptions include all Plan 3 capabilities); Microsoft 365 and Planner Plan 1 are view only.
impact: Medium. Project managers and teams running several related plans notice it; colleagues on Microsoft 365 or Planner Plan 1 licences are listed as view only.
-->

<!-- verifier-findings (2026-12-15, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: defaultState; Why it matters / default: The default is unknown because Microsoft has not stated whether licensed users can use connected plans without an administrative enablement step. | Found: Open a basic plan you can edit and choose a task that would benefit from more detailed planning. ... Select Connect to a plan, and then select New plan. | Fix: Set defaultState to user-opt-in. Replace the first sentence of Why it matters' second paragraph with: 'Licensed users choose to connect a task to another plan; Microsoft's instructions start from a basic plan the user can edit.' Cite https://support.microsoft.com/planner/connected-plans. Independent searches for a connected-plans admin switch and Set-PlannerConfiguration parameter found none; the documented user choice therefore meets the schema's user-opt-in definition. | Source: https://support.microsoft.com/planner/connected-plans
- [unsupported, major] Risk assessment: Autonomy & actions; rationale: risk / behaviour: Nothing in connected plans runs on its own. | Found: Searched: 'Planner connected plans license price meter billing existing plans automatic changes admin setting Microsoft Graph API connections'. Read roadmap, feature details and connected-plans instructions; no blanket absence of autonomous activity is stated. | Fix: Replace the Autonomy & actions bullet with 'The roadmap describes linking and navigation between plans, not autonomous execution.' Replace 'with nothing that runs on its own' in the risk rationale with 'as described in the roadmap'. These narrower statements report the record without asserting an undocumented universal.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: second paragraph / absence: Microsoft Learn does not describe the steps for making a connection. | Found: Searched: '"connected plans" "create" "Planner"'; '"connected plans" Planner permissions create default admin switch'. Opened Learn feature details and Planner for admins; they lack steps. Followed feature details' connected-plans link: Microsoft Support does provide steps. | Fix: Narrow the misleading gap statement by replacing 'Microsoft Learn does not describe how a connection is made, who can make one, or what a person sees of a connected plan they are not a member of' with 'Microsoft documents connecting a task to a new or existing basic plan, starting from a basic plan the user can edit; what a non-member sees through a connection remains an open question.' Add https://support.microsoft.com/planner/connected-plans to sources.
-->
