---
title: "Viva Glint: 2025 country and region external benchmark suites for survey reports"
slug: "microsoft-viva-updated-regional-benchmarks-for-employee-feedback"
roadmapId: 501590
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Viva Glint refreshes its country and region external benchmarks with 2025 data. Suites reach reports only after a Viva Glint admin opts into external benchmarks and selects them, so the task is choosing suites and briefing managers."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "November CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's Viva Glint licensing page says a Viva Suite or Viva Glint subscription plan is required to use Viva Glint; benchmark comparisons are part of the product. No licence or price specific to the 2025 suites is published."
audiences: ["service-owner","m365-admin","change-adoption"]
tags: ["viva-glint","benchmarks","analytics","privacy","survey-questions"]
sources:
  - title: "Microsoft 365 Roadmap 501590"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=501590"
    kind: "roadmap"
  - title: "Viva Glint benchmark collateral"
    url: "https://learn.microsoft.com/viva/glint/setup/benchmarks"
    kind: "learn"
  - title: "Opt into Viva Glint external benchmarks"
    url: "https://learn.microsoft.com/viva/glint/setup/opting-into-external-benchmarks"
    kind: "learn"
  - title: "Manage General Settings in Viva Glint"
    url: "https://learn.microsoft.com/viva/glint/setup/manage-general-settings"
    kind: "learn"
  - title: "Choose your benchmark comparison data for Viva Glint reporting"
    url: "https://learn.microsoft.com/viva/glint/setup/survey-comparison-data"
    kind: "learn"
  - title: "Viva Glint licensing"
    url: "https://learn.microsoft.com/viva/glint/setup/glint-order-teams"
    kind: "learn"
  - title: "Microsoft Viva service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-viva-service-description"
    kind: "learn"
  - title: "Assign Viva Glint Service and Tenant Administrators"
    url: "https://learn.microsoft.com/viva/glint/setup/post-provisioning-next-steps"
    kind: "learn"
  - title: "Key roles for Viva Glint"
    url: "https://learn.microsoft.com/viva/glint/start/role-definitions"
    kind: "learn"
videos: []
related: ["microsoft-viva-copilot-dashboard-benchmarks","microsoft-viva-viva-glint-configure-data-retention-policy-for-viva-glint"]
controls:
  - governs: "Whether the organisation consents to and uses external benchmarks"
    scope: "tenant"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > Service configuration > General settings > Reporting > External benchmarks > Add external benchmarks"
      docs: "https://learn.microsoft.com/viva/glint/setup/opting-into-external-benchmarks"
    api: null
    note: "The edit pane's external benchmark toggle is Off by default; switching it On records consent to Microsoft processing survey content for aggregated benchmarks."
  - governs: "Which external benchmark suites, including 2025 country and region suites, users can select in reports"
    scope: "tenant"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > Service configuration > General settings > Reporting > External benchmarks > Modify external benchmarks"
      docs: "https://learn.microsoft.com/viva/glint/setup/opting-into-external-benchmarks"
    api: null
    note: "Suites can be selected only when the external benchmark toggle is enabled."
  - governs: "Default comparison shown in survey reports"
    scope: "tenant"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > Service Configuration > General Settings > Reporting > Default Benchmark"
      docs: "https://learn.microsoft.com/viva/glint/setup/manage-general-settings"
    api: null
    note: "If left empty, it defaults to Benchmark. Managers can change the comparison in a report's Report Settings."
  - governs: "Calculation method for rating question scores, which can disable external benchmarks"
    scope: "tenant"
    ui:
      surface: "Viva Glint admin dashboard"
      path: "Configuration > Service Configuration > General Settings > Reporting > Calculation method for rating question scores"
      docs: "https://learn.microsoft.com/viva/glint/setup/manage-general-settings"
    api: null
    note: "Selecting Percent favorable disables external benchmarks. Affects engagement and lifecycle survey reports only."
  - governs: "Who holds the Viva Glint Service Administrator role that configures benchmarks"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Viva Glint > Assign Glint service admin > Add users"
      docs: "https://learn.microsoft.com/viva/glint/setup/post-provisioning-next-steps"
    api: null
    note: "Assigned by a Microsoft 365 Global Administrator or a Viva Glint Tenant Administrator."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2025-10-24T22:00:49"
