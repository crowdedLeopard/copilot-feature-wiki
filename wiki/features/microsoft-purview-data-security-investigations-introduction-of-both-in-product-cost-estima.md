---
title: "Microsoft Purview Data Security Investigations: cost estimator and pay-as-you-go usage dashboard"
slug: "microsoft-purview-data-security-investigations-introduction-of-both-in-product-cost-estima"
roadmapId: 518225
topic: "governance"
products: ["Microsoft Purview"]
summary: "Data Security Investigations adds an in-product estimator for storage and compute unit costs and a per-investigation usage dashboard. Decide who holds the Admin role that opens the dashboard."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2026"
previewDate: "November CY2025"
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "consumption"
  notes: "Data Security Investigations is billed pay-as-you-go on a storage meter (per GB per month) and on compute units for AI analysis, not through a dedicated plan or licence. Microsoft publishes no separate charge for the estimator or the usage dashboard."
audiences: ["security","finops","compliance"]
tags: ["data-security-investigations","purview","pay-as-you-go","cost-management","finops","role-groups"]
sources:
  - title: "Billing in Data Security Investigations"
    url: "https://learn.microsoft.com/purview/data-security-investigations-billing"
    kind: "learn"
  - title: "Learn about Data Security Investigations"
    url: "https://learn.microsoft.com/purview/data-security-investigations"
    kind: "learn"
  - title: "Assign permissions in Data Security Investigations"
    url: "https://learn.microsoft.com/purview/data-security-investigations-permissions"
    kind: "learn"
  - title: "Manage pay-as-you-go and per-user licensing usage"
    url: "https://learn.microsoft.com/purview/purview-billing-usage"
    kind: "learn"
  - title: "Tutorial: Create and manage budgets"
    url: "https://learn.microsoft.com/azure/cost-management-billing/costs/tutorial-acm-create-budgets"
    kind: "learn"
  - title: "Budgets - Create Or Update"
    url: "https://learn.microsoft.com/rest/api/consumption/budgets/create-or-update"
    kind: "learn"
  - title: "Add-RoleGroupMember"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 518225"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=518225"
    kind: "roadmap"
videos: []
related: ["microsoft-purview-data-security-investigations-role-based-access-simplification","role-groups","microsoft-purview-data-security-investigations-proactive-ai-insight-powered-by-data-securi","microsoft-purview-data-security-investigations-ai-analysis-enhancements","microsoft-purview-compliance-portal-insider-risk-management-introduction-of-pay-as-you-go"]
controls:
  - governs: "Who can open the Pay-as-you-go usage dashboard (Data Security Investigations Admins role group membership)"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and groups > Role groups > Data Security Investigations Admins > Edit > Choose users"
      docs: "https://learn.microsoft.com/purview/data-security-investigations-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember -Identity \"<role-group>\" -Member \"<user-UPN>\""
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    note: "Compliance Administrator and Organization Management role groups also carry the Data Security Investigation Admin role. Changes can take up to 30 minutes to apply."
  - governs: "Storage and compute unit spend per investigation"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Security Investigations > Usage dashboard"
      docs: "https://learn.microsoft.com/purview/data-security-investigations-billing"
    api: null
    note: "Data Security Investigation Admin role only. Billing data can take up to 48 hours to appear. Export gives a per-job file."
  - governs: "Estimate of monthly storage and AI costs before an investigation"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Security Investigations > Estimate storage and AI usage costs > Estimate costs > Calculate"
      docs: "https://learn.microsoft.com/purview/data-security-investigations-billing"
    api: null
    note: "Based on current storage and AI usage billing meters for a 30-day period. Usable before billing is configured."
  - governs: "Spending alerts on the resource group that Data Security Investigations bills to"
    scope: "other"
    ui:
      surface: "Azure portal"
      path: "Cost Management + Billing > Subscriptions > subscription > Resource groups > resource group > Budgets > Add"
      docs: "https://learn.microsoft.com/azure/cost-management-billing/costs/tutorial-acm-create-budgets"
    api:
      kind: "rest"
      call: "PUT https://management.azure.com/{scope}/providers/Microsoft.Consumption/budgets/{budgetName}?api-version=2026-06-01"
      docs: "https://learn.microsoft.com/rest/api/consumption/budgets/create-or-update"
    note: "Alerts only: consumption is not stopped. The request body sets thresholds in properties.notifications."
  - governs: "Pausing Data Security Investigations pay-as-you-go billing in the Usage center"
    scope: "tenant"
    ui: null
    api: null
    note: "The Usage center lists Data Security Investigations as not pausable. Stopping billing means deleting all investigations."
confidence: "high"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-02-03T00:15:51"
changes:
  - date: "2026-11-30"
    note: "New briefing: in-product cost estimator and per-investigation pay-as-you-go usage dashboard for Data Security Investigations, with role and Azure budget controls."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 82 statements contradicted, 7 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected held statements: storage and compute charges now tied to data added to scope and units used; removed unsupported estimator and identity claims; added the AI capacity role requirement and preview labels."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 84 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Removed two unsupported statements about what happens on arrival: the summary no longer says no admin action is required, and Why it matters no longer says nothing changes if nobody acts."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 84 statements confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 85 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 80 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 80
  confirmed: 79
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "1e4a39445b5dc5e2bba3c108add98d7e"
---

