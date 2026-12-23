---
title: "Power Apps: row summaries in model-driven apps reach GCC and GCC High"
slug: "power-apps-model-driven-apps-use-row-summaries-in-us-government-clouds"
roadmapId: 576279
topic: "power-platform"
products: ["Power Apps"]
summary: "Microsoft plans AI-generated row summaries for model-driven apps in GCC and GCC High, targeted for January CY2027. Summaries run on AI Builder credits or Copilot Credits; check the environment setting and maker prompts first."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["GCC","GCC High"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: null
risk: "medium"
cost: "variable"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "mixed"
  notes: "Learn: Power Apps premium for model-driven apps; Dynamics 365 enterprise or premium for Dynamics 365 apps. Summary prompts run on AI Builder, which in Power Apps consumes AI Builder credits or Copilot Credits; the rate per summary is not yet published."
audiences: ["power-platform-admin","compliance","maker","finops"]
tags: ["power-apps","model-driven-apps","row-summary","copilot-credits","power-platform-admin-center","data-residency","gcc","gcc-high"]
sources:
  - title: "Microsoft 365 Roadmap 576279"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=576279"
    kind: "roadmap"
  - title: "Use row summaries in model-driven apps"
    url: "https://learn.microsoft.com/power-apps/user/record-summaries"
    kind: "learn"
  - title: "Configure a row summary for a model-driven app"
    url: "https://learn.microsoft.com/power-apps/maker/data-platform/configure-form-row-summary"
    kind: "learn"
  - title: "FAQ about row summaries in model-driven apps"
    url: "https://learn.microsoft.com/power-apps/maker/common/faq-record-summaries"
    kind: "learn"
  - title: "Manage feature settings"
    url: "https://learn.microsoft.com/power-platform/admin/settings-features"
    kind: "learn"
  - title: "Overview of licensing (AI Builder)"
    url: "https://learn.microsoft.com/ai-builder/administer-licensing"
    kind: "learn"
  - title: "FAQ for Copilot data security and privacy for Dynamics 365 and Power Platform"
    url: "https://learn.microsoft.com/power-platform/faqs-copilot-data-security-privacy"
    kind: "learn"
  - title: "Delete a column with an AI Skill Config table dependency in Power Apps"
    url: "https://learn.microsoft.com/power-apps/maker/data-platform/ai-skill-config-table"
    kind: "learn"
  - title: "Environment Management Settings - List Environment Management Settings"
    url: "https://learn.microsoft.com/rest/api/power-platform/environmentmanagement/environment-management-settings/list-environment-management-settings"
    kind: "docs"
  - title: "Whether row summaries are available in an environment (Power Platform admin center)"
    url: "https://learn.microsoft.com/power-apps/user/record-summaries#admin-control"
    kind: "learn"
  - title: "Whether row summaries are available in an environment (Power Platform API)"
    url: "https://learn.microsoft.com/rest/api/power-platform/environmentmanagement/environment-management-settings/update-environment-management-settings"
    kind: "learn"
videos: []
related: ["power-apps-access-updated-visuals-for-row-summaries-across-forms-and-views","copilot-credits"]
controls:
  - governs: "Whether row summaries are available in an environment"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Copilot > Settings > Power Apps > Summary > Row summaries > environment > Edit setting"
      docs: "https://learn.microsoft.com/power-apps/user/record-summaries#admin-control"
    api:
      kind: "power-platform-api"
      call: "PATCH /environmentmanagement/environments/{environmentId}/settings?api-version=2024-10-01"
      docs: "https://learn.microsoft.com/rest/api/power-platform/environmentmanagement/environment-management-settings/update-environment-management-settings"
    note: "The request body sets powerApps_EnableFormInsights, the shared AI insight cards setting. Covers main forms and view pages."
  - governs: "Summary prompt and whether a table shows its custom row summary"
    scope: "maker"
    ui:
      surface: "Power Apps (maker)"
      path: "Tables > table > Customizations > Row summary > Show row summary"
      docs: "https://learn.microsoft.com/power-apps/maker/data-platform/configure-form-row-summary"
    api: null
    note: "Maker-side; applies to all main forms and views for the table. Hides only custom summaries from this experience, not Microsoft-provided or other-app summaries."
confidence: "medium"
created: "2026-11-14"
updated: "2026-12-12"
roadmapModified: "2026-12-11T23:02:19"
changes:
  - date: "2026-11-14"
    note: "New briefing from roadmap item 576279 with Learn admin control details."
  - date: "2026-11-16"
    note: "Added governance controls: admin UI paths and API equivalents, sourced to Microsoft Learn"
  - date: "2026-11-16"
    note: "Taken offline until a corrected version passes its check: a failed check no longer keeps a page online with a notice."
  - date: "2026-11-17"
    note: "Corrected after the check: maker control scope and note, Managed Environments allow/exclude control, API and usage-report wording, AI insight cards removal wording, and default state now unknown."
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 52 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-17"
    note: "Corrected after the check: cost is now variable and licensing mixed, because row summaries run on AI Builder, which consumes AI Builder credits or Copilot Credits."
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 57 statements not yet confirmed"
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 60 statements not yet confirmed"
  - date: "2026-11-20"
    note: "Corrected after the check: target date and version now follow the roadmap record (December CY2026, 2612.2), the summary says the date is a target, and the table-wide maker scope is qualified by the FAQ."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 60 statements not yet confirmed"
  - date: "2026-11-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 59 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-27"
    note: "Corrected after the check: the row summaries environment setting now gives its Power Platform API call (powerApps_EnableFormInsights), the maker path ends at Show row summary, and the rollout step gives the full admin path."
  - date: "2026-11-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 58 statements confirmed"
  - date: "2026-12-12"
    note: "Target moved to January CY2027 and the release channel is now Not applicable; added the AI Builder credit fallback, seeded-credit change and Test prompt behaviour; removed the unsupported government-switch row."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 73 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 70 statements not yet confirmed"
version: 7
verification:
  status: "verified-with-gaps"
  date: "2026-12-23"
  version: 7
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 70
  confirmed: 69
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "ac29d6aafa33d72b2b249569cd2ea7d7"
---

## What's changing

Microsoft plans to bring row summaries, AI-generated overviews of a record in a model-driven app, to GCC and GCC High. The roadmap item says this brings the row summary experience available to commercial customers to supported government environments while meeting their applicable compliance and data-boundary requirements, and that admins and makers enable and configure row summaries for users.

In the commercial service, Microsoft Learn describes summaries in an **Insights** bar at the top of main forms and through an inline **Summary** action on view pages, which opens the summary in a pop-up. Users can copy a summary, rate it with thumbs up or down and, on forms, refresh it. Makers write a prompt per table naming the columns to include; once applied, the summary covers all main forms and views for that table. Microsoft Learn does not yet describe the government release separately, so what follows about GCC and GCC High rests on the roadmap item and the commercial documentation.

The roadmap item is In development, with general availability targeted for January CY2027. Its availability table lists the release channel as Not applicable.

## Why it matters

Row summaries send record data to a generative AI model and show the result in a new place on every main form and view of a configured table. For government tenants the decisions are whether Microsoft's statement on compliance and data-boundary requirements meets the organisation's authorisation, which tables makers may summarise, and who pays: Microsoft's FAQ says row summaries rely on AI Builder to execute summary prompts, and AI Builder features in Power Apps consume AI Builder credits or Copilot Credits.

Microsoft has not stated what happens on arrival in GCC and GCC High. For the commercial service its pages disagree: the row summaries page says a Power Platform administrator must enable the environment setting, while the feature settings page and the FAQ give the same setting a default of On. Both describe summaries appearing on tables a maker has configured. Plan on the basis that, where the setting is On, a summary appears on a table once a maker applies a prompt to it.

## Risk assessment

**Data exposure**
- The maker's prompt decides which columns are summarised, and Microsoft's example prompt draws on related phone call and email subjects as well as the record's own columns. A broad prompt can put sensitive values into a summary shown on every main form and view for the table. The **Show row summary** toggle hides a table's custom summary (controls table, row 2).
- **Test prompt** generates its preview from the most recently edited row in the table, so a maker testing a prompt sees a summary of real data.
- Users can copy a summary to the clipboard in markdown format, taking it outside the app.

**Security & identity**
- Microsoft's Copilot data security FAQ for Power Platform says Copilot adheres to existing data permissions and policies, and that responses are based only on data the user can access. Test a summary as a user who cannot read a column protected by column security before approving a table.
- The same FAQ says Copilot features aren't available in all Azure geographies and that, depending on where an environment is hosted, you might need to allow data movement across geographies. Confirm how this applies to your GCC or GCC High environments.

**Autonomy & actions**
- The FAQ describes the feature as reading the data on the current record and generating a short, natural-language summary, and advises reviewing the record's fields before making important decisions.

**Change & support**
- The FAQ lists limits: no calculations, no relative dates, formula columns not included, no metadata such as who created the record. Expect support questions when a summary omits or misstates a value.
- Row summaries aren't available for Case, Lead and Opportunity, which have their own Dynamics 365 summaries with separate controls.

## Cost and licensing

**Licence.** The [row summaries page](https://learn.microsoft.com/power-apps/user/record-summaries) says a user of a Power Apps model-driven app must have a Power Apps premium licence, and a user of a Dynamics 365 model-driven app a Dynamics 365 enterprise or premium licence; without the licence the feature is hidden. It adds that this enforcement gradually rolls out following general availability, and that usage might be subject to service limits or throttling.

**Meter.** The [row summaries FAQ](https://learn.microsoft.com/power-apps/maker/common/faq-record-summaries) says row summaries rely on AI Builder to execute summary prompts. The [AI Builder licensing page](https://learn.microsoft.com/ai-builder/administer-licensing) says AI Builder features in apps first consume AI Builder credits and then, if those are absent or exhausted, Copilot Credits; that building and testing prompts doesn't require credits; and that once an environment uses more Copilot Credits than it has available, model runs are blocked. It also says that from November 1, 2026 new or renewed Power Platform and Dynamics 365 licences no longer receive seeded AI Builder credits. The page publishes prompt rates per 1K tokens by model tier; which tier row summaries use, and so the credit cost per summary, is not yet published. See [Copilot Credits](/concepts/copilot-credits/).

**Indirect costs.** Admin and maker time to choose tables, review prompts and test column security.

## Scope

- **Clouds:** GCC and GCC High, as the roadmap record lists them. DoD is not listed on the roadmap item.
- **Apps and platform:** model-driven apps on the web; the record's feature scope is users, enabled by admins or makers.
- **Users:** those with a Power Apps premium licence, or a Dynamics 365 enterprise or premium licence for Dynamics 365 apps.
- **Who configures:** a Power Platform administrator sets the environment setting; makers configure prompts per table in Power Apps.
- **Tables:** most tables, but not Case, Lead or Opportunity. A table must have at least one row of data before Row summary can be enabled.
- **Default:** for the commercial service the row summaries page says an administrator must enable Row summaries for the environment, while the feature settings page lists AI insight cards, the same control, with a default value of On, and the FAQ says it is on by default. Microsoft has not stated which applies in GCC and GCC High.
- **Moving between environments:** row summaries are solution-aware and travel as AI Skill Config rows.

## Governance guidance

### Before rollout
- Decide with your compliance lead whether the roadmap's statement on compliance and data-boundary requirements is enough for your authorisation, or whether you need Microsoft documentation for GCC and GCC High first.
- Check the Row summaries setting for each GCC or GCC High environment in Power Platform admin center > Copilot > Settings > Power Apps > Summary, and set it to off where summaries are not yet approved.
- List the tables that hold sensitive columns and agree which may carry a summary.
- Confirm whether each target environment has AI Builder credits or Copilot Credits available, since summary prompts run on AI Builder.

### At rollout
- Turn on Row summaries for one pilot environment (Copilot > Settings > Power Apps > Summary > Row summaries > environment > Edit setting).
- Review each maker's prompt for the columns it names, including columns from related tables, before the maker selects **Apply to main forms**.
- Test a summary as a user who cannot read a column protected by column security.
- Move approved summaries between environments in a solution as AI Skill Config rows rather than re-creating them.

### After rollout
- Monitor AI Builder credit and Copilot Credit consumption for the pilot environment each month.
- Turn off **Show row summary** for any table whose summary shows more than intended.
- Revisit prompts when columns or security roles change.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether row summaries are available in an environment</strong><br><small>Environment</small><br><small class="controls__note">The request body sets powerApps_EnableFormInsights, the shared AI insight cards setting. Covers main forms and view pages.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Copilot › Settings › Power Apps › Summary › Row summaries › environment › Edit setting <a href="https://learn.microsoft.com/power-apps/user/record-summaries#admin-control" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Power Platform API</strong><br><code>PATCH /environmentmanagement/environments/{environmentId}/settings?api-version=2024-10-01</code> <a href="https://learn.microsoft.com/rest/api/power-platform/environmentmanagement/environment-management-settings/update-environment-management-settings" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Summary prompt and whether a table shows its custom row summary</strong><br><small>Maker</small><br><small class="controls__note">Maker-side; applies to all main forms and views for the table. Hides only custom summaries from this experience, not Microsoft-provided or other-app summaries.</small></td><td data-label="Admin UI"><strong>Power Apps (maker)</strong><br>Tables › table › Customizations › Row summary › Show row summary <a href="https://learn.microsoft.com/power-apps/maker/data-platform/configure-form-row-summary" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft calls the Copilot settings location the primary environment-level control for row summaries; it covers both main forms and view pages, and a Power Platform administrator sets it. The same control is currently also available as **AI insight cards** in the environment feature settings, which Microsoft says will be removed in a future release, so use the Copilot settings location in runbooks.

**Show row summary** is a maker setting per table. It affects only custom summaries configured from the row summary experience, not summaries provided by Microsoft or configured through another app, and it keeps the prompt so the summary can be shown again. Microsoft Learn documents no API for the prompt or the toggle at the time of writing (December 2026); it describes the AI Skill Config table, which manages row summary settings, as a configuration table and publishes no Web API reference for it.

## Open questions

- Will the Row summaries (AI insight cards) setting be On by default in GCC and GCC High environments when the feature arrives, or will an administrator have to enable it? Watch Message center and the row summaries page.
- Which prompt model tier do row summaries use, and how many credits does each summary or refresh consume? Watch the AI Builder licensing page.
- Where are summary prompts processed for GCC and GCC High, and does any data movement setting apply? Watch the Power Apps US Government page.
- Will the premium licence enforcement apply in government clouds from general availability?
- Will DoD follow, given the roadmap item lists only GCC and GCC High?

<!-- rationale
risk: Medium. Summaries send record data to a generative AI model in regulated clouds, and commercial documentation lists the environment setting as On by default, so maker prompts decide what is exposed.
cost: Variable. Row summaries rely on AI Builder, which in Power Apps consumes AI Builder credits or Copilot Credits; users also need a Power Apps premium or Dynamics 365 enterprise or premium licence.
impact: Medium. Users of model-driven apps see summaries on main forms and views of the tables makers configure.
-->

<!-- verifier-findings (2026-12-23, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Why it matters; controls[1].note; rationale: impact / behaviour: Applying a table's summary applies it to all main forms and views for that table. | Found: When you configure the row summary, it applies to all views and main forms for the table. | Fix: After the table-wide scope sentence in What's changing, add: 'The FAQ instead describes makers configuring and hiding summaries per form; the configuration page describes table-wide scope.' Both https://learn.microsoft.com/power-apps/maker/common/faq-record-summaries and https://learn.microsoft.com/power-apps/maker/data-platform/configure-form-row-summary are already cited. | Source: https://learn.microsoft.com/power-apps/maker/data-platform/configure-form-row-summary
- [supported, minor] Risk assessment: Change & support / behaviour: The FAQ says formula columns are not included in summaries. | Found: Columns calculated by using a formula aren't included in the summary. | Fix: Replace 'formula columns not included' with 'the FAQ says formula columns are not included, while the configuration page says formula and calculated column values might not be reflected accurately'. Both https://learn.microsoft.com/power-apps/maker/common/faq-record-summaries and https://learn.microsoft.com/power-apps/maker/data-platform/configure-form-row-summary are already cited. | Source: https://learn.microsoft.com/power-apps/maker/common/faq-record-summaries
- [supported, minor] controls[0].api; Governance controls table / command: The update operation is PATCH /environmentmanagement/environments/{environmentId}/settings?api-version=2024-10-01. | Found: Update fields on the environment management setting. PATCH https://api.powerplatform.com/environmentmanagement/environments/{environmentId}/settings?api-version=2024-10-01 | Fix: Keep the call unchanged; the pre-check did not recognize the documented URL. Add 'Power Platform API (preview).' to controls[0].note and the rendered note, and cite https://learn.microsoft.com/power-platform/admin/programmability-tutorial-environmentmanagement-settings, which explicitly describes the API as preview. | Source: https://learn.microsoft.com/rest/api/power-platform/environmentmanagement/environment-management-settings/update-environment-management-settings
- [supported, minor] controls[0].note; Governance controls table / command: The request-body property powerApps_EnableFormInsights represents the shared AI insight cards setting. | Found: The canvas grid also checks the shared AI insight cards (EnableFormInsights) setting and whether AI prompts are enabled. | Fix: Keep the property name and add https://learn.microsoft.com/power-apps/maker/canvas-apps/controls/modern-controls/modern-control-data-grid to sources. It links EnableFormInsights to AI insight cards; the already-cited 2024-10-01 List Environment Management Settings reference lists powerApps_EnableFormInsights as a boolean. | Source: https://learn.microsoft.com/power-apps/maker/canvas-apps/controls/modern-controls/modern-control-data-grid
- [supported, minor] Governance guidance: Before rollout / admin-path: The pre-rollout instruction reaches the Row summaries control through Copilot > Settings > Power Apps > Summary. | Found: Under Power Apps, locate Row summaries in the Summary section. Select the environment, and then select Edit setting. | Fix: Replace the path in that bullet with 'Power Platform admin center > Copilot > Settings > Power Apps > Summary > Row summaries > environment > Edit setting'. The printed path reaches the correct section but stops before the setting and edit action. | Source: https://learn.microsoft.com/power-apps/user/record-summaries#admin-control
- [contradicted, minor] Governance guidance: Before rollout, After rollout; Governance controls / consistency: The checklist's credit-availability and credit-consumption checks have corresponding rows in the controls table. | Found: Confirm whether each target environment has AI Builder credits or Copilot Credits available ... Monitor AI Builder credit and Copilot Credit consumption ... The table covers only environment availability and maker summary configuration. | Fix: Remove the Before rollout bullet 'Confirm whether each target environment has AI Builder credits or Copilot Credits available, since summary prompts run on AI Builder' and the After rollout bullet 'Monitor AI Builder credit and Copilot Credit consumption for the pilot environment each month'. These checklist controls have no table rows; do not add rows in this correction.
-->
