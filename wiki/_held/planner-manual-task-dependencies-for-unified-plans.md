---
title: "Planner: manual task dependencies in unified plans"
slug: "planner-manual-task-dependencies-for-unified-plans"
roadmapId: 581738
topic: "modern-work"
products: ["Planner"]
summary: "Microsoft plans to let users link tasks in unified plans with four dependency types, shown in Timeline view, targeted for January CY2027. Dates do not shift automatically. No admin switch is documented; check licences."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "per-user"
  notes: "The Planner service description lists finish-to-start dependencies with Planner Plan 1, Planner and Project Plan 3 and Microsoft 365 Copilot, and advanced types with Planner and Project Plan 3, but both rows currently refer to premium plans. Licensing in unified plans is not yet published."
audiences: ["m365-admin","service-owner","finops","change-adoption"]
tags: ["planner","licensing","microsoft-graph","m365-copilot"]
sources:
  - title: "Microsoft 365 Roadmap 581738"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=581738"
    kind: "roadmap"
  - title: "Microsoft Planner service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description"
    kind: "learn"
  - title: "Microsoft Planner for admins"
    url: "https://learn.microsoft.com/planner/planner-for-admins"
    kind: "learn"
  - title: "dependency resource type"
    url: "https://learn.microsoft.com/graph/api/resources/dependency?view=graph-rest-beta"
    kind: "learn"
  - title: "List dependencies"
    url: "https://learn.microsoft.com/graph/api/plan-list-dependencies?view=graph-rest-beta"
    kind: "learn"
  - title: "plan resource type"
    url: "https://learn.microsoft.com/graph/api/resources/plan?view=graph-rest-beta"
    kind: "learn"
  - title: "Which users hold a licence listed for Planner dependencies (Plan 1, Plan 3, Microsoft 365 Copilot) (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a licence listed for Planner dependencies (Plan 1, Plan 3, Microsoft 365 Copilot) (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Whether Planner is available to the organisation at all (PowerShell)"
    url: "https://learn.microsoft.com/planner/disable-planner"
    kind: "learn"
videos: []
related: ["planner-task-hierarchy-for-unified-plans","planner-sprints-and-backlogs-in-unified-plans","planner-local-custom-fields-columns","licensing"]
controls:
  - governs: "Which users hold a licence listed for Planner dependencies (Plan 1, Plan 3, Microsoft 365 Copilot)"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "At least License or User Administrator. The service description's dependency rows refer to premium plans; unified-plan licensing is not yet published."
  - governs: "Separate switch for task dependencies in unified plans"
    scope: "tenant"
    ui: null
    api: null
    note: "No admin centre setting or Set-PlannerConfiguration parameter for dependencies is documented at the time of writing (December 2026)."
  - governs: "Whether Planner is available to the organisation at all"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-PlannerConfiguration -IsPlannerAllowed $false"
      docs: "https://learn.microsoft.com/planner/disable-planner"
    note: "Global admin. Turns off Planner as a whole, not dependencies alone. The page applies to basic plans in Teams and web; premium plans are covered by a separate page."
confidence: "medium"
created: "2026-12-16"
updated: "2026-12-16"
roadmapModified: "2026-12-16T00:03:58"
changes:
  - date: "2026-12-16"
    note: "New briefing: manual task dependencies planned for unified plans, with today's dependency licensing by plan and the Planner tenant controls."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 60 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-16"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 57
  unconfirmed: 2
  contradicted: 1
  attempts: 1
  hash: "7cad5a87dd8f3b337c10522e5eec1109"
---

## What's changing

Microsoft plans to add manual task dependencies to unified plans in Planner, so that users can record that one task depends on another. The roadmap item lists the four standard types (Finish-to-Start, Start-to-Start, Start-to-Finish and Finish-to-Finish) and says dependencies can be seen in the Timeline view.

The roadmap item states that in this initial release task dates do not shift automatically when a predecessor's dates change. Instead, Planner is to highlight tasks that break their dependency relationships, and to prevent invalid links such as circular dependencies and unsupported dependencies between summary and child tasks (see [task hierarchy in unified plans](/features/planner-task-hierarchy-for-unified-plans/)). Automatic date shifting and further scheduling capabilities are planned for a later update.

Dependencies already exist in Planner, in premium plans: the Planner service description marks both dependency rows "Currently available only in premium plans". Microsoft Learn has no page yet for dependencies in unified plans, so what follows about their behaviour is the roadmap's description. The beta Planner Unified plans Graph API already documents a dependency resource, described as "a dependency constraint between two items, such as tasks, in a plan".

The item is In development, targeted for General Availability in January CY2027, for Worldwide (Standard Multi-Tenant) on the Web.

## Why it matters

