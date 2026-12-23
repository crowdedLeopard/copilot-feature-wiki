---
title: "Power Apps: GitHub-connected models and wider Maker Studio availability for generative pages"
slug: "power-apps-expand-model-access-and-maker-studio-availability-for-generative-pages-via-gith"
roadmapId: 576285
topic: "power-platform"
products: ["Power Apps"]
summary: "Microsoft plans to let makers connect a GitHub account to pick more models for the generative page agent, and to offer Maker Studio authoring in regions without Power Apps GPU capacity. Usage draws on the maker's GitHub credits."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "March CY2027"
previewDate: "December CY2026"
risk: "medium"
cost: "variable"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "consumption"
  notes: "The roadmap item states that requests made through the GitHub connection consume the maker's GitHub credits. A rate for this feature is not yet published, and Learn's generative pages page names no Power Apps licence among its prerequisites."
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
  - title: "Move data across regions for Copilots, AI agents, and generative AI features"
    url: "https://learn.microsoft.com/power-platform/admin/geographical-availability-copilot"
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
updated: "2026-12-04"
roadmapModified: "2026-11-19T23:44:17"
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
version: 7
verification:
  status: "verified"
  date: "2026-12-23"
  version: 7
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 53
  confirmed: 53
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "2a01bb372e7cc7ac2311e9930db7c63e"
---

## What's changing

Microsoft plans to let makers connect a GitHub account to reach additional model options for the built-in generative page coding agent in the generative page designer in Maker Studio. The roadmap item says makers can create and refine generative pages without leaving the Power Apps authoring experience.

The roadmap item also says the integration brings Maker Studio generative page authoring to regions without dedicated Power Apps GPU capacity. It states that model availability through GitHub may evolve and that requests made through the connection consume the maker's GitHub credits.

Learn's generative pages article describes in-browser authoring as available in the United States, Great Britain, Australia and Singapore, and Learn now documents a preview GitHub connection for additional advanced AI models in the designer; using these models consumes GitHub AI Credits. Microsoft's separate responsible-AI FAQ still says generative pages are only available in US environments. The same article recommends AI code generation tools such as GitHub Copilot CLI, which it describes as available worldwide on public clouds.

The roadmap still lists In development, with a December CY2026 preview target and March CY2027 target, and release phases General Availability and Preview, while Learn now documents the GitHub connection in preview. Worldwide (Standard Multi-Tenant) is the only cloud listed. Learn documents a preview connection that each maker chooses: the maker reviews the **Connect GitHub account** dialog and selects **Proceed** to connect. No generative-page-specific tenant switch is documented.

## Why it matters

The roadmap plans a GitHub-account connection inside the generative page designer. For the generative pages GitHub preview, Learn says prompts and application context are sent to GitHub for processing and storage under the GitHub terms applicable to the maker's or the organisation's account, and either the GitHub General Privacy Statement or GitHub DPA.

The planned connection introduces GitHub credit consumption. The article's FAQ still says the maker experience needs no additional AI or message credits, while its GitHub preview section explicitly says those models consume GitHub AI Credits and GitHub bills the connected account. Because Learn documents the connection as a choice each maker makes in the designer, decide beforehand who may connect an account and who pays.

## Risk assessment

**Data exposure**
- The roadmap says requests go through the maker's GitHub connection. Learn says prompts and application context are sent to GitHub; it does not enumerate whether that context includes selected Dataverse table metadata or attached images. Keep prompts and attachments free of sensitive data.
- For the generative pages GitHub preview, Learn says prompts and application context are sent to GitHub for processing and storage under the GitHub terms applicable to the maker's or the organisation's account, and either the GitHub General Privacy Statement or GitHub DPA.

**Security & identity**
- Each maker would sign in with a GitHub account. Whether that is a personal or organisational account, and who owns it when the maker leaves, is not stated for this feature. The canvas authoring agent page shows a Disconnect account option, which is not documented for generative pages.

**Autonomy & actions**
- The agent generates React code that runs inside model-driven apps. Learn says the maker is ultimately responsible for validating the generated code, whichever model produced it.

**Change & support**
- The roadmap says model availability through GitHub may evolve, so plan to reassess output quality when available models change. Support teams should expect makers to ask which model produced a page.
- The planned extension to regions without GPU capacity would change where makers can author. Learn currently limits in-browser authoring to four regions.

## Cost and licensing

**Meter.** The roadmap item states that requests made through the GitHub connection consume the maker's GitHub credits. A credit rate for this feature is not yet published.

