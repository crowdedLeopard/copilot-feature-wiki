---
title: "Word for the web: Copilot updates document sections with content from other files"
slug: "m365-copilot-auto-update-document-sections-from-new-sources"
roadmapId: 497937
topic: "m365-copilot"
products: ["Word","Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans to let Copilot in Word for the web refresh parts of a document from other files while keeping formatting. The licence tier and default are not yet published; check Purview DLP and label rules for Copilot now."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "August CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "unknown"
  notes: "Copilot in Word is available to Microsoft 365 Copilot (Basic) users without the add-on and, as the full experience, to add-on holders. Which of these includes this capability is not yet published."
audiences: ["m365-admin","compliance","change-adoption"]
tags: ["word","m365-copilot","dlp","sensitivity-labels","licensing"]
sources:
  - title: "Microsoft 365 Roadmap item 497937"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=497937"
    kind: "roadmap"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "Use Microsoft Purview to manage data security & compliance for Microsoft 365 Copilot & Microsoft 365 Copilot Chat"
    url: "https://learn.microsoft.com/purview/ai-m365-copilot"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/microsoft-365/copilot/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "Whether Copilot, including Copilot in Word, may process files carrying chosen sensitivity labels (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    kind: "learn"
  - title: "Which users hold the Microsoft 365 Copilot add-on licence (direct assignment) (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold the Microsoft 365 Copilot add-on licence (direct assignment) (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["microsoft-purview-data-loss-prevention-to-prevent-m365-copilot-processing-content-with-sen","sensitivity-labels","m365-copilot-copilot-can-edit-your-document-by-default-in-word","m365-copilot-agent-mode-in-word-for-enhanced-document-editing","licensing"]
controls:
  - governs: "Whether Copilot, including Copilot in Word, may process files carrying chosen sensitivity labels"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DLPComplianceRule -Name \"Copilot Rule\" -Policy \"Copilot Policy\" -AdvancedRule $advrule -RestrictAccess @(@{setting=\"ExcludeContentProcessing\";value=\"Block\"})"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    note: "Rule uses Content contains > Sensitivity labels with Prevent Copilot and Cowork from processing content. Roles include Purview Data Security AI Admin. Security & Compliance PowerShell."
  - governs: "Which users hold the Microsoft 365 Copilot add-on licence (direct assignment)"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Gives the full Copilot in Word experience; Basic users without it can also use Copilot in Word. Which tier gets this capability is not yet published. Needs License or User Administrator."
  - governs: "Admin setting for this section-update capability on its own"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting specific to this capability at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2025-07-21T23:15:32"
changes:
  - date: "2026-12-02"
    note: "New briefing: planned Copilot capability in Word for the web that refreshes document sections from other files, with the Purview DLP and label rules that already apply."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 40 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 41 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-12"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 41
  confirmed: 40
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "9006b0c59a20bf96ae66085dae5d960b"
---

## What's changing

Microsoft plans to let Copilot in Word for the web refresh parts of a document with content from other files, so that a user no longer copies and pastes updated material by hand. The roadmap item states that Copilot keeps the document's formatting intact while pulling in the latest updates from the new sources.

Microsoft Learn does not describe this feature at the time of writing (December 2026), and the Microsoft 365 Copilot release notes carry no entry for it, so what follows about its behaviour is the roadmap's description. Microsoft has not said which files can act as sources, whether updates are applied directly or offered for review, or whether the capability is on by default.

The roadmap item lists the feature as In development, with a General Availability target of August CY2025, for Word on the Web in the Worldwide (Standard Multi-Tenant) cloud. That target has passed while the status remains In development, so treat the date as a lapsed target rather than a release date.

## Why it matters

This changes how content moves between files rather than adding a new data source: material from one document lands in another through Copilot instead of the clipboard. That matters most where source files carry sensitivity labels. Purview already has two rules for Copilot in Word that decide the outcome: a DLP rule that stops Copilot processing files with chosen labels, and label inheritance that carries a source file's label to content Copilot creates from it.

Microsoft has not stated what happens on arrival, and no source says existing Word behaviour changes; the roadmap describes something a user does to their own document. Expect the effect to fall on people who refresh status reports, proposals and policy documents from newer files, and on the helpdesk when a section is refreshed from the wrong source.

## Risk assessment

**Data exposure**
- Copilot draws content from other files into the open document. Microsoft states that all Microsoft 365 Copilot prompts run in the security context of the user who starts them, so the exposure is protected content moving into a document with a wider audience, not new access.
- Purview states that when Copilot in Word creates new content based on a labelled item, the source label is inherited with its protection settings, and the highest-priority label wins where several files are used. Users can override or replace an inherited label, or remove it where mandatory labelling is not in use.
- A DLP policy on the Microsoft Copilot, Copilot Chat, and Copilot Cowork location can stop Copilot processing files with chosen labels (first row of the controls table). DLP does not scan files uploaded directly into prompts.

**Security & identity**
- No change described: the roadmap names no new identity, connection or permission.

**Autonomy & actions**
- Copilot rewrites parts of a document. The roadmap does not say whether updates land directly or as changes to review, so confirm this before staff use it on controlled documents.

**Change & support**
- The roadmap promises that formatting is kept; expect tickets where a section was refreshed from an out-of-date or wrong file, and questions about labels that changed after an update.

## Cost and licensing

**Licence.** Microsoft's Copilot overview describes two routes to Copilot in Word. Users without the Microsoft 365 Copilot add-on, on the Microsoft 365 Copilot (Basic) experience, "can use Copilot in Word, Excel, PowerPoint, and OneNote". Add-on holders get "the full experience of Copilot in Word". Which of these includes this capability is not yet published.

**Meter.** The roadmap item mentions no charge, and Microsoft documents no meter for this capability at the time of writing (December 2026).

**Indirect costs.** Admin time to check DLP and label policies against the new flow, and to brief people who maintain recurring documents.

**Not yet published:** the licence tier for this capability.

## Scope

- **Users:** people using Copilot in Word for the web; the licence tier is not yet published.
- **Platforms:** Web, per the roadmap item.
- **Clouds:** the roadmap item lists Worldwide (Standard Multi-Tenant) only.
- **Roles:** Purview roles such as Purview Data Security AI Admin for the DLP policy; at least License or User Administrator for licence assignment.
- **Rollout:** In development; General Availability targeted for August CY2025; no preview date.

## Governance guidance

### Before rollout
- Check whether a Purview DLP policy on the Microsoft Copilot, Copilot Chat, and Copilot Cowork location excludes your most sensitive labels, since that rule decides which labelled source files Copilot in Word can process.
- Take stock of which users hold the Microsoft 365 Copilot add-on licence, so you know who has the full Copilot in Word experience once Microsoft states which tier includes this capability.
- Brief owners of recurring documents that a label inherited from a source file can be overridden or replaced by the user.

### At rollout
- Watch the Microsoft 365 Copilot release notes and Message center for roadmap item 497937 to learn the licence tier and the default.
- Test in Word for the web with a labelled source file and an unlabelled target document, and record whether the label is inherited and whether a DLP-excluded file is refused.

### After rollout
- Collect helpdesk reports of sections refreshed from the wrong file and add the lessons to user guidance.
- Recheck the DLP policy's label list when new sensitivity labels are published.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot, including Copilot in Word, may process files carrying chosen sensitivity labels</strong><br><small>Tenant</small><br><small class="controls__note">Rule uses Content contains &gt; Sensitivity labels with Prevent Copilot and Cowork from processing content. Roles include Purview Data Security AI Admin. Security &amp; Compliance PowerShell.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › + Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPComplianceRule -Name &quot;Copilot Rule&quot; -Policy &quot;Copilot Policy&quot; -AdvancedRule $advrule -RestrictAccess @(@{setting=&quot;ExcludeContentProcessing&quot;;value=&quot;Block&quot;})</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users hold the Microsoft 365 Copilot add-on licence (direct assignment)</strong><br><small>User</small><br><small class="controls__note">Gives the full Copilot in Word experience; Basic users without it can also use Copilot in Word. Which tier gets this capability is not yet published. Needs License or User Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Admin setting for this section-update capability on its own</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting specific to this capability at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The DLP rule decides which files' content Copilot in Word can use. Microsoft's page states that in Word the Copilot location policy is evaluated at file open, so a label applied mid-session is enforced the next time the file is opened. DLP does not scan files uploaded directly into prompts, and Microsoft has not described whether this capability reads its sources from OneDrive and SharePoint or as uploads.

The Office privacy control for connected experiences that analyse content is described for the apps on Windows, Mac, iOS or Android devices; this capability is planned for the web. Microsoft Learn documents no admin setting for this capability on its own at the time of writing (December 2026).

## Open questions

- Which licence includes this capability: Microsoft 365 Copilot (Basic) or only the Microsoft 365 Copilot add-on? Watch the Microsoft 365 Copilot release notes.
- Will it be on by default in Word for the web, and will there be an admin setting for it separate from the rest of Copilot in Word?
- Are source files read from OneDrive and SharePoint, where the DLP sensitivity-label rule applies, or uploaded into the prompt, which DLP does not scan?
- Does Copilot apply its updates directly or as reviewable changes?
- With the August CY2025 target passed, when will it ship? Watch Message center for a post on this item.

<!-- rationale
risk: Low. Copilot runs in the user's security context, so this reuses content the user can already open, and Purview's DLP rule and label inheritance for Copilot in Word already cover content drawn from labelled files.
cost: Low. Admin time is the only known cost. Copilot in Word comes both with and without the Microsoft 365 Copilot add-on, and which tier includes this capability is not yet published.
impact: Medium. People who maintain recurring documents in Word for the web notice it; Microsoft has not stated whether it is on by default.
-->

<!-- verifier-findings (2026-12-12, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters; Data exposure; controls[0].note; Governance guidance: Before rollout; Governance controls / applicability: Administrators can configure sensitivity-label DLP exclusions for Copilot in Word without any stated tenant licensing prerequisite. | Found: Your tenant must have an E5 license to configure the following DLP controls for the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** policy location: | Fix: Qualify the existing DLP guidance and controls[0].note with: "Your tenant must have an E5 licence to configure Content contains > Sensitivity labels exclusions at the Microsoft Copilot, Copilot Chat, and Copilot Cowork policy location." The Licensing section at https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about states this requirement; do not imply that a Copilot add-on alone supplies it. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model / licensing: The licensing model is unknown, although the notes document Basic and add-on product-level routes. | Found: You **don't** have the Microsoft 365 Copilot add-on license but **can** use Copilot in Word, Excel, PowerPoint, and OneNote. | Fix: Set licensing.model to "mixed" for the product-level Basic and add-on routes documented at https://learn.microsoft.com/copilot/plan/copilot-overview. Keep the existing narrower statement that the tier covering this particular capability is not yet published. | Source: https://learn.microsoft.com/copilot/plan/copilot-overview
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The sensitivity-label control is reached through Microsoft Purview portal > Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork. | Found: On the **Locations** page, set the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location to on. | Fix: Extend controls[0].ui.path and the corresponding rendered route to 'Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork > rule > Content contains > Sensitivity labels'. Keep the existing note naming the Prevent Copilot and Cowork from processing content action. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
-->
