---
title: "Microsoft Copilot: link an existing Project to a Copilot Workspace as a reference"
slug: "m365-copilot-copilot-workspaces-add-an-existing-project-as-a-reference"
roadmapId: 582068
topic: "m365-copilot"
products: ["Microsoft 365 app","Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans to let users link an existing Project to a Copilot Workspace from Add content, so Copilot in the workspace can use the project's files without copying them. Target January CY2027. No specific admin setting is documented."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: null
risk: "medium"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "unknown"
  notes: "No Microsoft Learn page states the licence for Copilot Workspaces at the time of writing (December 2026). Learn's requirements page for Copilot Notebooks names the Microsoft Copilot or Copilot Chat licence; a Graph reference page says Notebooks also require a Microsoft 365 Copilot licence."
audiences: ["m365-admin","service-owner","compliance","change-adoption"]
tags: ["m365-copilot","copilot-workspaces","copilot-notebooks","cowork","cloud-policy","sharing"]
sources:
  - title: "Microsoft 365 Roadmap 582068"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582068"
    kind: "roadmap"
  - title: "Use projects in Copilot Cowork"
    url: "https://learn.microsoft.com/copilot/cowork/cowork-projects"
    kind: "learn"
  - title: "Overview of Copilot Pages and Copilot Notebooks permissions"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-permission"
    kind: "learn"
  - title: "Requirements for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements"
    kind: "learn"
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "learn"
  - title: "Determine access controls for Copilot Cowork"
    url: "https://learn.microsoft.com/copilot/cowork/cowork-access"
    kind: "learn"
  - title: "Whether users can create and view Copilot Pages and Copilot Notebooks (Microsoft 365 Apps admin center)"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    kind: "learn"
  - title: "Whether users can create and view Copilot Pages and Copilot Notebooks (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["m365-copilot-copilot-workspaces-updates","m365-copilot-copilot-workspaces-updated-workspace-memory","copilot-notebooks","oversharing","cloud-policy"]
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
    note: "Names Notebooks, not Workspaces or Projects. UI: all users or a group. Graph: tenant-level policies only; mode applyOnce, resourceType microsoft.copilot.copilotpagesnotebooks, value \"0\" disables, \"1\" enables."
  - governs: "Separate switch for linking Projects to Copilot Workspaces"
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
    note: "New briefing: linking an existing Project to a Copilot Workspace, with the Copilot Notebooks Cloud Policy setting as the nearest documented control."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 48 statements not yet confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 55 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 61 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-26"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 61
  confirmed: 60
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "9807f8fed1d36009dcd3718763beb4c6"
---

## What's changing

Microsoft plans to let users link an existing Project to a Copilot Workspace from **Add content**, the same way they add files and other references. The roadmap item says Copilot in the workspace can then use supported files from the project's context and outputs to inform chat responses in the workspace, without copying those files.

Microsoft Learn does not describe Copilot Workspaces or this feature at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description. The roadmap does not say which file types are supported, whether the link is visible to every workspace member, or whether an administrator can turn it off. For background on Copilot Workspaces, see [Copilot Workspaces updates for shared team work](/features/m365-copilot-copilot-workspaces-updates/).

The roadmap calls it a "Project in Copilot" and does not say which product the Project comes from. Microsoft Learn documents [projects in Copilot Cowork](https://learn.microsoft.com/copilot/cowork/cowork-projects), whose project page has an **Outputs** section (files created by the project's tasks) and a **Project context** section (reference items, uploaded project files and items from project chats). Learn says those projects are private to the individual creator. Whether the Project in this item is a Cowork project is not stated.

The roadmap item is **In development**, targeted for **January CY2027**, on the **Web** platform, for the **Worldwide (Standard Multi-Tenant)** cloud, with release phases General Availability and Preview. The products listed are Microsoft 365 app and Microsoft Copilot (Microsoft 365).

## Why it matters

The point for a service owner is that content from one place starts informing answers in another. A Project is, on Learn's description of Cowork projects, a personal space; a workspace can be shared. When someone links a Project to a shared workspace, the question is whether other members' chat answers draw on that project's files, and whether those members gain access to the files themselves. For shared Copilot Notebooks, Learn says anyone a notebook is shared with gains access to all the files referenced in it, with access granted automatically where possible. Microsoft has not said whether a linked Project behaves the same way in a workspace, so treat that as something to confirm before encouraging the feature.

Microsoft has not stated what happens on arrival, and no source says existing workspace behaviour changes. The roadmap describes linking as something a user chooses to do, so this is a capability to review for fit and to cover in user guidance, rather than one that needs configuration before it lands.

## Risk assessment

**Data exposure**
- Linking a Project lets Copilot in the workspace use the project's context and outputs to inform responses, according to the roadmap. If the workspace is shared, project content may surface in other members' answers; Microsoft has not described whether it does, or whether members get access to the underlying files. For shared Copilot Notebooks, Learn says sharing grants access to all referenced files where possible.
- The roadmap says files are not copied, so no second copy of the project's files is described; permissions on the originals are what matter.

**Security & identity**
- No change described: the roadmap names no new sign-in, identity or permission model for linked Projects.

**Autonomy & actions**
- No change described: the roadmap describes Copilot reading linked files to answer chat, not acting on them.

**Change & support**
- No setting specific to linking Projects is documented (see the controls table), so the change is handled through user guidance. The nearest documented control is the Cloud Policy setting for Copilot Notebooks, whose page does not name Copilot Workspaces.
- Expect questions from users about why a workspace answer cites a file they did not add.

## Cost and licensing

**Licence.** Microsoft Learn publishes no licence requirement for Copilot Workspaces at the time of writing (December 2026), and the roadmap item names none for this feature. For the related Copilot Notebooks, Learn's [requirements page](https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements) says users need the Microsoft Copilot or Copilot Chat licence, while the [Tenant Configuration Management Copilot resources page](https://learn.microsoft.com/graph/utcm-copilot-resources) says Copilot Notebooks also require a Microsoft 365 Copilot licence. The two pages differ, and neither names Workspaces.

**Meter.** The roadmap item describes no meter for linking a Project.

**Indirect costs.** Time to update user guidance on what linking a Project shares.

**Not yet published.** The licence for Copilot Workspaces and any licence specific to linking Projects.

## Scope

- **Who:** people working in Copilot Workspaces who have an existing Project to link.
- **Products:** Microsoft 365 app and Microsoft Copilot (Microsoft 365), as the roadmap lists them.
- **Platforms:** Web, as the roadmap lists it.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap lists it.
- **Release phase:** General Availability and Preview; target January CY2027.
- **Roles and prerequisites:** not described for this feature. The Graph route for the Copilot Notebooks setting needs the AI Administrator role for the signed-in user.

## Governance guidance

### Before rollout
- Check how your tenant sets **Create and view Copilot Pages and Copilot Notebooks** in the Microsoft 365 Apps admin center, and whether that setting is scoped to groups, so you know who can reach notebooks today.
- Add a note to your Copilot Workspaces user guidance: link a Project to a shared workspace only when everyone in the workspace may see that project's files.
- Confirm with Microsoft, or in a pilot tenant once it arrives, whether members of a shared workspace get access to a linked project's files.

### At rollout
- Watch Message center for a post about roadmap item 582068 that states the default and the rollout window, and revisit this review if it says the feature turns on automatically.
- Check the Admin policies for Copilot Pages and Copilot Notebooks page on Learn for any new setting that names Copilot Workspaces or Projects.

### After rollout
- Route questions about unexpected sources in workspace answers to workspace owners, and record which Projects were linked to shared workspaces.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create and view Copilot Pages and Copilot Notebooks</strong><br><small class="controls__note">Names Notebooks, not Workspaces or Projects. UI: all users or a group. Graph: tenant-level policies only; mode applyOnce, resourceType microsoft.copilot.copilotpagesnotebooks, value &quot;0&quot; disables, &quot;1&quot; enables.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Create and view Copilot Pages and Copilot Notebooks <a href="https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for linking Projects to Copilot Workspaces</strong><br><small>Tenant</small><br><small class="controls__note">No such control is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns on or off linking a Project to a Copilot Workspace at the time of writing (December 2026). The Cloud Policy setting **Create and view Copilot Pages and Copilot Notebooks** is the documented control for Copilot Notebooks; its Learn page names Copilot Pages and Copilot Notebooks and does not mention Copilot Workspaces or Projects, so whether it governs this feature is an open question. Learn says that when creation is disabled, users are unable to create new Copilot Pages or Notebooks and the Notebooks module is hidden in the Microsoft Copilot app. The Graph route sets only tenant-level policies: Learn says Tenant Configuration Management supports these settings only in tenant-level policies, and fails for a setting configured in a group-level policy.

If the Project in this item is a Copilot Cowork project, who can use Cowork is decided elsewhere: Learn says a user has access to Cowork when a spending policy's scope includes them and that policy selects Cowork (see [Determine access controls for Copilot Cowork](https://learn.microsoft.com/copilot/cowork/cowork-access)).

## Open questions

- When a Project is linked to a shared Copilot Workspace, do other members' chat answers draw on the project's files, and do those members gain access to the files themselves? Watch Message center for a post on roadmap item 582068.
- Is the "Project in Copilot" the same as projects in Copilot Cowork, which Learn describes as private to the individual creator?
- Does the Cloud Policy setting **Create and view Copilot Pages and Copilot Notebooks** govern Copilot Workspaces, and will Microsoft add a setting for linked Projects? Watch the Admin policies for Copilot Pages and Copilot Notebooks page on Learn.
- Which file types count as supported files from a project's context and outputs?
- Which licence does Copilot Workspaces require, given that Learn's two pages give different licences for Copilot Notebooks?

<!-- rationale
risk: Medium. A Project's files start informing chat in a workspace that may be shared, and Microsoft has not said what other workspace members can see or reach; no setting specific to this is documented.
cost: Low. The only cost the sources show is time to brief users; no licence for Copilot Workspaces is published on Microsoft Learn, and the roadmap item names no charge.
impact: Low. Only people who use Copilot Workspaces and choose to link a Project notice it, on the web.
-->

<!-- verifier-findings (2026-12-26, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: first paragraph; Governance guidance; rationale: risk / behaviour: A Copilot Workspace can be shared. | Found: Searched: "Copilot Workspaces" shared sharing members reference Project permissions; "Copilot Workspaces" "Project" "Add content" sharing permissions supported files. Read Pages/Notebooks permissions and Loop sharing excerpts; none establishes Copilot Workspace sharing. | Fix: Replace 'A Project is, on Learn's description of Cowork projects, a personal space; a workspace can be shared.' with 'Learn describes Cowork projects as private to their creator; whether Copilot Workspaces support sharing is not established by the sources checked.' Change 'When someone links a Project to a shared workspace' to 'If Copilot Workspaces support sharing and someone links a Project'. Replace the Before rollout user-guidance bullet with 'If Copilot Workspaces support sharing, advise users to link a Project only when everyone in the workspace may see its files.' Make the pilot and After rollout advice conditional on Workspaces supporting sharing.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].api; Governance controls table / command: POST /beta/admin/configurationManagement/configurationMonitors can apply the desired Notebooks baseline once. | Found: POST https://graph.microsoft.com/beta/admin/configurationManagement/configurationMonitors An active `applyOnce` monitor runs in the background on behalf of the signed-in administrator and then becomes inactive. | Fix: Keep the call unchanged. Append to controls[0].note and the rendered row note: 'Preview: this Microsoft Graph beta route is subject to change and is not supported for production applications.' | Source: https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta
- [supported, minor] front matter: licensing.model and notes; Cost and licensing; Open questions; rationale: cost / licensing: Licensing is unknown because no licence requirement specific to Copilot Workspaces has been published. | Found: Users need a Microsoft Copilot license. You can purchase Microsoft Copilot without a qualifying Microsoft 365 subscription. Users need licenses for the Microsoft 365 apps and services where they plan to use Copilot. | Fix: Set licensing.model to 'included'. Replace the first licensing-notes sentence and first Cost and licensing licence sentence with 'Microsoft Copilot requires a Microsoft Copilot license, and users need licenses for the Microsoft 365 apps and services where they use it; no Workspaces-specific licensing requirement was found as of December 2026.' Cite https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements. Narrow 'Not yet published' to 'Workspaces-specific licensing and any licence specific to linking Projects.' In the cost rationale replace 'no licence for Copilot Workspaces is published on Microsoft Learn' with 'no Workspaces-specific licensing requirement was found on Microsoft Learn'. | Source: https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements
-->
