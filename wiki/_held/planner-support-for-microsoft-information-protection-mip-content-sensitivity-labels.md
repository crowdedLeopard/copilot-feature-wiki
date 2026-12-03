---
title: "Planner: Microsoft Purview sensitivity labels on plan content"
slug: "planner-support-for-microsoft-information-protection-mip-content-sensitivity-labels"
roadmapId: 523819
topic: "modern-work"
products: ["Planner"]
summary: "The roadmap lists sensitivity labels for Planner content (encryption, copy, print and export restrictions, watermarks) as launched. Microsoft Learn does not yet describe it, so test before relying on it."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Teams and Surface Devices","Web"]
targetDate: "November CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "The Planner app is available to people with a Microsoft 365 license; licensing specific to Planner content sensitivity labels is not yet published. The Microsoft Purview service description sets licensing for sensitivity labelling in general and lists no Planner row; Planner's own page says Purview integration depends on a Purview licence such as E5."
audiences: ["compliance","security","m365-admin","service-owner"]
tags: ["planner","sensitivity-labels","information-protection","encryption","watermarking","purview","microsoft-graph"]
sources:
  - title: "Planner: Support for Microsoft Information Protection (MIP) content sensitivity labels"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=523819"
    kind: "roadmap"
  - title: "Security, privacy, and compliance in Microsoft Planner"
    url: "https://learn.microsoft.com/planner/planner-security-privacy-compliance"
    kind: "learn"
  - title: "Use sensitivity labels with Microsoft Loop"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-loop"
    kind: "learn"
  - title: "Use sensitivity labels to protect collaborative workspaces (groups and sites)"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-teams-groups-sites"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Get started with sensitivity labels"
    url: "https://learn.microsoft.com/purview/get-started-with-sensitivity-labels"
    kind: "learn"
  - title: "Get Planner set up for your organization"
    url: "https://learn.microsoft.com/planner/get-planner-set-up-for-your-organization"
    kind: "learn"
  - title: "Microsoft Planner service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description"
    kind: "learn"
  - title: "Which sensitivity labels exist and their encryption and marking settings (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/create-sensitivity-labels"
    kind: "learn"
  - title: "Which sensitivity labels exist and their encryption and marking settings (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-label"
    kind: "learn"
  - title: "Which users and groups receive published sensitivity labels (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-labelpolicy"
    kind: "learn"
  - title: "Sensitivity label assigned to a roster-contained plan (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/plannerroster-assignsensitivitylabel?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["sensitivity-labels","encryption","microsoft-purview-compliance-portal-data-lifecycle-management-apply-a-retention-policy-to","onenote-microsoft-purview-sensitivity-labels-in-onenote","microsoft-forms-enable-sensitivity-labels"]
controls:
  - governs: "Which sensitivity labels exist and their encryption and marking settings"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Information Protection > Sensitivity labels > + Create > Label"
      docs: "https://learn.microsoft.com/purview/create-sensitivity-labels"
    api:
      kind: "powershell"
      call: "Set-Label -Identity <label> -EncryptionEnabled $true"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-label"
    note: "General label control. Watermarks are set with -ApplyWaterMarkingEnabled. Not confirmed to govern Planner. The UI route is for the modern label scheme; in the classic label scheme, select + Create a label on the Sensitivity labels page."
  - governs: "Which users and groups receive published sensitivity labels"
    scope: "group"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Information Protection > Publishing policies > Publish label"
      docs: "https://learn.microsoft.com/purview/create-sensitivity-labels"
    api:
      kind: "powershell"
      call: "Set-LabelPolicy -Identity <policy> -AddLabels <labels>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-labelpolicy"
    note: "General label publishing control; whether Planner reads label policies the same way as Office apps is not documented."
  - governs: "Sensitivity label assigned to a roster-contained plan"
    scope: "other"
    ui: null
    api:
      kind: "graph"
      call: "POST /beta/planner/rosters/{rosterId}/assignSensitivityLabel"
      docs: "https://learn.microsoft.com/graph/api/plannerroster-assignsensitivitylabel?view=graph-rest-beta"
    note: "Beta. The request body sets sensitivityLabelId and assignmentMethod. Delegated work or school access needs Tasks.ReadWrite; application access needs Tasks.ReadWrite.All. Not stated to be this roadmap feature's mechanism."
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
version: 3
verification:
  status: "held"
  date: "2026-12-03"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 73
  confirmed: 71
  unconfirmed: 0
  contradicted: 2
  attempts: 3
  hash: "5e72cd489777e9536dc53b87ffa27bdc"
---

## What's changing

The roadmap item states that Planner supports Microsoft Information Protection (MIP) sensitivity labels on plan content. According to the roadmap, a label can encrypt plan content, restrict copying, printing and exporting plan contents, and add visual markings such as watermarks.

