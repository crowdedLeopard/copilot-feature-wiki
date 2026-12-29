---
title: "Copilot in Word on the web: Suggestions tab in the document summary"
slug: "m365-copilot-content-suggestions-in-word"
roadmapId: 495828
topic: "m365-copilot"
products: ["Word","Microsoft Copilot (Microsoft 365)"]
summary: "Word on the web adds a Suggestions tab to the Copilot summary at the top of a document, offering ideas to improve its content. No new admin control is documented; review licensing and DLP coverage."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "July CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "mixed"
  notes: "Copilot in Word is available to Microsoft 365 Copilot (Basic) users without the add-on licence and fully with the add-on. Microsoft has not said which tier receives the Suggestions tab."
audiences: ["m365-admin","compliance","change-adoption","end-user"]
tags: ["m365-copilot","word","licensing","dlp","sensitivity-labels","purview"]
sources:
  - title: "Microsoft 365 Roadmap 495828"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=495828"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes (previous year)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "Microsoft 365 Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Use sensitivity labels in Office apps"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-office-apps"
    kind: "learn"
  - title: "Minimum versions for sensitivity labels in Microsoft 365 Apps"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-versions"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Whether Copilot can process files with specified sensitivity labels (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy"
    kind: "learn"
  - title: "Which users have the Microsoft 365 Copilot add-on licence (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users have the Microsoft 365 Copilot add-on licence (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["microsoft-purview-data-loss-prevention-to-prevent-m365-copilot-processing-content-with-sen","sensitivity-labels","licensing"]
