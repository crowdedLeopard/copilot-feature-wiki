---
title: "Microsoft Purview: auto-labeling policies cover legacy .doc, .xls and .ppt files (Worldwide)"
slug: "microsoft-purview-information-protection-auto-labeling-for-legacy-office-files"
roadmapId: 574363
topic: "governance"
products: ["Microsoft Purview"]
summary: "Purview service-side auto-labeling now covers .doc, .xls and .ppt files in SharePoint and OneDrive (Worldwide, Launched). Existing policies label new and modified legacy files; scanning older ones needs a policy edit and save."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2026"
previewDate: "November CY2026"
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "The Microsoft Purview service description lists Client and service-side automatic sensitivity labeling as Included with plans such as Microsoft 365 E5/A5/G5 and Office 365 E5/A5/G5. No licence, price or meter specific to legacy formats is published at the time of writing (December 2026)."
audiences: ["compliance","security","m365-admin"]
tags: ["purview","auto-labeling","sensitivity-labels","information-protection","sharepoint","onedrive"]
sources:
  - title: "Microsoft 365 Roadmap 574363"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=574363"
    kind: "roadmap"
  - title: "Microsoft 365 Roadmap 578872"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=578872"
    kind: "roadmap"
  - title: "MC1530948: (Updated) Microsoft Purview | Information Protection: Auto-labeling support for legacy Microsoft Office file formats"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1530948"
    kind: "message-center"
  - title: "Automatically apply a sensitivity label to Microsoft 365 data"
    url: "https://learn.microsoft.com/purview/apply-sensitivity-label-automatically"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Set-AutoSensitivityLabelPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-autosensitivitylabelpolicy"
    kind: "learn"
  - title: "Get-AutoSensitivityLabelPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/get-autosensitivitylabelpolicy"
    kind: "learn"
  - title: "Turn auditing on or off"
    url: "https://learn.microsoft.com/purview/audit-log-enable-disable"
    kind: "learn"
videos: []
related: ["microsoft-purview-information-protection-auto-labeling-for-legacy-office-fil-us-government","auto-labeling","sensitivity-labels","microsoft-purview-information-protection-auto-labeling-per-policy-coverage-report","auditing"]
controls:
  - governs: "Whether an auto-labeling policy runs in simulation or enforces labels"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Information Protection > Policies > Auto-labeling policies > policy > Turn on policy"
      docs: "https://learn.microsoft.com/purview/apply-sensitivity-label-automatically"
    api:
      kind: "powershell"
      call: "Set-AutoSensitivityLabelPolicy -Identity <AutoLabelingPolicyName> -Mode Enable"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-autosensitivitylabelpolicy"
    note: "TestWithoutNotifications keeps the policy in test mode. Turning on needs Compliance Administrator or Compliance Data Administrator."
  - governs: "Which SharePoint and OneDrive locations an auto-labeling policy covers"
    scope: "site"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Information Protection > Policies > Auto-labeling policies > policy > Edit policy > Choose locations where you want to apply the label"
      docs: "https://learn.microsoft.com/purview/apply-sensitivity-label-automatically"
    api:
      kind: "powershell"
      call: "Set-AutoSensitivityLabelPolicy -Identity <AutoLabelingPolicyName> -AddSharePointLocation <SharePointSiteURL>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-autosensitivitylabelpolicy"
    note: "Use -AddOneDriveLocation for OneDrive sites. Both parameters add sites by URL when the location isn't set to All."
  - governs: "The edit and save that makes an existing policy scan legacy files it previously skipped"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Information Protection > Policies > Auto-labeling policies > policy > Edit policy"
      docs: "https://learn.microsoft.com/purview/apply-sensitivity-label-automatically"
    api:
      kind: "powershell"
      call: "Set-AutoSensitivityLabelPolicy -Identity <AutoLabelingPolicyName> -Comment <String>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-autosensitivitylabelpolicy"
    note: "MC1530948 gives a comment edit followed by another policy run as the example. Whether the PowerShell -Comment edit triggers the rescan is not stated."
  - governs: "Labelling progress for files an enabled auto-labeling policy covers"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Information Protection > Policies > Auto-labeling policies > policy > View details"
      docs: "https://learn.microsoft.com/purview/apply-sensitivity-label-automatically"
    api:
      kind: "powershell"
      call: "Get-AutoSensitivityLabelPolicy -Identity \"<policy name>\" -IncludeProgressFeedback"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/get-autosensitivitylabelpolicy"
    note: "Reports SharePoint and OneDrive files only; Exchange email isn't included in policy-level labelling progress."
  - governs: "Whether auditing is on, which the Learn page requires for simulation"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Start recording user and admin activity"
      docs: "https://learn.microsoft.com/purview/audit-log-enable-disable"
    api:
      kind: "powershell"
      call: "Set-AdminAuditLogConfig -UnifiedAuditLogIngestionEnabled $true"
      docs: "https://learn.microsoft.com/purview/audit-log-enable-disable"
    note: "Run in Exchange Online PowerShell. Needs the Audit Logs role in Exchange Online."
