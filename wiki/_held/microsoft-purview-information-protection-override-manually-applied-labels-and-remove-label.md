---
title: "Microsoft Purview: auto-labeling policies can replace manually applied labels and remove labels in SharePoint and OneDrive"
slug: "microsoft-purview-information-protection-override-manually-applied-labels-and-remove-label"
roadmapId: 558342
topic: "governance"
products: ["Microsoft Purview"]
summary: "Service-side auto-labeling policies can now replace lower-priority labels that users applied by hand, and strip a chosen label (with its encryption) from SharePoint and OneDrive files. Nothing happens until a compliance admin builds and turns on a policy."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "April CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "The Microsoft Purview service description lists Client and service-side automatic sensitivity labeling as included in Microsoft 365 E5/A5/G5, Microsoft Purview Suite/GOV/FLW, Microsoft Defender + Purview Suite FLW, Microsoft 365 E5 Information Protection and Governance, and Office 365 E5/A5/G5. It has no separate entry for overriding or removing labels."
audiences: ["compliance","security","service-owner"]
tags: ["purview","auto-labeling","sensitivity-labels","information-protection","sharepoint","onedrive","encryption","role-groups"]
sources:
  - title: "Automatically apply a sensitivity label to Microsoft 365 data"
    url: "https://learn.microsoft.com/purview/apply-sensitivity-label-automatically"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "New-AutoSensitivityLabelPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-autosensitivitylabelpolicy"
    kind: "learn"
  - title: "Set-AutoSensitivityLabelPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-autosensitivitylabelpolicy"
    kind: "learn"
  - title: "Get-AutoSensitivityLabelPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/get-autosensitivitylabelpolicy"
    kind: "learn"
  - title: "Permissions in the Microsoft Purview portal"
    url: "https://learn.microsoft.com/purview/purview-permissions"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 558342"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=558342"
    kind: "roadmap"
  - title: "Who can turn on auto-labeling policies (Compliance Administrator and Compliance Data Administrator role groups) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    kind: "learn"