Microsoft Learn does not describe this feature at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description. The Planner security and compliance page lists eDiscovery, audit logs and retention under Microsoft Purview and does not mention sensitivity labels. One Learn page points the other way: the Microsoft Purview page on labels for Microsoft Loop says that the task tools in Planner and Microsoft To Do do not support encryption, and so stop synchronising a Loop component or page encrypted by a sensitivity label. The roadmap and that page disagree; test in your tenant before relying on either.

This is separate from container labels. Microsoft Purview already lists Planner among the apps that support sensitivity labels configured for groups and sites settings, which govern the group a plan sits in rather than the plan's content.

The roadmap record shows the item as **Launched**, General Availability, with a target of November CY2025, for the Worldwide (Standard Multi-Tenant) cloud, on Teams and Surface Devices and the web.

## Why it matters

Plans hold task titles, notes, checklists and attachments that often carry project, customer or HR detail, and Microsoft Learn documents no content labelling for them at the time of writing. If the roadmap description holds, compliance teams can apply the same labels they use for documents and email to a plan, and members will meet copy, print and export restrictions inside Planner.

Microsoft has not stated what happens on arrival: whether published labels appear in Planner automatically, whether mandatory labelling or default labels from your label policies start applying to plans, or which label scope Planner reads. No source says existing plans change. The practical risk is the gap between the roadmap and Learn: an organisation that labels a plan expecting encryption, while another Microsoft page says Planner does not support it, may believe content is protected when it is not.

## Risk assessment

**Data exposure**
- No change from today's exposure is documented: the feature restricts plan content rather than opening it. Which plan elements a label covers (task notes, checklists, attachments, comments) is not documented.
- Encrypted Loop components and pages stop synchronising with Planner, per the Microsoft Purview Loop page, so tasks tracked that way can go stale.

**Security & identity**
- Access to a plan is defined by its container (a group, meeting or channel), per the Planner security page. How a label's encryption permissions interact with container membership is not documented.

**Autonomy & actions**
- No change: the roadmap describes no automated action. Whether auto-labelling or default labels from label policies reach plans is not stated.

**Change & support**
- Plan members may lose the ability to copy, print or export from a labelled plan, which the roadmap names as intended restrictions. Expect help-desk questions once plan owners start labelling.
- Microsoft Graph documents label assignment for roster-contained plans in beta, which Microsoft says is not supported for production apps.

## Cost and licensing

No Planner-specific licence, meter or charge for content labels is published at the time of writing (December 2026).

