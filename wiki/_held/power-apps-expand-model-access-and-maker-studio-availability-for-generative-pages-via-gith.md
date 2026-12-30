---
title: "Power Apps: GitHub-connected models and wider Maker Studio availability for generative pages"
slug: "power-apps-expand-model-access-and-maker-studio-availability-for-generative-pages-via-gith"
roadmapId: 576285
topic: "power-platform"
products: ["Power Apps"]
summary: "Makers can connect a GitHub account to pick more models for the generative page agent, and Microsoft plans Maker Studio authoring in regions without Power Apps GPU capacity. Use draws on GitHub AI Credits billed to the connected account."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2027"
previewDate: "December CY2026"
risk: "medium"
cost: "variable"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "consumption"
  notes: "Learn says using the GitHub-connected models consumes GitHub AI Credits and GitHub bills the connected account. A rate for generative page requests is not yet published, and the generative pages article names no Power Apps licence among its prerequisites."
audiences: ["power-platform-admin","maker","security","finops"]
tags: ["power-apps","generative-pages","github","maker-studio","model-driven-apps","data-residency"]
sources:
  - title: "Microsoft 365 Roadmap item 576285"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=576285"
    kind: "roadmap"
  - title: "Generate a page using natural language"
    url: "https://learn.microsoft.com/power-apps/maker/model-driven-apps/generative-pages"
    kind: "learn"
  - title: "FAQ about generative pages in model-driven apps"
    url: "https://learn.microsoft.com/power-apps/maker/common/faq-generative-pages-model-driven"
    kind: "learn"
  - title: "Build canvas apps with the authoring agent in Power Apps canvas studio (preview)"
    url: "https://learn.microsoft.com/power-apps/maker/canvas-apps/canvas-authoring-agent"
    kind: "learn"
  - title: "Tenant settings"
    url: "https://learn.microsoft.com/power-platform/admin/tenant-settings"
    kind: "learn"
  - title: "List tenant settings (preview)"
    url: "https://learn.microsoft.com/power-platform/admin/list-tenantsettings"
    kind: "learn"
videos: []
related: ["power-apps-use-power-platform-connectors-in-generative-pages","power-apps-use-dataverse-custom-apis-in-generative-pages","power-apps-monitor-generative-pages-with-out-of-the-box-application-insights-telemetry"]
controls:
  - governs: "Whether makers can connect GitHub accounts to the Power Apps authoring agent"
    scope: "tenant"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Tenant settings > Agentic coauthoring in Power Apps using GitHub (preview)"
      docs: "https://learn.microsoft.com/power-platform/admin/tenant-settings"
    api: null
    note: "Documented for the canvas studio authoring agent (preview). Learn does not state that it governs generative pages. Needs the Power Platform Administrator or Dynamics 365 Administrator role."
  - governs: "Switch specific to generative pages or to GitHub-hosted models"
    scope: "tenant"
    ui: null
    api: null
confidence: "medium"
created: "2026-11-14"
updated: "2026-12-30"
roadmapModified: "2026-12-29T23:57:46"
changes:
  - date: "2026-11-14"
    note: "New briefing from roadmap item 576285 with Learn generative pages context."
  - date: "2026-11-16"
    note: "Added governance controls: admin UI paths and API equivalents, sourced to Microsoft Learn"
  - date: "2026-11-16"
    note: "Taken offline until a corrected version passes its check: a failed check no longer keeps a page online with a notice."
  - date: "2026-11-16"
    note: "Corrected unsupported statements on data flow, billing and account type; added notes that the two tenant controls are not confirmed for generative pages."
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 36 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-17"
    note: "Corrected: removed the unsupported statement about GitHub organisation policies, attributed the GitHub connection and regional extension to the roadmap's plans, and added the Manage > Tenant settings route."
  - date: "2026-11-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 38 statements confirmed"
  - date: "2026-11-20"
    note: "Roadmap dates moved to a December CY2026 preview and a March CY2027 target; default state is now Not stated; dropped the Copilot preview tenant-setting row; added Learn's current model and region limits for in-browser authoring."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 48 statements contradicted, 4 unconfirmed; taken offline until corrected"
  - date: "2026-11-20"
    note: "Corrected unsupported statements on a historical first, model changes, where GitHub charges appear and where spending limits sit; added the FAQ's US-environments limitation."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 50 statements confirmed"
  - date: "2026-11-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 54 statements confirmed"
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 48 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Corrected: Learn now documents the GitHub connection in preview, so the default is maker opt-in; replaced the GPT-4.1-only and undocumented data-flow statements with Learn's GitHub terms and AI Credits wording."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 58 statements confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 55 statements confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 53 statements confirmed"
  - date: "2026-12-30"
    note: "Roadmap target moved from March to February CY2027, and the record now lists the Weekly release channel and version 2612.2; Learn pages re-checked, controls unchanged."
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 53 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 8
verification:
  status: "held"
  date: "2026-12-30"
  version: 8
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 53
  confirmed: 52
  unconfirmed: 1
  contradicted: 0
  attempts: 1
  hash: "3b82185d5ee52db0cf074232f8fefe34"