**Existing experience.** Learn's generative pages article lists no Power Apps licence among its prerequisites; its prerequisites are an environment in a supported region and, for preview extras, connections, custom APIs or Application Insights export. The article's FAQ still says the maker experience needs no additional AI or message credits, while its GitHub preview section explicitly says those models consume GitHub AI Credits and GitHub bills the connected account.

**Caps.** Microsoft Learn documents no spending limit on the GitHub connection for generative pages at the time of writing (November 2026).

**Indirect cost.** Admin time to decide who may connect GitHub accounts, and finance time to track GitHub plan use by makers.

## Scope

**Who.** Makers building generative pages in model-driven apps. The roadmap lists the feature scope as admins or makers and says it applies to model-driven apps.

**Where.** The roadmap lists Worldwide (Standard Multi-Tenant) and the Web platform. Government clouds are not listed on the roadmap item. The record plans availability in regions without dedicated Power Apps GPU capacity; Learn currently lists United States, Great Britain, Australia and Singapore for in-browser authoring.

**When.** The record shows a preview target of December CY2026 and a target of March CY2027, both Microsoft's targets. The release channel is listed as not applicable.

**Prerequisites.** A GitHub account for each maker who uses the connection, per the roadmap. Learn's preview section has the maker review the **Connect GitHub account** dialog and select **Proceed** to connect.

## Governance guidance

### Before rollout
- Decide whether prompts for generative pages may leave the Power Platform boundary for GitHub, and tell makers what they must not type or attach.
- Agree who funds GitHub credit use and whether makers may connect personal GitHub accounts or only organisational ones.
- Check the Tenant settings page in the Power Platform admin center for **Agentic coauthoring in Power Apps using GitHub (preview)** and record its current state, noting that Learn describes it for the canvas studio authoring agent.

### At rollout
- Watch Message center and the roadmap item for the preview in December CY2026 and for any note on whether a tenant or environment setting applies to generative pages.
- Tell makers that connecting means reviewing the **Connect GitHub account** dialog and selecting **Proceed**, and who to ask when a prompt fails.

### After rollout
- Review generated pages as part of normal solution review before **Save and Publish**, since Learn says the maker must validate the generated code.
- Track GitHub credit use by the makers who adopt the connection and report it to whoever funds it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether makers can connect GitHub accounts to the Power Apps authoring agent</strong><br><small>Tenant</small><br><small class="controls__note">Documented for the canvas studio authoring agent (preview). Learn does not state that it governs generative pages. Needs the Power Platform Administrator or Dynamics 365 Administrator role.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Tenant settings › Agentic coauthoring in Power Apps using GitHub (preview) <a href="https://learn.microsoft.com/power-platform/admin/tenant-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Switch specific to generative pages or to GitHub-hosted models</strong><br><small>Tenant</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The only tenant switch Learn documents for a GitHub connection is **Agentic coauthoring in Power Apps using GitHub (preview)**, which the Tenant settings page describes as controlling whether makers can connect GitHub accounts to use the authoring agent in Power Apps canvas studio. Microsoft Learn does not state that it governs generative pages, so it is shown as the nearest existing control, not as a control over this feature. The Tenant settings page needs the Power Platform Administrator or Dynamics 365 Administrator role.

Microsoft Learn lists no property for that setting in the tenant settings API reference at the time of writing (November 2026), so the API side is shown as not yet documented. The row for a switch specific to generative pages or to GitHub-hosted models states that no such control is documented yet.

## Open questions

- Can an administrator block the GitHub connection for generative pages, and does the canvas studio setting **Agentic coauthoring in Power Apps using GitHub (preview)** apply? Watch the Tenant settings and generative pages Learn pages.
- Does the application context Learn says is sent to GitHub include selected Dataverse table metadata or attached images? Watch the generative pages Learn page.
- For regions without Power Apps GPU capacity, which service processes the requests, and does the environment's **Move data across regions** setting apply?
- Which models will be offered through GitHub, and what is the GitHub credit rate for generative page requests?
- Which GitHub account types can fund usage, and what happens to a maker's connection when the account is removed?

<!-- rationale
risk: Medium. Learn says prompts and application context are sent to GitHub when a maker connects an account; it does not enumerate whether that context includes selected Dataverse table metadata or attached images, and no generative-page-specific admin switch is documented.
cost: Variable. The roadmap item states that requests consume the maker's GitHub credits, which is a GitHub meter, not a Power Platform one; a credit rate for this feature is not yet published.
impact: Low. Makers building generative pages in model-driven apps are the people who would notice; end users of published pages and most admins see no change.
-->
