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
  - title: "Data Loss Prevention policy reference"
    url: "https://learn.microsoft.com/purview/dlp-policy-reference"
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
      path: "Data loss prevention > Policies > Create policy > Inline web traffic > Custom > Custom policy > Add cloud apps > Adaptive app scopes > All unmanaged AI apps > Edit scope > Choose where to enforce the policy > Edge for Business"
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
      path: "Data loss prevention > Policies > Create policy > Inline web traffic > Custom > Custom policy > Add cloud apps > Adaptive app scopes > All unmanaged AI apps > Edge for Business > Customize advanced DLP rules > Create rule > Actions"
      docs: "https://learn.microsoft.com/purview/dlp-create-policy-block-to-ai-via-edge"
    api: null
    note: "Under Actions, add Restrict browser and network activities > File uploaded to or shared with cloud or AI app. The reference example uses @{setting=\"UploadText\";value=\"Block\"}; it does not show the file-upload setting."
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
updated: "2026-11-30"
roadmapModified: "2026-02-10T00:15:36"
changes:
  - date: "2026-11-29"
    note: "New briefing: file-upload protection for unmanaged AI apps in Edge for Business, with its licensing, browser-blocking side effects and controls."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 60 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected the file-upload rule path, marked its PowerShell side Not yet documented, stated the file size and file type conditions from the DLP policy reference, and removed two checklist items and an unsupported claim about missing records."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 70 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Added that users must sign in to managed devices with their work or school account for the all-profile protection, and added the Edit scope step to the policy wizard path."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 75 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2026-11-30"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 75
  confirmed: 74
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "f2e6cb3e69ad8191b213b2fee53cc55e"
---

## What's changing

Microsoft Purview data loss prevention (DLP) policies that run inside Microsoft Edge for Business can now act on **files** that users upload to consumer generative AI apps, as well as on the text they paste or type. The roadmap item says policies can target file-specific conditions such as file size, file type and sensitive information types, and can audit or block the upload for users in Edge on Intune-managed Windows devices.

Microsoft Learn's activity table for Edge for Business lists **Upload file** with the supported actions "allow, block, both actions audited", and the setup guide for unmanaged AI apps includes the rule action **File uploaded to or shared with cloud or AI app > Block** next to the text action. The policy is built in the Microsoft Purview portal as an **Inline web traffic** policy enforced in **Edge for Business**. It covers the supported unmanaged apps listed on Learn, including ChatGPT (consumer), Google Gemini, DeepSeek and Perplexity AI. On Intune-managed Windows devices where users sign in to the device using their work or school account, these policies apply across work, personal and InPrivate Edge browser profiles. Purview evaluates files up to 3 MB for uploadFile. Sensitivity labels can also be used as a condition for uploaded files in inline web traffic, for .docx, .xlsx, .pptx, .pdf, .pfile and .eml files.

