---
title: "Planner: Microsoft Purview sensitivity labels on plan content"
slug: "planner-support-for-microsoft-information-protection-mip-content-sensitivity-labels"
roadmapId: 523819
topic: "modern-work"
products: ["Planner"]
summary: "The roadmap lists sensitivity label support for Planner content (encryption, copy, print and export restrictions, watermarks) as launched. Microsoft Learn has no Planner page for it, so check label policies before users meet it."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Teams and Surface Devices","Web"]
targetDate: "November CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "unknown"
  notes: "No Microsoft page states the licence for labels in Planner. The Purview service description lists manual sensitivity labeling as included in Microsoft 365 E3/E5 and other plans, yet also says sensitivity labeling requires Microsoft 365 E5 or Information Protection and Governance."
audiences: ["compliance","m365-admin","service-owner"]
tags: ["planner","sensitivity-labels","encryption","watermarking","information-protection","purview","microsoft-graph"]
sources:
  - title: "Microsoft 365 Roadmap 523819"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=523819"
    kind: "roadmap"
  - title: "plannerRoster: assignSensitivityLabel"
    url: "https://learn.microsoft.com/graph/api/plannerroster-assignsensitivitylabel"
    kind: "learn"
  - title: "plannerRoster resource type"
    url: "https://learn.microsoft.com/graph/api/resources/plannerroster"
    kind: "learn"
  - title: "Disable the creation of Roster containers in your organization's Planner tenant"
    url: "https://learn.microsoft.com/planner/disable-roster-containers"
    kind: "learn"
  - title: "Use sensitivity labels with Microsoft Loop"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-loop"
    kind: "learn"
  - title: "Use sensitivity labels to protect collaborative workspaces (groups and sites)"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-teams-groups-sites"
    kind: "learn"
  - title: "Create and configure sensitivity labels and their policies"
    url: "https://learn.microsoft.com/purview/create-sensitivity-labels"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Which sensitivity labels users are offered, and whether a label is required (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-labelpolicy"
    kind: "learn"
videos: []
related: ["sensitivity-labels","encryption","onenote-microsoft-purview-sensitivity-labels-in-onenote","microsoft-forms-enable-sensitivity-labels"]
controls:
  - governs: "Which sensitivity labels users are offered, and whether a label is required"
    scope: "user"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Information Protection > Publishing policies > Publish label > Choose sensitivity labels to publish"
      docs: "https://learn.microsoft.com/purview/create-sensitivity-labels"
    api:
      kind: "powershell"
      call: "Set-LabelPolicy -Identity <PolicyIdParameter> -AddLabels <MultiValuedProperty>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-labelpolicy"
    note: "General Purview control. The Graph beta roster reference shows a label out of scope for the user fails, and mandatory labeling stops roster creation without a label."
  - governs: "Which sensitivity label a roster plan carries"
    scope: "other"
    ui: null
    api:
      kind: "graph"
      call: "POST /beta/planner/rosters/{rosterId}/assignSensitivityLabel"
      docs: "https://learn.microsoft.com/graph/api/plannerroster-assignsensitivitylabel"
    note: "Beta. The request body sets sensitivityLabelId and assignmentMethod. Needs Tasks.ReadWrite (delegated) or Tasks.ReadWrite.All (application)."
  - governs: "Tenant-wide switch for content sensitivity labels in Planner"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such switch in the Planner admin settings or Set-PlannerConfiguration at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2026-02-03T00:15:51"
changes:
  - date: "2026-12-03"
    note: "New briefing: roadmap lists Planner content sensitivity labels as launched; Learn does not yet document them and one Purview page says Planner does not support encryption."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 56 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-03"
    note: "Corrected the Graph roster label permissions (delegated Tasks.ReadWrite, application Tasks.ReadWrite.All), removed an unsupported 'without warning', and set licensing to included with the Planner app's Microsoft 365 licence."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 61 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-03"
    note: "Qualified the label-creation path in the controls table: it is the modern label scheme route; in the classic scheme, admins select + Create a label on the Sensitivity labels page."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 73 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-03"
    note: "Corrected the publishing-policy row to say Set-LabelPolicy -AddLabels sets which labels a policy includes, and removed the open question on auditing, since Microsoft documents audit records for Planner plan sensitivity label events."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 69 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-03"
    note: "First briefing: sensitivity labels in Planner, with the Graph beta roster label call and the Loop page's conflicting statement on encryption."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 57 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 5
verification:
  status: "held"
  date: "2026-12-03"
  version: 5
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 57
  confirmed: 53
  unconfirmed: 1
  contradicted: 3
  attempts: 5
  hash: "9cf5b0fbe8d89d696aeb1a8c5e2e52bc"
---

## What's changing

Microsoft plans to let Microsoft Purview sensitivity labels (formerly Microsoft Information Protection, or MIP, labels) be applied to content in Planner. The roadmap item states that label support will enable encryption, restrict unauthorised actions such as copying, printing or exporting plan contents, and add visual markings such as watermarks.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. Microsoft has not stated whether labels appear in Planner on arrival or only after an administrator acts, which label scope Planner uses, or whether labels apply to whole plans, tasks or both.

Two Microsoft pages bear on it. The Microsoft Graph beta reference documents an operation that assigns a sensitivity label to a **plannerRoster**, the container for a roster plan (a plan shared with a simple member list rather than a Microsoft Entra group); it says that when mandatory labeling is enabled for a user and no label is specified, the user can't create the roster. Separately, the Microsoft Loop labels page states that the task management tools in Microsoft Planner and Microsoft To Do don't support encryption and stop synchronising a Loop component or page that a label encrypts. That statement and the roadmap's promise of encryption disagree, and Microsoft has not reconciled them at the time of writing (December 2026).

The roadmap record lists the item as Launched, General Availability, with a target of November CY2025, for the Worldwide (Standard Multi-Tenant) cloud on Web and Teams and Surface Devices.

## Why it matters

Planner plans often hold project names, customer details and attachments that sit outside the label coverage administrators already have for files and email. Content labels in Planner would let the same Purview labels that protect documents restrict copying, printing and export of plan content. The catch is that a label's encryption and marking settings were designed for files and mail; how each setting behaves on a plan is not documented, so a label that suits a Word file may block or confuse plan members.

Microsoft has not stated what happens on arrival, and no source says existing plans are relabelled. The one documented behaviour that touches users is in the Graph beta reference: where labelling is mandatory for a user, that user can't create a roster without a label. Tenants with mandatory labeling should expect that requirement to reach roster plans.

## Risk assessment

**Data exposure**
- Labels restrict rather than widen access, so the feature opens no new route to data. Unlabelled plans remain as exposed as they are today.
- The Loop labels page says Planner and To Do stop synchronising Loop components or pages that a label encrypts, so tasks held in encrypted Loop content can drift out of Planner.

**Security & identity**
- The Graph beta assignment call works with delegated Tasks.ReadWrite or application Tasks.ReadWrite.All permissions, so an app already granted Tasks.ReadWrite.All can set labels on roster plans. Review which apps hold that permission.
- A label applied with the privileged assignment method cannot be overwritten by an app using the standard method, according to the same reference.

**Autonomy & actions**
- No change: the roadmap describes protections applied to content, not actions the feature takes on its own.

**Change & support**
- Where a label policy makes labelling mandatory, users can't create roster plans without picking a label, per the Graph reference. Expect help-desk questions.
- Labels with sublabels cannot be applied to a roster through Graph; the reference says only labels without sublabels can be applied.

## Cost and licensing

**Licence.** Not yet published for Planner. The [Microsoft Purview service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description) lists manual sensitivity labeling as included in Microsoft 365 E5/A5/G5/E3/A3/G3/F1/F3/Business Premium and other plans, but the same section also says sensitivity labeling, including automatic or policy-based labeling, requires a Microsoft 365 E5 licence or Microsoft 365 Information Protection and Governance. It lists configuring dynamic watermarking for sensitivity labels as included in Microsoft 365 E5 and Office 365 E5 plans. None of these entries names Planner.

**Meter.** No meter is documented for this feature at the time of writing.

**Indirect cost.** Admin time to decide which labels suit plan content and to test encryption and watermark settings on plans before publishing them more widely.

## Scope

- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** Web, and Teams and Surface Devices, per the record.
- **Plans in scope:** not stated. The only documented API covers roster plans; Microsoft has not said whether group-based basic plans or premium plans take content labels.
- **Roles:** labels and label policies are configured in the Microsoft Purview portal; a Planner-side role, if any, is not documented.
- **Already supported:** Planner is listed among apps that support sensitivity labels configured for sites and group settings (container labels), which is a different capability from content labels.

## Governance guidance

### Before rollout
- Check which label policies publish labels to Planner users and whether any require a label (Microsoft Purview portal > Solutions > Information Protection > Publishing policies).
- Test each encrypting or watermarking label on a roster plan with a pilot group before wider use.
- Identify plans that sync tasks from Loop components, since Planner stops synchronising Loop content that a label encrypts.

### At rollout
- Tell plan owners which labels to use for plans and what copy, print and export restrictions mean for members.
- Review which apps hold the Tasks.ReadWrite.All application permission, as they can assign labels to roster plans through Graph beta.

### After rollout
- Watch for users who cannot create roster plans where mandatory labeling applies.
- Re-check the Planner and Purview documentation for a Planner label page, a tenant switch and licensing.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which sensitivity labels users are offered, and whether a label is required</strong><br><small>User</small><br><small class="controls__note">General Purview control. The Graph beta roster reference shows a label out of scope for the user fails, and mandatory labeling stops roster creation without a label.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Publishing policies › Publish label › Choose sensitivity labels to publish <a href="https://learn.microsoft.com/purview/create-sensitivity-labels" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-LabelPolicy -Identity &lt;PolicyIdParameter&gt; -AddLabels &lt;MultiValuedProperty&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-labelpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which sensitivity label a roster plan carries</strong><br><small class="controls__note">Beta. The request body sets sensitivityLabelId and assignmentMethod. Needs Tasks.ReadWrite (delegated) or Tasks.ReadWrite.All (application).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/planner/rosters/{rosterId}/assignSensitivityLabel</code> <a href="https://learn.microsoft.com/graph/api/plannerroster-assignsensitivitylabel" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for content sensitivity labels in Planner</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such switch in the Planner admin settings or Set-PlannerConfiguration at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The label publishing policy is a general Purview control: its page says it makes the selected labels available in apps and to services, and the Graph beta reference shows roster plans respect it (a label not in scope for the user fails, and mandatory labeling stops roster creation without a label). Microsoft Learn documents no Planner-specific switch for content labels at the time of writing (December 2026); the Set-PlannerConfiguration settings documented for Planner cover other features.

## Open questions

- Do content labels apply to group-based basic plans and premium plans, or only to roster plans? Watch the Planner admin documentation on Microsoft Learn.
- How does the roadmap's promised encryption square with the Loop page's statement that Planner doesn't support encryption?
- Which label scope must a label have to appear in Planner, and do default labels in a label policy apply to new plans?
- Which licence covers labelling Planner content, given the Purview service description has no Planner entry?
- Is there a tenant-level switch to turn content labels in Planner off, and are label changes on plans recorded in the audit log?

<!-- rationale
risk: Low. The feature adds protection rather than access, and Microsoft has not stated a default, so the exposure left if nobody acts is today's unlabelled Planner content.
cost: Low. The only cost the sources show is admin time on label design and policy scope; licensing for labels in Planner is not yet published.
impact: Medium. Plan owners and members who are offered labels, and anyone whose label policy requires a label, notice; Microsoft has not stated whether labels appear in Planner without admin action.
-->

<!-- verifier-findings (2026-12-03, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Why it matters: first sentence / applicability: Planner project names, customer details and attachments sit outside administrators' existing label coverage for files and email. | Found: Searched: "Planner" "attachments" "sensitivity labels". Read Planner security/privacy/compliance, Purview groups/sites and Office label excerpts. Planner says attachments are stored in SharePoint; no source establishes their blanket exclusion from existing file-label coverage. | Fix: Remove the first sentence of Why it matters. The sources do not establish that Planner attachments are outside existing file-label coverage.
- [contradicted, blocker] controls[0].api; controls[0].governs; rendered controls table / command: Set-LabelPolicy -Identity <PolicyIdParameter> -AddLabels <MultiValuedProperty> sets the row's control over labels offered and whether a label is required. | Found: The AddLabels parameter specifies the sensitivity labels that you want to add to the policy. | Fix: Keep the call but change controls[0].governs, including the rendered table heading, to 'Which sensitivity labels a publishing policy includes'. AddLabels changes policy membership, not the mandatory-labelling requirement. Keep the separately sourced explanation of mandatory roster labelling. | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/set-labelpolicy
- [contradicted, blocker] Open questions: final bullet / absence: Whether label changes on plans are recorded in the audit log remains unpublished. | Found: Updated a roster's sensitivity label | RosterSensitivityLabelUpdated | A user or an app updates a roster's sensitivity label. | Fix: Remove 'and are label changes on plans recorded in the audit log?' from the final Open questions bullet, leaving 'Is there a tenant-level switch to turn content labels in Planner off?' Microsoft documents RosterSensitivityLabelUpdated at https://learn.microsoft.com/purview/audit-log-activities#planner-activities. | Source: https://learn.microsoft.com/purview/audit-log-activities#planner-activities
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model; licensing.notes; Cost and licensing; rationale: cost / licensing: Planner-content-label-specific licensing is unpublished, so the licensing model is unknown. | Found: Planner: People with a Microsoft 365 license can use the Planner app. | Fix: Set licensing.model to included under the standard's product-level licensing rule. State: 'People with a Microsoft 365 license can use the Planner app. Planner-content-label-specific entitlement is not yet published.' Cite https://learn.microsoft.com/planner/get-planner-set-up-for-your-organization. Retain the existing Purview licensing qualifications; do not claim that a Microsoft 365 licence alone covers every protection setting. | Source: https://learn.microsoft.com/planner/get-planner-set-up-for-your-organization
- [contradicted, minor] Governance guidance: At rollout; Governance controls / consistency: The checklist asks readers to review app permission grants without a corresponding control row. | Found: Review which apps hold the Tasks.ReadWrite.All application permission ... Controls rows: label publishing policy; roster label assignment; tenant-wide content-label switch. | Fix: Remove the checklist bullet 'Review which apps hold the Tasks.ReadWrite.All application permission, as they can assign labels to roster plans through Graph beta.' It names a permission-grant review control that has no table row; do not add a new row during this correction.
-->
