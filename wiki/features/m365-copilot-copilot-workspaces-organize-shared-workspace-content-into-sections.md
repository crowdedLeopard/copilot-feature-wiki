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
  model: "included"
  notes: "Copilot Workspaces is the new name for Copilot Notebooks. The requirements page says Microsoft Copilot or Copilot Chat licence; the Graph resource page instead says Microsoft 365 Copilot licence. A licence specific to sections is not yet published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["m365-copilot","copilot-workspaces","copilot-notebooks","cloud-policy"]
sources:
  - title: "Microsoft 365 Roadmap 582069"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582069"
    kind: "roadmap"
  - title: "Copilot Notebooks is now Copilot Workspaces"
    url: "https://support.microsoft.com/microsoft-365-copilot/copilot-notebooks-to-copilot-workspaces"
    kind: "docs"
  - title: "November 2026 announcements"
    url: "https://learn.microsoft.com/partner-center/announcements/2026-november"
    kind: "learn"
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
related: ["m365-copilot-copilot-workspaces-updated-workspace-memory","copilot-notebooks","cloud-policy"]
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
    note: "Policy keeps the Notebooks name; Microsoft says Notebooks is now Workspaces. UI: all users or a group. Graph: tenant-level policies only; mode applyOnce, resourceType microsoft.copilot.copilotpagesnotebooks, value \"0\" disables, \"1\" enables."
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
  - date: "2026-12-02"
    note: "Corrected: Copilot Workspaces is the new name for Copilot Notebooks, so licensing now cites the Notebooks licence pages and the Cloud Policy note no longer doubts it applies; added Learn's Frontier description."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 45 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 53 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 49 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 49
  confirmed: 49
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "59fc802971605dd5e70090a307968c63"
---

## What's changing

Microsoft plans to let people group the content of a Copilot Workspace into named sections. The roadmap item gives Planning, Research and Deliverables as examples, and says members can create and reorder sections, move files, pages and other content between them, and expand or collapse each section. Everyone in the workspace sees the same organisation.

Microsoft Learn describes Copilot Workspaces as a Frontier experience ([November 2026 announcements](https://learn.microsoft.com/partner-center/announcements/2026-november)); the section-specific behaviour below comes from the roadmap. The roadmap does not say whether sections appear in existing workspaces automatically, who in a workspace may create or reorder them, or whether an administrator can turn them off. For background on Copilot Workspaces itself, see [Copilot Workspaces updates for shared team work](/features/m365-copilot-copilot-workspaces-updates/).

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

**Licence.** [Copilot Workspaces is the new name for Copilot Notebooks](https://support.microsoft.com/microsoft-365-copilot/copilot-notebooks-to-copilot-workspaces). For Copilot Notebooks, Learn's [requirements page](https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements) says users need the Microsoft Copilot or Copilot Chat licence, while the [Tenant Configuration Management Copilot resources page](https://learn.microsoft.com/graph/utcm-copilot-resources) says Copilot Notebooks also require a Microsoft 365 Copilot licence. The two pages differ. The roadmap item names no licence for sections.

**Meter.** No meter is described for this feature in the roadmap item.

**Indirect costs.** Time to update user guidance and to brief workspace owners on the shared layout.

**Not yet published.** A licence specific to sections.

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
<tr><td data-label="Control"><strong>Whether users can create and view Copilot Pages and Copilot Notebooks</strong><br><small class="controls__note">Policy keeps the Notebooks name; Microsoft says Notebooks is now Workspaces. UI: all users or a group. Graph: tenant-level policies only; mode applyOnce, resourceType microsoft.copilot.copilotpagesnotebooks, value &quot;0&quot; disables, &quot;1&quot; enables.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Create and view Copilot Pages and Copilot Notebooks <a href="https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for sections in Copilot Workspaces</strong><br><small>Tenant</small><br><small class="controls__note">No such control is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns workspace sections on or off at the time of writing (December 2026). [Copilot Notebooks is now called Copilot Workspaces](https://support.microsoft.com/microsoft-365-copilot/copilot-notebooks-to-copilot-workspaces). Microsoft says core Microsoft 365 security, compliance, and governance controls continue to apply; the documented Cloud Policy setting **Create and view Copilot Pages and Copilot Notebooks** ([Admin policies for Copilot Pages and Copilot Notebooks](https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration)) still uses the Copilot Pages and Copilot Notebooks name. A separate setting for sections is not documented. Learn says that when creation is disabled, users are unable to create new Copilot Pages or Notebooks and the Notebooks module is hidden in the Microsoft Copilot app. The Graph route sets only tenant-level policies: Learn says Tenant Configuration Management supports these settings only in tenant-level policies, and fails for a setting configured in a group-level policy.

## Open questions

- Will sections appear in every existing Copilot Workspace automatically, or only once a member creates one? Watch Message center for a post on roadmap item 582069.
- Which workspace members may create, rename, reorder or delete sections: every member, or only owners?
- Will Microsoft add a separate setting for sections in Copilot Workspaces? Watch the Admin policies for Copilot Pages and Copilot Notebooks page on Learn.
- Which licence applies to Copilot Workspaces: the Microsoft Copilot or Copilot Chat licence on the requirements page, or the Microsoft 365 Copilot licence on the Graph resource page?
- Does moving content between sections change any item's sharing or storage location?

<!-- rationale
risk: Low. The roadmap describes rearranging content that is already in a workspace into sections; it describes no new data access, sharing or automated action.
cost: Low. The only cost the sources show is the time to brief workspace users; a licence specific to sections is not yet published.
impact: Low. People who use Copilot Workspaces notice it; the roadmap says everyone in a workspace sees the same organisation, so one member's sections change the view for all members.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table / Admin UI; Governance guidance / Before rollout / admin-path: The setting is in Microsoft 365 Apps admin center > Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Create and view Copilot Pages and Copilot Notebooks. | Found: Select **Customization** from the left pane. 3. Select **Policy Management**. 4. Create a new policy configuration or edit an existing one. | Fix: Keep the path unchanged. Add https://learn.microsoft.com/deployoffice/admincenter/overview-cloud-policy to sources; it confirms that https://config.office.com is the Microsoft 365 Apps admin center, while the cited admin-policy page supplies the complete setting path. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration
- [supported, minor] controls[0].api; Governance controls table / API and automation / command: POST /beta/admin/configurationManagement/configurationMonitors can apply the policy configuration with applyOnce mode. | Found: applies a desired-state baseline once in `applyOnce` mode. APIs under the `/beta` version in Microsoft Graph are subject to change. Use of these APIs in production applications is not supported. | Fix: Append to controls[0].note and the matching rendered table note: 'Graph automation is preview; Microsoft does not support beta APIs in production applications.' | Source: https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta
-->
