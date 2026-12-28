---
title: "Microsoft Purview: auto-labeling for legacy .doc, .xls and .ppt files (GCC, GCC High, DoD)"
slug: "microsoft-purview-information-protection-auto-labeling-for-legacy-office-fil-us-government"
roadmapId: 578872
topic: "governance"
products: ["Microsoft Purview"]
summary: "Purview auto-labeling policies will cover .doc, .xls and .ppt files in SharePoint and OneDrive for GCC, GCC High and DoD, targeted January CY2027. Existing policies label matching new and modified legacy files, so review their scope now."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "The Microsoft Purview service description lists client and service-side automatic sensitivity labeling as included with Microsoft 365 E5/A5/G5, Office 365 E5/A5/G5 and Microsoft Purview Suite/GOV/FLW. Learn says E3 and Business Premium manual labeling entitlement doesn't include automatic labeling."
audiences: ["compliance","security","m365-admin"]
tags: ["purview","auto-labeling","sensitivity-labels","information-protection","sharepoint","onedrive","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 578872"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=578872"
    kind: "roadmap"
  - title: "Microsoft 365 Roadmap 574363"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=574363"
    kind: "roadmap"
  - title: "Automatically apply a sensitivity label to Microsoft 365 data"
    url: "https://learn.microsoft.com/purview/apply-sensitivity-label-automatically"
    kind: "learn"
  - title: "Enable sensitivity labels for files in SharePoint and OneDrive"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files"
    kind: "learn"
  - title: "Resolve issues with auto-labeling policies in Microsoft Purview"
    url: "https://learn.microsoft.com/troubleshoot/microsoft-365/purview/sensitivity-labels/troubleshoot-auto-labeling-policies"
    kind: "learn"
  - title: "Manage sensitivity labels in Office apps"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-office-apps"
    kind: "learn"
  - title: "Set-AutoSensitivityLabelPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchange/set-autosensitivitylabelpolicy"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description#microsoft-purview-information-protection-sensitivity-labeling"
    kind: "learn"
  - title: "Plan for Microsoft Purview compliance and risk management solutions – GCC deployments"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/plan-for-microsoft-purview-gcc-deployments"
    kind: "learn"
  - title: "Plan for Microsoft Purview compliance and risk management solutions – GCC High deployments"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/plan-for-microsoft-purview-gcc-high-deployments"
    kind: "learn"
videos: []
related: ["microsoft-purview-information-protection-auto-labeling-for-legacy-office-files","auto-labeling","sensitivity-labels","microsoft-purview-information-protection-auto-labeling-scale-increase-for-sh-us-government","microsoft-purview-information-protection-auto-labeling-per-policy-coverage-r-us-government"]
controls:
  - governs: "Whether an auto-labeling policy stays in simulation or applies labels"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Information Protection > Policies > Auto-labeling policies > policy > Turn on policy"
      docs: "https://learn.microsoft.com/purview/apply-sensitivity-label-automatically"
    api:
      kind: "powershell"
      call: "Set-AutoSensitivityLabelPolicy -Identity \"<policy name>\" -Mode Enable"
      docs: "https://learn.microsoft.com/powershell/module/exchange/set-autosensitivitylabelpolicy"
    note: "TestWithoutNotifications is the test mode. Turning a policy on needs Compliance Administrator or Compliance Data Administrator."
  - governs: "Which SharePoint and OneDrive locations an auto-labeling policy covers"
    scope: "site"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Information Protection > Policies > Auto-labeling policies > policy > Edit policy > Choose locations where you want to apply the label"
      docs: "https://learn.microsoft.com/purview/apply-sensitivity-label-automatically"
    api:
      kind: "powershell"
      call: "Set-AutoSensitivityLabelPolicy -Identity \"<policy name>\" -AddSharePointLocation \"<site URL>\""
      docs: "https://learn.microsoft.com/powershell/module/exchange/set-autosensitivitylabelpolicy"
    note: "-AddOneDriveLocation adds OneDrive sites by URL. In the portal, OneDrive locations are specified as users or groups."
confidence: "high"
created: "2026-11-20"
updated: "2026-12-09"
roadmapModified: "2026-12-09T00:12:07"
changes:
  - date: "2026-11-20"
    note: "First briefing for the GCC, GCC High and DoD roadmap item 578872, targeted December CY2026; the Worldwide item 574363 has its own briefing."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 54 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-20"
    note: "Corrected after verification: replaced the claim that Learn documents no file-extension setting with the documented file-extension condition and exceptions, and removed the role-assignment checklist bullet."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 60 statements not yet confirmed"
  - date: "2026-11-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 61 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-27"
    note: "Corrected the Worldwide item's dates (December CY2026 target, November CY2026 preview), replaced the licence SKU list with the Purview service-description entitlement, narrowed the admin-switch absence and removed the throughput-monitoring checklist item."
  - date: "2026-11-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 62 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 67 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-03"
    note: "Corrected after verification: Learn now documents .doc, .xls and .ppt support and how existing policies treat legacy files, so the default state is on and the action is act-now; removed the documentation-absence statements and the open question they answered."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 60 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-03"
    note: "Corrected after verification: removed the statement that Learn does not describe file-extension conditions and exceptions for legacy files, and the open question that rested on it."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 60 statements confirmed"
  - date: "2026-12-09"
    note: "Target moved from December CY2026 to January CY2027; added the Learn troubleshooting page that still lists only .docx, .xlsx and .pptx, the list-attachment and open-file limits, and steps to rescan existing legacy files."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 65 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 68 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 62 statements not yet confirmed"
version: 6
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 6
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 62
  confirmed: 61
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "b24069163cf51a4a4dc998050f2f46c3"
---

## What's changing

Microsoft plans to extend Microsoft Purview server-side auto-labeling to the legacy Office formats Word (.doc), Excel (.xls) and PowerPoint (.ppt). The roadmap item states that organisations will be able to automatically evaluate and apply sensitivity labels to these files in SharePoint and OneDrive. This item covers the GCC, GCC High and DoD clouds on the Web platform.

Microsoft Learn already documents the behaviour. The auto-labeling article lists Word (.doc, .docx), PowerPoint (.ppt, .pptx) and Excel (.xls, .xlsx) as supported by auto-labeling policies, and says policies created before legacy support was added automatically label new and modified legacy files that match the policy conditions. Existing legacy files that a policy previously skipped are labelled only after an administrator edits and saves the policy, which triggers a new scan. One Learn troubleshooting page still lists only Word .docx, Excel .xlsx, PowerPoint .pptx and PDF as supported, so the two Microsoft pages disagree at the time of writing (December 2026).

The roadmap record shows the item as In development, in the General Availability release phase, now targeted for January CY2027. The dates are Microsoft's targets, not commitments, and the general Learn article gives no government-cloud date. Microsoft lists the same feature under roadmap item 574363 for Worldwide (Standard Multi-Tenant), targeted December CY2026 with a November CY2026 preview target; see [the Worldwide briefing](/features/microsoft-purview-information-protection-auto-labeling-for-legacy-office-files/).

## Why it matters

This widens the reach of policies that are already running. Learn says auto-labeling policies run continuously until they're deleted and that new and modified files are included with the current policy settings, so when legacy support reaches a government tenant, every policy that is turned on starts labelling matching .doc, .xls and .ppt files in its locations. Where a policy's label applies encryption, that encryption reaches legacy files too.

Learn says built-in labelling in Office apps generally supports the Open XML formats but not the Office 97-2003 formats such as .doc and .xls, so auto-labeling policies are the practical way to classify this content at scale. That is useful, but it means each policy's conditions and locations should be checked for legacy content before January CY2027.

## Risk assessment

**Data exposure**

- Policies that are turned on will evaluate legacy files in every SharePoint and OneDrive location they cover. A rule tuned on .docx content may match older files differently. Check each policy's locations and run simulation (controls table, rows 1 and 2).
- Learn says the Rights Management issuer and owner of an encrypted file is the account that last modified it, so encryption on a long-untouched legacy file is attributed to that account.

**Security & identity**

- Learn says turning a policy from Ready to turn on to On requires Compliance Administrator or Compliance Data Administrator. Viewing file contents in simulation needs the Data Classification Content Viewer role, which global admins don't have by default.

**Autonomy & actions**

- Labels are applied by the service with no user involved. Learn gives an absolute maximum throughput of 500,000 automatically labelled SharePoint and OneDrive files per tenant per day, across all policies, and says this isn't a guaranteed daily rate. A large backlog of legacy files shares that ceiling with other policies.
- Learn says existing values for modified, modified by and the date aren't changed by auto-labeling policies.

**Change & support**

- Learn says files can't be auto-labelled while open. Expect questions from owners of older files who find labels on them, especially where the label applies encryption.

## Cost and licensing

**Licence.** The Microsoft Purview service description lists client and service-side automatic sensitivity labeling as included with Microsoft 365 E5/A5/G5, Microsoft Purview Suite/GOV/FLW and Office 365 E5/A5/G5. The auto-labeling article says that for shared locations such as SharePoint sites, users with owner or member roles need the required licences, and that E3 or Business Premium manual labelling entitlement doesn't include automatic labelling. Nothing specific to legacy formats is published.

**Indirect cost.** Admin time to review policy locations, run simulation (Learn says it can take 12 hours) and review results, and help-desk time if encryption reaches older files.

## Scope

**Files and locations.** The roadmap item names .doc, .xls and .ppt files in SharePoint and OneDrive. Learn says attachments to list items aren't supported.

**Clouds and platforms.** The record lists GCC, GCC High and DoD, on the Web platform. Microsoft's Purview planning pages for GCC and GCC High list automatic classification and labelling for Exchange Online, SharePoint Online and OneDrive as Available.

**Prerequisites.** Learn's pre-flight checklist says sensitivity labels must be enabled for Office files in SharePoint and OneDrive, auditing must be turned on for simulation, and auto-labeling isn't available in all regions because of a backend Azure dependency.

**Roles.** Compliance Administrator or Compliance Data Administrator to turn a policy on.

## Governance guidance

### Before rollout

- List the auto-labeling policies under Solutions > Information Protection > Policies > Auto-labeling policies and note which are turned on and which SharePoint and OneDrive locations each covers.
- Decide for each policy whether it should label legacy files; where it should not, add an exception using the Attachment or file extension is condition and confirm the result in simulation.
- Check which policies apply labels with encryption and warn owners of sites that hold many .doc, .xls and .ppt files.
- Confirm that the people reviewing simulation hold Data Classification Content Viewer and that someone holds Compliance Administrator or Compliance Data Administrator.

### At rollout

- Rerun simulation on each policy and review matched legacy files on the Items to review tab before using Turn on policy.
- Preserve the simulation results you need for comparison before selecting Edit policy, as Learn advises.
- Edit and save each policy that should label existing legacy files, which Learn says triggers a new scan of files previously skipped.

### After rollout

- Watch Labeled items and Labeling failures under View details for each policy, and the labelling progress against the 500,000 files per day ceiling.
- Check Message center and the Learn auto-labeling article for the government-cloud rollout of legacy support.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether an auto-labeling policy stays in simulation or applies labels</strong><br><small>Tenant</small><br><small class="controls__note">TestWithoutNotifications is the test mode. Turning a policy on needs Compliance Administrator or Compliance Data Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Policies › Auto-labeling policies › policy › Turn on policy <a href="https://learn.microsoft.com/purview/apply-sensitivity-label-automatically" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-AutoSensitivityLabelPolicy -Identity &quot;&lt;policy name&gt;&quot; -Mode Enable</code> <a href="https://learn.microsoft.com/powershell/module/exchange/set-autosensitivitylabelpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which SharePoint and OneDrive locations an auto-labeling policy covers</strong><br><small>Site</small><br><small class="controls__note">-AddOneDriveLocation adds OneDrive sites by URL. In the portal, OneDrive locations are specified as users or groups.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Policies › Auto-labeling policies › policy › Edit policy › Choose locations where you want to apply the label <a href="https://learn.microsoft.com/purview/apply-sensitivity-label-automatically" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-AutoSensitivityLabelPolicy -Identity &quot;&lt;policy name&gt;&quot; -AddSharePointLocation &quot;&lt;site URL&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchange/set-autosensitivitylabelpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Neither control is specific to legacy formats; they govern auto-labeling policies for files of any supported type. Learn lists Attachment or file extension is among the conditions for auto-labeling policies, and auto-labeling policies support exceptions, which is how a policy can be kept away from .doc, .xls and .ppt files.

Set-AutoSensitivityLabelPolicy is available only in Security & Compliance PowerShell. Without Compliance Administrator or Compliance Data Administrator, Learn says the Turn on policy button appears greyed out. Labelling existing legacy files needs the policy to be edited and saved in the portal, as Learn describes.

## Open questions

- When will legacy-format support reach GCC, GCC High and DoD tenants, and will the January CY2027 target hold? Watch roadmap item 578872 and Message center.
- Will Microsoft announce the arrival in government clouds, so administrators know when to edit and save policies to scan existing legacy files? Watch Message center.
- Will the troubleshooting page that lists only .docx, .xlsx and .pptx be updated to match the auto-labeling article? Watch the Learn troubleshooting page.
- Does a policy saved with Set-AutoSensitivityLabelPolicy trigger the same rescan of skipped legacy files as edit and save in the portal? Watch the auto-labeling article.

<!-- rationale
risk: Medium. Learn says existing auto-labeling policies automatically label matching new and modified legacy files, so policies already turned on will reach older Office files without anyone acting; the existing simulation and location controls cover it.
cost: Low. The Purview service description lists client and service-side automatic sensitivity labeling as included with Microsoft 365 G5, Office 365 G5 and Microsoft Purview Suite GOV; the new cost is admin time to review policies and simulation results.
impact: Medium. Owners of .doc, .xls and .ppt files in the SharePoint sites and OneDrive accounts a policy covers may see labels appear; compliance administrators manage the change.
-->

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance: Before rollout bullets 2-4 and After rollout bullet 1; controls / consistency: Every control the governance checklist asks readers to configure or check has a controls-table row. | Found: Checklist: 'add an exception'; 'Check which policies apply labels with encryption'; 'Confirm ... Data Classification Content Viewer'; 'Watch Labeled items and Labeling failures'. Table: policy mode and locations only. | Fix: Remove Before rollout bullets 2, 3 and 4 and After rollout bullet 1: the directions to configure file-extension exceptions, check label encryption, check reviewer/admin role assignments and monitor labeling results have no controls-table rows. Keep the factual discussion of these capabilities and the simulation/location guidance; do not add rows.
-->
