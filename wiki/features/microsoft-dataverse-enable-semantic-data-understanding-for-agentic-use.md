---
title: "Microsoft Dataverse: semantic data understanding for agents and Copilot"
slug: "microsoft-dataverse-enable-semantic-data-understanding-for-agentic-use"
roadmapId: 577185
topic: "power-platform"
products: ["Microsoft Copilot (Microsoft 365)","Microsoft Dataverse"]
summary: "Dataverse builds a semantic model from existing views, forms and metadata so agents and Copilot understand business data with less setup, with controls at environment, signal and table level."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "November CY2026"
previewDate: "June CY2026"
risk: "medium"
cost: "variable"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "mixed"
  notes: "Entitlement and billing follow the consuming experience: business-data grounding is included in the applicable licensed Microsoft 365 Copilot Chat scenario; participating usage-based experiences consume Copilot Credits. No separate semantic-model licence is stated."
audiences: ["power-platform-admin","maker","security","compliance","service-owner"]
tags: ["dataverse","semantic-model","agents","copilot","glossary","data-governance","knowledge-grounding"]
sources:
  - title: "Overview of Dataverse semantic model"
    url: "https://learn.microsoft.com/power-apps/maker/data-platform/semantic-model-overview"
    kind: "learn"
  - title: "Create and configure Dataverse semantic models"
    url: "https://learn.microsoft.com/power-apps/maker/data-platform/fine-tune-semantic-model-signals"
    kind: "learn"
  - title: "Business Applications in Work IQ default settings"
    url: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/default-settings"
    kind: "learn"
  - title: "Understand costs for Business Applications in Work IQ"
    url: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/understand-costs"
    kind: "learn"
  - title: "Manage participation in Business Applications in Work IQ"
    url: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/manage-participation"
    kind: "learn"
  - title: "copilotglossaryterm EntityType"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/copilotglossaryterm"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 577185"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=577185"
    kind: "roadmap"
  - title: "Whether a table is included in a semantic model (Power Apps (maker))"
    url: "https://learn.microsoft.com/power-apps/maker/data-platform/fine-tune-semantic-model-signals#add-or-remove-a-table"
    kind: "learn"
  - title: "Work IQ features, including semantic modeling, in the environment (Power Platform admin center)"
    url: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/default-settings#environment-level-setting"
    kind: "learn"
videos: []
related: ["work-iq","copilot-credits"]
controls:
  - governs: "Whether a table is included in a semantic model"
    scope: "other"
    ui:
      surface: "Power Apps (maker)"
      path: "environment > More > Semantic models > model > Configure > Configure table sources > Included in model > table > Remove table"
      docs: "https://learn.microsoft.com/power-apps/maker/data-platform/fine-tune-semantic-model-signals#add-or-remove-a-table"
    api: null
    note: "Needs System Administrator, or Dataverse Search, Semantic Model and Environment Maker. New semantic model experience; select Save to persist changes. To include a table, select All tables and Add table instead."
  - governs: "Work IQ features, including semantic modeling, in the environment"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > environment > Settings > Product > Features > Work IQ"
      docs: "https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/default-settings#environment-level-setting"
    api: null
    note: "Needs an environment administrator account (the participation guide lists Power Platform Administrator). Turning Work IQ off makes business skills, semantic modeling and Dataverse access through Copilot Chat unavailable. Preview."
confidence: "high"
created: "2026-11-15"
updated: "2026-11-24"
roadmapModified: "2026-10-20T23:00:34"
changes:
  - date: "2026-11-15"
    note: "New briefing: Dataverse semantic model for agentic use, in development."
  - date: "2026-11-16"
    note: "Added governance controls: admin UI paths and API equivalents, sourced to Microsoft Learn"
  - date: "2026-11-16"
    note: "Taken offline until a corrected version passes its check: a failed check no longer keeps a page online with a notice."
  - date: "2026-11-16"
    note: "Corrected control rows (table inclusion path and per-model scope; Work IQ switch merged with the environment row), the Autonomy bullet, cost wording and preview caveats."
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 59 statements not yet confirmed"
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 10 of 73 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-11-24"
    note: "Corrected after the check: automatic enablement for existing environments is deferred, so default is not stated and action is prepare; licensing now mixed; table and signal paths, roles and security wording updated; Dataverse MCP and form names removed."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 70 statements not yet confirmed"
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 80 statements not yet confirmed"
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 72 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 84 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 78 statements not yet confirmed"
version: 4
verification:
  status: "verified-with-gaps"
  date: "2026-12-23"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 78
  confirmed: 77
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "3addfb6dbdf3a432a92d72f7ea14a5d4"
---

## What's changing

Dataverse extracts semantic knowledge from metadata that already exists in an environment: table relationships, public views and sub-grid views, context summarized from forms and form fields, table and column description summaries and, if enabled, sample data rows. Agents and Copilot use it to interpret business intent rather than guess from schema names.

