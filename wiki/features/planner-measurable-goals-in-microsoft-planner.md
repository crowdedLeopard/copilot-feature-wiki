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
  - title: "Turn off Outlook calendar sync in Planner for your organization"
    url: "https://learn.microsoft.com/planner/turn-off-outlook-calendar-sync"
    kind: "learn"
  - title: "Turn off or restrict access to Planner Agent and Planner Agent chat in Planner"
    url: "https://learn.microsoft.com/planner/turn-off-planner-agent"
    kind: "learn"
  - title: "plannerGoal resource type"
    url: "https://learn.microsoft.com/graph/api/resources/plannergoal?view=graph-rest-beta"
    kind: "learn"
  - title: "List goals"
    url: "https://learn.microsoft.com/graph/api/plannerplan-list-goals?view=graph-rest-beta"
    kind: "learn"
  - title: "Use AllowSelfServicePurchase for the MSCommerce PowerShell module"
    url: "https://learn.microsoft.com/microsoft-365/commerce/subscriptions/allowselfservicepurchase-powershell"
    kind: "learn"
  - title: "Manage self-service purchases and organizational trials for Microsoft Project"
    url: "https://learn.microsoft.com/project-for-the-web/manage-self-service-purchases-org-trials-for-msproject"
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
    note: "Admin centre: Global Administrator; MSCommerce module: Global or Billing Administrator. Up to 72 hours. Documented for Project trials; disabling trials leaves users able to request a licence."
confidence: "medium"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-12-08T00:19:29"
changes:
  - date: "2026-12-08"
    note: "New briefing: measurable goal values in Planner, with Goals licensing and the trial and licence controls."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 55 statements contradicted, 4 unconfirmed; taken offline until corrected"
  - date: "2026-12-08"
    note: "Corrected held statements: removed claims that progress notes are exported and that goal values are visible to every plan member; narrowed the Excel export wording; clarified trial-setting roles and licence-request costs."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 57 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 57 statements not yet confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 61 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 69 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 69
  confirmed: 68
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "51b5dbcb793408fe5a149db2348b5990"
---

## What's changing

Microsoft plans to let Planner users attach numbers to a goal: an initial value, a target value, a current value and an aspirational value. According to the roadmap item, progress updates are captured in the goal's Notes, current values appear directly in the Goals grid, goal details are where users make updates, and the new fields are included when goals are exported to Excel.

Microsoft Learn does not describe the measurable values yet, so what follows about their behaviour is the roadmap's description. Learn does document the Goals feature they extend: the [Planner service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description) lists Goals as a capability of Planner Plan 1, Planner and Project Plan 3 and Microsoft 365 Copilot, and Export to Excel for every licence. The roadmap describes values that users set on their goals; Microsoft Learn documents no admin setting for Goals at the time of writing (December 2026).

The roadmap item is **In development**, with a General Availability target of **December CY2026**, for the Worldwide (Standard Multi-Tenant) cloud on Desktop and Web. No preview date is given.

## Why it matters

This gives teams structured fields for recording business figures on Planner goals: revenue targets, headcount, completion counts. Plan for those figures being read by the plan's members, and leaving Planner when users export goals to Excel, as the roadmap describes. For a service owner the questions are who can see a plan's goals, and whether teams should keep sensitive targets in Planner at all.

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

