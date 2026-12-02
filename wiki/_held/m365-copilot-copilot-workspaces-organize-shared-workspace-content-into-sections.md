---
title: "Microsoft Copilot: organise shared Copilot Workspaces content into named sections"
slug: "m365-copilot-copilot-workspaces-organize-shared-workspace-content-into-sections"
roadmapId: 582069
topic: "m365-copilot"
products: ["Microsoft 365 app","Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans named sections in Copilot Workspaces so members can group files, pages and other content, with one layout shared by everyone in the workspace. Target January CY2027. No admin setting for sections is documented; brief workspace users."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "unknown"
  notes: "No Microsoft Learn page states the licence for Copilot Workspaces at the time of writing (December 2026). Learn's requirements page for Copilot Notebooks says users need the Microsoft Copilot or Copilot Chat licence; a Graph reference page says Notebooks also require a Microsoft 365 Copilot licence."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["m365-copilot","copilot-workspaces","copilot-notebooks","cloud-policy"]
sources:
  - title: "Microsoft 365 Roadmap 582069"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582069"
    kind: "roadmap"
  - title: "Admin policies for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    kind: "learn"
  - title: "Requirements for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements"
    kind: "learn"
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "learn"
  - title: "Create configurationMonitor"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["m365-copilot-copilot-workspaces-updates","m365-copilot-copilot-workspaces-updated-workspace-memory","copilot-notebooks","cloud-policy"]
controls:
  - governs: "Whether users can create and view Copilot Pages and Copilot Notebooks"
    scope: "other"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Create and view Copilot Pages and Copilot Notebooks"
      docs: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    api:
      kind: "graph"
      call: "POST /beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "Names Notebooks, not Workspaces. UI: all users or a group. Graph: tenant-level policies only; mode applyOnce, resourceType microsoft.copilot.copilotpagesnotebooks, value \"0\" disables, \"1\" enables."
  - governs: "Separate switch for sections in Copilot Workspaces"
    scope: "tenant"
    ui: null
    api: null
    note: "No such control is documented at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2026-12-01T23:59:32"
changes:
  - date: "2026-12-02"
    note: "New briefing: named sections planned for Copilot Workspaces, with the Copilot Notebooks Cloud Policy setting as the nearest documented control."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 43 statements contradicted, 3 unconfirmed; taken offline until corrected"
  - date: "2026-12-02"
    note: "Corrected Why it matters: it now says only that the roadmap describes a change to how shared workspace content is arranged, and that members create or reorder sections; unsupported claims about content, access and renaming removed."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 43 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-02"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 43
  confirmed: 40
  unconfirmed: 0
  contradicted: 3
  attempts: 2
  hash: "26b3929a47a1dad487581bf897835795"
---

## What's changing

Microsoft plans to let people group the content of a Copilot Workspace into named sections. The roadmap item gives Planning, Research and Deliverables as examples, and says members can create and reorder sections, move files, pages and other content between them, and expand or collapse each section. Everyone in the workspace sees the same organisation.

Microsoft Learn does not describe Copilot Workspaces or this feature at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description. The roadmap does not say whether sections appear in existing workspaces automatically, who in a workspace may create or reorder them, or whether an administrator can turn them off. For background on Copilot Workspaces itself, see [Copilot Workspaces updates for shared team work](/features/m365-copilot-copilot-workspaces-updates/).

The roadmap item is **In development**, targeted for **January CY2027**, on the **Web** platform, for the **Worldwide (Standard Multi-Tenant)** cloud, with release phases General Availability and Preview. The products listed are Microsoft 365 app and Microsoft Copilot (Microsoft 365).

## Why it matters

The roadmap describes a change to how shared workspace content is arranged. The practical point for a service owner is that the layout is shared: when one member creates or reorders sections, every member sees that arrangement, so teams will want to agree who looks after a workspace's structure. Expect questions from users who find content has moved into a section someone else created.

Microsoft has not stated what happens on arrival, and no source says existing workspace behaviour changes. The roadmap describes sections as something members choose to create, so this is a capability to check for fit and to mention in user guidance rather than one that needs configuration before it lands.

## Risk assessment

**Data exposure**
- No change described: the roadmap item groups content already in a workspace and says nothing about new sharing, new data sources or new permissions.

**Security & identity**
- No change described: the roadmap names no new identity, sign-in or permission behaviour for sections.

**Autonomy & actions**
- No change described: the roadmap describes sections that people create, reorder and move content between; it does not describe Copilot arranging content on its own.

**Change & support**
- Because everyone in the workspace sees the same organisation, a member who reorganises sections changes the view for the whole team. Who may do this is not described, so plan guidance for workspace owners and expect "where did my file go" questions.
- No admin setting specific to sections is documented (see the controls table), so the change is handled through communication rather than configuration.

## Cost and licensing

**Licence.** Microsoft Learn publishes no licence requirement for Copilot Workspaces at the time of writing (December 2026), and the roadmap item names none for sections. For the related Copilot Notebooks, Learn's [requirements page](https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements) says users need the Microsoft Copilot or Copilot Chat licence, while the [Tenant Configuration Management Copilot resources page](https://learn.microsoft.com/graph/utcm-copilot-resources) says Copilot Notebooks also require a Microsoft 365 Copilot licence. The two pages differ, and neither names Workspaces.

**Meter.** No meter is described for this feature in the roadmap item.

**Indirect costs.** Time to update user guidance and to brief workspace owners on the shared layout.

**Not yet published.** The licence for Copilot Workspaces and any licence specific to sections.

## Scope

- **Who:** people working in Copilot Workspaces; the roadmap says everyone in a workspace sees the same organisation.
- **Products:** Microsoft 365 app and Microsoft Copilot (Microsoft 365), as the roadmap lists them.
- **Platforms:** Web, as the roadmap lists it.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap lists it.
- **Release phase:** General Availability and Preview; target January CY2027.
- **Roles and prerequisites:** not described for this feature.

## Governance guidance

### Before rollout
- Check how your tenant sets **Create and view Copilot Pages and Copilot Notebooks** in the Microsoft 365 Apps admin center, and whether that setting is scoped to groups, so you know who can reach notebooks today.
- Add a short note to your Copilot Workspaces user guidance that sections are shared: one member's arrangement is what every member sees.
- Decide who should look after section structure in team workspaces, such as the workspace owner.

### At rollout
- Watch Message center for a post about roadmap item 582069 that states the default and rollout window, and revisit this review if it says sections turn on automatically.
- Check the Admin policies for Copilot Pages and Copilot Notebooks page on Learn for any new setting that names Copilot Workspaces.

### After rollout
- Route questions about content that moved between sections to workspace owners rather than to IT support.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create and view Copilot Pages and Copilot Notebooks</strong><br><small class="controls__note">Names Notebooks, not Workspaces. UI: all users or a group. Graph: tenant-level policies only; mode applyOnce, resourceType microsoft.copilot.copilotpagesnotebooks, value &quot;0&quot; disables, &quot;1&quot; enables.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Create and view Copilot Pages and Copilot Notebooks <a href="https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for sections in Copilot Workspaces</strong><br><small>Tenant</small><br><small class="controls__note">No such control is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns workspace sections on or off at the time of writing (December 2026). The Cloud Policy setting **Create and view Copilot Pages and Copilot Notebooks** is the documented control for Copilot Notebooks; its Learn page names Copilot Pages and Copilot Notebooks and does not mention Copilot Workspaces or sections, so whether it governs this feature is an open question. Learn says that when creation is disabled, users are unable to create new Copilot Pages or Notebooks and the Notebooks module is hidden in the Microsoft Copilot app. The Graph route sets only tenant-level policies: Learn says Tenant Configuration Management supports these settings only in tenant-level policies, and fails for a setting configured in a group-level policy.

## Open questions

- Will sections appear in every existing Copilot Workspace automatically, or only once a member creates one? Watch Message center for a post on roadmap item 582069.
- Which workspace members may create, rename, reorder or delete sections: every member, or only owners?
- Does the Cloud Policy setting **Create and view Copilot Pages and Copilot Notebooks** govern Copilot Workspaces, and will Microsoft add a setting that names Workspaces? Watch the Admin policies for Copilot Pages and Copilot Notebooks page on Learn.
- Which licence does Copilot Workspaces require, given that Learn's two pages give different licences for Copilot Notebooks?
- Does moving content between sections change any item's sharing or storage location?

<!-- rationale
risk: Low. The roadmap describes rearranging content that is already in a workspace into sections; it describes no new data access, sharing or automated action.
cost: Low. The only cost the sources show is the time to brief workspace users; a licence requirement for Copilot Workspaces is not yet published on Microsoft Learn.
impact: Low. People who use Copilot Workspaces notice it; the roadmap says everyone in a workspace sees the same organisation, so one member's sections change the view for all members.
-->

<!-- verifier-findings (2026-12-02, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing / absence: Microsoft Learn does not describe Copilot Workspaces or this feature in December 2026. | Found: Copilot Workspaces (Frontier) brings people and their Autopilots together in Teams to move shared projects forward | Fix: Replace the sentence with 'Microsoft Learn describes Copilot Workspaces as a Frontier experience; the section-specific behaviour below comes from the roadmap.' Cite https://learn.microsoft.com/partner-center/announcements/2026-november. Do not equate the broader product announcement with launch of this sections feature. | Source: https://learn.microsoft.com/partner-center/announcements/2026-november
- [contradicted, blocker] front matter: licensing.model and notes; Cost and licensing; Open questions; rationale: cost / licensing: The licence covering Copilot Workspaces is unpublished, so its licensing model is unknown. | Found: Copilot Notebooks is now called Copilot Workspaces. | Fix: Set licensing.model to 'included'. Replace the unpublished-Workspaces-licence assertion with 'Copilot Workspaces is the new name for Copilot Notebooks. The requirements page says Microsoft Copilot or Copilot Chat licence; the Graph resource page instead says Microsoft 365 Copilot licence. A licence specific to sections is not yet published.' Retain both existing licensing citations and add https://support.microsoft.com/microsoft-365-copilot/copilot-notebooks-to-copilot-workspaces. In the cost rationale, replace the unpublished Workspaces licence clause with 'a licence specific to sections is not yet published'. | Source: https://support.microsoft.com/microsoft-365-copilot/copilot-notebooks-to-copilot-workspaces
- [contradicted, blocker] Governance controls; Open questions / applicability: Whether the existing Copilot Notebooks Cloud Policy governs Copilot Workspaces remains an open question. | Found: Copilot Notebooks is now called Copilot Workspaces. ... Do security, compliance, or governance settings change? Core Microsoft 365 security, compliance, and governance controls continue to apply. | Fix: Replace the applicability caveat with 'Copilot Notebooks is now called Copilot Workspaces. Microsoft says core Microsoft 365 security, compliance, and governance controls continue to apply; the documented Cloud Policy still uses the Copilot Pages and Copilot Notebooks name. A separate setting for sections is not documented.' Cite https://support.microsoft.com/microsoft-365-copilot/copilot-notebooks-to-copilot-workspaces alongside the existing policy citation. Remove the open question asking whether the existing Notebooks control governs Workspaces; retain only the question about a sections-specific setting. | Source: https://support.microsoft.com/microsoft-365-copilot/copilot-notebooks-to-copilot-workspaces
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].api; Governance controls / command: POST /beta/admin/configurationManagement/configurationMonitors with applyOnce can apply the desired configuration. | Found: applies a desired-state baseline once in applyOnce mode. ... APIs under the /beta version in Microsoft Graph are subject to change. Use of these APIs in production applications is not supported. | Fix: Add to controls[0].note: 'Graph TCM is preview; Microsoft does not support using beta APIs in production applications.' Keep the existing endpoint and applyOnce qualification. | Source: https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta
- [supported, minor] controls[0].note / applicability: The documented general control names Notebooks rather than Workspaces. | Found: Create and view Copilot Pages and Copilot Notebooks | Fix: Replace 'Names Notebooks, not Workspaces.' with 'The policy retains the Notebooks name; Microsoft says Notebooks is now Workspaces and core governance controls continue to apply.' Add https://support.microsoft.com/microsoft-365-copilot/copilot-notebooks-to-copilot-workspaces to sources. Do not present the old setting label as evidence of unknown applicability. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration
-->
