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
  - title: "Permissions in the Microsoft Purview portal"
    url: "https://learn.microsoft.com/purview/purview-permissions"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 558342"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=558342"
    kind: "roadmap"
  - title: "Labelling and label removal progress and failures for the policy (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/get-autosensitivitylabelpolicy"
    kind: "learn"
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
      path: "Solutions > Information Protection > Policies > Auto-labeling policies > + Create auto-labeling policy > apply a sensitivity label > Additional label settings > All locations"
      docs: "https://learn.microsoft.com/purview/apply-sensitivity-label-automatically"
    api: null
    note: "Off by default in each policy. Replaces only when the policy's label has higher priority. OverwriteLabel in PowerShell works only on Exchange locations."
  - governs: "Which label a removal policy strips from SharePoint and OneDrive files"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Information Protection > Policies > Auto-labeling policies > + Create auto-labeling policy > remove a label > Choose a label to auto-remove"
      docs: "https://learn.microsoft.com/purview/apply-sensitivity-label-automatically"
    api:
      kind: "powershell"
      call: "New-AutoSensitivityLabelPolicy -Name \"<policy name>\" -RemoveLabel -ApplySensitivityLabel \"00000000-0000-0000-0000-000000000000\""
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-autosensitivitylabelpolicy"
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
      path: "Solutions > Information Protection > Policies > Auto-labeling policies > + Create auto-labeling policy > Decide if you want to test out the policy now or later > Run policy in simulation mode"
      docs: "https://learn.microsoft.com/purview/apply-sensitivity-label-automatically"
    api:
      kind: "powershell"
      call: "Set-AutoSensitivityLabelPolicy -Identity \"<policy name>\" -AutoEnableAfter $null"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-autosensitivitylabelpolicy"
    note: "On this wizard page the admin decides whether to turn the policy on automatically if it is not edited for 7 days. $null clears an existing schedule."
  - governs: "Labelling and label removal progress and failures for the policy"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Information Protection > Policies > Auto-labeling policies > policy > View details"
      docs: "https://learn.microsoft.com/purview/apply-sensitivity-label-automatically"
    api:
      kind: "powershell"
      call: "Get-AutoSensitivityLabelPolicy -Identity \"<policy name>\" -IncludeProgressFeedback"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/get-autosensitivitylabelpolicy"
    note: "Removal policies show Label removed items and Label removal failures tabs. Needs Compliance Administrator, Compliance Data Administrator, Information Protection Admin or Analyst."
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
updated: "2026-11-28"
roadmapModified: "2026-04-14T23:00:25"
changes:
  - date: "2026-11-28"
    note: "New briefing: override of manually applied labels and label removal by auto-labeling policies in SharePoint and OneDrive, with the policy, simulation and role controls."
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 9 of 82 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-28"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 82
  confirmed: 71
  unconfirmed: 2
  contradicted: 9
  attempts: 1
  hash: "817e2b908c6f097cb4294fb53203b669"
---

## What's changing

Auto-labeling policies in Microsoft Purview (the service-side labelling that runs against files already stored in SharePoint and OneDrive) gain two abilities: replacing a sensitivity label that a user applied by hand, and removing a chosen label so that matching files are left unlabelled. The roadmap item names Word, Excel, PowerPoint and PDF files.

**Override.** By default, automatic labelling does not replace a manually applied label. A policy that applies a label has an option on its **Additional label settings** page: **All locations** covers emails and files in SharePoint and OneDrive, and replaces an existing label when the policy's label has a higher priority. Microsoft's comparison table shows a manually applied label of *higher* priority as never replaced.

**Removal.** When creating a policy an administrator chooses whether to apply a label or remove one. A removal policy targets SharePoint and OneDrive, removes the selected label even where it was applied manually, and leaves the file unlabelled. If that label applies encryption, the encryption is removed with it. Like every auto-labeling policy, it must run at least one simulation before it can act.

The roadmap record shows the item as Launched, General Availability, with a target of April CY2026, for the Worldwide (Standard Multi-Tenant) cloud on the Web platform.

## Why it matters

This gives compliance teams a way to reclassify files at rest that users labelled wrongly or that a retired label scheme left behind, without asking each owner to relabel. The same capability can unprotect content at scale: a removal policy aimed at an encrypting label decrypts every matching file in its locations, and Microsoft states that the policy's creator does not need the Export or Full Control usage rights that a person removing that label by hand would need.

If nobody acts, nothing changes: override is off in each policy unless selected, and removal happens through a removal policy that an administrator creates and turns on after simulation. The decision is who may build and turn on such policies, and how their simulation results are reviewed before they run.

