---
title: "Power Apps: calendar and card layouts for views in model-driven apps"
slug: "power-apps-new-view-layout-in-model-driven-apps"
roadmapId: 575294
topic: "power-platform"
products: ["Power Apps"]
summary: "The roadmap plans calendar and card layouts, configured by makers in the model-driven app designer, as alternatives to the default grid. Not yet available."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2027"
previewDate: "December CY2026"
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Model-driven apps require a licence providing Power Apps premium use rights. Microsoft lists Power Apps Premium, Power Apps per app plans and the Power Apps per app pay-as-you-go meter as general entitlement options; qualifying Dynamics 365 rights depend on context. Requirements specific to the new layouts are not yet published."
audiences: ["maker","power-platform-admin","end-user"]
tags: ["power-apps","model-driven-apps","views","app-designer"]
sources:
  - title: "Microsoft 365 Roadmap 575294"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=575294"
    kind: "roadmap"
  - title: "Power Apps licensing FAQs"
    url: "https://learn.microsoft.com/power-platform/admin/powerapps-licensing-faq"
    kind: "learn"
  - title: "Understand model-driven app views"
    url: "https://learn.microsoft.com/power-apps/maker/model-driven-apps/create-edit-views"
    kind: "learn"
  - title: "Manage feature settings"
    url: "https://learn.microsoft.com/power-platform/admin/settings-features"
    kind: "learn"
  - title: "pac env"
    url: "https://learn.microsoft.com/power-platform/developer/cli/reference/env#pac-env-update-settings"
    kind: "learn"
  - title: "Organization table/entity reference (Microsoft Dataverse)"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/organization#writable-columns-attributes"
    kind: "learn"
  - title: "Share a model-driven app"
    url: "https://learn.microsoft.com/power-apps/maker/model-driven-apps/share-model-driven-app"
    kind: "learn"
  - title: "Column-level security to control access"
    url: "https://learn.microsoft.com/power-platform/admin/field-level-security"
    kind: "learn"
  - title: "Grid and view behaviour settings for an environment (Power Platform admin center)"
    url: "https://learn.microsoft.com/power-platform/admin/settings-features#grids-and-views"
    kind: "learn"
videos: []
related: []
controls:
  - governs: "Grid and view behaviour settings for an environment"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Environments > environment > Settings > Product > Features > Grids and views"
      docs: "https://learn.microsoft.com/power-platform/admin/settings-features#grids-and-views"
    api:
      kind: "pac-cli"
      call: "pac env update-settings --name advancedcolumneditorenabled --value <true|false>"
      docs: "https://learn.microsoft.com/power-platform/developer/cli/reference/env#pac-env-update-settings"
    note: "The API side is one writable organization column for view column options; it is not documented as controlling the new layouts."
  - governs: "Tenant or environment switch for the calendar and card layouts"
    scope: "environment"
    ui: null
    api: null
    note: "The roadmap says makers configure the layouts in the model-driven app designer."
confidence: "low"
created: "2026-11-14"
updated: "2026-11-19"
roadmapModified: "2026-11-11T00:51:09"
changes:
  - date: "2026-11-14"
    note: "New briefing from roadmap item 575294."
  - date: "2026-11-16"
    note: "Added governance controls: admin UI paths and API equivalents, sourced to Microsoft Learn"
  - date: "2026-11-16"
    note: "Taken offline until a corrected version passes its check: a failed check no longer keeps a page online with a notice."
  - date: "2026-11-17"
    note: "Correction: default state set to user-opt-in, licensing to unknown and cost to low; behaviour claims narrowed to the roadmap; API side added to the first control row."
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 28 statements confirmed"
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 32 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-19"
    note: "Correction: licensing model set to included and the cost section now states the premium use-rights requirement for model-driven apps from the Power Apps licensing FAQs."
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 36 statements not yet confirmed"
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 35 statements not yet confirmed"
  - date: "2026-12-14"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 40 statements not yet confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 40 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 41 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 4
verification:
  status: "held"
  date: "2027-01-01"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 41
  confirmed: 40
  unconfirmed: 1
  contradicted: 0
  attempts: 1
  hash: "e2f85ac5390e62d82bac29683d2975aa"
---

## What's changing

The roadmap plans calendar and card layouts that makers configure in the model-driven app designer. Makers would be able to display data as a calendar or a stack of cards instead of the default grid layout, giving users other ways to visualise and work with their data.

The roadmap lists a Weekly channel, version 2612.2, a February 2027 target, Worldwide availability and a scope of users, enabled by admins or makers.