confidence: "high"
created: "2026-11-18"
updated: "2026-12-11"
roadmapModified: "2026-12-11T00:05:46"
changes:
  - date: "2026-11-18"
    note: "First briefing for this item: covers the notice's rollout window, the edit-and-rerun step for existing policies, and the controls that govern auto-labeling policies."
  - date: "2026-11-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 64 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-19"
    note: "Corrected after verification: replaced the supported-formats sentence with what Learn lists, removed the encryption-prerequisite doubt, added the Choose locations wizard page to the locations path, and trimmed checklist steps with no control row."
  - date: "2026-11-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 72 statements confirmed"
  - date: "2026-11-24"
    note: "Notice MC1530948 moved preview to late November 2026 and general availability to mid-December 2026; licensing now cites the Purview service description's service-side entry; title and summary name the Worldwide item."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 72 statements not yet confirmed"
  - date: "2026-11-25"
    note: "Corrected after verification: removed the after-rollout bullet that had no controls row, added the roadmap record for item 578872 as a source, and aligned the target dates in the text with the roadmap record."
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 92 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-25"
    note: "Corrected after verification: the comparison of the notice's dates with the roadmap's target months now says preview completion falls after the roadmap's November CY2026 preview target month."
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 84 statements confirmed"
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 76 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-03"
    note: "Corrected after verification: Learn now documents .doc, .xls and .ppt support; default state set to on because existing policies label new and modified legacy files, with an edit and save needed only to scan older ones; action set to act-now."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 76 statements confirmed"
  - date: "2026-12-11"
    note: "Status moved to Launched; the GCC, GCC High and DoD item now targets January CY2027; added a labelling-progress control row; confidence raised as Learn now documents legacy-format support."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 76 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 7
verification:
  status: "held"
  date: "2026-12-11"
  version: 7
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 76
  confirmed: 75
  unconfirmed: 1
  contradicted: 0
  attempts: 1
  hash: "703dc3beb38426c9dcc777c395309537"
---

## What's changing

Microsoft Purview service-side auto-labeling now supports the legacy Office formats Word (.doc), Excel (.xls) and PowerPoint (.ppt), so auto-labeling policies can evaluate and apply sensitivity labels to these files in SharePoint and OneDrive. The Learn page on auto-labeling lists Word (.doc, .docx), PowerPoint (.ppt, .pptx) and Excel (.xls, .xlsx) as supported by auto-labeling policies for SharePoint and OneDrive, and Microsoft's notice MC1530948 says the formats are supported in both simulation and enforcement.

The Learn page says policies created before legacy support was added automatically label new and modified legacy files that match their conditions. To label existing legacy files a policy previously skipped, the policy must be edited and saved to trigger a new scan. MC1530948 adds that administrators should run the policy again, gives adding or removing a policy comment as an example of the edit, and says new policies automatically support the formats without that step.

The roadmap record now shows the item as Launched, with preview targeted for November CY2026 and general availability for December CY2026, for Worldwide (Standard Multi-Tenant) on Web. MC1530948, last updated 2026-11-24, gives Public Preview beginning in late November 2026 and expected to complete by early December 2026, and General Availability beginning in mid-December 2026 and expected to complete by late December 2026. The notice sets no act-by date.

Microsoft lists the same feature under roadmap item 578872 for GCC, GCC High and DoD, which is In development and targeted for January CY2027; this page covers item 574363 only.

## Why it matters

This widens the pool of files an existing auto-labeling policy acts on without anyone changing it: new and modified .doc, .xls and .ppt files in the policy's locations start to receive labels under the policy's current rules. Where a label applies encryption, that protection reaches files that were previously untouched, which can change who can open them.

If nobody acts, existing policies label new and modified legacy files only; older legacy files stay unlabelled until the policy is edited and saved. Treat that scan as a deliberate decision per policy: choose which policies to extend, and run them in simulation first, as MC1530948 advises, because enforcement then labels files that were not previously in scope.

## Risk assessment