Makers can see the generated understanding per table in Power Apps, find gaps and add glossary entries for acronyms and business terms. The model regenerates every 12 hours, with manual regeneration available. Initial generation can take up to two hours. The following behaviour and controls are documented for the preview and remain subject to change.

The roadmap item is In development, lists a preview from June 2026 and targets general availability for November 2026 in Worldwide. Microsoft Learn documents the semantic model as a preview feature at the time of writing (November 2026).

## Why it matters

Better grounding reduces the manual setup for each agent and makes answers consistent across agents that share a model. That also means poorly described views or columns can propagate wrong interpretations everywhere that model is used.

Because the model is provisioned automatically when Copilot experiences over Dataverse are enabled, administrators should know it exists and decide which tables each model may cover.

## Risk assessment

**Data exposure**
- Sample data rows are off by default; enabling them exposes example values to the model. Sensitive or regulated tables can be excluded.

**Security & identity**
- Semantic-model configuration does not override Dataverse security roles or table-, column-, or record-level access controls; test answers with representative user permissions.

**Autonomy & actions**
- The semantic model supplies business context for agent reasoning; review action capabilities and approvals in each consuming agent.

**Change & support**
- Computed signals are read-only. Corrections are made through glossary entries, and changes apply to every app or agent sharing that model.

## Cost and licensing

Variable, and no separate charge for the semantic model is published. Microsoft's Work IQ costs page says that for Business Applications in Work IQ you track cost by the experiences people use rather than by a dedicated business applications category. Copilot Chat's applicable entitlement includes business-data grounding in the licensed chat scenario. For other agents, including Copilot Studio, the page points to the billing guidance for the consuming experience.

Indirect cost: the Work IQ default-settings page says some features, including semantic modeling, use extra storage for search indexes. Learn also notes that for consumption-based services, usage of underlying application services may continue to incur licence fees during the preview.

## Scope

Environments with Dataverse intelligence enabled, in the Worldwide cloud per the roadmap. Consumers named by Learn include Copilot in Power Apps, Microsoft Copilot, Sales Agent and Copilot Studio agents over Dataverse data.

Microsoft has deferred the previously documented November 2026 automatic enablement for existing environments; the [Work IQ default-settings page](https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/default-settings) (preview) says to check it for updates. Work IQ is on by default for new public production environments, subject to the following exceptions. The listed exceptions are EU and EFTA environments, government-related environments and nonproduction environments (trial, sandbox and developer).

Changes to signal settings, table-level controls and glossary entries apply to the selected semantic model only. Models are named for the source that provisioned them, so review each model and its associated apps or agents.

## Governance guidance

### Before rollout
- Identify tables holding sensitive or regulated data and decide whether to exclude them.
- Review views and column descriptions that the model will learn from.

### At rollout
- Review each semantic model on the Semantic model page in Power Apps, with its associated apps or agents.

