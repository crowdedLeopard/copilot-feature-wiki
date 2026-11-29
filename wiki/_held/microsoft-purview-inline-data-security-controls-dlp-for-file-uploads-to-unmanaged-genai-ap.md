---
title: "Microsoft Purview DLP: audit or block file uploads to unmanaged AI apps in Edge for Business"
slug: "microsoft-purview-inline-data-security-controls-dlp-for-file-uploads-to-unmanaged-genai-ap"
roadmapId: 518642
topic: "governance"
products: ["Microsoft Purview"]
summary: "Purview DLP policies for Edge for Business can now audit or block files uploaded to consumer AI apps such as ChatGPT and Gemini on Intune-managed Windows devices. Nothing is enforced until an administrator creates a policy."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2026"
previewDate: "November CY2025"
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Included in Microsoft 365 E5/A5, Microsoft Purview Suite/EDU/FLW, Microsoft Defender + Purview Suite FLW, Microsoft 365 E5/A5/F5 Information Protection and Governance, and Office 365 E5/A5, according to the Microsoft Purview service description. No separate price is published for file-upload protection."
audiences: ["security","compliance","m365-admin","change-adoption"]
tags: ["purview","dlp","edge-for-business","file-upload","collection-policies","intune","sensitive-information-types","sensitivity-labels"]
sources:
  - title: "Microsoft 365 Roadmap 518642"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=518642"
    kind: "roadmap"
  - title: "Learn about Data Loss Prevention for Cloud Apps in Edge for Business"
    url: "https://learn.microsoft.com/purview/dlp-browser-dlp-learn"
    kind: "learn"
  - title: "Help prevent sharing via Microsoft Edge for Business to unmanaged AI apps from managed devices"
    url: "https://learn.microsoft.com/purview/dlp-create-policy-block-to-ai-via-edge"
    kind: "learn"
  - title: "Automatic activation of your Microsoft Purview policy in Microsoft Edge"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-dlp-purview-configuration"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Use sensitivity labels as conditions in DLP policies"
    url: "https://learn.microsoft.com/purview/dlp-sensitivity-label-as-condition"
    kind: "learn"
  - title: "New-DlpCompliancePolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy"
    kind: "learn"
  - title: "New-DlpComplianceRule"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancerule"
    kind: "learn"
videos: []
related: ["microsoft-purview-data-loss-prevention-expanded-inline-protection-for-unmanaged-apps-in-ed","microsoft-purview-data-loss-prevention-new-policy-configuration-options-available-for-inli","endpoint-dlp","sensitive-information-types","microsoft-purview-data-loss-prevention-upgraded-inline-protection-for-microsoft-entra-mana"]
controls:
  - governs: "Whether a DLP policy is enforced in Edge for Business for unmanaged AI apps"
    scope: "user"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data loss prevention > Policies > Create policy > Inline web traffic > Custom > Custom policy > Add cloud apps > Adaptive app scopes > All unmanaged AI apps > Choose where to enforce the policy > Edge for Business"
      docs: "https://learn.microsoft.com/purview/dlp-create-policy-block-to-ai-via-edge"
    api:
      kind: "powershell"
      call: "New-DlpCompliancePolicy -Name \"<policy name>\" -EnforcementPlanes @(\"Browser\")"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy"
    note: "Security & Compliance PowerShell. Users and groups are scoped in the wizard with Edit scope. The wizard's Policy mode page offers Run the policy in simulation mode."
  - governs: "Whether matching file uploads to AI apps are audited or blocked"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data loss prevention > Policies > Create policy > Inline web traffic > Edge for Business > Customize advanced DLP rules > Create rule > Restrict browser and network activities > File uploaded to or shared with cloud or AI app"
      docs: "https://learn.microsoft.com/purview/dlp-create-policy-block-to-ai-via-edge"
    api:
      kind: "powershell"
      call: "New-DlpComplianceRule -Name \"<rule name>\" -Policy \"<policy name>\" -RestrictAccess <Hashtable[]>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancerule"
    note: "The reference example uses @{setting=\"UploadText\";value=\"Block\"}. It does not show the setting name for file uploads."
  - governs: "Re-running activation of the Edge and Intune policies when automatic sync fails"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Edge > Monitoring > Microsoft Purview DLP protections > Sync now"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-dlp-purview-configuration"
    api: null
    note: "Activation needs Directory Reader, Microsoft Edge administration and Microsoft Intune administration."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-02-10T00:15:36"
