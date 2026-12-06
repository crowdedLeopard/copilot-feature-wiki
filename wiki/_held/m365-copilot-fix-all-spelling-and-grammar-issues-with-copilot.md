---
title: "Word for the web: Copilot fixes all spelling and grammar issues in one action"
slug: "m365-copilot-fix-all-spelling-and-grammar-issues-with-copilot"
roadmapId: 483954
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)","Word"]
summary: "Copilot-licensed users of Word for the web can apply every spelling and grammar correction in a selection at once, then keep or undo them. English only. No feature-specific admin setting is documented."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "May CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "none"
licensing:
  model: "add-on"
  notes: "Microsoft's announcement says users need a Copilot licence. Microsoft Learn says Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible plans. No separate charge for this quick action is published."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["m365-copilot","word","licensing","dlp","sensitivity-labels"]
sources:
  - title: "Microsoft 365 Roadmap 483954"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=483954"
    kind: "roadmap"
  - title: "Fix spelling and grammar faster with Microsoft 365 Copilot in Word for the web"
    url: "https://techcommunity.microsoft.com/blog/Microsoft365InsiderBlog/fix-spelling-and-grammar-faster-with-microsoft-365-copilot-in-word-for-the-web/4450625"
    kind: "blog"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "License options for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/copilot-license-options"
    kind: "learn"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Which users hold a Copilot licence, which the feature requires (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Copilot licence, which the feature requires (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Whether Copilot processes files with chosen sensitivity labels, including in Word (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "Whether Copilot processes files with chosen sensitivity labels, including in Word (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    kind: "learn"
videos: []
related: ["m365-copilot-copilot-can-edit-your-document-by-default-in-word","licensing","sensitivity-labels","m365-copilot-content-suggestions-in-word"]
controls:
  - governs: "Whether the Fix spelling and grammar quick action is available, separately from Copilot"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for this quick action alone at the time of writing (December 2026)."
  - governs: "Which users hold a Copilot licence, which the feature requires"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "At least License Administrator or User Administrator. Removing the licence removes all Copilot features in Word, not only this action."
  - governs: "Whether Copilot processes files with chosen sensitivity labels, including in Word"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DLPComplianceRule -Name \"Copilot Rule\" -Policy \"Copilot Policy\" -AdvancedRule $advrule -RestrictAccess @(@{setting=\"ExcludeContentProcessing\";value=\"Block\"})"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    note: "Rule: Content contains > Sensitivity labels, action Prevent Copilot and Cowork from processing content. Included in Microsoft 365 E5/A5 and Office 365 E5/A5; not in E3 or Business plans."
confidence: "medium"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2025-05-29T23:00:52"
changes:
  - date: "2026-12-06"
    note: "New briefing: one-click spelling and grammar fixes by Copilot in Word for the web, with licence and DLP controls."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 50 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 50
  confirmed: 47
  unconfirmed: 2
  contradicted: 1
  attempts: 1
  hash: "362346524b59a82751e5ea6f6fa8ed83"
---

## What's changing

Copilot in Word for the web gains a quick action that applies all spelling and grammar corrections in the selected text at once, instead of accepting each proofing suggestion separately.

Microsoft's announcement on the Microsoft 365 Insider Blog describes the steps: the user selects a paragraph, a section or the whole document, selects the Copilot icon in the left margin, and chooses **Fix spelling and grammar**. The user then selects **Keep all** to accept the changes or **Undo all** to return to the original draft, and can reverse a single correction by hovering over it and selecting the **Undo** icon. The feature works in Word for the web, for documents written in English, and Microsoft says it is "only currently available to English users".

The roadmap item is **Rolling out**, with a target of May CY2025, for Word on the web in the Worldwide (Standard Multi-Tenant) cloud, in the General Availability release phase. Microsoft's announcement is dated September 2025 and says the feature "is currently rolling out to Word for the web users", and Microsoft's 2025 Copilot release notes list it under September 16, 2025.

## Why it matters

For a service owner this is a convenience inside an existing Copilot surface, not a new data path: the action works on text the user has already selected in a document they are editing, and the user decides whether the changes stay. It arrives for Copilot-licensed users as part of the rollout and each user chooses whether to run it. Microsoft Learn documents no admin setting specific to it at the time of writing (December 2026), so the controls that apply are the ones already governing Copilot in Word: who holds a Copilot licence, and Purview DLP for labelled files.

The support angle is the bulk accept. **Keep all** applies every correction in the selection at once, which matters for documents where wording carries meaning, such as contracts or quoted text. Expect questions about how to reverse a single correction and why the action is missing for non-English documents or for users without a Copilot licence.

## Risk assessment

**Data exposure**
- The action works on the text the user selects in the open document. Purview DLP can stop Copilot processing files with chosen sensitivity labels in Word (see the controls table); the DLP page does not name this quick action among the Copilot skills it disables.

**Security & identity**
- No change: Microsoft describes no new identity, permission or sharing behaviour for this action.

**Autonomy & actions**
- Copilot writes the corrections into the document, but the user chooses **Keep all** or **Undo all**, and can undo individual corrections. Nothing is applied without the user starting the action.

**Change & support**
- Users may accept all corrections without reading them. Include the per-correction **Undo** icon in any Copilot-in-Word guidance, and expect questions from users working in other languages, since Microsoft limits the feature to English.

## Cost and licensing

**Licence.** Microsoft's announcement lists "have a Copilot license" as a requirement, along with using Word for the web and working in a document written in English. The Microsoft Learn page *License options for Microsoft Copilot* says Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government and education plans. The requirements page adds that Microsoft Copilot isn't available with device-based licensing for Microsoft 365 Apps for enterprise.

**Meter.** A separate charge or meter for this quick action is not yet published.

**Indirect costs.** Admin time to brief users on **Keep all**, **Undo all** and the per-correction **Undo** icon. Using DLP to stop Copilot processing labelled files needs a licence that includes it: the Microsoft Purview service description lists that capability as included in Microsoft 365 E5/A5 and Office 365 E5/A5, among others, and not included in Microsoft 365 Business plans or E3.

## Scope

- **Users:** holders of a Copilot licence using Word for the web, in documents written in English.
- **Platforms:** Web, per the roadmap record and Microsoft's announcement.
- **Clouds:** Worldwide (Standard Multi-Tenant), per the roadmap record. Other clouds are not listed on the roadmap item.
- **Release phase:** General Availability, status Rolling out, target May CY2025.
- **Roles:** assigning Copilot licences needs at least the License Administrator or User Administrator role.

## Governance guidance

### Before rollout
- Confirm which users hold a Copilot licence (Microsoft 365 admin center > Billing > Licenses), since the blog names that licence as the requirement.
- Check whether a Purview DLP policy on the Microsoft Copilot, Copilot Chat, and Copilot Cowork location already excludes your most sensitive labels from Copilot processing.

### At rollout
- Tell Copilot users in Word for the web that **Keep all** applies every correction in the selection and that **Undo all** or the per-correction **Undo** icon reverses them.
- Advise users editing contracts or quoted material to review corrections before selecting **Keep all**.

### After rollout
- Route questions about the action missing to the three requirements Microsoft lists: Copilot licence, Word for the web, English document.
- Watch the Microsoft 365 Copilot release notes for the feature reaching Word desktop or other languages.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Fix spelling and grammar quick action is available, separately from Copilot</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for this quick action alone at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users hold a Copilot licence, which the feature requires</strong><br><small>User</small><br><small class="controls__note">At least License Administrator or User Administrator. Removing the licence removes all Copilot features in Word, not only this action.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot processes files with chosen sensitivity labels, including in Word</strong><br><small>Tenant</small><br><small class="controls__note">Rule: Content contains &gt; Sensitivity labels, action Prevent Copilot and Cowork from processing content. Included in Microsoft 365 E5/A5 and Office 365 E5/A5; not in E3 or Business plans.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPComplianceRule -Name &quot;Copilot Rule&quot; -Policy &quot;Copilot Policy&quot; -AdvancedRule $advrule -RestrictAccess @(@{setting=&quot;ExcludeContentProcessing&quot;;value=&quot;Block&quot;})</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns this quick action off on its own at the time of writing (December 2026); the licence row decides who has Copilot in Word at all. The DLP rule is evaluated when a file is opened in Word, so a label applied mid-session takes effect the next time the file is opened. Creating or editing a DLP policy for the Copilot location needs one of the roles the DLP page lists, such as Purview Data Security AI Admin or Purview Compliance Administrator. Microsoft's Copilot privacy page says turning off connected experiences that analyse content removes Copilot features in Word on Windows, Mac, iOS and Android; it does not list Word for the web.

## Open questions

- Will Microsoft add an admin setting to hide this quick action without removing Copilot from Word? Watch the Microsoft 365 Copilot release notes.
- Which languages beyond English will the action support, and when? Watch the Microsoft 365 Insider Blog.
- Does a DLP policy that prevents Copilot processing a labelled file disable this quick action in that file? The Purview DLP page for the Copilot location is where Microsoft would say so.
- Will the action reach Word for Windows and Mac, and on what timeline? Watch the roadmap and Message center.

<!-- rationale
risk: Low. The quick action edits text the user has selected in their own document, and the user keeps or undoes the changes; existing Copilot licence and DLP controls apply.
cost: Low. Microsoft says the feature needs a Copilot licence, and publishes no separate charge or meter for it; the only new cost is telling users how Keep all and Undo all work.
impact: Low. Only Copilot-licensed users working on English documents in Word for the web see the new quick action, and it changes nothing until a user selects it.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].note; Governance controls table and closing prose / applicability: Removing the Copilot licence removes all Copilot features in Word, so the licence row decides who has Copilot in Word at all. | Found: Microsoft 365 Copilot (Basic) refers to users without the Copilot add-on license, but who have access to Copilot capabilities inside apps (for example, Word or Excel). | Fix: Replace the licence-removal sentence in controls[1].note and its table copy with 'The feature announcement requires a Copilot licence; removing the add-on is not a guarantee that all Copilot capabilities disappear from Word.' Replace 'the licence row decides who has Copilot in Word at all' with 'the licence row manages the Copilot licence required by the feature announcement'. Cite https://learn.microsoft.com/copilot/plan/copilot-overview. | Source: https://learn.microsoft.com/copilot/plan/copilot-overview
- [unsupported, major] Why it matters: first sentence / behaviour: The quick action is not a new data path. | Found: Searched: Fix spelling and grammar Copilot data processing; Fix spelling and grammar Copilot identity permissions sharing data. Read feature announcement, September 16 release notes and Copilot privacy. They do not establish the quick action's processing path. | Fix: Remove 'not a new data path' from Why it matters. Keep the documented statement that the user selects text and decides whether to keep the corrections.
- [unsupported, blocker] rationale: cost / cost: Telling users how Keep all and Undo all work is the only new cost. | Found: Searched: Copilot Fix spelling and grammar pricing meter credits charge; Fix spelling and grammar Copilot charge license. Read feature blog, copilot-license-options and pay-as-you-go-meters. No source states that communication is the only new cost. | Fix: Replace 'the only new cost is telling users how Keep all and Undo all work' with 'allow time to tell users how Keep all and Undo all work'. Retain the narrower statement that no separate feature charge or meter is published.
-->