## What's changing

Data Security Investigations (the Microsoft Purview solution for searching, analysing with AI and acting on content involved in a data security incident) gains two cost tools: an estimator that forecasts storage and AI costs before an investigation starts, and a dashboard that breaks down billed storage and compute unit usage per investigation.

**The estimator** sits on the **Estimate storage and AI usage costs** card in Data Security Investigations. Microsoft's billing page says it can be used before billing is configured, either for a single investigation to arrive at an average cost or for all the investigations the organisation expects, and that the estimate is based on the current storage and AI usage billing meters for a 30-day period.

**The usage report** is documented on Learn as the **Pay-as-you-go usage dashboard**, reached from **Usage dashboard** in the Data Security Investigations navigation. It shows storage and compute units per investigation and per process (Add to scope, Categorization, Examination, Interactive AI), compute units per day over 7, 14 or 30 days, and an **Export** that lists each job with its investigation name, job type and consumed units. Billing data can take up to 48 hours to appear. Learn describes the dashboard in the same words the roadmap uses for the new report ("identify cost-saving opportunities and optimize resource allocation").

The roadmap item is **Launched**, with a preview date of November CY2025 and a general availability target of February CY2026, for the Worldwide (Standard Multi-Tenant) cloud on the web.

## Why it matters

Data Security Investigations has no licence to budget against: data added to an investigation scope incurs storage charges per GB per month, compute units are charged as used, and the bill lands on an Azure subscription. Until spend shows up there, the security team running an incident and the people paying for it see different numbers. The estimator gives security leads a figure to put in a budget request before an investigation is opened, and the dashboard lets them attribute spend to individual investigations and processes, which the Purview **Usage center** (preview) does not: it lists Data Security Investigations with no detailed report and as not pausable.

The tools are there for people who already have Data Security Investigations permissions to open; what deserves a decision is who holds the Admin role that sees the dashboard, and whether finance gets alerts from Azure rather than relying on someone opening the dashboard.

## Risk assessment

**Data exposure**
- The dashboard and its export list investigation names alongside spend. Names such as "Potential data theft" can reveal incidents under way. Access is limited to the Data Security Investigations Admin role, but the Compliance Administrator and Organization Management role groups include that role, so their members see it too.

**Security & identity**
- The dashboard requires the Data Security Investigations Admin role; the Data Security Investigation Contributor role does not include dashboard access.

**Autonomy & actions**
- The documented procedures calculate cost estimates and display or export usage data.

**Change & support**
- Estimates are forecasts from the current meters, not quotes. The billing page warns that the exact compute unit usage of an investigation is hard to determine in advance, so expect actual bills to differ.
- Dashboard figures can lag by up to 48 hours, which matters during an incident surge when spend moves daily.

## Cost and licensing