## Risk assessment

**Data exposure**
- A removal policy that targets a label with encryption removes the encryption as well, and its creator needs no Export or Full Control rights. Files then rely on SharePoint and OneDrive permissions alone. Control: who holds the Compliance Administrator and Compliance Data Administrator role groups, which are required to turn a policy on.
- Simulation evaluates one policy at a time. An active apply-label policy that matches the same files wins over a removal policy, and a replace policy loses to another active apply policy that lacks the override option, so the simulation can show changes that never happen.

**Security & identity**
- When the replacing label applies encryption, Microsoft states that the Rights Management issuer and owner is the account that last modified the file, not the administrator who wrote the policy.

**Autonomy & actions**
- Policies run continuously until deleted, so new and modified files are relabelled or unlabelled as they match. The wizard offers to turn a simulated policy on automatically if it is not edited for 7 days; a removal policy left on that schedule starts stripping labels without a further decision.

**Change & support**
- Users will find labels they chose replaced or gone. Auto-labeling does not change the modified, modified by or date values, so file metadata will not show what changed the label. Expect help-desk questions; the policy's review pages list each affected file.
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
- Confirm PDF labelling is enabled for the tenant if PDFs are in scope, so they are not silently skipped.
- List active auto-labeling policies whose conditions overlap the files a new removal or override policy will target, because they decide the result.

### At rollout
- Run each removal or override policy in simulation and review the matched files before turning it on.
- Clear the automatic turn-on after 7 days for removal policies, so a person decides when they start.
- Scope the first policy to a small set of SharePoint sites or OneDrive users rather than **All**.
- Tell owners of affected sites that labels they applied may change, and where to raise disputes.

### After rollout
- Review the **Label removed items** and **Label removal failures** tabs on each removal policy's review page.
- Check failure codes such as **CannotOverrideCurrentLabel** before assuming a precedence problem.
- Delete removal policies once their clean-up is done, as policies keep running on new and modified files until deleted.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether an apply-label policy replaces lower-priority manually applied labels on SharePoint and OneDrive files</strong><br><small class="controls__note">Off by default in each policy. Replaces only when the policy's label has higher priority. OverwriteLabel in PowerShell works only on Exchange locations.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Policies › Auto-labeling policies › + Create auto-labeling policy › apply a sensitivity label › Additional label settings › All locations <a href="https://learn.microsoft.com/purview/apply-sensitivity-label-automatically" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which label a removal policy strips from SharePoint and OneDrive files</strong><br><small class="controls__note">Encryption applied by the label is removed with it. In PowerShell the label to remove is set in the rule's AdvancedRule (New-AutoSensitivityLabelRule).</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Policies › Auto-labeling policies › + Create auto-labeling policy › remove a label › Choose a label to auto-remove <a href="https://learn.microsoft.com/purview/apply-sensitivity-label-automatically" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-AutoSensitivityLabelPolicy -Name &quot;&lt;policy name&gt;&quot; -RemoveLabel -ApplySensitivityLabel &quot;00000000-0000-0000-0000-000000000000&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-autosensitivitylabelpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the policy runs in simulation or replaces and removes labels</strong><br><small class="controls__note">Requires Compliance Administrator or Compliance Data Administrator. A policy must run at least one simulation first.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Policies › Auto-labeling policies › policy › Turn on policy <a href="https://learn.microsoft.com/purview/apply-sensitivity-label-automatically" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-AutoSensitivityLabelPolicy -Identity &quot;&lt;policy name&gt;&quot; -Mode Enable</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-autosensitivitylabelpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a simulated policy turns itself on after a set period without edits</strong><br><small class="controls__note">On this wizard page the admin decides whether to turn the policy on automatically if it is not edited for 7 days. $null clears an existing schedule.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Policies › Auto-labeling policies › + Create auto-labeling policy › Decide if you want to test out the policy now or later › Run policy in simulation mode <a href="https://learn.microsoft.com/purview/apply-sensitivity-label-automatically" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-AutoSensitivityLabelPolicy -Identity &quot;&lt;policy name&gt;&quot; -AutoEnableAfter $null</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-autosensitivitylabelpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Labelling and label removal progress and failures for the policy</strong><br><small class="controls__note">Removal policies show Label removed items and Label removal failures tabs. Needs Compliance Administrator, Compliance Data Administrator, Information Protection Admin or Analyst.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Policies › Auto-labeling policies › policy › View details <a href="https://learn.microsoft.com/purview/apply-sensitivity-label-automatically" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Get-AutoSensitivityLabelPolicy -Identity &quot;&lt;policy name&gt;&quot; -IncludeProgressFeedback</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/get-autosensitivitylabelpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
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
risk: Medium. Nothing changes until an admin turns a policy on, but a removal policy also strips the label's encryption from every matching file, and the person who creates it needs no Export or Full Control rights over that content.
cost: Low. Service-side auto-labeling is included in Microsoft 365 E5-tier and Office 365 E5 plans; the new cost is admin time to simulate, review and monitor policies. E3 and Business Premium do not include automatic labeling.
impact: Low. Only compliance admins see a change until a policy is turned on; after that, owners of matching files in the policy's sites and OneDrive accounts find their labels replaced or removed.
-->

