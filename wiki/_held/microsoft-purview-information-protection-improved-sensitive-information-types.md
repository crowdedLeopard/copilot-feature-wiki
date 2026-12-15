---
title: "Microsoft Purview: improved built-in classifiers for detecting sensitive data"
slug: "microsoft-purview-information-protection-improved-sensitive-information-types"
roadmapId: 579195
topic: "governance"
products: ["Microsoft Purview"]
summary: "Microsoft plans ongoing improvements to its built-in Purview classifiers so they detect sensitive data more precisely. Learn gives no detail yet; owners of DLP, labelling and retention policies that use them should plan to retest."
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
action: "prepare"
licensing:
  model: "included"
  notes: "For Microsoft 365 and Windows/macOS endpoint assets, Purview uses the Microsoft 365 E3/E5/A5/F5/G5 per-user licensing model. An E5 licence is required for credential scanning SITs. No licensing specific to these improvements is published."
audiences: ["compliance","security","m365-admin"]
tags: ["purview","classifiers","sensitive-information-types","information-protection","dlp","auto-labeling"]
sources:
  - title: "Microsoft 365 Roadmap 579195"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=579195"
    kind: "roadmap"
  - title: "Microsoft Purview classifiers overview"
    url: "https://learn.microsoft.com/purview/data-classification-overview"
    kind: "learn"
  - title: "Learn about sensitive information types"
    url: "https://learn.microsoft.com/purview/sit-sensitive-information-type-learn-about"
    kind: "learn"
  - title: "Learn about trainable classifiers"
    url: "https://learn.microsoft.com/purview/trainable-classifiers-learn-about"
    kind: "learn"
  - title: "Get started with trainable classifiers"
    url: "https://learn.microsoft.com/purview/trainable-classifiers-get-started-with"
    kind: "learn"
  - title: "Create custom sensitive information types"
    url: "https://learn.microsoft.com/purview/sit-create-a-custom-sensitive-information-type"
    kind: "learn"
  - title: "Customize a built-in sensitive information type"
    url: "https://learn.microsoft.com/purview/sit-customize-a-built-in-sensitive-information-type"
    kind: "learn"
  - title: "Learn about Microsoft Purview billing models"
    url: "https://learn.microsoft.com/purview/purview-billing-models"
    kind: "learn"
  - title: "What's new in Microsoft Purview"
    url: "https://learn.microsoft.com/purview/whats-new"
    kind: "learn"
  - title: "Which classifiers exist, their classified item counts and how many policies use each (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/get-dlpsensitiveinformationtype?view=exchange-ps"
    kind: "learn"
  - title: "Custom copies of built-in sensitive information types (PowerShell)"
    url: "https://learn.microsoft.com/purview/sit-create-a-custom-sensitive-information-type-in-scc-powershell"
    kind: "learn"
videos: []
related: ["classifiers","sensitive-information-types","microsoft-purview-unified-classification-management-experience","auto-labeling","microsoft-purview-data-loss-prevention-file-testing-against-sensitive-information-c-557554"]
controls:
  - governs: "Which classifiers exist, their classified item counts and how many policies use each"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Information Protection > Classifiers"
      docs: "https://learn.microsoft.com/purview/data-classification-overview"
    api:
      kind: "powershell"
      call: "Get-DlpSensitiveInformationType -Identity \"Credit Card Number\" | Format-List"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/get-dlpsensitiveinformationtype?view=exchange-ps"
    note: "The new Classifiers page is in preview. The cmdlet runs in Security & Compliance PowerShell, lists sensitive information types only and changes nothing."
  - governs: "Custom copies of built-in sensitive information types"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Information Protection > Classifiers > Sensitive info types > sensitive information type > Copy"
      docs: "https://learn.microsoft.com/purview/sit-create-a-custom-sensitive-information-type"
    api:
      kind: "powershell"
      call: "New-DlpSensitiveInformationTypeRulePackage -FileData ([System.IO.File]::ReadAllBytes('PathToUnicodeXMLFile'))"
      docs: "https://learn.microsoft.com/purview/sit-create-a-custom-sensitive-information-type-in-scc-powershell"
    note: "Creates a custom SIT you own; it does not edit the built-in one. Some SITs can't be copied, and named entity SITs can't be edited or copied."
  - governs: "Opting in to, opting out of or delaying the improved built-in classifiers"
    scope: "tenant"
    ui: null
    api: null
    note: "No setting is documented at the time of writing (December 2026)."