**Licence.** The [billing page](https://learn.microsoft.com/purview/data-security-investigations-billing) states that Data Security Investigations billing is based solely on stored data and the computing capacity needed for AI analysis, not on a dedicated enterprise plan or licence. It publishes no separate charge for the estimator or the usage dashboard.

**Meters.** Storage uses the pay-as-you-go model, charged per GB per month for data in all investigations and prorated to the days stored; deleting an investigation stops its storage charge. AI analysis uses Data Security Investigations Compute Units, paid for as used. Failed compute unit operations are not billed, but partial completions and work done before a cancelled job are. The billing page links to the [Microsoft Purview pricing page](https://azure.microsoft.com/pricing/details/purview/) for storage rates.

**Spend controls.** Microsoft recommends Azure budgets on the Data Security Investigations resource group with alerts at thresholds such as 50%, 75% or 90%. Azure budgets send notifications only: the budgets tutorial states that resources aren't affected and consumption isn't stopped. The Usage center lists Data Security Investigations as not pausable; the billing page's route to stop billing deletes every investigation.

**Indirect costs.** [Proactive AI insights from DSPM (preview)](https://learn.microsoft.com/purview/data-security-investigations) (DSPM is Data Security Posture Management) create an investigation that refreshes every 24 hours and consumes storage and compute units continuously while enabled, so it belongs in any estimate.

## Scope

- **Who sees it:** the estimator is used by an account with Data Security Investigations permissions; the dashboard only by holders of the Data Security Investigations Admin role, which the Data Security Investigations Admins, Compliance Administrator and Organization Management role groups carry.
- **Prerequisites for billing:** an Azure subscription in the same tenant as Microsoft Purview, a resource group in it, the Global Administrator role and the resource group Owner or Contributor role. The estimator can be used before billing is configured. Configuring AI capacity also requires membership of the Data Security Investigations Admins role group.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Platform:** web, in the Microsoft Purview portal.
- **Release phase:** the record lists both General Availability and Preview.

## Governance guidance

### Before rollout
- Review membership of the Data Security Investigations Admins, Compliance Administrator and Organization Management role groups, since all three see the usage dashboard and its investigation names.
- Run the estimator for a typical and a large investigation and record the figures as the basis for the Data Security Investigations budget.
- Agree who in finance receives cost alerts for the Data Security Investigations resource group.

### At rollout
- Create an Azure budget on the resource group linked to Data Security Investigations, with alert thresholds, in Cost Management + Billing.
- Ask investigators to run the estimator and record the estimate before opening a large investigation or enabling proactive AI insights from DSPM.

### After rollout
- Check the Pay-as-you-go usage dashboard weekly, allowing for its 48-hour delay, and compare per-investigation compute units with the estimates.
- Export the dashboard monthly and reconcile the ConsumedUnits figures with the Azure invoice.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can open the Pay-as-you-go usage dashboard (Data Security Investigations Admins role group membership)</strong><br><small>Tenant</small><br><small class="controls__note">Compliance Administrator and Organization Management role groups also carry the Data Security Investigation Admin role. Changes can take up to 30 minutes to apply.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and groups › Role groups › Data Security Investigations Admins › Edit › Choose users <a href="https://learn.microsoft.com/purview/data-security-investigations-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &quot;&lt;role-group&gt;&quot; -Member &quot;&lt;user-UPN&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Storage and compute unit spend per investigation</strong><br><small>Tenant</small><br><small class="controls__note">Data Security Investigation Admin role only. Billing data can take up to 48 hours to appear. Export gives a per-job file.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Security Investigations › Usage dashboard <a href="https://learn.microsoft.com/purview/data-security-investigations-billing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Estimate of monthly storage and AI costs before an investigation</strong><br><small>Tenant</small><br><small class="controls__note">Based on current storage and AI usage billing meters for a 30-day period. Usable before billing is configured.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Security Investigations › Estimate storage and AI usage costs › Estimate costs › Calculate <a href="https://learn.microsoft.com/purview/data-security-investigations-billing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Spending alerts on the resource group that Data Security Investigations bills to</strong><br><small class="controls__note">Alerts only: consumption is not stopped. The request body sets thresholds in properties.notifications.</small></td><td data-label="Admin UI"><strong>Azure portal</strong><br>Cost Management + Billing › Subscriptions › subscription › Resource groups › resource group › Budgets › Add <a href="https://learn.microsoft.com/azure/cost-management-billing/costs/tutorial-acm-create-budgets" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>PUT https://management.azure.com/{scope}/providers/Microsoft.Consumption/budgets/{budgetName}?api-version=2026-06-01</code> <a href="https://learn.microsoft.com/rest/api/consumption/budgets/create-or-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Pausing Data Security Investigations pay-as-you-go billing in the Usage center</strong><br><small>Tenant</small><br><small class="controls__note">The Usage center lists Data Security Investigations as not pausable. Stopping billing means deleting all investigations.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- The dashboard needs the Data Security Investigation Admin role. The Data Security Investigation Contributor role, carried by the Data Security Management and Insider Risk Management role groups, does not include it. Role group changes can take up to 30 minutes to apply.
- Add-RoleGroupMember is an Exchange PowerShell cmdlet whose -Identity and -Member parameters apply in Security & Compliance PowerShell; check the exact role group name in your tenant before scripting.
- An Azure budget only alerts; Data Security Investigations keeps running and billing when it is exceeded. The Usage center lists Data Security Investigations as not pausable, and the documented way to stop billing is to delete all investigations and the compute unit resource group, which is irreversible.
- Microsoft Learn documents no PowerShell or Microsoft Graph operation for the estimator or the usage dashboard at the time of writing (November 2026); the dashboard's Export is the documented way to take the data out.

## Open questions

- Is the Pay-as-you-go usage dashboard the "transparency report" the roadmap item announces, or is a separate report still to come? Watch the Data Security Investigations billing page.
- Will Microsoft add an API or detailed Usage center report for Data Security Investigations spend, so it can be pulled into FinOps tooling without a manual export?
- Will Data Security Investigations become pausable in the Usage center, giving a way to halt spend without deleting investigations?
- Which parts of the roadmap item remain in preview, given the record lists both General Availability and Preview?

<!-- rationale
risk: Low. The usage dashboard requires the Data Security Investigations Admin role, and the estimator calculates potential costs from fields the user completes.
cost: Low. The billing page publishes no separate charge for the estimator or dashboard; the cost they report is Data Security Investigations' own pay-as-you-go storage meter and compute units, billed to a linked Azure subscription.
impact: Low. Only Data Security Investigations users notice: analysts with investigation permissions see the estimator, and Data Security Investigations Admins see the dashboard.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Data exposure; Governance guidance: Before rollout / behaviour: The dashboard itself lists investigation names alongside spend. | Found: Searched: Data Security Investigations Usage dashboard InvestigationName; usage dashboard API PowerShell Microsoft Graph investigation names. Read /purview/data-security-investigations-billing: InvestigationName is an export field; dashboard text states per-investigation usage, not displayed names. | Fix: Replace 'The dashboard and its export list investigation names alongside spend' with 'The dashboard export lists investigation names alongside spend'. In Before rollout, replace 'since all three see the usage dashboard and its investigation names' with 'since all three can access the usage dashboard and its export'.
-->
