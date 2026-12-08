---
title: "Planner: measurable values for goals, with progress notes and Excel export"
slug: "planner-measurable-goals-in-microsoft-planner"
roadmapId: 581741
topic: "modern-work"
products: ["Planner"]
summary: "Planner Goals gain initial, target, current and aspirational values, shown in the Goals grid and in Excel exports. Goals needs Planner Plan 1, Plan 3 or Microsoft 365 Copilot; no admin action is required, but check who holds those licences."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "December CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "add-on"
  notes: "The Planner service description lists Goals with Planner Plan 1, Planner and Project Plan 3 and Microsoft 365 Copilot, and not with the Planner included in Microsoft 365 suites. No licence specific to measurable values is published."
audiences: ["service-owner","m365-admin","change-adoption"]
tags: ["planner","licensing","data-export","excel","microsoft-graph"]
sources:
  - title: "Microsoft 365 Roadmap 581741"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=581741"
    kind: "roadmap"
  - title: "Microsoft Planner service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description"
    kind: "learn"
  - title: "Microsoft Planner for admins"
    url: "https://learn.microsoft.com/planner/planner-for-admins"
    kind: "learn"
  - title: "Understand Planner trials and license assignments"
    url: "https://learn.microsoft.com/planner/understand-planner-trial-and-license-assignments"
    kind: "learn"
  - title: "Downgrading premium plans to basic plans"
    url: "https://learn.microsoft.com/planner/plan-downgrade"
    kind: "learn"
  - title: "Turn off Planner for your organization"
    url: "https://learn.microsoft.com/planner/disable-planner"
    kind: "learn"
  - title: "plannerGoal resource type"
    url: "https://learn.microsoft.com/graph/api/resources/plannergoal?view=graph-rest-beta"
    kind: "learn"
  - title: "List goals"
    url: "https://learn.microsoft.com/graph/api/plannerplan-list-goals?view=graph-rest-beta"
    kind: "learn"
  - title: "Which users hold a licence that includes Goals (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a licence that includes Goals (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Whether users can start self-service trials or purchases of a product (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/commerce/subscriptions/manage-self-service-purchases-admins"
    kind: "learn"
  - title: "Whether users can start self-service trials or purchases of a product (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-copilot-studio/admin-block-viral-signups"
    kind: "learn"
videos: []
related: ["planner-track-task-progress-with-the-completion-field","planner-local-custom-fields-columns","licensing"]
controls:
  - governs: "Tenant-wide switch for Goals or measurable goal values"
    scope: "tenant"
    ui: null
    api: null
    note: "Set-PlannerConfiguration documents parameters for Planner, calendar sync and Planner Agent, none for Goals."
  - governs: "Which users hold a licence that includes Goals"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Goals is listed with Planner Plan 1, Planner and Project Plan 3 and Microsoft 365 Copilot in the Planner service description."
  - governs: "Whether users can start self-service trials or purchases of a product"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Org settings > Services > Self-service trials and purchases > product > Do not allow"
      docs: "https://learn.microsoft.com/microsoft-365/commerce/subscriptions/manage-self-service-purchases-admins"
    api:
      kind: "powershell"
      call: "Update-MSCommerceProductPolicy -PolicyId AllowSelfServicePurchase -ProductId <ProductId> -Enabled $False"
      docs: "https://learn.microsoft.com/microsoft-copilot-studio/admin-block-viral-signups"
    note: "Global Administrator; up to 72 hours to take effect. The Planner trials page does not say whether its in-app trial is governed by this setting."
confidence: "medium"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-12-08T00:19:29"
changes:
  - date: "2026-12-08"
    note: "New briefing: measurable goal values in Planner, with Goals licensing and the trial and licence controls."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 55 statements contradicted, 4 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-08"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 55
  confirmed: 51
  unconfirmed: 4
  contradicted: 0
  attempts: 1
  hash: "59e20b6cadb079b7b4c44b89e6fd7dc8"
---

## What's changing