No Microsoft Learn page for these layouts was found at the time of review, so detail rests on the roadmap text.

## Why it matters

Layouts could change how users scan records, which can affect training and accessibility checks. The roadmap describes a presentation choice; detailed data-editing behaviour is not yet documented, so the main effort is likely to be app design review.

## Risk assessment

**Data exposure**
- The roadmap describes alternative presentation of model-driven app data, so we expect limited data-boundary change; detailed behaviour is not yet documented.

**Security & identity**
- Existing table and column security still applies.

**Autonomy & actions**
- The roadmap describes no autonomous capability; available record actions are not yet documented.

**Change & support**
- Different layouts may show fewer columns, so users may miss information shown in the grid.

## Cost and licensing

Model-driven apps require a licence providing Power Apps premium use rights. Microsoft lists Power Apps Premium, Power Apps per app plans and the Power Apps per app pay-as-you-go meter as general entitlement options; qualifying Dynamics 365 rights depend on context. Requirements specific to the new layouts are not yet published. See [Power Apps licensing FAQs](https://learn.microsoft.com/power-platform/admin/powerapps-licensing-faq#model-driven-apps). No additional licence or consumption is described in the roadmap entry.

## Scope

Model-driven apps in Worldwide (Standard Multi-Tenant). The roadmap lists the feature scope as users, enabled by admins or makers, and says makers configure the layouts in the model-driven app designer.

## Governance guidance

### Before rollout
- Review which views would suit a calendar or card layout.
- Check accessibility of the new layouts.

### At rollout
- Enable layouts for a pilot app first.
- Tell users what changed.

### After rollout
- Collect feedback from users.
- Revisit layout choices after the first release cycle.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Grid and view behaviour settings for an environment</strong><br><small>Environment</small><br><small class="controls__note">The API side is one writable organization column for view column options; it is not documented as controlling the new layouts.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Environments › environment › Settings › Product › Features › Grids and views <a href="https://learn.microsoft.com/power-platform/admin/settings-features#grids-and-views" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Power Platform CLI</strong><br><code>pac env update-settings --name advancedcolumneditorenabled --value &lt;true|false&gt;</code> <a href="https://learn.microsoft.com/power-platform/developer/cli/reference/env#pac-env-update-settings" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant or environment switch for the calendar and card layouts</strong><br><small>Environment</small><br><small class="controls__note">The roadmap says makers configure the layouts in the model-driven app designer.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

No separate tenant or environment switch for the new layouts was found in Microsoft documentation as of November 2026. The Grids and views environment settings govern related grid behaviour and are the nearest admin lever. `pac env update-settings` changes columns of the organization table; the first row's API side uses the documented `advancedcolumneditorenabled` column (display column options on a view), which Learn does not tie to the new layouts.

## Open questions

- Which tables and column types are supported.
- Whether admins can restrict the layouts.
- At what level (app, view or table) makers configure the layouts.
- Any Learn documentation on configuration.

<!-- rationale
risk: Low. The roadmap describes a presentation choice that makers configure; detailed behaviour is not yet documented, so we expect limited change to data boundaries.
cost: Low. The only cost the sources show is app review, accessibility checking and communication effort; requirements specific to the new layouts are not yet published.
impact: Low. Affects makers and the users of apps where makers choose the layouts.
-->

<!-- verifier-findings (2027-01-01, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] summary / availability: The new layouts are not yet available. | Found: Searched: "Power Apps" "new view layout" preview availability December 2026 February 2027; "model-driven" "new view layout". Read roadmap record, create-edit-views and app-properties. In-development status and a December CY2026 preview target do not establish present unavailability. | Fix: Replace "Not yet available." with "The roadmap lists this as in development, with a February CY2027 release target and a December CY2026 preview target." Neither target confirms actual availability as of January 2027.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.notes; Cost and licensing / licensing: Model-driven apps require a licence providing Power Apps premium use rights. | Found: Every user who runs a model-driven app needs a license that provides Power Apps premium use rights. | Fix: Keep the FAQ requirement and append: "Microsoft's Share a model-driven app page separately says users assigned the Environment Maker security role don't require licences to use model-driven apps, which conflicts with the licensing FAQ." Cite https://learn.microsoft.com/power-apps/maker/model-driven-apps/share-model-driven-app#app-sharing-privilege-and-licensing-requirements, which states: "Users who have the Environment Maker security role assigned don't require licenses to use model-driven apps." | Source: https://learn.microsoft.com/power-platform/admin/powerapps-licensing-faq
-->