File protection is applied through DLP policies an administrator creates. When you activate such a policy, Purview creates the required Edge configuration policies and Intune policies and assigns the included users. The [DLP policy reference](https://learn.microsoft.com/purview/dlp-policy-reference) lists File size is greater than, File type is and File extension is among the conditions supported for unmanaged cloud apps.

The roadmap item is **Launched**, with Preview in November CY2025 and General Availability targeted for January CY2026, in the Worldwide (Standard Multi-Tenant) cloud on the Web platform.

## Why it matters

Until a policy covers file uploads, users on managed devices can attach a spreadsheet or PDF that holds customer or financial data to a consumer AI chat. This change gives security teams the same in-browser control for files that they already had for prompts, without onboarding the device to Endpoint DLP. Nothing changes until someone creates or extends a policy.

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

- **Devices:** Windows 10 and Windows 11 desktop devices managed by Microsoft Intune. Users must sign in to the device using their work or school account. The roadmap gives the same Intune-managed Windows scope.
- **Browser:** the two latest stable versions of Edge for Business, starting with version 158, according to the Learn page.
- **Apps:** the unmanaged apps listed on the Learn page, including ChatGPT (consumer), Google Gemini, DeepSeek, Grok (xAI) and Perplexity AI. The **All unmanaged AI apps** adaptive app scope covers only the supported apps.
- **Out of scope:** B2B guest users, and tenants that use Intune multi-admin approval.
- **Roles to activate:** besides Purview DLP permissions, Directory Reader, Microsoft Edge administration and Microsoft Intune administration.
- **Cloud:** Worldwide (Standard Multi-Tenant) on the roadmap record. Platform: Web.

## Governance guidance

### Before rollout
- Confirm with the device team that every in-scope user is on an Intune-managed Windows 10 or 11 device and signs in to the device using their work or school account. Also confirm that the tenant does not use Intune multi-admin approval, which this protection doesn't support.
- Decide what happens to Firefox, Chrome and other browsers for users in scope, because a **Block** action blocks those browsers at device level.
- Arrange for an administrator with Directory Reader, Microsoft Edge administration and Microsoft Intune administration to save the first policy, so that the automatic activation completes.

### At rollout
- Create an **Inline web traffic** policy enforced in **Edge for Business**, scoped to a pilot group. Set **File uploaded to or shared with cloud or AI app** in the rule's actions, and choose **Run the policy in simulation mode**.
- Check for a sync error in Purview. If one appears, run **Sync now** from the Microsoft 365 admin center.

### After rollout
- Tell users in scope about the browser restriction and the B2B guest gap.
- Check that a block aimed at a consumer app does not catch a sanctioned enterprise version on the same URL.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a DLP policy is enforced in Edge for Business for unmanaged AI apps</strong><br><small>User</small><br><small class="controls__note">Security &amp; Compliance PowerShell. Users and groups are scoped in the wizard with Edit scope. The wizard's Policy mode page offers Run the policy in simulation mode.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data loss prevention › Policies › Create policy › Inline web traffic › Custom › Custom policy › Add cloud apps › Adaptive app scopes › All unmanaged AI apps › Edit scope › Choose where to enforce the policy › Edge for Business <a href="https://learn.microsoft.com/purview/dlp-create-policy-block-to-ai-via-edge" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DlpCompliancePolicy -Name &quot;&lt;policy name&gt;&quot; -EnforcementPlanes @(&quot;Browser&quot;)</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether matching file uploads to AI apps are audited or blocked</strong><br><small class="controls__note">Under Actions, add Restrict browser and network activities &gt; File uploaded to or shared with cloud or AI app. The reference example uses @{setting=&quot;UploadText&quot;;value=&quot;Block&quot;}; it does not show the file-upload setting.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data loss prevention › Policies › Create policy › Inline web traffic › Custom › Custom policy › Add cloud apps › Adaptive app scopes › All unmanaged AI apps › Edge for Business › Customize advanced DLP rules › Create rule › Actions <a href="https://learn.microsoft.com/purview/dlp-create-policy-block-to-ai-via-edge" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Re-running activation of the Edge and Intune policies when automatic sync fails</strong><br><small>Tenant</small><br><small class="controls__note">Activation needs Directory Reader, Microsoft Edge administration and Microsoft Intune administration.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Edge › Monitoring › Microsoft Purview DLP protections › Sync now <a href="https://learn.microsoft.com/deployedge/microsoft-edge-dlp-purview-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The policy wizard in the Microsoft Purview portal is the control. Purview creates the Edge configuration policies and Intune policies behind it. You can view them in the Microsoft 365 admin center under **Settings > Microsoft Edge > Configuration policies** and in the Intune admin center under **Devices > Configuration**. Policy sync status shows N/A for DLP policies that use the built-in Edge for Business protections. Endpoint DLP policies for the same user, context and action take priority.

## Open questions

- What values do File size is greater than and File type is accept for unmanaged-app rules enforced in Edge for Business? Watch the Learn page on DLP for cloud apps in Edge for Business.
- Is a file larger than the 3 MB evaluation limit allowed, blocked or audited without inspection?
- Which `-RestrictAccess` setting name does `New-DlpComplianceRule` take for file uploads in Edge for Business? The reference example shows only `UploadText`.
- Will tenants that use Intune multi-admin approval be supported, and how will Microsoft announce it in Message center?

<!-- rationale
risk: Medium. The control only applies once a policy exists, but a blocking policy also blocks Firefox and other browsers for every user in scope, and Purview evaluates uploaded files only up to 3 MB.
cost: Low. The Purview service description lists inline DLP for cloud apps in the browser as included in Microsoft 365 E5/A5, Office 365 E5/A5 and the Purview suites. The cost is admin time and Intune management of devices.
impact: Medium. Only the users and groups a policy targets notice anything: blocked uploads in Edge for Business, and other browsers restricted on their managed devices.
-->

<!-- verifier-findings (2026-11-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters / behaviour: The 3 MB evaluation limit means a blocking policy is not a complete barrier for large files. | Found: Searched: Purview Edge unmanaged AI file upload larger than 3 MB limit allow blocked price meter. Read dlp-browser-dlp-learn and dlp-policy-reference: the evaluation limit is stated, but neither specifies that oversized uploads bypass blocking. | Fix: Replace the sentence with: 'Microsoft documents a 3 MB evaluation limit but does not state what happens to larger files.' The limit is at https://learn.microsoft.com/purview/dlp-browser-dlp-learn; do not turn the unspecified outcome into a statement that large files bypass blocking.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The printed Purview policy-wizard path reaches the Edge for Business enforcement control. | Found: Select Custom from the Categories list and then select Custom policy from the Regulations list. Select Edit scope. On the Choose where to enforce the policy step, select Edge for Business. | Fix: Expand the omitted headings and user-scoping steps: Microsoft Purview portal > Data loss prevention > Policies > Create policy > Inline web traffic > Categories > Custom > Regulations > Custom policy > Add cloud apps > Adaptive app scopes > All unmanaged AI apps > Edit scope > Include only specific > Add inclusions > group > Choose where to enforce the policy > Edge for Business. This is the documented specific-group route at https://learn.microsoft.com/purview/dlp-create-policy-block-to-ai-via-edge; omitted scope selection is not a wrong destination. | Source: https://learn.microsoft.com/purview/dlp-create-policy-block-to-ai-via-edge
- [supported, minor] controls[1].ui; Governance controls table / admin-path: The printed file-upload rule path reaches the Actions section of the policy wizard. | Found: On the Define policy settings page, the Create or customize advanced DLP rules option should already be selected. ... On the Customize advanced DLP rules page, select + Create rule. ... Under Actions, add an action | Fix: Expand the omitted headings, scope-selection route and final action: Microsoft Purview portal > Data loss prevention > Policies > Create policy > Inline web traffic > Categories > Custom > Regulations > Custom policy > Add cloud apps > Adaptive app scopes > All unmanaged AI apps > Edit scope > Include only specific > Add inclusions > group > Choose where to enforce the policy > Edge for Business > Define policy settings > Create or customize advanced DLP rules > Customize advanced DLP rules > Create rule > Actions > Restrict browser and network activities > File uploaded to or shared with cloud or AI app > Block. The documented advanced-rules option is already selected, and the printed path stops on the correct rule section; see https://learn.microsoft.com/purview/dlp-create-policy-block-to-ai-via-edge. | Source: https://learn.microsoft.com/purview/dlp-create-policy-block-to-ai-via-edge
-->