confidence: "medium"
created: "2026-11-20"
updated: "2026-12-15"
roadmapModified: "2026-12-15T00:25:19"
changes:
  - date: "2026-11-20"
    note: "New briefing: roadmap plans improved built-in sensitive information types; Learn gives no detail yet, so the page covers how SITs work today and what to retest."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 49 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-20"
    note: "Corrected after verification: removed the claim that the SIT list shows which SITs policies use, aligned the checklist with the controls table, and set licensing to the published Microsoft 365 per-user model."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 52 statements confirmed"
  - date: "2026-11-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 56 statements confirmed"
  - date: "2026-12-15"
    note: "Roadmap retitled to built-in classifiers, with one target of January CY2027 and no separate preview date; page now covers pretrained trainable classifiers and the preview Classifiers page that shows which policies use each classifier."
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 67 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 3
verification:
  status: "held"
  date: "2026-12-15"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 67
  confirmed: 64
  unconfirmed: 2
  contradicted: 1
  attempts: 1
  hash: "e6125598b1fe283fa46e26ee449a6119"
---

## What's changing

The Microsoft 365 roadmap item says Microsoft is improving its built-in classifiers "to identify sensitive data more precisely and reliably", and that "these improvements will be on an ongoing basis". In Microsoft Purview, classifiers are what recognise sensitive content. Microsoft Learn lists sensitive information types (SITs, pattern-based detectors for things such as social security, credit card or bank account numbers) and pretrained trainable classifiers (machine-learning models that Microsoft provides ready to use) among the classification types.

Microsoft Learn does not describe these improvements at the time of writing (December 2026), so which classifiers change, and how their detection changes, is not stated. What follows about behaviour is the roadmap's description plus what Learn documents about classifiers in general. Learn documents that built-in SITs are created by Microsoft, show up in the Purview portal by default and can't be edited, though they can be copied as templates for custom SITs.

The roadmap record gives the status as In development, with a target of January CY2027 and release phases General Availability and Preview. It lists Worldwide (Standard Multi-Tenant) and the Web platform. These are Microsoft's targets, not commitments.

## Why it matters

Built-in classifiers are inputs to other controls. Learn lists Data Loss Prevention policies, sensitivity labels, retention labels and insider risk management among the places SITs are used, and lists auto-labeling, auto-applied retention labels, communication compliance and data loss prevention as places classifiers can be used as a condition. A change in what a built-in classifier matches therefore changes what those policies see, in whichever direction the improvement goes.

Microsoft has not stated what happens on arrival, or whether existing policies pick up improved definitions without an admin acting. Because the roadmap describes the improvements as ongoing, expect more than one shift in match counts rather than a single cut-over, and keep a baseline to compare against.

## Risk assessment

**Data exposure**
- Built-in SITs and pretrained trainable classifiers are referenced by DLP, labelling, retention and other policies. If improved definitions match differently, the items those policies block, label or retain can change, and the roadmap does not say whether matches increase or decrease.
- Learn says classifiers only work with items that aren't encrypted, so the improvements are not a reason to expect new detection in encrypted content.

**Security & identity**
- No change is described: the roadmap names no new permission, identity or connection.

**Autonomy & actions**
- A classifier detects; what happens next comes from the policy that uses it. A shift in matches changes how often those policies fire, with no change to the policies themselves.

**Change & support**
- Built-in SITs can't be edited, so an organisation that wants to keep a detection exactly as it is has to rely on a custom copy, and Learn lists SITs that can't be copied.
- Learn states that Microsoft Customer Service & Support can't assist with creating custom classifications or regular expression patterns, which matters if the response to changed matching is to build custom copies.

## Cost and licensing