changes:
  - date: "2026-11-29"
    note: "New briefing: file-upload protection for unmanaged AI apps in Edge for Business, with its licensing, browser-blocking side effects and controls."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 60 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 54
  unconfirmed: 1
  contradicted: 5
  attempts: 1
  hash: "b70535ac471ee339d6ea77a2ca2334ea"
---

## What's changing

Microsoft Purview data loss prevention (DLP) policies that run inside Microsoft Edge for Business can now act on **files** that users upload to consumer generative AI apps, as well as on the text they paste or type. The roadmap item says policies can target file-specific conditions such as file size, file type and sensitive information types, and can audit or block the upload for users in Edge on Intune-managed Windows devices.

Microsoft Learn's activity table for Edge for Business lists **Upload file** with the supported actions "allow, block, both actions audited", and the setup guide for unmanaged AI apps includes the rule action **File uploaded to or shared with cloud or AI app > Block** next to the text action. The policy is built in the Microsoft Purview portal as an **Inline web traffic** policy enforced in **Edge for Business**. It covers the supported unmanaged apps listed on Learn, including ChatGPT (consumer), Google Gemini, DeepSeek and Perplexity AI. On managed devices it applies across all Edge browser profiles: work, personal and InPrivate. Purview evaluates files up to 3 MB for uploadFile. Sensitivity labels can also be used as a condition for uploaded files in inline web traffic, for .docx, .xlsx, .pptx, .pdf, .pfile and .eml files.

File protection is applied through DLP policies an administrator creates. When you activate such a policy, Purview creates the required Edge configuration policies and Intune policies and assigns the included users. At the time of writing (November 2026), the Edge for Business pages on Microsoft Learn do not list the file size and file type conditions the roadmap describes.

The roadmap item is **Launched**, with Preview in November CY2025 and General Availability targeted for January CY2026, in the Worldwide (Standard Multi-Tenant) cloud on the Web platform.

## Why it matters

Until a policy covers file uploads, users on managed devices can attach a spreadsheet or PDF that holds customer or financial data to a consumer AI chat, and the organisation has no record of it. This change gives security teams the same in-browser control for files that they already had for prompts, without onboarding the device to Endpoint DLP. Nothing changes until someone creates or extends a policy.

The consequence to plan for is how the control is activated. Turning on a blocking policy makes Purview create Intune policies that block Firefox and other browsers for the users in scope, and restrict Chrome. That will affect anyone who relies on another browser. The 3 MB evaluation limit also means a blocking policy is not a complete barrier for large files. Run the policy in simulation and agree the browser decision with the device team before you enforce it.

## Risk assessment

**Data exposure**
- Files of up to 3 MB are evaluated inline. Microsoft does not say what happens to larger files, so treat them as a gap until it does.
- Some apps, such as ChatGPT, Runway and Meta AI, "might intermittently send content in encoded form or through dynamically generated endpoints, which can impact policy enforcement". Expect some uploads to be missed.
- Policies can capture both consumer and enterprise versions of an app that share a URL, such as ChatGPT consumer and ChatGPT Enterprise. A block aimed at the consumer app can therefore hit a sanctioned enterprise tenant.

**Security & identity**
- Purview browser and network data security policies don't apply to B2B guest users.
- Activation creates security groups such as **Purview DLP browser protection - included users** that match the policy scope.
- Inline protection for unmanaged apps doesn't support tenants that use multi-admin approval in Microsoft Intune.

**Autonomy & actions**
- When the action is **Block**, users in scope are blocked at the device level from opening Firefox and other browsers. Chrome is also blocked unless the Microsoft Purview extension for Chrome is installed and up to date. With the extension, a set list of generative AI apps is blocked in Chrome.

**Change & support**
- If an Endpoint DLP policy covers the same user, context and action, it takes priority over the Edge for Business policy.
- If the automatic sync fails, Purview doesn't enforce the policy until the error is resolved by a resync.

## Cost and licensing

**Licence.** The Microsoft Purview service description lists "Purview Data Loss Prevention (DLP) inline data protection for data sharing to cloud apps in the browser" as **Included** for Microsoft 365 E5/A5, Microsoft Purview Suite/EDU/FLW and Microsoft Defender + Purview Suite FLW, Microsoft 365 E5/A5/F5 Information Protection and Governance, and Office 365 E5/A5. File uploads are part of that browser capability. The feature's Learn page points to the same licensing guidance.

**Meter.** No separate price or meter is published for file-upload inline protection in Edge for Business.

**Indirect costs.** Devices must be Windows 10 or 11 and managed by Microsoft Intune. Setting up the control also needs administrators who hold the Edge and Intune roles, so expect time from the device team as well as the compliance team. Time is also needed to tune policies in simulation.

## Scope