videos: []
related: ["sensitivity-labels","microsoft-purview-information-protection-auto-labeling-per-policy-coverage-report","microsoft-purview-information-protection-auto-labeling-scale-increase-for-sharepoint-and-o","microsoft-purview-data-loss-prevention-additional-diagnostics-for-data-loss-prevention-and","role-groups"]
controls:
  - governs: "Whether an apply-label policy replaces lower-priority manually applied labels on SharePoint and OneDrive files"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Information Protection > Policies > Auto-labeling policies > + Create auto-labeling policy > apply a sensitivity label > Custom > Custom policy > Common rules > Additional label settings > All locations"
      docs: "https://learn.microsoft.com/purview/apply-sensitivity-label-automatically"
    api: null
    note: "Off by default in each policy. Replaces only when the policy label has higher priority. OverwriteLabel in PowerShell works only on Exchange locations. Label, admin unit and location pages come between."
  - governs: "Which label a removal policy strips from SharePoint and OneDrive files"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Information Protection > Policies > Auto-labeling policies > + Create auto-labeling policy > remove a label > Choose a label to auto-remove > + Choose a label > Choose a sensitivity label > label"
      docs: "https://learn.microsoft.com/purview/apply-sensitivity-label-automatically"
    api: null
    note: "Encryption applied by the label is removed with it. In PowerShell the label to remove is set in the rule's AdvancedRule (New-AutoSensitivityLabelRule)."
  - governs: "Whether the policy runs in simulation or replaces and removes labels"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Information Protection > Policies > Auto-labeling policies > policy > Turn on policy"
      docs: "https://learn.microsoft.com/purview/apply-sensitivity-label-automatically"
    api:
      kind: "powershell"
      call: "Set-AutoSensitivityLabelPolicy -Identity \"<policy name>\" -Mode Enable"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-autosensitivitylabelpolicy"
    note: "Requires Compliance Administrator or Compliance Data Administrator. A policy must run at least one simulation first."
  - governs: "Whether a simulated policy turns itself on after a set period without edits"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Information Protection > Policies > Auto-labeling policies > + Create auto-labeling policy > remove a label > Common rules > Decide if you want to test out the policy now or later > Run policy in simulation mode"
      docs: "https://learn.microsoft.com/purview/apply-sensitivity-label-automatically"
    api:
      kind: "powershell"
      call: "Set-AutoSensitivityLabelPolicy -Identity \"<policy name>\" -AutoEnableAfter $null -StartSimulation $true"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-autosensitivitylabelpolicy"
    note: "On this wizard page the admin decides whether to turn the policy on automatically if it is not edited for 7 days. $null clears an existing schedule. The documented call also starts simulation."
  - governs: "Policy progress and portal review of labelling and removal failures"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Information Protection > Policies > Auto-labeling policies > policy > View details > Label removal failures"
      docs: "https://learn.microsoft.com/purview/apply-sensitivity-label-automatically"
    api:
      kind: "powershell"
      call: "Get-AutoSensitivityLabelPolicy -Identity \"<policy name>\" -IncludeProgressFeedback"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/get-autosensitivitylabelpolicy"
    note: "Success tab: Label removed items. PowerShell reports files to be labeled, files labeled in the last 7 days, and total files labeled; review failures in the portal. Roles as listed under Scope."
  - governs: "Who can turn on auto-labeling policies (Compliance Administrator and Compliance Data Administrator role groups)"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and scopes > Role groups > Role groups for Microsoft Purview solutions > role group > Edit > Edit members of the role group > Choose users"
      docs: "https://learn.microsoft.com/purview/purview-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember -Identity \"<role-group>\" -Member \"<user-UPN>\""
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    note: "The Entra roles of the same names map to these role groups. Managing role groups needs the Role Management role or global administrator."
confidence: "high"
created: "2026-11-28"
updated: "2026-11-29"
roadmapModified: "2026-04-14T23:00:25"
changes:
  - date: "2026-11-28"
    note: "New briefing: override of manually applied labels and label removal by auto-labeling policies in SharePoint and OneDrive, with the policy, simulation and role controls."
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 9 of 82 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected: removal policies can (not always) strip encryption; completed the wizard paths; removed the unsupported PowerShell call for choosing the label to remove; added -StartSimulation to the schedule call; narrowed review-page and progress claims; added the administrative-units qualification."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 80 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-11-29"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 80
  confirmed: 78
  unconfirmed: 0
  contradicted: 2
  attempts: 2
  hash: "c295b8fffae40efc287dc86e4367a6c6"
---

## What's changing

Auto-labeling policies in Microsoft Purview (the service-side labelling that runs against files already stored in SharePoint and OneDrive) gain two abilities: replacing a sensitivity label that a user applied by hand, and removing a chosen label so that matching files are left unlabelled. The roadmap item names Word, Excel, PowerPoint and PDF files.

**Override.** By default, automatic labelling does not replace a manually applied label. A policy that applies a label has an option on its **Additional label settings** page: **All locations** covers emails and files in SharePoint and OneDrive, and replaces an existing label when the policy's label has a higher priority. Microsoft's comparison table shows a manually applied label of *higher* priority as never replaced.

**Removal.** When creating a policy an administrator chooses whether to apply a label or remove one. A removal policy targets SharePoint and OneDrive, removes the selected label even where it was applied manually, and leaves the file unlabelled. If that label applies encryption, the encryption is removed with it. Like every auto-labeling policy, it must run at least one simulation before it can act.

The roadmap record shows the item as Launched, General Availability, with a target of April CY2026, for the Worldwide (Standard Multi-Tenant) cloud on the Web platform.

## Why it matters

This gives compliance teams a way to reclassify files at rest that users labelled wrongly or that a retired label scheme left behind, without asking each owner to relabel. The same capability can unprotect content at scale: a removal policy aimed at an encrypting label can remove label-applied encryption from matching files in its locations, and Microsoft states that the policy's creator does not need the Export or Full Control usage rights that a person removing that label by hand would need.

If nobody acts, nothing changes: override is off in each policy unless selected, and removal happens through a removal policy that an administrator creates and turns on after simulation. The decision is who may build and turn on such policies, and how their simulation results are reviewed before they run.

## Risk assessment

