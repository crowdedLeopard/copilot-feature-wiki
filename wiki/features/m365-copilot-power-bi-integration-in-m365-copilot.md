---
title: "Microsoft 365 Copilot: answers from Power BI reports and semantic models"
slug: "m365-copilot-power-bi-integration-in-m365-copilot"
roadmapId: 567891
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft 365 Copilot answers questions from Power BI reports and semantic models users can already open. On by default; decide who gets it and check Power BI permissions and labels."
status: "rolling-out"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "August CY2026"
previewDate: "June CY2026"
risk: "medium"
cost: "medium"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "mixed"
  notes: "Microsoft 365 Copilot Premium licence for use in the Microsoft 365 Copilot app or web, plus licensed access to the Power BI content. Queries against models on Premium or Fabric capacity consume that capacity."
audiences: ["m365-admin","service-owner","security","finops"]
tags: ["m365-copilot","copilot-chat","power-bi","microsoft-fabric","row-level-security","sensitivity-labels","data-residency","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 567891"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=567891"
    kind: "roadmap"
  - title: "Use Power BI data in Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/manage/copilot-powerbi-copilot-chat"
    kind: "learn"
  - title: "Fabric IQ in Microsoft 365 Copilot Chat"
    url: "https://learn.microsoft.com/fabric/iq/connectors/microsoft-365-copilot-overview"
    kind: "learn"
  - title: "Fabric IQ integrations overview"
    url: "https://learn.microsoft.com/fabric/iq/connectors/overview"
    kind: "learn"
  - title: "Microsoft Copilot in Power BI and Fabric (preview)"
    url: "https://learn.microsoft.com/fabric/iq/connectors/copilot-power-bi-fabric"
    kind: "learn"
  - title: "Share data with your Microsoft 365 services"
    url: "https://learn.microsoft.com/fabric/admin/admin-share-power-bi-metadata-microsoft-365-services"
    kind: "learn"
  - title: "About tenant settings"
    url: "https://learn.microsoft.com/fabric/admin/about-tenant-settings"
    kind: "learn"
  - title: "Manage semantic model settings in the settings pane (Preview)"
    url: "https://learn.microsoft.com/power-bi/connect-data/service-semantic-model-settings-pane"
    kind: "learn"
  - title: "copilotPolicySetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotpolicysetting"
    kind: "learn"
  - title: "Copilot and Agent tenant settings"
    url: "https://learn.microsoft.com/fabric/admin/service-admin-portal-copilot"
    kind: "learn"
  - title: "Whether Fabric shares Power BI report metadata with Microsoft 365 for Copilot search and attachment (REST API)"
    url: "https://learn.microsoft.com/rest/api/fabric/admin/tenants/update-tenant-setting"
    kind: "learn"
  - title: "Whether read-only users can use Copilot, including Microsoft 365 Copilot Chat, on a semantic model (Power BI service)"
    url: "https://learn.microsoft.com/power-bi/create-reports/copilot-semantic-models"
    kind: "learn"
  - title: "Datasets - Update Dataset"
    url: "https://learn.microsoft.com/rest/api/power-bi/datasets/update-dataset"
    kind: "learn"
  - title: "Governance and security for Fabric IQ integrations"
    url: "https://learn.microsoft.com/fabric/iq/connectors/governance"
    kind: "learn"
videos: []
related: ["m365-copilot-power-bi-reports-as-references-in-copilot-notebooks","sensitivity-labels","oversharing","data-residency"]
controls:
  - governs: "Which users can use Power BI and Fabric data in Microsoft 365 Copilot"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Settings > View all > Fabric data in Microsoft Copilot > Step 1"
      docs: "https://learn.microsoft.com/copilot/manage/copilot-powerbi-copilot-chat"
    api: null
    note: "Options are No users, All users or Specific groups. Enabled by default."
  - governs: "Whether Fabric shares Power BI report metadata with Microsoft 365 for Copilot search and attachment"
    scope: "tenant"
    ui:
      surface: "Microsoft Fabric"
      path: "OneLake catalog > Govern > Configurations > Tenant settings > Share Fabric data with your Microsoft 365 services"
      docs: "https://learn.microsoft.com/fabric/admin/admin-share-power-bi-metadata-microsoft-365-services"
    api:
      kind: "rest"
      call: "POST https://api.fabric.microsoft.com/v1/admin/tenantsettings/{tenantSettingName}/update"
      docs: "https://learn.microsoft.com/rest/api/fabric/admin/tenants/update-tenant-setting"
    note: "Fabric administrator. On by default when Fabric and Microsoft 365 tenants share a geography. If geographies do not align, or in a sovereign cloud, sharing also needs the second, cross-geography toggle. The request body sets enabled."
  - governs: "Whether Power BI data can be processed outside the Fabric tenant's geography"
    scope: "tenant"
    ui:
      surface: "Microsoft Fabric"
      path: "OneLake catalog > Govern > Configurations > Tenant settings > Copilot and AI > Data sent to Azure OpenAI can be processed outside your capacity's geographic region, compliance boundary, or national cloud instance"
      docs: "https://learn.microsoft.com/fabric/admin/service-admin-portal-copilot"
    api:
      kind: "rest"
      call: "POST https://api.fabric.microsoft.com/v1/admin/tenantsettings/{tenantSettingName}/update"
      docs: "https://learn.microsoft.com/rest/api/fabric/admin/tenants/update-tenant-setting"
    note: "Fabric administrator. Needed only for Fabric tenants outside the United States or European Union. The request body sets enabled."
  - governs: "Whether read-only users can use Copilot, including Microsoft 365 Copilot Chat, on a semantic model"
    scope: "other"
    ui:
      surface: "Power BI service"
      path: "semantic model > Settings > Explore and AI access > Allow any person with only read permissions to use AI (for example, Copilot, Microsoft's MCP tools) on this model and its related reports"
      docs: "https://learn.microsoft.com/power-bi/create-reports/copilot-semantic-models"
    api:
      kind: "rest"
      call: "PATCH https://api.powerbi.com/v1.0/myorg/datasets/{datasetId}"
      docs: "https://learn.microsoft.com/rest/api/power-bi/datasets/update-dataset"
    note: "Set per semantic model by its owner or a user with Write permission. Enabled by default; not inherited by models built on another model. The request body sets copilotSettings.allowCopilotForReaders to Enabled or Disabled."
confidence: "high"
created: "2026-11-30"
updated: "2026-12-25"
roadmapModified: "2026-09-01T23:00:02"
changes:
  - date: "2026-11-30"
    note: "New briefing: Power BI answers in Microsoft 365 Copilot, with the Microsoft 365 and Fabric settings that govern them and how queries consume capacity."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 87 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected who manages each semantic model's Copilot access setting (model owners or users with Write permission), and removed checklist steps that had no matching control row."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 104 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 96 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-13"
    note: "Corrected availability: Power BI data answering in Copilot Chat is generally available. Metadata sharing needs a second cross-geography toggle when geographies differ and in sovereign clouds. Row 3 path now includes Copilot and AI."
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 98 statements confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 94 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 96 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-25"
    note: "Corrected the semantic model read-only Copilot access row: it can be scripted with the Power BI REST API Update Dataset call (copilotSettings.allowCopilotForReaders)."
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 102 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 104 statements not yet confirmed"
version: 4
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 104
  confirmed: 104
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "5fe9dd5175edfe40a3142bc223738163"
---

## What's changing

Microsoft 365 Copilot can answer questions from Power BI reports and semantic models (the data models behind reports). A user asks a business question in Copilot Chat; Copilot finds a relevant report the user can see, or uses one the user pastes, attaches or names, queries the semantic model and writes the answer alongside the user's files, chats and email. Microsoft's admin page states that the feature is enabled by default ([Use Power BI data in Microsoft Copilot](https://learn.microsoft.com/copilot/manage/copilot-powerbi-copilot-chat)).

Copilot uses the user's existing permissions, including row-level security (RLS) and object-level security (OLS), so two users can get different answers to the same question. Answers reflect the last refresh of the semantic model, not real-time data. Paginated reports, dashboards and top-level apps are not supported, and a semantic model is used directly only when the user pastes its URL ([Fabric IQ in Microsoft 365 Copilot Chat](https://learn.microsoft.com/fabric/iq/connectors/microsoft-365-copilot-overview)).

The roadmap item is Rolling out, with a preview target of June CY2026 and a general availability target of August CY2026. The Fabric IQ page calls Power BI data answering in Microsoft 365 Copilot Chat generally available. The metadata-sharing page says access requires Microsoft 365 admin approval; both the Microsoft 365 admin page and the Fabric IQ page describe the Microsoft 365 setting as enabled by default.

## Why it matters

Power BI is where many organisations keep revenue, pipeline and workforce figures. This change lets every eligible Copilot user pull those figures into a chat, combine them with email and documents, and carry them into content they create. Nothing beyond the user's Power BI access is documented as reachable, so the exposure is exactly as wide as existing workspace access, sharing and RLS. Tenants where those are loose will see that in Copilot answers first.

Because the Microsoft 365 setting is on by default and the roadmap item is rolling out, licensed users get this without an administrator acting. The decisions to take now are who should have it, whether sensitive reports carry sensitivity labels, whether Fabric should share report metadata with Microsoft 365 for discovery, and whether the capacity hosting popular semantic models has room for extra queries. A Fabric tenant outside the United States or European Union also faces a data residency decision, because Power BI data answering needs processing in one of those geographies.

## Risk assessment

**Data exposure**
- Copilot runs a DAX query against the semantic model with the signed-in user's permissions, and RLS and OLS apply. Over-broad workspace roles or sharing now surface as chat answers; **Fabric data in Microsoft Copilot** (row 1) decides which users get the feature at all.
- With **Share Fabric data with your Microsoft 365 services** on (row 2), Fabric sends Microsoft 365 report names, descriptions, who has access, page names, chart titles and column or measure names for search and the attachment menu. If Fabric and Microsoft 365 tenant geographies do not align, sharing also requires a Fabric admin to enable the second, cross-geography sharing toggle. Sovereign cloud customers require that second-toggle consent even when geographies align. Turning it off stops that discovery, but users can still paste report links or name reports.
- Microsoft states that query data from Microsoft Copilot is shared with Fabric, which operates separately from Microsoft Copilot under the Fabric Product Terms.
- Copilot honours sensitivity labels on Power BI reports and semantic models: the conversation takes the most restrictive label, and content created from it, such as an exported spreadsheet, inherits that label. A DLP policy that stops Copilot processing a label also stops it using Power BI content with that label.

**Security & identity**
- Microsoft states that every user needs permission and licensed access to the Power BI content they ask about. Semantic model owners can withdraw Copilot access for read-only users model by model (row 4); it is on by default and covers Microsoft 365 Copilot Chat.

**Autonomy & actions**
- No change: the documented flow finds content, queries it and explains the result. Answers can still be wrong; Microsoft says search for Power BI content is still improving and advises validating important results against the source.

**Change & support**
- Expect questions about figures that differ from what a user saw in the report, from refresh timing, RLS or Copilot picking another report with a similar name. Queries on Premium or Fabric capacity count as interactive usage, so a popular model adds load to its capacity.

## Cost and licensing

**Licence.** Microsoft's [Fabric IQ integrations overview](https://learn.microsoft.com/fabric/iq/connectors/overview) states that Copilot Chat in the Microsoft 365 Copilot app or web experience needs a Microsoft 365 Copilot Premium licence, and that Copilot Chat usage is covered by the applicable licence. Basic Copilot licences get Fabric IQ only through the separate Microsoft Copilot entry points embedded in Power BI and Fabric ([Microsoft Copilot in Power BI and Fabric](https://learn.microsoft.com/fabric/iq/connectors/copilot-power-bi-fabric)). Users also need permission and licensed access to the reports and semantic models; they do not need access to Copilot in Fabric.

**Capacity.** The same overview splits the cost in two. Neither Copilot Chat nor Cowork charges customer Fabric capacity units (CUs) for DAX generation. Running the query does: if the semantic model is hosted on Premium or Fabric capacity, query execution consumes that capacity as interactive usage; on shared capacity, as Pro models are, the query adds no customer capacity charge.

**Controlling the load.** The documented levers are who has the feature (row 1) and each model's Copilot access setting (row 4). Microsoft points to the Microsoft Fabric Capacity Metrics app to watch query execution, compute consumption and throttling on Premium or Fabric capacity.

## Scope

- **Users:** Microsoft 365 Copilot Premium licence holders, in the groups chosen in **Fabric data in Microsoft Copilot**, with access to the Power BI content.
- **Roles:** Fabric administrators change the Fabric tenant settings; the Fabric REST call needs a Fabric administrator or a service principal. Model owners or users with Write permission change semantic model settings.
- **Clouds (roadmap record):** Worldwide (Standard Multi-Tenant), GCC, GCC High, DoD. **Platforms:** Android, Desktop, iOS, Mac, Web.
- **Regions:** supported where Fabric has broad support; regions where Power BI is the only available Fabric workload are not supported. Power BI data answering needs processing in the United States or European Union.
- **Content:** reports and reports in workspace apps by link, attachment or name; reports in org apps by attachment or name; semantic models by URL. Paginated reports, dashboards, top-level apps and report share links are not supported.
- **Related preview:** Microsoft Copilot embedded in Power BI and Fabric has its own Fabric tenant setting, off by default until December 8, 2026, when the default changes to on. It also depends on the Microsoft 365 Fabric data setting.

## Governance guidance

### Before rollout
- Decide which users should get Power BI answers in Copilot, and set **Fabric data in Microsoft Copilot** to All users, Specific groups or No users in the Microsoft 365 admin center (row 1).
- Agree with the Fabric administrator whether **Share Fabric data with your Microsoft 365 services** should stay on for Copilot search and the attachment menu (row 2).

### At rollout
- Decide, for a Fabric tenant outside the United States or European Union, whether to allow cross-geography processing (row 3), recording it as a data residency decision.
- Ask owners of semantic models not meant for Copilot to turn off read-only users' AI access on those models (row 4), remembering it is set separately on each model.

### After rollout
- Tell users to paste or attach the report they mean, as Microsoft advises when Copilot picks the wrong one.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users can use Power BI and Fabric data in Microsoft 365 Copilot</strong><br><small>Tenant</small><br><small class="controls__note">Options are No users, All users or Specific groups. Enabled by default.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Settings › View all › Fabric data in Microsoft Copilot › Step 1 <a href="https://learn.microsoft.com/copilot/manage/copilot-powerbi-copilot-chat" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Fabric shares Power BI report metadata with Microsoft 365 for Copilot search and attachment</strong><br><small>Tenant</small><br><small class="controls__note">Fabric administrator. On by default when Fabric and Microsoft 365 tenants share a geography. If geographies do not align, or in a sovereign cloud, sharing also needs the second, cross-geography toggle. The request body sets enabled.</small></td><td data-label="Admin UI"><strong>Microsoft Fabric</strong><br>OneLake catalog › Govern › Configurations › Tenant settings › Share Fabric data with your Microsoft 365 services <a href="https://learn.microsoft.com/fabric/admin/admin-share-power-bi-metadata-microsoft-365-services" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>POST https://api.fabric.microsoft.com/v1/admin/tenantsettings/{tenantSettingName}/update</code> <a href="https://learn.microsoft.com/rest/api/fabric/admin/tenants/update-tenant-setting" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Power BI data can be processed outside the Fabric tenant's geography</strong><br><small>Tenant</small><br><small class="controls__note">Fabric administrator. Needed only for Fabric tenants outside the United States or European Union. The request body sets enabled.</small></td><td data-label="Admin UI"><strong>Microsoft Fabric</strong><br>OneLake catalog › Govern › Configurations › Tenant settings › Copilot and AI › Data sent to Azure OpenAI can be processed outside your capacity's geographic region, compliance boundary, or national cloud instance <a href="https://learn.microsoft.com/fabric/admin/service-admin-portal-copilot" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>POST https://api.fabric.microsoft.com/v1/admin/tenantsettings/{tenantSettingName}/update</code> <a href="https://learn.microsoft.com/rest/api/fabric/admin/tenants/update-tenant-setting" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether read-only users can use Copilot, including Microsoft 365 Copilot Chat, on a semantic model</strong><br><small class="controls__note">Set per semantic model by its owner or a user with Write permission. Enabled by default; not inherited by models built on another model. The request body sets copilotSettings.allowCopilotForReaders to Enabled or Disabled.</small></td><td data-label="Admin UI"><strong>Power BI service</strong><br>semantic model › Settings › Explore and AI access › Allow any person with only read permissions to use AI (for example, Copilot, Microsoft's MCP tools) on this model and its related reports <a href="https://learn.microsoft.com/power-bi/create-reports/copilot-semantic-models" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>PATCH https://api.powerbi.com/v1.0/myorg/datasets/{datasetId}</code> <a href="https://learn.microsoft.com/rest/api/power-bi/datasets/update-dataset" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Rows 1 to 3 are tenant settings in two portals and act independently. Row 1 is the decisive switch: if it is off, Copilot cannot use Fabric data in its responses. Row 2 governs only background metadata sharing; turning it off does not stop answers from reports a user links or names, and changes can take up to 24 hours. Row 3 applies only to Fabric tenants outside the United States and European Union.

Row 4 is a per-model setting managed by model owners or users with Write permission, and is not inherited by models built on another model. Turning it off hides restricted models and reports from search for all users, but users with Build or Write permission can still reach them directly.

Microsoft's pages name the Microsoft 365 setting three ways: **Fabric data in Microsoft Copilot**, **Fabric data available in M365 Copilot** and **Fabric data available in Microsoft Copilot**. The Fabric REST call updates any tenant setting by its name; the request body sets enabled.

## Open questions

- Does the Microsoft Graph Copilot policy settings API gain an identifier for **Fabric data in Microsoft Copilot**? Watch the copilotPolicySetting supported settings list.
- Does the feature work in GCC, GCC High and DoD, given that it needs Azure OpenAI processing in the United States or European Union and broad Fabric regional support? Watch the Fabric IQ page.
- How do Copilot answers from Power BI appear in Microsoft Purview Audit, and do they identify the report or semantic model queried? Watch the Copilot auditing documentation.

<!-- rationale
risk: Medium. On by default, but Copilot queries Power BI with each user's own permissions, row-level security and sensitivity labels, so exposure follows how well Power BI access is already set.
cost: Medium. Needs a Microsoft 365 Copilot Premium licence, and each question runs a query that consumes the hosting Premium or Fabric capacity as interactive usage.
impact: Medium. Microsoft 365 Copilot licence holders who can open Power BI reports notice it, along with the owners of busy semantic models and capacities.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls table / admin-path: The Fabric metadata-sharing path is OneLake catalog > Govern > Configurations > Tenant settings > Share Fabric data with your Microsoft 365 services. | Found: Go to OneLake catalog > Govern > Configurations > Tenant settings > Share Fabric data with your Microsoft 365 services. | Fix: Keep the path. Add to the row note: 'If OneLake catalog and Govern are not available during regional rollout, use Settings (gear icon) > Admin portal > Tenant settings > Share Fabric data with your Microsoft 365 services.' The alternate navigation is documented at the already cited https://learn.microsoft.com/fabric/admin/about-tenant-settings. | Source: https://learn.microsoft.com/fabric/admin/admin-share-power-bi-metadata-microsoft-365-services
- [supported, minor] controls[2].ui; Governance controls table / admin-path: The processing control is in Microsoft Fabric > OneLake catalog > Govern > Configurations > Tenant settings > Copilot and AI > Data sent to Azure OpenAI can be processed outside your capacity's geographic region, compliance boundary, or national cloud instance. | Found: Copilot in Fabric and Agent settings are controlled by the Copilot and AI tenant settings group. ... Data sent to Azure OpenAI can be processed outside your capacity's geographic region, compliance boundary, or national cloud instance | Fix: Keep the path: its initial steps are documented at the already cited https://learn.microsoft.com/fabric/admin/about-tenant-settings. Add to the row note: 'If OneLake catalog and Govern are not available during regional rollout, use Settings (gear icon) > Admin portal > Tenant settings > Copilot and AI > Data sent to Azure OpenAI can be processed outside your capacity's geographic region, compliance boundary, or national cloud instance.' | Source: https://learn.microsoft.com/fabric/admin/service-admin-portal-copilot
- [supported, minor] controls[3].ui; Governance controls table / admin-path: The Power BI route is semantic model > Settings > Explore and AI access > Allow any person with only read permissions to use AI (for example, Copilot, Microsoft's MCP tools) on this model and its related reports. | Found: Allow any person with only read permissions to use AI (for example, Copilot, Microsoft's MCP tools) on this model and its related reports ... full semantic model settings page under the Explore and AI access section. | Fix: Expand the path to 'Workspaces > workspace > semantic model > Settings > Explore and AI access > Allow any person with only read permissions to use AI (for example, Copilot, Microsoft's MCP tools) on this model and its related reports'. Add https://learn.microsoft.com/power-bi/collaborate-share/service-create-the-new-workspaces and https://learn.microsoft.com/fabric/enterprise/powerbi/service-premium-scale-out-configure to sources for workspace navigation and selecting the model's Settings. Keep the existing setting docs link. | Source: https://learn.microsoft.com/power-bi/create-reports/copilot-semantic-models
-->