**Indirect costs.** The [Planner trials page](https://learn.microsoft.com/planner/understand-planner-trial-and-license-assignments) says users can start a 30-day Planner and Project Plan 3 trial at no cost, which includes managing goals, and request a licence when it ends. An approved request can use an existing licence; buy an extra subscription only if additional licences are needed ([Manage self-service purchases and trials](https://learn.microsoft.com/microsoft-365/commerce/subscriptions/manage-self-service-purchases-admins)). Admins can block self-service trials per product (see the controls table).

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
- Tell goal owners that the roadmap includes the new value fields when goals are exported to Excel; confirm visibility for members with different licences before recording sensitive figures.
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
<tr><td data-label="Control"><strong>Whether users can start self-service trials or purchases of a product</strong><br><small>Tenant</small><br><small class="controls__note">Admin centre: Global Administrator; MSCommerce module: Global or Billing Administrator. Up to 72 hours. Documented for Project trials; disabling trials leaves users able to request a licence.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org settings › Services › Self-service trials and purchases › product › Do not allow <a href="https://learn.microsoft.com/microsoft-365/commerce/subscriptions/manage-self-service-purchases-admins" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-MSCommerceProductPolicy -PolicyId AllowSelfServicePurchase -ProductId &lt;ProductId&gt; -Enabled $False</code> <a href="https://learn.microsoft.com/microsoft-copilot-studio/admin-block-viral-signups" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant switch for Goals or for measurable goal values at the time of writing (December 2026). The Planner configuration cmdlet documents parameters for turning off Planner, calendar sync and Planner Agent, none for Goals. Licence assignment is the documented lever: Goals follows the licence each user holds.

The admin centre steps for self-service trial settings require Global Administrator; the MSCommerce PowerShell module permits Global or Billing Administrator ([Use AllowSelfServicePurchase for the MSCommerce PowerShell module](https://learn.microsoft.com/microsoft-365/commerce/subscriptions/allowselfservicepurchase-powershell)). Changes can take up to 72 hours. The [Planner trials page](https://learn.microsoft.com/planner/understand-planner-trial-and-license-assignments) also says admins can turn licence requests on or off in the Microsoft 365 admin center, without giving the path.

## Open questions

- Will the measurable values be exposed in the Microsoft Graph plannerGoal resource, so that goal reporting can be automated? Watch the Graph beta changelog.
- What do plan members without a Goals licence see of goal values in a unified plan: the values read-only, or nothing? Watch the Planner service description.
- Are goal values and goal notes covered by Microsoft Purview eDiscovery and retention for Planner? Watch the Planner in Purview page.

<!-- rationale
risk: Low. This is a user-entered extension to goals in existing plans; assess the sensitivity of the figures and their planned Excel export.
cost: Low. Goals already needs Planner Plan 1, Planner and Project Plan 3 or Microsoft 365 Copilot; no separate licence or meter for measurable values is published, so the cost is admin and adoption time.
impact: Low. Only people licensed for Goals who track goals in their plans notice the new fields; Microsoft 365 suite licences do not include Goals.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] summary / behaviour: Initial, target, current and aspirational values are all shown in the Goals grid. | Found: Searched: Microsoft Planner Goals grid initial aspirational current values measurable goals; site:learn.microsoft.com/planner "measurable" "goals". Read roadmap, Planner feature details, service description and plannerGoal. Only current values are stated to appear in the grid. | Fix: Replace the first summary sentence with: 'Planner Goals gain initial, target, current and aspirational values, with current values in the Goals grid and the new fields in Excel exports.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].api; Governance controls / command: Update-MSCommerceProductPolicy -PolicyId AllowSelfServicePurchase -ProductId <ProductId> -Enabled $False disables a product's self-service trials and purchases. | Found: Update-MSCommerceProductPolicy -PolicyId AllowSelfServicePurchase -ProductId <ProductId> -Enabled $False When you disable self-service purchase for a product, users can't sign up for trials or purchase licenses independently for that product. | Fix: Add to controls[2].note and its rendered note: 'The MSCommerce reference instead documents Update-MSCommerceProductPolicy -PolicyId AllowSelfServicePurchase -ProductId <ProductId> -Value "Disabled" for the same setting.' The differing reference is https://learn.microsoft.com/microsoft-365/commerce/subscriptions/allowselfservicepurchase-powershell, already in sources. | Source: https://learn.microsoft.com/microsoft-copilot-studio/admin-block-viral-signups
- [supported, minor] Why it matters; Risk assessment: Data exposure / behaviour: Export to Excel produces a workbook that can be shared outside Planner. | Found: Export to Excel downloads plan data, including tasks and their attributes, into an Excel workbook for offline analysis, reporting, or sharing outside Planner. | Fix: Add https://learn.microsoft.com/planner/microsoft-planner-feature-details to sources and cite it for the statement about exported workbooks being shared outside Planner. | Source: https://learn.microsoft.com/planner/microsoft-planner-feature-details
- [supported, minor] Cost and licensing: Meter / cost: The Planner service description says some Planner APIs in Microsoft Graph are metered without naming the goals API. | Found: Some Planner APIs in Microsoft Graph are metered. For more information, see Microsoft Graph overview. | Fix: Add after this sentence: 'However, the current Microsoft Graph metered-API list lists only SharePoint and OneDrive assignSensitivityLabel.' Cite and add https://learn.microsoft.com/graph/metered-api-list to sources; its metered-API table contains no Planner entry. | Source: https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description
-->