This brings scheduling links into the plans most users already have. Unified plans are open to anyone with an eligible Microsoft 365 licence, and members of the same plan can hold different licences, so in one plan some people may be able to create every dependency type while others can only view them. Expect questions from plan owners about why a colleague cannot add a link, and plan the answer before it lands.

Microsoft has not stated whether dependencies arrive on for every unified plan or need enabling, and no source says existing plans change. Because dates do not move on their own in this release, a dependency is a warning, not an automatic reschedule: plans stay as users set them until someone acts on the highlight. That will change when automatic date shifting arrives.

## Risk assessment

**Data exposure**
- No change: a dependency links two tasks in the same plan, so it reveals nothing to anyone who cannot already see the plan.

**Security & identity**
- No change: the roadmap item describes no new sign-in, permission or sharing route. The beta Graph dependency resource carries creation metadata and records who last modified each dependency.

**Autonomy & actions**
- Planner does not move task dates in this release, per the roadmap item. The planned automatic date shifting would let one edit change dates on linked tasks; re-assess when Microsoft announces it.

**Change & support**
- Mixed licences in one plan mean different users see different editing rights. Today's service description gives Microsoft 365 users view-only access to dependencies, and lists Timeline (Gantt) view as not included with Microsoft 365 or Microsoft 365 Copilot. Whether those entitlements carry over to unified plans is not yet published.
- Microsoft documents no Planner setting that turns dependencies off separately at the time of writing (see the controls table), so support teams answer "how do I stop this" with licence assignment, not a switch.

## Cost and licensing

**Licence.** The [Microsoft Planner service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description) lists:

- **Task dependencies (finish-to-start)**: view only with Microsoft 365; included with Planner Plan 1, Planner and Project Plan 3 and Microsoft 365 Copilot.
- **Advanced dependencies (start-to-start, finish-to-finish, start-to-finish)**: included with Planner and Project Plan 3; view only with Microsoft 365, Planner Plan 1 and Microsoft 365 Copilot.

