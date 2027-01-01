---
title: "Planner: custom templates saved from plans and shared with a Microsoft 365 group"
slug: "planner-custom-templates"
roadmapId: 512431
topic: "modern-work"
products: ["Planner"]
summary: "Planner users can publish a plan as a reusable template, stored as a .plat file in the group's SharePoint site. Launched; no template-specific admin switch is documented, so admins mainly need to brief plan owners."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac","Web"]
targetDate: "July CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "The Planner service description lists \"Templates and duplicate plan\" as available with Microsoft Planner included in Microsoft 365, Planner Plan 1, Planner and Project Plan 3 and Microsoft 365 Copilot, currently only in unified plans."
audiences: ["m365-admin","service-owner","compliance","change-adoption"]
tags: ["planner","planner-templates","sharepoint","microsoft-365-groups","data-governance"]
sources:
  - title: "Microsoft 365 Roadmap 512431"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=512431"
    kind: "roadmap"
  - title: "Export and manage Planner custom template data"
    url: "https://learn.microsoft.com/planner/export-manage-custom-template"
    kind: "learn"
  - title: "Microsoft Planner service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description"
    kind: "learn"
  - title: "Manage the Planner app for your organization in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/manage-planner-app"
    kind: "learn"
  - title: "Turn off Planner for your organization"
    url: "https://learn.microsoft.com/planner/disable-planner"
    kind: "learn"
  - title: "Security, privacy, and compliance in Microsoft Planner"
    url: "https://learn.microsoft.com/planner/planner-security-privacy-compliance"
    kind: "learn"
  - title: "Turn off Outlook calendar sync in Planner for your organization"
    url: "https://learn.microsoft.com/planner/turn-off-outlook-calendar-sync"
    kind: "learn"
  - title: "Turn off or restrict access to Planner Agent and Planner Agent chat in Planner"
    url: "https://learn.microsoft.com/planner/turn-off-planner-agent"
    kind: "learn"
  - title: "Whether the Planner app is available in Teams (coarse alternative; not specific to templates) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "learn"
videos: []
related: ["planner-custom-templates-in-shared-and-private-channels-in-microsoft-teams","microsoft-purview-compliance-portal-data-lifecycle-management-apply-a-retention-policy-to"]
controls:
  - governs: "Tenant-wide or per-user switch for Planner custom templates"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no switch for templates alone at the time of writing (December 2026)."
  - governs: "Whether the Planner app is available in Teams (coarse alternative; not specific to templates)"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > Planner > Block"
      docs: "https://learn.microsoft.com/microsoftteams/manage-planner-app"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app-id> -IsBlocked <Boolean>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "Blocks the whole Planner app in Teams, not templates alone."
  - governs: "Whether Planner is allowed for the organisation (coarse alternative; not specific to templates)"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-PlannerConfiguration -IsPlannerAllowed $false"
      docs: "https://learn.microsoft.com/planner/disable-planner"
    note: "Page addresses global admins; applies to basic plans in Teams and web and all plans in other Planner endpoints. Turns off Planner itself."
confidence: "high"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-08-24T22:41:12"
changes:
  - date: "2026-12-08"
    note: "New briefing: Planner custom templates, stored as .plat files in the group's SharePoint site, with the coarse Planner controls."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 52 statements contradicted, 3 unconfirmed; taken offline until corrected"
  - date: "2026-12-08"
    note: "Corrected: replaced unsupported statements on how templates are published and on attachment storage costs; narrowed the .plat search step to sites you can access; added sources for Planner sign-in, calendar sync and Planner Agent settings."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 57 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 58 statements not yet confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 58 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 58 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 58
  confirmed: 57
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "462ef88b36179ffa32c898593f18ddfe"
---

## What's changing

Planner users can turn an existing plan into a reusable template. When a user selects **Publish as template** on a plan, Planner saves a serialised definition of the plan that can include its goals, buckets, task notes, task labels, task attachments and task checklists. The template is shared with a specific Microsoft 365 group, and only members of that group can use it. Premium plans are not currently supported.

Each template is a file with the `.plat` extension, saved by default in the SharePoint site of the group that owns the source plan, under `Shared Documents/Microsoft Planner/Planner – Custom templates/`. Because templates are ordinary files, users can also write `.plat` files into a SharePoint document library outside Planner, edit them in SharePoint and move them to any folder in the same site collection. A template is independent of its source plan: deleting the plan does not delete the template.

The roadmap item lists the feature as Launched, at General Availability, with a target of July CY2026, for the Worldwide (Standard Multi-Tenant) cloud on Desktop, Mac and Web.

## Why it matters

Templates move plan content into SharePoint files. Task notes and attachments that were written for one project become part of a file that every member of the group can use to start new plans, and the file outlives the plan it came from. That is useful for standard project structures, and it is also a way for an old attachment or a note with names and figures to be copied into many new plans without anyone looking at it again.

Users can publish a template from an existing plan with **Publish as template**, or create a template by authoring a `.plat` file directly in SharePoint. Microsoft documents no setting that turns templates off on their own, so governance rests on the SharePoint site's permissions and lifecycle and on what plan owners are told before they publish.

## Risk assessment