- **Sensitivity labels in general:** the [Microsoft Purview service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description#microsoft-purview-information-protection-sensitivity-labeling) lists Manual Sensitivity Labeling as included in Microsoft 365 E5/A5/G5/E3/A3/G3/F1/F3/Business Premium and other plans, while the same section says sensitivity labelling, including automatic or policy-based labelling, requires Microsoft 365 E5 or Microsoft 365 Information Protection and Governance. The two statements sit on one page; check with your Microsoft account team which applies to your users.
- **Admins:** [Get started with sensitivity labels](https://learn.microsoft.com/purview/get-started-with-sensitivity-labels) says admins also need a licence to manage sensitivity labels.
- **Planner app:** [Get Planner set up for your organization](https://learn.microsoft.com/planner/get-planner-set-up-for-your-organization) says people with a Microsoft 365 license can use the Planner app; licensing specific to Planner content sensitivity labels is not yet published.
- **Planner:** the [Planner security and compliance page](https://learn.microsoft.com/planner/planner-security-privacy-compliance) says Purview integration depends on an appropriate Purview licence, like E5. It does not mention labels.
- **Indirect cost:** admin time to test which label settings Planner honours and to brief plan owners.

## Scope

- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists. No US Government cloud is listed on the record.
- **Platforms:** Teams and Surface Devices, and the web, per the record.
- **Plan types:** not stated. The Planner security page documents Purview eDiscovery for basic plans in groups only, and stores premium plan data in Dataverse; whether content labels cover basic plans, premium plans or both is not documented.
- **Roles:** the Planner security page says there are no special administrative roles for Planner. Labels and label policies are managed in the Microsoft Purview portal.
- **Prerequisites:** published sensitivity labels. Which label scope (for example **Files & other data assets** or **Groups & sites**) makes a label available in Planner is not documented.

## Governance guidance

### Before rollout
- Confirm in a test plan whether Planner offers your published labels, and record which label settings (encryption, copy and print restrictions, watermark) it actually enforces.
- Identify teams that track Loop components or pages in Planner and check whether those items carry encrypting labels, since encrypted Loop content stops synchronising with Planner.
- Decide which labels, if any, plan owners should use, and whether those labels are in a publishing policy that reaches Planner users.

### At rollout
- Add the chosen labels to the label policy for Planner users in the Microsoft Purview portal under Publishing policies, or with Set-LabelPolicy.
- Brief plan owners on what a protective label does to members' ability to copy, print and export plan content.

### After rollout
- Check labelled pilot plans with members of the container to confirm access still works as intended.
- Watch the Planner security and compliance page and Message center for documentation of this feature and correct internal guidance when it appears.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which sensitivity labels exist and their encryption and marking settings</strong><br><small>Tenant</small><br><small class="controls__note">General label control. Watermarks are set with -ApplyWaterMarkingEnabled. Not confirmed to govern Planner. The UI route is for the modern label scheme; in the classic label scheme, select + Create a label on the Sensitivity labels page.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Sensitivity labels › + Create › Label <a href="https://learn.microsoft.com/purview/create-sensitivity-labels" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-Label -Identity &lt;label&gt; -EncryptionEnabled $true</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-label" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users and groups receive published sensitivity labels</strong><br><small>Group</small><br><small class="controls__note">General label publishing control; whether Planner reads label policies the same way as Office apps is not documented.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Publishing policies › Publish label <a href="https://learn.microsoft.com/purview/create-sensitivity-labels" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-LabelPolicy -Identity &lt;policy&gt; -AddLabels &lt;labels&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-labelpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Sensitivity label assigned to a roster-contained plan</strong><br><small class="controls__note">Beta. The request body sets sensitivityLabelId and assignmentMethod. Delegated work or school access needs Tasks.ReadWrite; application access needs Tasks.ReadWrite.All. Not stated to be this roadmap feature's mechanism.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/planner/rosters/{rosterId}/assignSensitivityLabel</code> <a href="https://learn.microsoft.com/graph/api/plannerroster-assignsensitivitylabel?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft documents no Planner-specific setting for content labels at the time of writing (December 2026). The rows above are the general Microsoft Purview controls for creating and publishing labels; Microsoft has not said which label scope or which label settings Planner reads, so they are not confirmed to govern this feature. Set-Label and Set-LabelPolicy run in Security & Compliance PowerShell and need Purview permissions. The Graph roster call is a beta API, applies to roster-contained plans only, and Microsoft does not say whether it is the mechanism behind this roadmap item.

## Open questions

- Does Planner enforce encryption on labelled plans, given that the Microsoft Purview Loop page says Planner does not support encryption? Watch that page and the Planner security and compliance page.
- Which plan types (basic, premium, group, roster) and which plan elements (notes, checklists, attachments, comments) does a label protect?
- Which label scope must a label have to appear in Planner, and do default or mandatory labels from existing label policies apply to new plans?
- Is there a Planner-level setting to turn content labels on or off separately from label policies? Watch Message center.
- Which licence do Planner users need to apply a label to a plan, and are label changes on plans recorded in the audit log?

<!-- rationale
risk: Low. This is a protection, not new data access; Microsoft has not stated what happens on arrival, and no source says existing plans change until a label is applied.
cost: Low. Microsoft publishes licensing for sensitivity labelling in general but no Planner-specific licence or charge, so the known cost is admin time.
impact: Low. People notice only on plans that carry a label with protection settings; Microsoft has not said who sees the label option in Planner.
-->

<!-- verifier-findings (2026-12-03, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].api; Governance controls table / command: Set-LabelPolicy -Identity <policy> -AddLabels <labels> sets which users and groups receive published sensitivity labels. | Found: The AddLabels parameter specifies the sensitivity labels that you want to add to the policy. | Fix: Keep the call but change controls[1].governs and its rendered table heading to 'Which sensitivity labels are included in a publishing policy'. -AddLabels changes the policy's label list, not its recipient selection; the governance checklist's instruction to add labels to a policy remains correct. | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/set-labelpolicy
- [contradicted, blocker] Open questions: final bullet / absence: Whether Planner plan sensitivity-label changes are recorded in the audit log remains an open question. | Found: Represents an audit record for Planner plan sensitivity label events. This resource captures information about these activities as part of the Microsoft 365 unified audit log. | Fix: Remove 'and are label changes on plans recorded in the audit log?' from the final Open questions bullet, leaving 'Which licence do Planner users need to apply a label to a plan?' Microsoft documents Planner plan sensitivity-label audit records at https://learn.microsoft.com/graph/api/resources/security-plannerplansensitivitylabelauditrecord?view=graph-rest-1.0. | Source: https://learn.microsoft.com/graph/api/resources/security-plannerplansensitivitylabelauditrecord?view=graph-rest-1.0
-->