Both rows carry the footnote "Currently available only in premium plans". The same page says all users with Microsoft 365, Planner Plan 1, Planner and Project Plan 3 or Microsoft 365 Copilot can use unified plans, and that the features available to each user in a unified plan depend on their licence. [Microsoft Planner for admins](https://learn.microsoft.com/planner/planner-for-admins) names task dependencies among the capabilities users with Microsoft Copilot can use.

**Not yet published.** Which licences will allow creating each dependency type in unified plans. If the premium-plan split carries over, the three advanced types would be included with Planner and Project Plan 3 and view only with the other licences in the table; budget for that only once Microsoft confirms it.

**Meter.** No meter for this feature is documented. Indirect cost is admin and help-desk time explaining licence-dependent editing rights.

## Scope

- **Users:** members of unified plans in Planner for the web. What each member can do depends on their licence (see Cost and licensing).
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap item lists. No US Government cloud is listed.
- **Platforms:** Web.
- **Rollout:** General Availability, targeted for January CY2027. Microsoft has not published the rollout mechanics.
- **Out of scope in this release:** automatic date shifting, per the roadmap item. The roadmap item states that Planner will prevent circular dependencies and unsupported dependencies between summary and child tasks.

## Governance guidance

### Before rollout
- Count which plan owners hold Planner Plan 1, Planner and Project Plan 3 or Microsoft 365 Copilot licences in the Microsoft 365 admin center, so you know who could create which dependency types if today's entitlements apply.
- Decide whether project leads who need start-to-start, finish-to-finish or start-to-finish links should hold Planner and Project Plan 3, and hold the purchase until unified-plan licensing is published.
- Brief the help desk that dates do not move automatically in this release and that highlighted tasks mean a broken dependency, not a fault.

### At rollout
- Check the Planner service description for an updated row on dependencies in unified plans, and update licence guidance to match.
- Tell plan owners in mixed-licence teams that some members may only view dependencies, and that the Timeline view may not be open to every licence.

### After rollout
- Review the support tickets about dependency editing rights, and reassign licences where a project lead is blocked.
- Watch Message center for the automatic date shifting update, and reassess the risk rating when it is announced.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold a licence listed for Planner dependencies (Plan 1, Plan 3, Microsoft 365 Copilot)</strong><br><small>User</small><br><small class="controls__note">At least License or User Administrator. The service description's dependency rows refer to premium plans; unified-plan licensing is not yet published.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for task dependencies in unified plans</strong><br><small>Tenant</small><br><small class="controls__note">No admin centre setting or Set-PlannerConfiguration parameter for dependencies is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Planner is available to the organisation at all</strong><br><small>Tenant</small><br><small class="controls__note">Global admin. Turns off Planner as a whole, not dependencies alone. The page applies to basic plans in Teams and web; premium plans are covered by a separate page.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PlannerConfiguration -IsPlannerAllowed $false</code> <a href="https://learn.microsoft.com/planner/disable-planner" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Licence assignment is the documented way to decide who gets each Planner capability; assigning licences needs at least the License or User Administrator role. No Set-PlannerConfiguration parameter or admin centre setting for task dependencies is documented at the time of writing (December 2026). Turning off Planner with Set-PlannerConfiguration -IsPlannerAllowed $false needs a Global Administrator and removes all of Planner, not dependencies alone.

For reporting, the beta Planner Unified plans Graph API documents a dependency resource with List and Get methods. Its List dependencies page lists every permission type as "Not supported." at the time of writing, and Microsoft states that use of beta APIs in production applications is not supported.

## Open questions

- Which licences will let users create each dependency type in unified plans, and will Microsoft 365 users keep view-only access? Watch the Planner service description.
- Will the Timeline view be available to Microsoft 365 and Microsoft 365 Copilot users in unified plans, so they can see dependencies?
- Does the feature arrive on for every unified plan, or does a plan owner or admin turn it on? Watch Message center.
- Does the Microsoft Purview audit log record creating and deleting a dependency, and under which operation?
- When automatic date shifting arrives, will plan owners or admins be able to turn it off?

<!-- rationale
risk: Low. Dependencies are links between tasks inside one plan; the roadmap item describes no new data access, and in this release Planner does not move task dates when a predecessor changes.
cost: Low. The known cost is admin and support time. Licensing for dependencies in unified plans is not yet published; today the service description includes the three advanced types with Planner and Project Plan 3.
impact: Medium. Plan owners and project leads who schedule work in unified plans notice it; other members of those plans may see the links.
-->

<!-- verifier-findings (2026-12-16, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters / behaviour: Unified plans are the plans most users already have. | Found: Searched: 'Planner unified plans manual task dependencies license default enable rollout January 2027'. Opened Planner for admins and the service description; they establish eligibility and that basic plans are now unified, not how many users already have plans. | Fix: Replace 'This brings scheduling links into the plans most users already have' with 'This brings scheduling links into unified plans'.
- [contradicted, blocker] controls[2].governs; controls[2].note; Governance controls / applicability: The printed tenant command removes all of Planner, rather than only dependencies. | Found: This article applies to: - Basic plans in the Planner app in Teams and Web - All plans in other Planner endpoints (including Planner mobile, and Planner connectors). For - premium plans, see Disable Project for the web or Roadmap from Microsoft 365. | Fix: Rename controls[2].governs to 'Planner availability for basic plans in Teams and web, and all plans in other Planner endpoints'. Replace its note with 'Global admin. Not a dependencies-only switch. Premium plans in Teams and web require separate controls.' Replace the final sentence of the first Governance controls paragraph with 'Set-PlannerConfiguration -IsPlannerAllowed $false requires a Global Administrator; its documented scope is basic plans in Teams and web, and all plans in other Planner endpoints, not all of Planner.' Keep https://learn.microsoft.com/planner/disable-planner as the reference. | Source: https://learn.microsoft.com/planner/disable-planner
- [unsupported, blocker] Risk assessment: Change & support / applicability: Licence assignment is an established way for support teams to stop task dependencies in unified plans. | Found: Searched: 'Set-PlannerConfiguration task dependencies disable admin center switch' and 'Planner turn off organization admin center IsPlannerAllowed'. Read Planner for admins, service description and FAQ; none states that licence assignment disables this upcoming unified-plan dependency feature. | Fix: Remove ', so support teams answer "how do I stop this" with licence assignment, not a switch' from the Change & support bullet. Keep the narrower statement that Microsoft documents no separate dependency switch; do not present entitlement assignment as a verified dependency-disablement control.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Data exposure / applicability: Plan access boundaries govern who can see the plan's contents, including its in-plan links. | Found: Within Planner, each Plan is inside a container, and access to the plan is defined by the container. For example, if the Plan is inside a Modern Group, then the members of the Group can see the contents of the Plan. | Fix: Cite https://learn.microsoft.com/planner/planner-security-privacy-compliance for the plan-access premise in the Data exposure bullet. | Source: https://learn.microsoft.com/planner/planner-security-privacy-compliance
- [supported, minor] front matter: licensing.notes; controls[0].note; Cost and licensing; rationale: cost / absence: The dependency-type licence split for unified plans has not yet been published. | Found: Searched: 'Planner unified plans manual task dependencies license default enable rollout January 2027'. Opened service description and Planner for admins: premium-plan dependency rows and Copilot dependencies are documented, not a unified-plan dependency-type split. | Fix: Replace broad statements that 'licensing in unified plans is not yet published' with 'Microsoft has not yet published a dependency-type licence table for unified plans'. Retain the existing statement that Planner for admins names task dependencies among Microsoft Copilot capabilities.
-->