---

## What's changing

Microsoft plans to let makers connect a GitHub account to reach additional model options for the built-in generative page coding agent in the generative page designer in Maker Studio. The roadmap item says makers can create and refine generative pages without leaving the Power Apps authoring experience.

The roadmap item also says the integration brings Maker Studio generative page authoring to regions without dedicated Power Apps GPU capacity. It states that model availability through GitHub may evolve and that requests made through the connection consume the maker's GitHub credits.

Learn's generative pages article already documents the GitHub connection as a preview: makers can connect a GitHub account to access additional advanced AI models in the designer, and using these models consumes GitHub AI Credits. The maker reviews the **Connect GitHub account** dialog and selects **Proceed** to connect. The same article describes in-browser authoring as available in the United States, Great Britain, Australia and Singapore, while Microsoft's separate responsible-AI FAQ for generative pages still says they are only available in US environments.

The roadmap lists the item as In development, with a preview target of December CY2026 and a target of February CY2027 (moved from March CY2027), release phases General Availability and Preview, the Weekly release channel and version 2612.2. Worldwide (Standard Multi-Tenant) is the only cloud listed.

## Why it matters

The connection sends generative page work outside Power Platform. For the generative pages GitHub preview, Learn says prompts and application context are sent to GitHub to be processed and stored under the GitHub terms applicable to the maker's or the organisation's GitHub account, and either the GitHub General Privacy Statement or GitHub DPA. Learn documents this as a choice each maker makes in the designer, and no switch specific to generative pages is documented, so the decision about who may connect an account and who pays sits with the organisation's policy rather than a setting.

It also adds a second bill. The article's FAQ still says the maker experience for generative pages needs no additional AI or message credits, while its GitHub section says the additional models consume GitHub AI Credits and GitHub bills the connected account. Expect makers to treat the model picker as free unless told otherwise.

## Risk assessment

**Data exposure**
- Learn says prompts and application context are sent to GitHub when a maker uses the connection; it does not list whether that context includes selected Dataverse table details or attached images. Tell makers to keep prompts and attachments free of sensitive data.
- Processing and storage are under the GitHub terms for the maker's or organisation's account and either the GitHub General Privacy Statement or GitHub DPA, so which terms apply depends on the account the maker connects.

**Security & identity**
- Each maker signs in with a GitHub account. Whether that is a personal or organisational account, and what happens to the connection when the maker leaves, is not stated for generative pages. The canvas authoring agent page shows a **Disconnect account** option, which is not documented for generative pages.

**Autonomy & actions**
- The agent generates React code that runs inside model-driven apps. Learn says the maker is ultimately responsible for validating the code, and makers must publish pages before users see them.

**Change & support**
- The roadmap says model availability through GitHub may evolve, so plan to reassess output quality when the models offered change.
- The planned extension to regions without GPU capacity would change where makers can author; Learn currently lists four regions for in-browser authoring.

## Cost and licensing

**Licence.** Learn's generative pages article lists no Power Apps licence among its prerequisites; they are an environment in a supported region and, for preview extras, connections, custom APIs or Application Insights export.

**Meter.** The roadmap item states that requests made through the GitHub connection consume the maker's GitHub credits. Learn says using the additional models consumes GitHub AI Credits and GitHub bills the connected account, and points to GitHub Copilot billing for credit usage. A credit rate for generative page requests is not yet published.

**Existing experience.** The article's FAQ says the maker experience for generative pages needs no additional AI or message credits; its GitHub section is the part that consumes GitHub AI Credits.

**Caps.** Microsoft Learn documents no spending limit on the GitHub connection for generative pages at the time of writing (December 2026).