**Data exposure**
- A removal policy that targets a label with encryption removes the encryption as well, and its creator needs no Export or Full Control rights. Control: who holds the Compliance Administrator and Compliance Data Administrator role groups, which are required to turn a policy on.
- Simulation evaluates one policy at a time. An active apply-label policy that matches the same files wins over a removal policy, and a replace policy loses to another active apply policy that lacks the override option, so the simulation can show changes that never happen.

**Security & identity**
- When the replacing label applies encryption, Microsoft states that the Rights Management issuer and owner is the account that last modified the file, not the administrator who wrote the policy.

**Autonomy & actions**
- Policies run continuously until deleted, so new and modified files are relabelled or unlabelled as they match. The wizard offers to turn a simulated policy on automatically if it is not edited for 7 days; a removal policy left on that schedule starts stripping labels without a further decision.

**Change & support**
- Users will find labels they chose replaced or gone. Auto-labeling does not change the modified, modified by or date values, so file metadata will not show what changed the label. Expect help-desk questions; the newer policy review pages show recent labelling and removal activity, and most data reflects the last 30 days.
- After a cross-tenant migration, the source tenant's label is often not recognised in the target tenant, so a removal policy there cannot find it until the label is republished.

## Cost and licensing

**Licence.** The Microsoft Purview service description lists **Client and service-side automatic sensitivity labeling** as included in Microsoft 365 E5/A5/G5, Microsoft Purview Suite/GOV/FLW, Microsoft Defender + Purview Suite FLW, Microsoft 365 E5 Information Protection and Governance, and Office 365 E5/A5/G5. Enterprise Mobility + Security E5/A5/G5 is listed for client-side automatic labelling only. The service description has no separate entry for overriding or removing labels.

**Who needs it.** The auto-labeling page says administrators configuring these features need the applicable licences, and that in shared locations such as SharePoint sites, users with owner or member roles need the required licences when the feature is used there; visitors and view-only users do not. It also states that for E3 or Business Premium, manual labelling entitlement does not include automatic labelling.

**Meter.** Microsoft documents no meter or pay-as-you-go charge for auto-labeling policies on the auto-labeling page or in the service description at the time of writing (November 2026).

**Indirect costs.** Admin time to run and review simulations, monitor removal failures and answer users whose labels change.

## Scope

- **Locations:** removal policies cover SharePoint and OneDrive; the override option (**All locations**) covers emails and files in SharePoint and OneDrive. Supported files are Word (.docx), PowerPoint (.pptx), Excel (.xlsx) and PDF.
- **Prerequisites:** sensitivity labels enabled for Office files in SharePoint and OneDrive; PDF labelling enabled for the tenant (the **Protect PDFs with Auto-labeling** banner or PowerShell), otherwise PDFs are skipped; auditing turned on, which simulation requires.
- **Roles:** turning a policy on requires Compliance Administrator or Compliance Data Administrator. The review pages need one of Compliance Administrator, Compliance Data Administrator, Information Protection Admin or Information Protection Analyst.
- **Not supported:** files open or checked out when the policy runs, password-protected files and files with non-Microsoft encryption.
- **Regions:** auto-labeling is not available in every region; where unsupported, the **Auto-labeling** page is not shown.
- **Clouds and platforms:** the roadmap record lists Worldwide (Standard Multi-Tenant) and Web.

## Governance guidance

### Before rollout
- Decide which labels, if any, may be removed by policy, starting with whether any label that applies encryption may be removed.
- Check membership of the Compliance Administrator and Compliance Data Administrator role groups in the Microsoft Purview portal, since either can turn on a removal policy.
- List active auto-labeling policies whose conditions overlap the files a new removal or override policy will target, because they decide the result.

### At rollout
- Run each removal or override policy in simulation and review the matched files before turning it on.
- Clear the automatic turn-on after 7 days for removal policies, so a person decides when they start.
- Scope the first policy to a small set of SharePoint sites or OneDrive users rather than **All**. For SharePoint policies assigned administrative units, use **All**; the sites are restricted by the selected administrative units.
- Tell owners of affected sites that labels they applied may change, and where to raise disputes.