- **Devices:** Windows 10 and Windows 11 desktop devices managed by Microsoft Intune. The roadmap gives the same Intune-managed Windows scope.
- **Browser:** the two latest stable versions of Edge for Business, starting with version 158, according to the Learn page.
- **Apps:** the unmanaged apps listed on the Learn page, including ChatGPT (consumer), Google Gemini, DeepSeek, Grok (xAI) and Perplexity AI. The **All unmanaged AI apps** adaptive app scope covers only the supported apps.
- **Out of scope:** B2B guest users, and tenants that use Intune multi-admin approval.
- **Roles to activate:** besides Purview DLP permissions, Directory Reader, Microsoft Edge administration and Microsoft Intune administration.
- **Cloud:** Worldwide (Standard Multi-Tenant) on the roadmap record. Platform: Web.

## Governance guidance

### Before rollout
- Confirm with the device team that every in-scope user is on an Intune-managed Windows 10 or 11 device. Also confirm that the tenant does not use Intune multi-admin approval, which this protection doesn't support.
- Decide what happens to Firefox, Chrome and other browsers for users in scope, because a **Block** action blocks those browsers at device level.
- List the Endpoint DLP policies that already govern file uploads for the same users. Endpoint DLP takes priority over the Edge for Business policy.
- Arrange for an administrator with Directory Reader, Microsoft Edge administration and Microsoft Intune administration to save the first policy, so that the automatic activation completes.

### At rollout
- Create an **Inline web traffic** policy enforced in **Edge for Business**, scoped to a pilot group. Set **File uploaded to or shared with cloud or AI app** in the rule's actions, and choose **Run the policy in simulation mode**.
- Check for a sync error in Purview. If one appears, run **Sync now** from the Microsoft 365 admin center.

### After rollout
- Review upload events in activity explorer, filtered by enforcement plane set to browser, before you switch the action to block.
- Tell users in scope about the browser restriction and the B2B guest gap.
- Check that a block aimed at a consumer app does not catch a sanctioned enterprise version on the same URL.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a DLP policy is enforced in Edge for Business for unmanaged AI apps</strong><br><small>User</small><br><small class="controls__note">Security &amp; Compliance PowerShell. Users and groups are scoped in the wizard with Edit scope. The wizard's Policy mode page offers Run the policy in simulation mode.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data loss prevention › Policies › Create policy › Inline web traffic › Custom › Custom policy › Add cloud apps › Adaptive app scopes › All unmanaged AI apps › Choose where to enforce the policy › Edge for Business <a href="https://learn.microsoft.com/purview/dlp-create-policy-block-to-ai-via-edge" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DlpCompliancePolicy -Name &quot;&lt;policy name&gt;&quot; -EnforcementPlanes @(&quot;Browser&quot;)</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether matching file uploads to AI apps are audited or blocked</strong><br><small class="controls__note">The reference example uses @{setting=&quot;UploadText&quot;;value=&quot;Block&quot;}. It does not show the setting name for file uploads.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data loss prevention › Policies › Create policy › Inline web traffic › Edge for Business › Customize advanced DLP rules › Create rule › Restrict browser and network activities › File uploaded to or shared with cloud or AI app <a href="https://learn.microsoft.com/purview/dlp-create-policy-block-to-ai-via-edge" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DlpComplianceRule -Name &quot;&lt;rule name&gt;&quot; -Policy &quot;&lt;policy name&gt;&quot; -RestrictAccess &lt;Hashtable[]&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancerule" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Re-running activation of the Edge and Intune policies when automatic sync fails</strong><br><small>Tenant</small><br><small class="controls__note">Activation needs Directory Reader, Microsoft Edge administration and Microsoft Intune administration.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Edge › Monitoring › Microsoft Purview DLP protections › Sync now <a href="https://learn.microsoft.com/deployedge/microsoft-edge-dlp-purview-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The policy wizard in the Microsoft Purview portal is the control. Purview creates the Edge configuration policies and Intune policies behind it. You can view them in the Microsoft 365 admin center under **Settings > Microsoft Edge > Configuration policies** and in the Intune admin center under **Devices > Configuration**. Policy sync status shows N/A for DLP policies that use the built-in Edge for Business protections. Endpoint DLP policies for the same user, context and action take priority.

## Open questions

- Which file size and file type conditions does an Edge for Business rule offer for uploads, and what values do they accept? Watch the Learn page on DLP for cloud apps in Edge for Business.
- Is a file larger than the 3 MB evaluation limit allowed, blocked or audited without inspection?
- Which `-RestrictAccess` setting name does `New-DlpComplianceRule` take for file uploads in Edge for Business? The reference example shows only `UploadText`.
- Will tenants that use Intune multi-admin approval be supported, and how will Microsoft announce it in Message center?