### After rollout
- Test agent answers after each regeneration.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a table is included in a semantic model</strong><br><small class="controls__note">Needs System Administrator, or Dataverse Search, Semantic Model and Environment Maker. New semantic model experience; select Save to persist changes. To include a table, select All tables and Add table instead.</small></td><td data-label="Admin UI"><strong>Power Apps (maker)</strong><br>environment › More › Semantic models › model › Configure › Configure table sources › Included in model › table › Remove table <a href="https://learn.microsoft.com/power-apps/maker/data-platform/fine-tune-semantic-model-signals#add-or-remove-a-table" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Work IQ features, including semantic modeling, in the environment</strong><br><small>Environment</small><br><small class="controls__note">Needs an environment administrator account (the participation guide lists Power Platform Administrator). Turning Work IQ off makes business skills, semantic modeling and Dataverse access through Copilot Chat unavailable. Preview.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › environment › Settings › Product › Features › Work IQ <a href="https://learn.microsoft.com/power-platform/admin/business-applications-work-iq/default-settings#environment-level-setting" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Most of the tuning is maker work: signal types, table inclusion and the glossary live on the Semantic models page in Power Apps, described in the [semantic model overview](https://learn.microsoft.com/power-apps/maker/data-platform/semantic-model-overview). In the new semantic model experience, open the selected model, select Configure, and under Manage signals turn the relevant signal On or Off, then select Save. Sample table rows requires regeneration before rows are available to agents.

In the new experience, open the selected model, select Configure and an included table, open Views or Relationships, turn the item On or Off, and select Save; the corresponding signal must first be enabled at model and table level, per the [fine-tune page](https://learn.microsoft.com/power-apps/maker/data-platform/fine-tune-semantic-model-signals). The Work IQ row is a broader switch for business skills, semantic modeling and Dataverse access through Microsoft 365 Copilot Chat, Research and Agent Builder, not a separately documented generation-only toggle.

Glossary entries are stored in the copilotglossaryterms table, which the [Dataverse Web API reference](https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/copilotglossaryterm) lists with POST, GET, PATCH and DELETE operations.

## Open questions

- What is the billing treatment after preview?
- Which sovereign clouds will be supported?
- How are changes to the model audited?

<!-- rationale
risk: Medium. Metadata, summaries and optionally sample rows feed AI agents, so sensitive tables need explicit review, though disable controls exist.
cost: Variable. Copilot Credit consumption belongs to the consuming experience, while separate pricing for generating the semantic model is not published at the time of writing (November 2026).
impact: Medium. It changes the quality of answers from Copilot, Copilot Studio agents and Copilot in Power Apps for users of Dataverse data.
-->

<!-- verifier-findings (2026-12-23, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: preview qualifications / behaviour: Learn describes the semantic model's behaviour and controls generally as preview and subject to change. | Found: What is Dataverse intelligence? (preview) ... This is a preview feature. | Fix: Replace the two blanket preview statements in What's changing with 'Microsoft Learn marks custom semantic-model creation and deletion as preview; custom creation is prerelease documentation and subject to change.' The cited https://learn.microsoft.com/power-apps/maker/data-platform/fine-tune-semantic-model-signals gives these narrower qualifications; the broader preview wording remains on https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-intelligence. | Source: https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-intelligence
- [supported, minor] Scope: first paragraph / availability: The semantic model requires Dataverse intelligence to be enabled. | Found: Once Dataverse intelligence is enabled, the semantic model is provisioned automatically. | Fix: Replace 'Environments with Dataverse intelligence enabled' with 'Environments with Work IQ enabled (the setting formerly called Dataverse intelligence)'. Add https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-intelligence to sources; it states that the former setting is now Work IQ. | Source: https://learn.microsoft.com/power-apps/maker/data-platform/semantic-model-overview
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The table-removal route in Power Apps is environment > More > Semantic models > model > Configure > Configure table sources > Included in model > table > Remove table. | Found: Select More, and if not in the More list, select Discover all ... Semantic models under AI ... Open the model and select Configure ... Under Configure table sources ... Included in model ... select the table ... Remove table | Fix: Retain the printed path. Add to controls[0].note and the rendered note: 'If Semantic models is not listed under More, select Discover all, then Semantic models under AI.' The Select a semantic model section on the same cited page gives this conditional route. | Source: https://learn.microsoft.com/power-apps/maker/data-platform/fine-tune-semantic-model-signals#add-or-remove-a-table
- [supported, minor] controls[1].note; Governance controls table; Scope: default-settings link / behaviour: The Work IQ switch and default-settings guide are labelled preview without qualification. | Found: Dataverse intelligence (preview) ... This is a preview feature. ... Turn on Dataverse intelligence (Work IQ) for agents and AI experiences | Fix: Remove the standalone 'Preview.' from controls[1].note and its rendered note, and remove '(preview)' after the Work IQ default-settings link in Scope. The current cited default-settings guide labels specific capabilities as preview, not the whole switch or guide; the general settings reference at https://learn.microsoft.com/power-platform/admin/settings-features#dataverse-intelligence-preview retains the older preview wording. | Source: https://learn.microsoft.com/power-platform/admin/settings-features#dataverse-intelligence-preview
- [supported, minor] front matter: defaultState; Why it matters; Scope / default: The arrival default remains unstated for the deferred rollout to existing environments. | Found: Searched: Dataverse semantic model default Work IQ existing environments automatic enablement deferred. Read default-settings, settings-features search excerpt, semantic-model-overview and fine-tune-semantic-model-signals; no replacement default for the deferred rollout is stated. | Fix: Keep defaultState unknown. Add to Why it matters: 'Microsoft has not stated what happens on arrival for the deferred existing-environment rollout; qualifying new public production environments already have Work IQ on by default.' Add to Scope: 'The general feature-settings reference still lists Dataverse intelligence (Work IQ) as Off by default; the Work IQ default-settings page separately states new-production defaults and defers existing-environment automatic enablement.' Cite https://learn.microsoft.com/power-platform/admin/settings-features#dataverse-intelligence-preview alongside the existing default-settings source.
- [contradicted, minor] Governance guidance: At rollout / consistency: The checklist instruction to review each semantic model and its associated apps or agents has a matching controls-table row. | Found: Checklist: 'Review each semantic model ... with its associated apps or agents.' Table rows: 'Whether a table is included in a semantic model'; 'Work IQ features, including semantic modeling, in the environment'. | Fix: Remove the At rollout bullet 'Review each semantic model on the Semantic model page in Power Apps, with its associated apps or agents.' Retain the equivalent model-review advice in Scope; do not add a control row.
-->