**Data exposure**

- Existing policies now label new and modified legacy files that match their conditions in the SharePoint and OneDrive locations they cover. Review each policy's locations and simulation results (see the controls table) before extending it to older files.
- Where the label applies encryption, the Learn page requires **Assign permissions now** and **User access to content expires** set to **Never** when the policy includes SharePoint or OneDrive locations.

**Security & identity**

- Turning a policy from **Ready to turn on** to **On** needs **Compliance Administrator** or **Compliance Data Administrator**; viewing file contents in the simulation source view needs the **Data Classification Content Viewer** role, which global admins don't have by default.

**Autonomy & actions**

- Auto-labeling policies run continuously until they are deleted, and the Learn page says new and modified files are included with the current policy settings, so labels are applied without a user acting.
- The Learn page gives an absolute maximum throughput of 500,000 automatically labelled SharePoint and OneDrive files per tenant per day, in aggregate across all auto-labeling policies, and says actual throughput can be lower. Rescanning older legacy files draws on that same ceiling.

**Change & support**

- Simulation can take 12 hours to complete according to the Learn page, so schedule the edit, rerun and review ahead of any change window.

## Cost and licensing

**Licence.** The Microsoft Purview service description lists Client and service-side automatic sensitivity labeling as Included with Microsoft 365 E5/A5/G5, Microsoft Purview Suite/GOV/FLW, Microsoft Defender + Purview Suite FLW and Microsoft 365 E5 Information Protection and Governance, and with Office 365 E5/A5/G5. The Learn page on auto-labeling points to that entry for service-side auto-labeling in SharePoint, OneDrive and Exchange, and says client-only entitlements don't establish service-side entitlement.

**Meter.** Neither MC1530948 nor the Learn page names a meter for auto-labeling legacy formats.

**Indirect cost.** Admin time to review policies, edit and save each existing policy you want to extend, rerun it and review simulation results.

**Not yet published.** A licence, price or meter specific to legacy file formats.

## Scope

**Who and what.** MC1530948 says organisations using Microsoft Purview service-side auto-labeling policies for files stored in SharePoint and OneDrive are affected, and names .doc, .xls and .ppt files.

**Clouds and platforms.** The roadmap record lists Worldwide (Standard Multi-Tenant) and the Web platform. GCC, GCC High and DoD are covered by roadmap item 578872.

**Prerequisites.** The Learn page's pre-flight checklist lists auditing turned on (required for simulation), sensitivity labels enabled for Office files in SharePoint and OneDrive, and a label scope that includes **Files & other data assets**. It also says auto-labeling isn't currently available in all regions because of a backend Azure dependency, and the **Auto-labeling** page isn't visible in the Microsoft Purview portal if the tenant can't support it.

## Governance guidance

### Before rollout

- List existing auto-labeling policies and the SharePoint and OneDrive locations each covers (Microsoft Purview portal > Solutions > Information Protection > Policies > Auto-labeling policies), and decide which should scan their older legacy files.
- Confirm that auditing is on, because the Learn page requires it for simulation.

### At rollout

- Create any new policy in simulation mode first and review the results before turning it on, as MC1530948 advises.
- Edit and save each existing policy you chose to extend (for example by adding or removing the comment), then run it again to restart the scan.
- Review the **Items to review** results for the legacy files that matched, then select **Turn on policy** only when they match your intent.

### After rollout