<!-- rationale
risk: Medium. The control only applies once a policy exists, but a blocking policy also blocks Firefox and other browsers for every user in scope, and Purview evaluates uploaded files only up to 3 MB.
cost: Low. The Purview service description lists inline DLP for cloud apps in the browser as included in Microsoft 365 E5/A5, Office 365 E5/A5 and the Purview suites. The cost is admin time and Intune management of devices.
impact: Medium. Only the users and groups a policy targets notice anything: blocked uploads in Edge for Business, and other browsers restricted on their managed devices.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].ui / admin-path: Inline web traffic leads directly to Edge for Business and then to the advanced file-upload rule settings. | Found: Select Custom from the Categories list and then select Custom policy from the Regulations list. ... Select + Add cloud apps > Adaptive app scopes ... Select All unmanaged AI apps > Add. ... On the Choose where to enforce the policy step, select Edge for Business. | Fix: Replace controls[1].ui.path and its rendered copy with 'Data loss prevention > Policies > Create policy > Inline web traffic > Custom > Custom policy > Add cloud apps > Adaptive app scopes > All unmanaged AI apps > Choose where to enforce the policy > Edge for Business > Define policy settings > Create or customize advanced DLP rules > Customize advanced DLP rules > Create rule > Actions > Restrict browser and network activities > File uploaded to or shared with cloud or AI app', as documented at https://learn.microsoft.com/purview/dlp-create-policy-block-to-ai-via-edge. | Source: https://learn.microsoft.com/purview/dlp-create-policy-block-to-ai-via-edge
- [unsupported, blocker] controls[1].api / command: New-DlpComplianceRule -Name "<rule name>" -Policy "<policy name>" -RestrictAccess <Hashtable[]> is documented automation for auditing or blocking file uploads in Edge for Business. | Found: Searched: New-DlpComplianceRule RestrictAccess UploadFile file upload setting Browser. Read New-DlpComplianceRule, including RestrictAccess and Example 4: the description is a placeholder and the example applies UploadText to an Entra application, not file uploads in Edge. | Fix: Set controls[1].api to null and replace its rendered command with 'Not yet documented'. Keep the narrowly worded note about the UploadText example and the open question about the file-upload setting; the reference at https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancerule does not establish this operation for file-upload enforcement.
- [contradicted, blocker] What's changing; Open questions: file conditions / absence: Microsoft Learn does not document the file-size and file-type conditions described by the roadmap for this protection. | Found: Conditions unmanaged cloud apps support ... Content contains ... File extension is ... File size is greater than ... File type is | Fix: Replace the absence sentence with 'The DLP policy reference lists File size is greater than, File type is and File extension is among the conditions supported for unmanaged cloud apps.' Cite https://learn.microsoft.com/purview/dlp-policy-reference. Narrow the first open question to 'What values do File size is greater than and File type is accept for unmanaged-app rules enforced in Edge for Business?' | Source: https://learn.microsoft.com/purview/dlp-policy-reference
- [contradicted, blocker] Why it matters: first paragraph / behaviour: Without a file-upload inline DLP policy, the organisation has no record of users uploading sensitive spreadsheets or PDFs. | Found: Microsoft Edge enforces admin-configured policies for sensitive files, and records audit events for non-compliant activities. ... File Upload: Protect sensitive file upload to unauthorized cloud locations. | Fix: Remove 'and the organisation has no record of it' from the first paragraph of Why it matters. Existing Endpoint DLP can record file-upload events; https://learn.microsoft.com/purview/collection-policies-policy-reference also documents browser detection of file uploads independently of an inline DLP blocking rule. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-security-dlp
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance: Before rollout; Governance controls table / consistency: The checklist asks administrators to inventory Endpoint DLP file-upload policies, but no controls-table row represents that control. | Found: List the Endpoint DLP policies that already govern file uploads for the same users. / The table contains only Edge policy enforcement, file-upload rule actions and activation resync. | Fix: Remove the checklist sentence 'List the Endpoint DLP policies that already govern file uploads for the same users.' Keep the documented Endpoint DLP priority statement elsewhere; do not add a control row.
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The checklist asks administrators to review browser-filtered upload events in activity explorer, but the table has no monitoring row. | Found: Review upload events in activity explorer, filtered by enforcement plane set to browser, before you switch the action to block. / The controls table has no activity explorer row. | Fix: Remove that activity explorer checklist bullet; do not add a control row as part of this correction.
-->