changes:
  - date: "2026-12-03"
    note: "New briefing: 2025 country and region benchmark suites, the opt-in and suite selection settings in Viva Glint, and what a benchmark change does to past reports."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 61 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-03"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 61
  confirmed: 58
  unconfirmed: 3
  contradicted: 0
  attempts: 1
  hash: "82372db9aba7392cf21ca798a36d5205"
---

## What's changing

Microsoft plans to refresh the Viva Glint **Country** and **Region** external benchmark suites with 2025 data. An external benchmark is a comparison score built from survey responses across Viva Glint customers, shown beside an organisation's own scores in survey reports. The roadmap item says the update gives more current comparisons of employee feedback across geographies.

On Microsoft Learn, the [Viva Glint benchmark collateral](https://learn.microsoft.com/viva/glint/setup/benchmarks) page lists a **2025 Country/Region (September)** suite with a release date of 11/10/2025, covering data from October 1, 2024 to September 30, 2025, and a **2025 Country/Region (Calendar Year)** suite with a release date of 6/01/2026, covering calendar 2025. The same page lists seven region suites and a longer list of country suites, five of them marked "Developing", where a benchmark is shown only for questions that meet Glint's sample requirements.

Nothing reaches users until an administrator acts. The [opt-in page](https://learn.microsoft.com/viva/glint/setup/opting-into-external-benchmarks) says the external benchmark option is Off by default, and that a suite is available to users in reports once a Viva Glint admin selects its checkbox. Microsoft has not stated whether a 2025 suite replaces an older country or region suite that an admin has already selected.

The roadmap record gives the status as In development with a target of November CY2025, for General Availability on the web in Worldwide (Standard Multi-Tenant). Learn lists the September suite as released on 11/10/2025. The opt-in page still carries a note that new benchmark creation was paused, with updates projected to resume in late 2025.

## Why it matters

For an organisation with staff in several countries, a regional comparison based on 2024–2025 data is a different yardstick from an older suite, and scores against it can move with no change in employee sentiment. Microsoft's benchmark page warns that deploying new benchmarks retroactively affects reports and action plans for past surveys, and advises announcing a change in benchmark with internal communications.

If nobody acts, the opt-in page's default means the refresh changes nothing in tenants that have not opted into external benchmarks. In tenants that have, the decision is which country or region suites to offer and when to switch, timed so managers are not comparing this year's scores with last year's against different yardsticks without warning.

## Risk assessment

**Data exposure**
- Opting into external benchmarks is a consent: the agreement authorises Microsoft to process the organisation's Viva Glint survey content to provide aggregated benchmarks to participating customers, and states Microsoft will not identify the organisation or reveal comment content. The refresh does not change this consent; check who agreed to it and when.

**Security & identity**
- No change: the refresh adds comparison data and grants no new access. Configuring benchmarks is a Viva Glint admin task in General Settings.

**Autonomy & actions**
- No change: benchmarks are reference scores. Microsoft's comparison guidance notes that the platform's Strengths and Opportunities highlights consider available comparisons, so a different suite can change what is highlighted.

**Change & support**
- A saved report tied to an external benchmark that is no longer available must be updated with an available benchmark and saved again before it shows data.
- Editing a standard survey item's wording can invalidate its benchmark comparison, so customised items may show no country or region figure.
- Choosing **Percent favorable** as the calculation method disables external benchmarks.

## Cost and licensing

- **Licence:** the [Viva Glint licensing](https://learn.microsoft.com/viva/glint/setup/glint-order-teams) page says a Viva Suite or Viva Glint subscription plan is required to use Viva Glint, and that individual user licence assignment isn't required for Viva Glint itself. The [Microsoft Viva service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-viva-service-description) describes comparing performance against benchmarks as part of Viva Glint.
- **Meter:** the licensing page documents no meter or separate charge for benchmarks.
- **Indirect costs:** admin time to choose suites, and the internal communication Microsoft advises before changing a benchmark.
- **Not yet published:** any licence or price specific to the 2025 country and region suites.

## Scope

- **Who sees it:** users of Viva Glint survey reports, once an admin has selected the suite. The Service Admin chooses the default comparison; managers can switch to another comparison in **Report Settings**.
- **Who configures it:** Viva Glint admins, in the Viva Glint admin dashboard. Viva Glint Service Administrators are assigned in the Microsoft 365 admin center by a Global Administrator or Viva Glint Tenant Administrator.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant). Microsoft's benchmark page says benchmark capabilities are not currently available in GCC and are targeted by the end of 2026.
- **Platforms:** Web.
- **Out of scope:** the General Settings Reporting section does not apply to 360 Feedback programs.

## Governance guidance

### Before rollout
- Check in Viva Glint General Settings whether external benchmarks are switched on, and who in the organisation approved the consent statement.
- Confirm the calculation method for rating question scores is not **Percent favorable**, which disables external benchmarks.
- Decide with HR and people analytics which country and region suites match where staff work, using the benchmark collateral page's list and data date ranges.

### At rollout
- Select the chosen 2025 suites under **Modify external benchmarks**, and set the **Default Benchmark** if a regional suite should be the default comparison.
- Announce the benchmark change to leaders and managers before they open the next cycle's reports, as Microsoft's benchmark page advises.
- Update and re-save any saved report whose external benchmark is no longer available.

### After rollout
- Compare scores for past surveys before and after the switch, since new benchmarks apply retroactively to past reports and action plans.
- Review which customised survey items lost their benchmark comparison, and whether to return to standard wording.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the organisation consents to and uses external benchmarks</strong><br><small>Tenant</small><br><small class="controls__note">The edit pane's external benchmark toggle is Off by default; switching it On records consent to Microsoft processing survey content for aggregated benchmarks.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › Service configuration › General settings › Reporting › External benchmarks › Add external benchmarks <a href="https://learn.microsoft.com/viva/glint/setup/opting-into-external-benchmarks" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which external benchmark suites, including 2025 country and region suites, users can select in reports</strong><br><small>Tenant</small><br><small class="controls__note">Suites can be selected only when the external benchmark toggle is enabled.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › Service configuration › General settings › Reporting › External benchmarks › Modify external benchmarks <a href="https://learn.microsoft.com/viva/glint/setup/opting-into-external-benchmarks" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Default comparison shown in survey reports</strong><br><small>Tenant</small><br><small class="controls__note">If left empty, it defaults to Benchmark. Managers can change the comparison in a report's Report Settings.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › Service Configuration › General Settings › Reporting › Default Benchmark <a href="https://learn.microsoft.com/viva/glint/setup/manage-general-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Calculation method for rating question scores, which can disable external benchmarks</strong><br><small>Tenant</small><br><small class="controls__note">Selecting Percent favorable disables external benchmarks. Affects engagement and lifecycle survey reports only.</small></td><td data-label="Admin UI"><strong>Viva Glint admin dashboard</strong><br>Configuration › Service Configuration › General Settings › Reporting › Calculation method for rating question scores <a href="https://learn.microsoft.com/viva/glint/setup/manage-general-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who holds the Viva Glint Service Administrator role that configures benchmarks</strong><br><small>User</small><br><small class="controls__note">Assigned by a Microsoft 365 Global Administrator or a Viva Glint Tenant Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Viva Glint › Assign Glint service admin › Add users <a href="https://learn.microsoft.com/viva/glint/setup/post-provisioning-next-steps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

All benchmark settings sit in Viva Glint's General Settings, and the page says changes there apply to all survey programs. Microsoft Learn documents no PowerShell or API for these settings at the time of writing (December 2026). Selecting **Percent favorable** as the calculation method disables external benchmarks whatever suites are selected. The default comparison applies to reports, but managers can pick another comparison in each report's **Report Settings**. The Viva Glint Service Administrator role holds all administrative functionality and all survey data in the app.

## Open questions

- Does a 2025 country or region suite replace an older suite an admin already selected, or must each be selected by hand? Watch the benchmark collateral page.
- Will the roadmap item move to Launched to match the 11/10/2025 release date Learn gives for the September suite?
- When will the opt-in page's note about paused benchmark creation be updated to reflect the 2025 releases?
- When do benchmarks, including the 2025 suites, reach GCC tenants, against the end-of-2026 target?

<!-- rationale
risk: Low. The refresh changes comparison data, not access: external benchmarks are off by default, and a suite reaches reports only when a Viva Glint admin consents and selects it in General Settings.
cost: Low. Benchmarks are part of Viva Glint, which needs a Viva Suite or Viva Glint subscription; the known cost is admin time and the internal communication Microsoft advises when a benchmark changes.
impact: Medium. Leaders and managers who read Viva Glint survey reports see different external comparison scores once an admin switches them to a 2025 country or region suite.
-->

<!-- verifier-findings (2026-12-03, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] front matter: defaultState; summary; What's changing; rationale: risk; rationale: impact / default: The refresh itself is admin-opt-in, with nothing reaching users until an administrator acts to select the refreshed suites. | Found: Searched: Viva Glint 2025 country region benchmark refresh default existing selections administrator action consent permissions new access. Opened benchmarks, opting-into-external-benchmarks and manage-general-settings; no refresh default for existing selections is stated. | Fix: Set defaultState to unknown. Replace the summary's second sentence and 'Nothing reaches users until an administrator acts' with 'External benchmarks require administrator consent and suite selection; Microsoft has not stated how the refresh affects suites already selected.' Remove the assertion that a new administrator switch is required from the risk and impact rationales; retain the documented general consent and selection requirements.
- [unsupported, major] Risk assessment: Data exposure / behaviour: The 2025 refresh does not change the existing consent. | Found: Searched: Viva Glint 2025 country region benchmark refresh default existing selections administrator action consent permissions new access. Opened opting-into-external-benchmarks and benchmarks; the general consent is documented, but neither states that this refresh leaves consent unchanged. | Fix: Remove 'The refresh does not change this consent'; retain the quoted general consent terms and the advice to check who agreed and when.
- [unsupported, major] Risk assessment: Security & identity; rationale: risk / behaviour: The refresh grants no new access. | Found: Searched: Viva Glint 2025 country region benchmark refresh default existing selections administrator action consent permissions new access. Opened benchmarks, opting-into-external-benchmarks and role-definitions; none states the refresh's effect on access permissions. | Fix: Remove 'and grants no new access' and 'not access' from the Security & identity bullet and risk rationale. Retain the roadmap-supported description that the refresh updates comparison data.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui / admin-path: External benchmark consent is reached from the Viva Glint admin dashboard through Configuration > Service configuration > General settings > Reporting > External benchmarks > Add external benchmarks. | Found: Go to **Configuration** and choose **General settings** in **Service configuration.** 2. In **Reporting**, go to **External benchmarks** and select A**dd external benchmarks**. | Fix: The path reaches the edit pane rather than the consent toggle. Extend it to 'Configuration > Service configuration > General settings > Reporting > External benchmarks > Add external benchmarks > external benchmark option', with the note 'Switch the external benchmark option to On to consent and enable external benchmarks.' | Source: https://learn.microsoft.com/viva/glint/setup/opting-into-external-benchmarks
- [supported, minor] controls[1].ui; Governance guidance: At rollout / admin-path: Suite selection is reached through Configuration > Service configuration > General settings > Reporting > External benchmarks > Modify external benchmarks. | Found: Edit benchmark selections after consenting and saving changes by choosing **Modify external benchmarks**. | Fix: Extend the path to 'Configuration > Service configuration > General settings > Reporting > External benchmarks > Modify external benchmarks > benchmark suite'. Explain in the note that the administrator selects the checkbox next to each suite to make it available in reports. | Source: https://learn.microsoft.com/viva/glint/setup/opting-into-external-benchmarks
-->