**Indirect cost.** Admin time to decide who may connect GitHub accounts, and finance time to track GitHub use by makers.

## Scope

**Who.** Makers building generative pages in model-driven apps. The roadmap lists the feature scope as admins or makers and says it applies to model-driven apps.

**Where.** The roadmap lists Worldwide (Standard Multi-Tenant) and the Web platform; government clouds are not listed. The record plans availability in regions without dedicated Power Apps GPU capacity; Learn currently lists the United States, Great Britain, Australia and Singapore for in-browser authoring.

**When.** Preview target December CY2026 and target February CY2027, both Microsoft's targets. The record lists the Weekly release channel and version 2612.2.

**Prerequisites.** A GitHub account for each maker who uses the connection. Learn's preview section has the maker review the **Connect GitHub account** dialog and select **Proceed**.

## Governance guidance

### Before rollout
- Decide whether prompts and application context for generative pages may go to GitHub, and tell makers what they must not type or attach.
- Agree who funds GitHub AI Credits and whether makers may connect personal GitHub accounts or only organisational ones.
- Check **Agentic coauthoring in Power Apps using GitHub (preview)** under Tenant settings in the Power Platform admin center and record its state, noting that Learn describes it for the canvas studio authoring agent only.

### At rollout
- Watch Message center and the roadmap item for the February CY2027 target and for any note on a tenant or environment setting for generative pages.
- Tell makers that connecting means reviewing the **Connect GitHub account** dialog and selecting **Proceed**, and who to ask before they do.

### After rollout
- Review generated pages in normal solution review before **Save and Publish**, since Learn says the maker must validate the generated code.
- Track GitHub AI Credits use by makers who connect accounts and report it to whoever funds it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether makers can connect GitHub accounts to the Power Apps authoring agent</strong><br><small>Tenant</small><br><small class="controls__note">Documented for the canvas studio authoring agent (preview). Learn does not state that it governs generative pages. Needs the Power Platform Administrator or Dynamics 365 Administrator role.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Tenant settings › Agentic coauthoring in Power Apps using GitHub (preview) <a href="https://learn.microsoft.com/power-platform/admin/tenant-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Switch specific to generative pages or to GitHub-hosted models</strong><br><small>Tenant</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The only tenant switch Learn documents for a GitHub connection in Power Apps is **Agentic coauthoring in Power Apps using GitHub (preview)**, which the Tenant settings page describes as controlling whether makers can connect their GitHub accounts to use the authoring agent in Power Apps canvas studio. Learn does not say it governs generative pages, so it is shown as the nearest existing control, not as a control over this feature. The Tenant settings page needs the Power Platform Administrator or Dynamics 365 Administrator role.

The tenant settings API reference lists no property for that setting at the time of writing (December 2026). The second row records that no switch specific to generative pages or to GitHub-hosted models is documented.

## Open questions

- Can an administrator block the GitHub connection for generative pages, and does **Agentic coauthoring in Power Apps using GitHub (preview)** apply to it? Watch the Tenant settings and generative pages Learn pages.
- Does the application context sent to GitHub include selected Dataverse table details or attached images? Watch the generative pages Learn page.
- For regions without Power Apps GPU capacity, where are generative page requests processed, and does that change data residency for those environments?
- Which models will be offered through GitHub, and what is the GitHub AI Credits rate for generative page requests?
- Which GitHub account types can fund use, and can a maker or administrator disconnect a GitHub account from the generative page designer?

<!-- rationale
risk: Medium. Learn says prompts and application context are sent to GitHub under GitHub's terms when a maker connects an account, and no admin switch for generative pages is documented.
cost: Variable. Learn says using the GitHub-connected models consumes GitHub AI Credits and GitHub bills the connected account; a credit rate for generative page requests is not yet published.
impact: Low. Makers building generative pages in model-driven apps notice the model choice; end users of published pages see no change in how pages are published.
-->

<!-- verifier-findings (2026-12-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] What's changing; changes: 2026-12-30 / date: The roadmap target moved from March CY2027 to February CY2027. | Found: Searched: '"576285" "March"'; read the supplied roadmap record and generative pages Learn article. The record gives February CY2027 but no previous target, and the search returned no supporting Microsoft history. | Fix: Remove '(moved from March CY2027)' from What's changing. In the 2026-12-30 change note, replace 'Roadmap target moved from March to February CY2027' with 'Roadmap target is February CY2027'. The supplied record establishes only the current target.
-->