- Check labelling progress for each extended policy with **View details** in the portal or Get-AutoSensitivityLabelPolicy -IncludeProgressFeedback.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether an auto-labeling policy runs in simulation or enforces labels</strong><br><small>Tenant</small><br><small class="controls__note">TestWithoutNotifications keeps the policy in test mode. Turning on needs Compliance Administrator or Compliance Data Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Policies › Auto-labeling policies › policy › Turn on policy <a href="https://learn.microsoft.com/purview/apply-sensitivity-label-automatically" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-AutoSensitivityLabelPolicy -Identity &lt;AutoLabelingPolicyName&gt; -Mode Enable</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-autosensitivitylabelpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which SharePoint and OneDrive locations an auto-labeling policy covers</strong><br><small>Site</small><br><small class="controls__note">Use -AddOneDriveLocation for OneDrive sites. Both parameters add sites by URL when the location isn't set to All.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Policies › Auto-labeling policies › policy › Edit policy › Choose locations where you want to apply the label <a href="https://learn.microsoft.com/purview/apply-sensitivity-label-automatically" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-AutoSensitivityLabelPolicy -Identity &lt;AutoLabelingPolicyName&gt; -AddSharePointLocation &lt;SharePointSiteURL&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-autosensitivitylabelpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>The edit and save that makes an existing policy scan legacy files it previously skipped</strong><br><small>Tenant</small><br><small class="controls__note">MC1530948 gives a comment edit followed by another policy run as the example. Whether the PowerShell -Comment edit triggers the rescan is not stated.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Policies › Auto-labeling policies › policy › Edit policy <a href="https://learn.microsoft.com/purview/apply-sensitivity-label-automatically" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-AutoSensitivityLabelPolicy -Identity &lt;AutoLabelingPolicyName&gt; -Comment &lt;String&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-autosensitivitylabelpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Labelling progress for files an enabled auto-labeling policy covers</strong><br><small>Tenant</small><br><small class="controls__note">Reports SharePoint and OneDrive files only; Exchange email isn't included in policy-level labelling progress.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Policies › Auto-labeling policies › policy › View details <a href="https://learn.microsoft.com/purview/apply-sensitivity-label-automatically" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Get-AutoSensitivityLabelPolicy -Identity &quot;&lt;policy name&gt;&quot; -IncludeProgressFeedback</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/get-autosensitivitylabelpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether auditing is on, which the Learn page requires for simulation</strong><br><small>Tenant</small><br><small class="controls__note">Run in Exchange Online PowerShell. Needs the Audit Logs role in Exchange Online.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Start recording user and admin activity <a href="https://learn.microsoft.com/purview/audit-log-enable-disable" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-AdminAuditLogConfig -UnifiedAuditLogIngestionEnabled $true</code> <a href="https://learn.microsoft.com/purview/audit-log-enable-disable" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

All five controls already exist for auto-labeling policies; none is specific to legacy formats. The Learn page describes the rescan trigger as an edit and save of the policy, and MC1530948 describes it in portal terms; whether a Set-AutoSensitivityLabelPolicy change such as -Comment triggers the same rescan is not stated at the time of writing (December 2026).

The cmdlet references state that Set-AutoSensitivityLabelPolicy and Get-AutoSensitivityLabelPolicy are available only in Security & Compliance PowerShell. Without **Compliance Administrator** or **Compliance Data Administrator**, the **Turn on policy** button appears greyed out even after a successful simulation.

## Open questions

- Does editing an existing policy through PowerShell (for example the Set-AutoSensitivityLabelPolicy -Comment parameter) trigger the rescan of older legacy files in the same way as the portal edit and save? Watch the Learn auto-labeling page.
- Can a policy include or exclude individual legacy formats, or does every policy now evaluate .doc, .xls and .ppt files? Watch the Learn auto-labeling page and Message center.
- Will Microsoft publish any licence or meter specific to legacy formats beyond the service-side auto-labeling entitlement? Watch the Purview service description.

<!-- rationale
risk: Medium. Existing auto-labeling policies start labelling new and modified legacy files that match their conditions without an admin acting, and an edit-and-save brings older legacy files into scope; simulation and policy locations cover it.
cost: Low. The Purview service description lists client and service-side automatic sensitivity labeling as included with E5-tier plans; no licence or meter specific to legacy formats is published, so the known cost is admin time.
impact: Medium. Owners of legacy Office files in the SharePoint sites and OneDrive accounts an auto-labeling policy covers may find those files labelled; compliance administrators decide which policies to extend.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] controls[2].api; rendered controls table / command: Set-AutoSensitivityLabelPolicy -Identity <AutoLabelingPolicyName> -Comment <String> is the automation for the edit and save that starts the legacy-file rescan. | Found: Searched: 'Set-AutoSensitivityLabelPolicy Comment legacy files restart crawl edit save'. Read Set-AutoSensitivityLabelPolicy and the auto-labeling page. Comment changes an optional comment; neither page establishes that this command triggers the legacy-file rescan. | Fix: Set controls[2].api to null and remove its command from the rendered table. Keep the existing note and Open questions caveat that PowerShell-triggered rescanning is not stated; the cmdlet reference documents changing a comment, not restarting this scan.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters / behaviour: Applying a sensitivity label with encryption can change who can open the file. | Found: When a document, email, or meeting invite is encrypted, access to the content is restricted, so that it: Can be decrypted only by users authorized by the label's encryption settings. | Fix: Add https://learn.microsoft.com/purview/encryption-sensitivity-labels to sources for the statement that label encryption can change who can open the file. | Source: https://learn.microsoft.com/purview/encryption-sensitivity-labels
-->