Microsoft plans to let Planner users attach numbers to a goal: an initial value, a target value, a current value and an aspirational value. According to the roadmap item, progress updates are captured in the goal's Notes, current values appear directly in the Goals grid, goal details are where users make updates, and the new fields are included when goals are exported to Excel.

Microsoft Learn does not describe the measurable values yet, so what follows about their behaviour is the roadmap's description. Learn does document the Goals feature they extend: the [Planner service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description) lists Goals as a capability of Planner Plan 1, Planner and Project Plan 3 and Microsoft 365 Copilot, and Export to Excel for every licence. The roadmap describes values that users set on their goals; Microsoft Learn documents no admin setting for Goals at the time of writing (December 2026).

The roadmap item is **In development**, with a General Availability target of **December CY2026**, for the Worldwide (Standard Multi-Tenant) cloud on Desktop and Web. No preview date is given.

## Why it matters

This turns Planner goals from a status label into a place where teams record business figures: revenue targets, headcount, completion counts. Plan for those figures being read by the plan's members, and leaving Planner in every Excel export. For a service owner the questions are who can see a plan's goals, and whether teams should keep sensitive targets in Planner at all.

The feature is aimed at people who already have Goals. A Microsoft 365 suite licence alone does not include Goals, so expect interest from users without it, and licence requests or trials that follow. Nothing in the sources says existing goals or plans change on arrival; the new values matter only once users fill them in.

## Risk assessment

**Data exposure**
- Goal values and progress notes are recorded on goals inside a plan. Treat them as readable by the plan's members, and keep figures that need a narrower audience out of shared plans.
- The roadmap says the new fields are included when goals are exported to Excel. An exported workbook leaves Planner's sharing model, so targets travel wherever the file goes.
- In Microsoft Graph (beta), apps with Tasks.Read.All can list a plan's goals. The plannerGoal resource lists no measurable-value properties at the time of writing (December 2026).

**Security & identity**
- No change: the roadmap describes new fields on an existing object and no new sign-in, connection or permission.

**Autonomy & actions**
- No change: values are entered by people. The roadmap describes no automatic calculation of the current value.

**Change & support**
- Users in mixed-licence plans may ask why colleagues can set goal values and they cannot. The admin overview says capabilities in a unified plan depend on each user's licence.
- Expect licence requests: Planner's trial page says users can start a 30-day Planner and Project Plan 3 trial, which includes managing goals, and then request a licence from an admin.

## Cost and licensing

**Licence.** The [Planner service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description) lists Goals as available with Planner Plan 1, Planner and Project Plan 3 and Microsoft 365 Copilot, and not with the Planner included in Microsoft 365 and Office 365 suites. Measurable values are part of Goals, so the same licences apply. Microsoft has published no licence or price specific to measurable values.

**Meter.** None is described for this feature. The service description notes that some Planner APIs in Microsoft Graph are metered, without naming the goals API.