controls:
  - governs: "Tenant or user switch for the Copilot summary's Suggestions tab in Word on the web"
    scope: "tenant"
    ui: null
    api: null
    note: "No setting found on the Copilot settings page or in the Copilot policy documentation."
  - governs: "Whether Copilot can process files with specified sensitivity labels"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DlpComplianceRule -RestrictAccess @(@{setting=\"ExcludeContentProcessing\";value=\"Block\"})"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy"
    note: "Use the Content contains > Sensitivity labels condition. Evaluated at file open in Word. Requires Purview DLP licensing."
  - governs: "Which users have the Microsoft 365 Copilot add-on licence"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Governs the add-on licence; Basic users can use Copilot in Word without it."
confidence: "low"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2025-06-30T23:00:15"
changes:
  - date: "2026-12-02"
    note: "New briefing for the Suggestions tab in the Copilot summary in Word on the web."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 35 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-02"
    note: "Corrected: Microsoft documents that users can hide the Copilot summary; narrowed the missing control and open question to the Suggestions tab, and completed two admin paths."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 36 statements confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 41 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 39 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 37 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 37
  confirmed: 36
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "4a52536fa3f959b28988d4507a096b8f"
---

## What's changing

Word on the web is getting a **Suggestions** tab in the Copilot summary that appears at the top of a document. According to the roadmap item, selecting the tab gives suggestions on how to improve the document's content.

The tab extends the automatic document summary. Microsoft's 2025 release notes describe Copilot generating a summary when a user opens a document in Word, and other entries describe key statistics in an **Understanding** tab and an audio overview from the **Summary** tab. Microsoft Learn does not yet have a page for the Suggestions tab itself, so details beyond the roadmap description (what kinds of suggestions it gives and whether users can apply them directly) are not published.

The roadmap lists the item as in development for general availability on the web, in the Worldwide (Standard Multi-Tenant) cloud, with a July CY2025 target. That date has passed and the status has not been updated.

## Why it matters

Users who already see the Copilot summary will get editorial advice on their documents without opening the Copilot chat pane, which may increase how often Copilot reads document content. Change and adoption teams should expect questions about where the suggestions come from and how reliable they are.

No tenant setting is documented for the summary or this tab, so the existing controls for Copilot in Word (licensing and Purview DLP) decide who sees it and which files it can process.

## Risk assessment

**Data exposure**
- The suggestions are based on the open document, which the user can already read.
- A Purview DLP policy on the Copilot location can stop Copilot skills in Word for files with specified sensitivity labels; this is evaluated when the file is opened.

**Security & identity**
- No new identity or permission model is described; Copilot works on content the signed-in user has open.

**Autonomy & actions**
- The roadmap describes suggestions, not automatic edits. Whether a suggestion can be applied in one click is not documented.

**Change & support**
- A new tab appears in a summary that users may already see on file open; expect helpdesk questions about the quality of suggestions.
- The target date has passed while the item is still in development, so the timing is uncertain.

## Cost and licensing

Microsoft describes two ways to use Copilot in Word: Microsoft 365 Copilot (Basic), for users without the add-on licence who can use Copilot capabilities inside apps such as Word, and the Microsoft 365 Copilot add-on licence, which gives the full experience. Microsoft has not published which of these includes the Suggestions tab.

The DLP control that stops Copilot processing labelled files is included in Microsoft 365 E5/A5 and some Purview and Information Protection plans, but not in Microsoft 365 E3, Office 365 E3 or the Business plans. Budget for that if you need it.

## Scope

- **Platform:** Word on the web.
- **Cloud:** Worldwide (Standard Multi-Tenant), according to the roadmap; no government clouds are listed.
- **Users:** people who can use Copilot in Word; whether this includes Basic users without the add-on licence is not stated.
- **Release:** general availability; status in development, target July CY2025.

## Governance guidance

### Before rollout
- Confirm which users have the Microsoft 365 Copilot add-on licence and which use Copilot in Word without it.
- Review Purview DLP policies on the Microsoft Copilot, Copilot Chat, and Copilot Cowork location for the sensitivity labels that should not be processed.
- Brief helpdesk and adoption teams that suggestions are proposals the author needs to check.

### At rollout
- Check in a test document on Word on the web that the Suggestions tab appears, and note which licence tier the test user has.
- Open a file with a DLP-protected label and confirm Copilot skills are disabled.

### After rollout
- Watch the roadmap and Message Center for a default state, licensing detail or a new admin setting.
- Gather user feedback on whether the suggestions are useful and accurate.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant or user switch for the Copilot summary's Suggestions tab in Word on the web</strong><br><small>Tenant</small><br><small class="controls__note">No setting found on the Copilot settings page or in the Copilot policy documentation.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot can process files with specified sensitivity labels</strong><br><small>Tenant</small><br><small class="controls__note">Use the Content contains &gt; Sensitivity labels condition. Evaluated at file open in Word. Requires Purview DLP licensing.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › + Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DlpComplianceRule -RestrictAccess @(@{setting=&quot;ExcludeContentProcessing&quot;;value=&quot;Block&quot;})</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users have the Microsoft 365 Copilot add-on licence</strong><br><small>User</small><br><small class="controls__note">Governs the add-on licence; Basic users can use Copilot in Word without it.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

No tenant or user setting specifically for the Suggestions tab is documented, and the Copilot settings page in the Microsoft 365 admin center does not list one. Microsoft documents that users can hide the existing summary. Assigning the add-on licence decides who gets the full Copilot experience in Word, but Basic users can use some Copilot features in Word without it. The DLP policy needs Purview DLP licensing and applies to labelled files at file open. The sensitivity-label setting `BlockContentAnalysisServices` is listed as not available for the web, so it does not cover this feature.

## Open questions

- Is the Suggestions tab available to Microsoft 365 Copilot (Basic) users, or to add-on licence holders alone?
- Is the Suggestions tab on by default, and will there be an admin or user setting specifically for that tab?
- Can users apply a suggestion directly to the document, or just read it?
- When will the item reach general availability, given the July CY2025 target has passed?
- Will the tab come to Word for Windows and Mac?

<!-- rationale
risk: Low. The tab works on the document the user already has open and only proposes changes; Purview DLP can stop Copilot processing labelled files in Word.
cost: Low. Copilot in Word is offered to users without the Microsoft 365 Copilot add-on and in full with it; which tier includes the Suggestions tab is not published.
impact: Medium. Word on the web users who see the Copilot summary at the top of a document will notice a new tab, but they have to select it to see suggestions.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls table / admin-path: The Purview route is Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork. | Found: Go to Data Loss Prevention > Policies and select + Create policy. ... Select the Custom template, then Custom policy. ... On the Locations page, set the Microsoft Copilot, Copilot Chat, and Copilot Cowork location to on. | Fix: Keep the printed path and append to controls[1].note: 'This path enables the policy location; in the rule, use Content contains > Sensitivity labels with Prevent Copilot and Cowork from processing content.' The cited page documents this condition and action; the route currently stops early on the correct page. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
- [supported, minor] Cost and licensing; controls[1].note; Governance controls / licensing: Labelled-file Copilot DLP requires Purview DLP licensing and is included in Microsoft 365 E5/A5 and some Purview and Information Protection plans. | Found: Microsoft 365 E5/A5, Microsoft Purview Suite/EDU/FLW and Microsoft Defender + Purview Suite FLW, Microsoft 365 E5/A5/F5 Information Protection and Governance ... Purview Data Loss Prevention (DLP) to restrict Copilot from processing files and emails ... Included | Fix: Append to the DLP licensing paragraph: 'The DLP setup page also says the tenant must have an E5 licence to configure Content contains > Sensitivity labels; check that requirement alongside the service-description plan table.' Cite https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about, which states 'Your tenant must have an E5 license to configure the following DLP controls' and lists this condition. | Source: https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description
- [unsupported, minor] rationale: risk / behaviour: The tab only proposes changes. | Found: Searched: Word Copilot summary "Suggestions" tab default license apply suggestions; "Suggestions tab" Copilot Word license apply. Read roadmap, 2025 release notes and document-summary support page; no source establishes that proposals are the tab's only behaviour. | Fix: Replace the risk rationale with: 'Low. The roadmap describes content-improvement suggestions for the document the user has open; Purview DLP can stop Copilot processing labelled files in Word.'
-->