<!-- verifier-findings (2026-11-28, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters; rationale: risk / behaviour: A removal policy decrypts every matching file in its locations. | Found: A simulation match doesn't guarantee successful label removal. Review actual removal results and failures after the policy is turned on. | Fix: Replace 'decrypts every matching file in its locations' with 'can remove label-applied encryption from matching files in its locations'. In the risk rationale, replace 'strips the label's encryption from every matching file' with 'can strip the label's encryption from matching files'. | Source: https://learn.microsoft.com/purview/apply-sensitivity-label-automatically
- [unsupported, major] Risk assessment: Data exposure / behaviour: After label removal, files rely on SharePoint and OneDrive permissions alone. | Found: Searched: 'Purview remove sensitivity label encryption SharePoint OneDrive permissions alone other protections'; read apply-sensitivity-label-automatically and search excerpts from sensitivity-labels-sharepoint-onedrive-files and sensitivity-labels-office-apps. None establishes permissions alone. | Fix: Remove 'Files then rely on SharePoint and OneDrive permissions alone.' The verified statement immediately before it already explains removal of label-applied encryption.
- [contradicted, blocker] controls[0].ui / admin-path: The printed apply-label creation path reaches Additional label settings > All locations without a template or rule-type choice. | Found: For the page Choose info you want this label applied to: Select one of the categories ... Or, select Custom > Custom policy if the templates don't meet your requirements. | Fix: Replace the path with 'Solutions > Information Protection > Policies > Auto-labeling policies > + Create auto-labeling policy > apply a sensitivity label > Choose info you want this label applied to > Custom > Custom policy > Choose a label to auto-apply > + Choose a label > Choose a sensitivity label > label > Assign admin units > Choose locations where you want to apply the label > Set up common or advanced rules > Common rules > Additional label settings > All locations'. These are the documented custom-policy and common-rules choices at https://learn.microsoft.com/purview/apply-sensitivity-label-automatically. | Source: https://learn.microsoft.com/purview/apply-sensitivity-label-automatically
- [contradicted, blocker] controls[1].api / command: New-AutoSensitivityLabelPolicy -Name "<policy name>" -RemoveLabel -ApplySensitivityLabel "00000000-0000-0000-0000-000000000000" selects which label the removal policy strips. | Found: The AdvancedRule configuration of the associated New-AutoSensitivityLabelRule identifies the specific existing label to remove. Don't specify the GUID of the label to remove in this parameter; doing so causes policy deployment errors. | Fix: Set controls[1].api to null for this label-selection control. The printed call creates the removal policy but does not set the chosen label; the associated rule does that, and https://learn.microsoft.com/powershell/module/exchangepowershell/new-autosensitivitylabelrule leaves AdvancedRule's description unfilled, so no verified label-selection call can replace it. Retain the existing verified prose explaining policy creation and AdvancedRule. | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/new-autosensitivitylabelpolicy
- [contradicted, blocker] controls[3].ui / admin-path: The printed creation path reaches the automatic-activation decision without selecting whether to apply or remove a label or choosing a rule type. | Found: Select + Create auto-labeling policy. Choose whether you want to apply a sensitivity label, or remove a label. Then follow the instructions according to the option you chose. | Fix: Use the documented removal-policy route: 'Solutions > Information Protection > Policies > Auto-labeling policies > + Create auto-labeling policy > remove a label > Choose a label to auto-remove > + Choose a label > Choose a sensitivity label > label > Assign admin units > Choose locations where you want to remove the label > Set up common or advanced rules > Common rules > Decide if you want to test out the policy now or later > Run policy in simulation mode'. Keep the note explaining that the automatic seven-day turn-on decision is made on that page. | Source: https://learn.microsoft.com/purview/apply-sensitivity-label-automatically
- [contradicted, blocker] controls[3].api / command: Set-AutoSensitivityLabelPolicy -Identity "<policy name>" -AutoEnableAfter $null is the complete documented control-bearing call to clear the schedule. | Found: To clear an existing AutoEnableAfter schedule that's associated with a policy, use the value $null. You must use this parameter with the -StartSimulation parameter. | Fix: Replace the call with 'Set-AutoSensitivityLabelPolicy -Identity "<policy name>" -AutoEnableAfter $null -StartSimulation' as required at https://learn.microsoft.com/powershell/module/exchangepowershell/set-autosensitivitylabelpolicy. Add to the note: 'The documented call also starts simulation.' | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/set-autosensitivitylabelpolicy
- [contradicted, blocker] Risk assessment: Change & support / behaviour: The policy review pages list each affected file without a time or reporting qualification. | Found: Earlier portal experiences might open Activity explorer instead. Most data on the review pages reflects activity from the last 30 days. | Fix: Replace 'the policy's review pages list each affected file' with 'the newer policy review pages show recent labeling and removal activity; most data reflects the last 30 days'. | Source: https://learn.microsoft.com/purview/apply-sensitivity-label-automatically
- [unsupported, blocker] controls[4].api / command: Get-AutoSensitivityLabelPolicy -Identity "<policy name>" -IncludeProgressFeedback reports labeling and removal progress and failures. | Found: Searched: 'Get-AutoSensitivityLabelPolicy IncludeProgressFeedback label removal failures progress'; read the complete Get-AutoSensitivityLabelPolicy reference and the auto-labeling monitoring section. The reference documents labeling progress, not failure details. | Fix: Keep the valid call but narrow the row's governs to 'Policy progress and UI review of labeling and removal failures'. Add to its note: 'PowerShell reports files to be labeled, files labeled in the last 7 days, and total files labeled; review failures in the portal.' These are the metrics stated at https://learn.microsoft.com/powershell/module/exchangepowershell/get-autosensitivitylabelpolicy.
- [contradicted, blocker] Governance guidance: At rollout / applicability: The first policy can be scoped to specific SharePoint sites or OneDrive users rather than All without an administrative-unit qualification. | Found: For organizations that are using administrative units and selected in the policy: For SharePoint, you can't use the Included or Excluded options and must use the All default selection. | Fix: Append to the small-scope checklist item: 'For SharePoint policies assigned administrative units, use All; the sites are restricted by the selected administrative units.' This qualification is documented for both apply-label and removal policies at https://learn.microsoft.com/purview/apply-sensitivity-label-automatically. | Source: https://learn.microsoft.com/purview/apply-sensitivity-label-automatically
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui / admin-path: The printed removal-policy path reaches the page for choosing the label to remove. | Found: For the Choose a label to auto-remove page: Select + Choose a label, select and add a label from the Choose a sensitivity label pane, and then select Next. | Fix: Extend the existing path to 'Solutions > Information Protection > Policies > Auto-labeling policies > + Create auto-labeling policy > remove a label > Choose a label to auto-remove > + Choose a label > Choose a sensitivity label > label'. Its omitted policy-name fields and Next buttons need not be included. | Source: https://learn.microsoft.com/purview/apply-sensitivity-label-automatically
- [supported, minor] controls[4].ui; controls[4].note; Governance guidance: After rollout / admin-path: The printed View details path reaches the policy review pages containing removal success and failure tabs. | Found: Select a policy, then select View details in the policy details panel. ... For policies that remove labels, the item tabs are Label removed items and Label removal failures. | Fix: For the removal-failures control, extend the path to 'Solutions > Information Protection > Policies > Auto-labeling policies > policy > View details > Label removal failures'. Keep the note naming Label removed items as the success tab. | Source: https://learn.microsoft.com/purview/apply-sensitivity-label-automatically
- [contradicted, minor] Governance guidance: Before rollout / consistency: The checklist tells administrators to confirm tenant PDF labeling, but the controls table has no row for that setting. | Found: Confirm PDF labelling is enabled for the tenant if PDFs are in scope ... Controls rows cover override, removal label, activation, activation schedule, policy review and role membership, not PDF enablement. | Fix: The 'Confirm PDF labelling is enabled' checklist step has no controls-table row. Remove that checklist item; retain the verified PDF prerequisite in Scope. Do not add a control row as part of this correction.
- [contradicted, minor] Governance guidance: After rollout / consistency: The checklist tells administrators to delete removal policies, but the controls table does not include policy deletion. | Found: Delete removal policies once their clean-up is done ... The table's policy-state row ends at Turn on policy and its command is -Mode Enable; neither side documents deletion. | Fix: The 'Delete removal policies once their clean-up is done' checklist step has no controls-table row. Remove that checklist item; retain the verified continuous-running behavior in Risk assessment. Do not add a control row as part of this correction.
-->