**Indirect costs.** The [Planner trials page](https://learn.microsoft.com/planner/understand-planner-trial-and-license-assignments) says users can start a 30-day Planner and Project Plan 3 trial at no cost, which includes managing goals, and request a licence when it ends. Each approved request is a paid licence. Admins can block self-service trials per product (see the controls table).

## Scope

- **Users:** people with Planner Plan 1, Planner and Project Plan 3 or Microsoft 365 Copilot, the licences the service description lists for Goals.
- **Plan type:** Microsoft's pages differ. The [admin overview](https://learn.microsoft.com/planner/planner-for-admins) lists Goals among the capabilities users with Microsoft Copilot get in unified plans; the [plan downgrade page](https://learn.microsoft.com/planner/plan-downgrade) says Goals are only available in premium plans.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap lists it.
- **Platforms:** Desktop and Web, per the roadmap.
- **Rollout:** General Availability targeted for December CY2026; status In development.
- **Admin roles:** no role specific to Goals is documented.

## Governance guidance

### Before rollout
- Run a licence report for Planner Plan 1, Planner and Project Plan 3 and Microsoft 365 Copilot in the Microsoft 365 admin center to see who will get measurable goals.
- Decide whether users may start Planner trials themselves, and set the product to **Do not allow** under Self-service trials and purchases if not.
- Agree with data owners which figures (financial targets, personnel numbers) may be recorded on Planner goals and shared with plan members.

### At rollout
- Tell goal owners that values and progress notes are visible to everyone in the plan and appear in Excel exports.
- Brief the service desk on why users without a Goals licence cannot set values in a shared plan.

### After rollout
- Assign Planner Plan 1 or Planner and Project Plan 3 to users whose licence requests are approved, rather than leaving goal tracking to trials.
- Check the plannerGoal resource in Microsoft Graph for new value properties before building goal reporting on the API.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch for Goals or measurable goal values</strong><br><small>Tenant</small><br><small class="controls__note">Set-PlannerConfiguration documents parameters for Planner, calendar sync and Planner Agent, none for Goals.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users hold a licence that includes Goals</strong><br><small>User</small><br><small class="controls__note">Goals is listed with Planner Plan 1, Planner and Project Plan 3 and Microsoft 365 Copilot in the Planner service description.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can start self-service trials or purchases of a product</strong><br><small>Tenant</small><br><small class="controls__note">Global Administrator; up to 72 hours to take effect. The Planner trials page does not say whether its in-app trial is governed by this setting.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org settings › Services › Self-service trials and purchases › product › Do not allow <a href="https://learn.microsoft.com/microsoft-365/commerce/subscriptions/manage-self-service-purchases-admins" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-MSCommerceProductPolicy -PolicyId AllowSelfServicePurchase -ProductId &lt;ProductId&gt; -Enabled $False</code> <a href="https://learn.microsoft.com/microsoft-copilot-studio/admin-block-viral-signups" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant switch for Goals or for measurable goal values at the time of writing (December 2026). The Planner configuration cmdlet documents parameters for turning off Planner, calendar sync and Planner Agent, none for Goals. Licence assignment is the documented lever: Goals follows the licence each user holds.

Changing self-service trial settings needs the Global Administrator role and can take up to 72 hours. The [Planner trials page](https://learn.microsoft.com/planner/understand-planner-trial-and-license-assignments) also says admins can turn licence requests on or off in the Microsoft 365 admin center, without giving the path.

## Open questions

- Will the measurable values be exposed in the Microsoft Graph plannerGoal resource, so that goal reporting can be automated? Watch the Graph beta changelog.
- What do plan members without a Goals licence see of goal values in a unified plan: the values read-only, or nothing? Watch the Planner service description.
- Are goal values and goal notes covered by Microsoft Purview eDiscovery and retention for Planner? Watch the Planner in Purview page.
- Is Planner's in-app Plan 3 trial governed by the Self-service trials and purchases setting? Watch the Planner trials page.

<!-- rationale
risk: Low. The new values sit on goals inside existing plans, so they follow the plan's existing membership; the main new route out is the Excel export users already have.
cost: Low. Goals already needs Planner Plan 1, Planner and Project Plan 3 or Microsoft 365 Copilot; no separate licence or meter for measurable values is published, so the cost is admin and adoption time.
impact: Low. Only people licensed for Goals who track goals in their plans notice the new fields; Microsoft 365 suite licences do not include Goals.
-->

<!-- verifier-findings (2026-12-08, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: first sentence / behaviour: Before this change Planner goals were a status label rather than a place for recording business figures. | Found: Searched: 'Planner goal status previously progress notes Excel export goals measurable values'; read plannerGoal properties, Planner admin overview and service description. None establishes this history; plannerGoal already documents notes, dates and task relationships. | Fix: Replace the first sentence with: 'This gives teams structured fields for recording business figures on Planner goals: revenue targets, headcount, completion counts.'
- [unsupported, blocker] Governance guidance: At rollout; rationale: risk / applicability: New goal values and progress notes are visible to everyone in a plan under its existing membership permissions. | Found: Searched: 'Planner goals permissions plan members view goals notes manage goals administrator role' and 'Planner plan data goals access members authorization'; read service description, admin overview, plannerGoal and Planner REST overview; none establishes this for every member. | Fix: Replace the first At rollout bullet with: 'Tell goal owners that the roadmap includes the new value fields when goals are exported to Excel; confirm visibility for members with different licences before recording sensitive figures.' Replace the risk rationale with: 'Low. This is a user-entered extension to goals in existing plans; assess the sensitivity of the figures and their planned Excel export.' Keep the earlier 'Treat them as readable' wording as precautionary advice, not a verified permission rule.
- [unsupported, major] Why it matters: first paragraph / behaviour: The new goal figures leave Planner in every Excel export. | Found: Searched: 'Planner Excel export goals notes columns' and 'Planner goal status previously progress notes Excel export goals measurable values'; read service description and roadmap. The record says 'when exporting goals to Excel', not every Planner Excel export. | Fix: Replace 'and leaving Planner in every Excel export' with 'and leaving Planner when users export goals to Excel, as the roadmap describes'.
- [unsupported, major] Governance guidance: At rollout / behaviour: Progress notes appear in Excel exports along with the new goal values. | Found: Searched: 'plannerGoal notes export Excel goals Notes' and 'Planner Excel export goals notes columns'; read plannerGoal, service description and roadmap. No passage states that Notes is exported; the roadmap promises inclusion of 'the new fields'. | Fix: Replace the first At rollout bullet with: 'Tell goal owners that the roadmap includes the new value fields when goals are exported to Excel; confirm visibility for members with different licences before recording sensitive figures.' Do not state that progress notes are exported.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].note; Governance controls / behaviour: Set-PlannerConfiguration documents settings for Planner, calendar sharing and Planner Agent, but no Goals parameter was found. | Found: Set-PlannerConfiguration -IsPlannerAllowed $false | Fix: Keep the statement and add https://learn.microsoft.com/planner/turn-off-outlook-calendar-sync and https://learn.microsoft.com/planner/turn-off-planner-agent to sources; their read excerpts document -AllowCalendarSharing and -AllowPlannerCopilot respectively. | Source: https://learn.microsoft.com/planner/disable-planner
- [supported, minor] Cost and licensing: Indirect costs / cost: Approving a post-trial licence request assigns a paid subscription licence. | Found: You can assign existing licenses or buy extra subscriptions through existing agreements for users assigned to self-service purchases or trials. | Fix: Replace 'Each approved request is a paid licence' with 'An approved request can use an existing licence; buy an extra subscription only if additional licences are needed.' Cite https://learn.microsoft.com/microsoft-365/commerce/subscriptions/manage-self-service-purchases-admins for this distinction. | Source: https://learn.microsoft.com/microsoft-365/commerce/subscriptions/manage-self-service-purchases-admins
- [supported, minor] controls[2].note; Governance controls / role: Changing self-service trial settings needs the Global Administrator role. | Found: Use the Microsoft 365 admin center to allow or block self-service purchases and trials You must be a Global Administrator to do the following steps. | Fix: Qualify both occurrences: 'The admin-center steps require Global Administrator; the MSCommerce PowerShell module permits Global or Billing Administrator.' Add https://learn.microsoft.com/microsoft-365/commerce/subscriptions/allowselfservicepurchase-powershell, whose Requirements section states the PowerShell roles. | Source: https://learn.microsoft.com/microsoft-365/commerce/subscriptions/manage-self-service-purchases-admins
- [supported, minor] controls[2].note; Open questions / absence: The Planner trials page does not itself identify whether Self-service trials and purchases governs its in-app trial. | Found: You can enable or disable purchases or trials for users in your organization. For instructions on how to use this control, see Enable or disable purchases and trials via PowerShell module. | Fix: Replace the row caveat with: 'Microsoft documents the self-service purchase and trial policy for Project trials; disabling trials leaves users able to request a licence.' Cite https://learn.microsoft.com/project-for-the-web/manage-self-service-purchases-org-trials-for-msproject and remove the final Open questions bullet, rather than treating the other Planner page's silence as an unresolved control. | Source: https://learn.microsoft.com/project-for-the-web/manage-self-service-purchases-org-trials-for-msproject
-->