### After rollout
- Review the **Label removed items** and **Label removal failures** tabs on each removal policy's review page.
- Check failure codes such as **CannotOverrideCurrentLabel** before assuming a precedence problem.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether an apply-label policy replaces lower-priority manually applied labels on SharePoint and OneDrive files</strong><br><small class="controls__note">Off by default in each policy. Replaces only when the policy label has higher priority. OverwriteLabel in PowerShell works only on Exchange locations. Label, admin unit and location pages come between.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Policies › Auto-labeling policies › + Create auto-labeling policy › apply a sensitivity label › Custom › Custom policy › Common rules › Additional label settings › All locations <a href="https://learn.microsoft.com/purview/apply-sensitivity-label-automatically" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which label a removal policy strips from SharePoint and OneDrive files</strong><br><small class="controls__note">Encryption applied by the label is removed with it. In PowerShell the label to remove is set in the rule's AdvancedRule (New-AutoSensitivityLabelRule).</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Policies › Auto-labeling policies › + Create auto-labeling policy › remove a label › Choose a label to auto-remove › + Choose a label › Choose a sensitivity label › label <a href="https://learn.microsoft.com/purview/apply-sensitivity-label-automatically" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the policy runs in simulation or replaces and removes labels</strong><br><small class="controls__note">Requires Compliance Administrator or Compliance Data Administrator. A policy must run at least one simulation first.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Policies › Auto-labeling policies › policy › Turn on policy <a href="https://learn.microsoft.com/purview/apply-sensitivity-label-automatically" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-AutoSensitivityLabelPolicy -Identity &quot;&lt;policy name&gt;&quot; -Mode Enable</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-autosensitivitylabelpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a simulated policy turns itself on after a set period without edits</strong><br><small class="controls__note">On this wizard page the admin decides whether to turn the policy on automatically if it is not edited for 7 days. $null clears an existing schedule. The documented call also starts simulation.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Policies › Auto-labeling policies › + Create auto-labeling policy › remove a label › Common rules › Decide if you want to test out the policy now or later › Run policy in simulation mode <a href="https://learn.microsoft.com/purview/apply-sensitivity-label-automatically" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-AutoSensitivityLabelPolicy -Identity &quot;&lt;policy name&gt;&quot; -AutoEnableAfter $null -StartSimulation $true</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-autosensitivitylabelpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Policy progress and portal review of labelling and removal failures</strong><br><small class="controls__note">Success tab: Label removed items. PowerShell reports files to be labeled, files labeled in the last 7 days, and total files labeled; review failures in the portal. Roles as listed under Scope.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Policies › Auto-labeling policies › policy › View details › Label removal failures <a href="https://learn.microsoft.com/purview/apply-sensitivity-label-automatically" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Get-AutoSensitivityLabelPolicy -Identity &quot;&lt;policy name&gt;&quot; -IncludeProgressFeedback</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/get-autosensitivitylabelpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who can turn on auto-labeling policies (Compliance Administrator and Compliance Data Administrator role groups)</strong><br><small>Tenant</small><br><small class="controls__note">The Entra roles of the same names map to these role groups. Managing role groups needs the Role Management role or global administrator.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and scopes › Role groups › Role groups for Microsoft Purview solutions › role group › Edit › Edit members of the role group › Choose users <a href="https://learn.microsoft.com/purview/purview-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &quot;&lt;role-group&gt;&quot; -Member &quot;&lt;user-UPN&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The override option has no PowerShell equivalent that Microsoft documents for files at the time of writing (November 2026): the **OverwriteLabel** parameter of New-AutoSensitivityLabelPolicy and Set-AutoSensitivityLabelPolicy works only on Exchange locations, and the references list an **ApplySensitivityLabelOverwriteWorkloads** parameter with no description or valid values.

For a removal policy created in PowerShell, **ApplySensitivityLabel** must be the empty GUID; the label to remove is set in the AdvancedRule of the rule created with New-AutoSensitivityLabelRule. Specifying the label's own GUID in ApplySensitivityLabel causes policy deployment errors.

The Microsoft Entra roles Compliance Administrator and Compliance Data Administrator map to the Purview role groups of the same names. Microsoft notes that an Entra role assignment overrides a scoped Purview assignment, giving unscoped access. Global admins do not have the Data Classification Content Viewer role by default, which is needed to view file contents in simulation results.

## Open questions