**Data exposure**
- Publishing copies task notes and attachments into a `.plat` file in the group's SharePoint site; every group member can use it, so check what a plan holds before it becomes a template.
- Template files inherit the permissions of the site collection they sit in. Microsoft states that by default external users cannot access or use a template; a site whose permissions have been widened passes that wider access to its templates.
- Templates persist after the source plan is deleted, for as long as their SharePoint location exists.

**Security & identity**
- No change to sign-in or identity: access follows Microsoft 365 group membership and SharePoint site permissions.
- Users can author `.plat` files directly in a document library, so a template's content may not have come from a Planner plan at all.

**Autonomy & actions**
- Users can publish templates from existing plans or author `.plat` files directly in SharePoint.

**Change & support**
- Copying or moving template files out of their original folder may affect whether the template still works, which is likely to reach the help desk as "my template disappeared".
- Premium plans cannot be published as templates at present, which plan owners using premium plans should be told.

## Cost and licensing

The [Microsoft Planner service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description) lists **Templates and duplicate plan** as available with Microsoft Planner included in Microsoft 365, with Planner Plan 1, with Planner and Project Plan 3 and with Microsoft 365 Copilot. Its footnote says the capability is currently available only in unified plans, and that all users with Microsoft 365, Planner Plan 1, Planner and Project Plan 3 or Microsoft 365 Copilot can use unified plans.

No meter is documented for this feature. Indirect costs are the SharePoint storage the `.plat` files take up in each group site, and the time to brief plan owners.

## Scope

- **Who:** users who can work in unified plans in Planner; templates are shared with a specific Microsoft 365 group and restricted to its members.
- **Plan types:** premium plans are not currently supported.
- **Storage:** the SharePoint site of the group associated with the source plan.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** Desktop, Mac and Web, as the roadmap record lists.
- **Rollout:** the roadmap item is Launched at General Availability, target July CY2026.

## Governance guidance

### Before rollout
- Tell plan owners that **Publish as template** copies task notes, labels, checklists and attachments into a file every member of the group can use, and ask them to remove project-specific attachments and notes first.
- Tell owners of premium plans that their plans cannot be published as templates at present.
- Decide whether the only documented off-switches, blocking the Planner app in Teams or turning off Planner with `Set-PlannerConfiguration -IsPlannerAllowed $false`, are proportionate; neither targets templates alone.

### At rollout
- Search the SharePoint sites you have access to for `*.plat` to locate existing templates, remembering that OneDrive locations are not searched and new templates appear only after indexing.
- Ask site owners not to move or copy files out of the `Planner – Custom templates` folder, since that may break the template.

### After rollout
- Repeat the `*.plat` search periodically and review templates whose source plans have been deleted, since those templates remain available.
- Check group sites with widened sharing for `.plat` files, as templates take the site's permissions.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide or per-user switch for Planner custom templates</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no switch for templates alone at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the Planner app is available in Teams (coarse alternative; not specific to templates)</strong><br><small>Tenant</small><br><small class="controls__note">Blocks the whole Planner app in Teams, not templates alone.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › Planner › Block <a href="https://learn.microsoft.com/microsoftteams/manage-planner-app" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app-id&gt; -IsBlocked &lt;Boolean&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Planner is allowed for the organisation (coarse alternative; not specific to templates)</strong><br><small>Tenant</small><br><small class="controls__note">Page addresses global admins; applies to basic plans in Teams and web and all plans in other Planner endpoints. Turns off Planner itself.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PlannerConfiguration -IsPlannerAllowed $false</code> <a href="https://learn.microsoft.com/planner/disable-planner" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant-wide or per-user setting for Planner custom templates at the time of writing (December 2026). The documented `Set-PlannerConfiguration` settings cover Planner as a whole, Outlook calendar sync and Planner Agent. The two coarse controls in the table remove Planner itself, not templates alone.

The disable-Planner page addresses global admins and applies to basic plans in the Planner app in Teams and on the web, and to all plans in other Planner endpoints. Template files are governed day to day by the SharePoint site's permissions, which they inherit, and by Microsoft 365 group membership.

## Open questions

- Does deleting a `.plat` file from the group's SharePoint site withdraw the template from Planner straight away? Watch the [custom template data page](https://learn.microsoft.com/planner/export-manage-custom-template).
- Will Microsoft add a tenant or per-user setting to turn custom templates off without turning off Planner? Watch Message center and the Planner admin documentation.
- Is publishing or using a template recorded as a distinct event in the unified audit log?
- When will premium plans be supported as template sources?

<!-- rationale
risk: Medium. Publishing a template copies task notes and attachments into a .plat file in the group's SharePoint site, readable by group members, and Microsoft documents no switch for templates alone.
cost: Low. The Planner service description lists templates as included with Microsoft 365, Planner Plan 1, Planner and Project Plan 3 and Microsoft 365 Copilot; the cost is admin time and user communication.
impact: Medium. Plan owners and project leads who reuse plan structures notice it; other users meet it only when someone shares a template with their group.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: Every control the governance checklist asks readers to check has a corresponding controls-table row. | Found: Checklist: 'Check group sites with widened sharing for .plat files, as templates take the site's permissions.' Table: template-switch gap, Planner app availability in Teams, and organization-wide Planner availability; no SharePoint permissions row. | Fix: Remove the After rollout bullet 'Check group sites with widened sharing for .plat files, as templates take the site's permissions.' Keep the other statements about inherited permissions unchanged.
-->