For Microsoft 365 and Windows/macOS endpoint assets, Microsoft Purview uses the Microsoft 365 E3/E5/A5/F5/G5 per-user licensing model, according to the [Microsoft Purview billing models page](https://learn.microsoft.com/purview/purview-billing-models). The [sensitive information types page](https://learn.microsoft.com/purview/sit-sensitive-information-type-learn-about) says an E5 licence is required to use credential scanning SITs. The pages for creating custom SITs and custom trainable classifiers point to Microsoft 365 licensing guidance without naming a licence.

A licence or meter specific to these improvements is not yet published. The indirect cost is admin time to retest the policies that use built-in classifiers, each time Microsoft ships an improvement.

## Scope

The roadmap record lists Worldwide (Standard Multi-Tenant) and the Web platform, with release phases General Availability and Preview and a target of January CY2027.

Which classifiers are in scope and whether the improvements reach tenants automatically are not stated. Learn says access to the Classifiers page comes from a Microsoft Entra role (Global administrator, Compliance administrator, Security administrator or Compliance data administrator) or from Purview role groups such as Information Protection Admins and Information Protection Readers.

## Governance guidance

### Before rollout
- List the built-in classifiers your policies depend on, using the Classifiers page in the Microsoft Purview portal, which shows how many policies use each classifier (first row of the controls table).
- Record the Classified items count for each of those classifiers as a baseline.
- Tell DLP, labelling, retention and communication compliance owners that match counts may change from January CY2027 and again later.

### At rollout
- Watch Message center and the What's new in Microsoft Purview page for a notice that names the affected classifiers and any admin action.
- Compare Classified items counts on the Classifiers page with the baseline for the classifiers your policies use.

### After rollout
- Review any custom copies of built-in SITs (second row of the controls table) and decide whether each is still needed or should be rebuilt from the improved built-in SIT.
- Check on the Classifiers page which policies still use each improved classifier before replacing it in a policy with a custom copy.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which classifiers exist, their classified item counts and how many policies use each</strong><br><small>Tenant</small><br><small class="controls__note">The new Classifiers page is in preview. The cmdlet runs in Security &amp; Compliance PowerShell, lists sensitive information types only and changes nothing.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Information Protection › Classifiers <a href="https://learn.microsoft.com/purview/data-classification-overview" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Get-DlpSensitiveInformationType -Identity &quot;Credit Card Number&quot; | Format-List</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/get-dlpsensitiveinformationtype?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Custom copies of built-in sensitive information types</strong><br><small>Tenant</small><br><small class="controls__note">Creates a custom SIT you own; it does not edit the built-in one. Some SITs can't be copied, and named entity SITs can't be edited or copied.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Information Protection › Classifiers › Sensitive info types › sensitive information type › Copy <a href="https://learn.microsoft.com/purview/sit-create-a-custom-sensitive-information-type" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DlpSensitiveInformationTypeRulePackage -FileData ([System.IO.File]::ReadAllBytes('PathToUnicodeXMLFile'))</code> <a href="https://learn.microsoft.com/purview/sit-create-a-custom-sensitive-information-type-in-scc-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Opting in to, opting out of or delaying the improved built-in classifiers</strong><br><small>Tenant</small><br><small class="controls__note">No setting is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Built-in SITs can't be edited, so the documented controls are for inspecting classifiers and for creating custom copies you own. The new Classifiers page is in preview, and Learn says its features might change before general availability. Get-DlpSensitiveInformationType reads sensitive information types and does not change them; it does not cover trainable classifiers.

Microsoft Learn documents no setting to opt in to, opt out of or delay these improvements at the time of writing (December 2026), which is why the third row has no surface.

## Open questions

- Which built-in classifiers are being improved, SITs, pretrained trainable classifiers or both, and what changes in their detection? Watch the What's new in Microsoft Purview page and Message center.
- Do improved definitions replace the current ones in existing DLP, labelling and retention policies automatically, or are they added alongside them?
- Will Microsoft announce each ongoing improvement separately, so policy owners know when to retest?
- Do later Microsoft changes to a built-in SIT reach custom copies made from it?
- Is there a licence requirement specific to the improvements, or a tenant control to delay them? Watch the classifiers overview page and Microsoft 365 licensing guidance.

<!-- rationale
risk: Medium. Built-in classifiers feed DLP, labelling, retention and other policies, so a change in what they match can change which items those policies act on; Microsoft has not said how the improvements reach existing policies.
cost: Low. The only cost the sources show is admin time to retest policies; a licence or meter specific to the improvements is not yet published.
impact: Low. Compliance and security admins would notice match counts shift; the roadmap item describes no end-user screen or setting.
-->

<!-- verifier-findings (2026-12-15, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Data exposure, second bullet / behaviour: Classifiers in general only work with unencrypted items. | Found: SharePoint and OneDrive recognize the label and can now process the contents of the encrypted file. ... eDiscovery supports full-text search for these files and data loss prevention (DLP) policies support content in these files. | Fix: Replace the entire second Data exposure bullet with: 'Learn says trainable classifiers only work with items that are not encrypted.' Keep the citation to https://learn.microsoft.com/purview/trainable-classifiers-learn-about. That page's limitation must not be extended to SITs or all Purview classification. | Source: https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files
- [unsupported, major] Risk assessment: Change & support, first bullet / behaviour: A custom copy is a way to keep a built-in SIT's detection exactly as it is. | Found: Searched: 'Purview custom copy built in sensitive information type functions Microsoft updates definitions preserved'. Read SIT creation, customization and PowerShell creation pages; they document copies and references to built-in functions, not an exact-detection preservation guarantee. | Fix: Replace the first Change & support bullet with: 'Built-in SITs cannot be edited. Learn documents creating custom copies of supported SITs and lists SITs that cannot be copied.' This is supported by https://learn.microsoft.com/purview/sit-create-a-custom-sensitive-information-type and https://learn.microsoft.com/purview/sit-sensitive-information-type-learn-about.
- [unsupported, blocker] controls[0].api; Governance controls table, first row / command: The displayed Get-DlpSensitiveInformationType call automates the first row's inventory, classified-item counts and policy-usage counts. | Found: Searched: 'Get-DlpSensitiveInformationType classified items count policies count properties'. Read its complete command reference and classifiers overview; the command documents SIT definitions and properties, not classified-item or policy-usage counts. | Fix: Change controls[0].governs and its rendered table heading to 'Which sensitive information types exist'. Keep the existing command and its SIT-only note. Retain the prose about classified-item counts and policy dependencies, which correctly directs readers to the Classifiers page rather than this command.
-->