- Does the tenant ceiling of 500,000 automatically labelled SharePoint and OneDrive files a day also count files from which a removal policy strips a label? Watch the auto-labeling page.
- Is **ApplySensitivityLabelOverwriteWorkloads** the PowerShell setting behind **All locations**, and which values does it take? Watch the New-AutoSensitivityLabelPolicy reference.
- Will override and removal reach the GCC, GCC High and DoD clouds? The roadmap record lists only Worldwide; watch the roadmap and Message center.

<!-- rationale
risk: Medium. Nothing changes until an admin turns a policy on, but a removal policy can strip the label's encryption from matching files, and the person who creates it needs no Export or Full Control rights over that content.
cost: Low. Service-side auto-labeling is included in Microsoft 365 E5-tier and Office 365 E5 plans; the new cost is admin time to simulate, review and monitor policies. E3 and Business Premium do not include automatic labeling.
impact: Low. Only compliance admins see a change until a policy is turned on; after that, owners of matching files in the policy's sites and OneDrive accounts find their labels replaced or removed.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].api; Governance controls table / absence: Automation for choosing the label that a removal policy strips is not yet documented. | Found: The AdvancedRule configuration of the associated New-AutoSensitivityLabelRule identifies the specific existing label to remove. | Fix: Remove controls[1] and its rendered table row rather than claiming that the automation control is unpublished. Retain the existing Governance controls explanation that the associated New-AutoSensitivityLabelRule's AdvancedRule identifies the label to remove, citing https://learn.microsoft.com/powershell/module/exchangepowershell/new-autosensitivitylabelpolicy. The rule reference exposes AdvancedRule as a string but leaves its configuration syntax undescribed, so do not invent a complete label-selection call. | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/new-autosensitivitylabelpolicy
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The printed apply-label wizard path reaches Additional label settings > All locations. | Found: Choose info you want this label applied to ... Custom > Custom policy ... Choose a label to auto-apply ... Assign admin units ... Choose locations where you want to apply the label ... Set up common or advanced rules ... Additional label settings ... All locations | Fix: Expand controls[0].ui.path to 'Solutions > Information Protection > Policies > Auto-labeling policies > + Create auto-labeling policy > apply a sensitivity label > Choose info you want this label applied to > Custom > Custom policy > Choose a label to auto-apply > + Choose a label > Choose a sensitivity label > label > Assign admin units > Choose locations where you want to apply the label > Set up common or advanced rules > Common rules > Additional label settings > All locations', as documented at https://learn.microsoft.com/purview/apply-sensitivity-label-automatically. The current printed steps are correct but omit intervening headings and label/location selections. | Source: https://learn.microsoft.com/purview/apply-sensitivity-label-automatically
- [supported, minor] controls[3].ui; Governance controls table / admin-path: The printed removal wizard path reaches the simulation page where automatic turn-on is chosen. | Found: Choose a label to auto-remove ... Assign admin units ... Choose locations where you want to remove the label ... Set up common or advanced rules ... Common rules ... Decide if you want to test out the policy now or later ... Run policy in simulation mode | Fix: Expand controls[3].ui.path to 'Solutions > Information Protection > Policies > Auto-labeling policies > + Create auto-labeling policy > remove a label > Choose a label to auto-remove > + Choose a label > Choose a sensitivity label > label > Assign admin units > Choose locations where you want to remove the label > Set up common or advanced rules > Common rules > Decide if you want to test out the policy now or later > Run policy in simulation mode', as documented at https://learn.microsoft.com/purview/apply-sensitivity-label-automatically. Retain the note explaining that automatic activation is decided on this page. | Source: https://learn.microsoft.com/purview/apply-sensitivity-label-automatically
- [contradicted, minor] Governance guidance: At rollout; controls / consistency: The checklist tells readers to configure policy locations, but the controls table has no row for location scoping. | Found: Scope the first policy to a small set of SharePoint sites or OneDrive users rather than All. ... The table covers override, label selection, activation, automatic activation, progress and role membership, not location selection. | Fix: Remove the At rollout bullet beginning 'Scope the first policy to a small set of SharePoint sites or OneDrive users rather than All', since it prescribes a setting that has no controls-table row. Do not add a new control row in this correction.
-->
