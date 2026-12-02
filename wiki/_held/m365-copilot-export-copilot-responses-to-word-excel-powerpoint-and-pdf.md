---
title: "Microsoft Copilot: export chat responses to Word, Excel, PowerPoint and PDF"
slug: "m365-copilot-export-copilot-responses-to-word-excel-powerpoint-and-pdf"
roadmapId: 582253
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Copilot chat responses will export to PowerPoint, Excel and PDF as well as Word, with the file written by the model. No admin switch for export is documented; check that sensitivity labels and Copilot DLP policies cover what users export."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "December CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "act-now"
licensing:
  model: "unknown"
  notes: "Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible plans, and Copilot Chat (Basic) is available without the add-on. Which of these experiences gets the new export formats is not yet published."
audiences: ["m365-admin","compliance","end-user","change-adoption"]
tags: ["m365-copilot","copilot-chat","word","excel","powerpoint","document-generation","sensitivity-labels","dlp"]
sources:
  - title: "Microsoft 365 Roadmap 582253"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582253"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Use Microsoft Purview to manage data security & compliance for Microsoft 365 Copilot & Microsoft 365 Copilot Chat"
    url: "https://learn.microsoft.com/purview/ai-m365-copilot"
    kind: "learn"
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "copilotPolicySetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotpolicysetting"
    kind: "learn"
  - title: "License options for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/copilot-license-options"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Which labelled items Copilot may use in responses, and so in what users export (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    kind: "learn"
videos: []
related: ["onedrive-convert-copilot-response-into-a-word-file","microsoft-teams-copilot-in-teams-meetings-responses-can-be-exported-to-word-and-excel","m365-copilot-researcher-output-formats","sensitivity-labels"]
controls:
  - governs: "Whether users can export Copilot responses to files"
    scope: "tenant"
    ui: null
    api: null
    note: "No export setting appears in Copilot > Settings or in the Graph Copilot policy settings list at the time of writing (December 2026)."
  - governs: "Which labelled items Copilot may use in responses, and so in what users export"
    scope: "user"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DLPComplianceRule -Name \"Copilot Rule\" -Policy \"Copilot Policy\" -AdvancedRule $advrule -RestrictAccess @(@{setting=\"ExcludeContentProcessing\";value=\"Block\"})"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    note: "The rule uses the Content contains > Sensitivity labels condition; matching items stay in citations but their content is not used. Security & Compliance PowerShell."
confidence: "low"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2026-12-01T23:59:32"
changes:
  - date: "2026-12-02"
    note: "New briefing: export formats, label inheritance for generated files, the Copilot DLP control and the missing export switch."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 41 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-02"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 41
  confirmed: 38
  unconfirmed: 2
  contradicted: 1
  attempts: 1
  hash: "26daff892003e0d047e8f397bfd8f5bc"
---

## What's changing

Microsoft plans to let users export Copilot chat responses to PowerPoint, Excel and PDF documents, in addition to Word. The roadmap item states that exports become model-generated, so the response is transformed into the target format rather than copied into it, "making content easier to edit, share, and use across Microsoft 365".

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. Microsoft has not said where an exported file is saved, which Copilot surfaces show the new options, or whether existing Word export changes in appearance. The roadmap describes export as something users do, and the Microsoft 365 admin centre's Copilot settings page lists no export setting at the time of writing (December 2026), so this briefing treats it as a user choice.

The roadmap item is **In development**, targeted for **December CY2026**, release phase General Availability, on Desktop and Web, in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

Export turns a chat answer, which may summarise mail, chats and files the user can reach, into a standalone Office or PDF file that can be edited, emailed or uploaded anywhere. Because the file is written by the model, its content can differ from the response the user read, so users should check an exported deck or workbook before sending it.

If nobody acts, users get the new formats when the feature reaches the tenant, and the existing Copilot data controls are what govern the result: Microsoft's release notes say files generated with Microsoft 365 Copilot get the highest sensitivity label detected in the source data, and Copilot DLP policies keep the content of labelled items out of responses. A PDF is a format people readily forward outside the organisation, so check how labels land on exported files before the feature arrives.

## Risk assessment

**Data exposure**
- Exported files move Copilot output out of the chat and into documents that can be shared like any other file. Microsoft's release notes say generated files get the highest sensitivity label detected in the source data, and that users are notified when Copilot cannot apply a label. The Purview page names Copilot in Word, PowerPoint and Outlook for label inheritance, so test Excel and PDF exports specifically.
- A DLP policy on the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location with a **Sensitivity labels** condition stops Copilot using the content of matching items in responses (row 2 of the controls table).
- The Purview page says users can override an inherited label, or remove it where mandatory labelling is not in use.

**Security & identity**
- No change described: the roadmap item names no new permission, connector or identity.

**Autonomy & actions**
- The file is generated by the model rather than copied, so a slide or table can restate, reorder or omit what the response said. The roadmap describes export as an action the user takes.

**Change & support**
- Expect questions about where exported files are saved and why a workbook or deck differs from the chat answer. Microsoft documents no admin setting for export (row 1), so stopping it today means limiting access to Copilot itself.

## Cost and licensing

**Licence.** Microsoft's licensing page says "Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government, and education subscription plans" ([License options for Microsoft Copilot](https://learn.microsoft.com/copilot/plan/copilot-license-options)). The [Microsoft Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) also describes a Copilot Chat (Basic) experience for users without the add-on. Which of these experiences gets the new export formats is not yet published.

**Indirect costs.** Admin time to test label behaviour on each export format, and support time for users comparing an exported file with the chat response.

## Scope

- **Users:** Copilot chat users; the licence tiers in scope are not yet published.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap item lists. No US Government cloud is listed on the item.
- **Platforms:** Desktop and Web.
- **Formats:** Word, Excel, PowerPoint and PDF, per the roadmap item.
- **Rollout:** In development, target December CY2026, General Availability.
- **Prerequisites:** Not yet published, including where exported files are stored.

## Governance guidance

### Before rollout
- Check in the Microsoft Purview portal whether a DLP policy on the Microsoft Copilot, Copilot Chat, and Copilot Cowork location excludes your most sensitive labels, since that keeps their content out of the responses users export.
- Agree with your compliance team which labels must not leave the organisation in a PDF.
- Brief help desk staff that exported files are written by the model and can differ from the chat response.

### At rollout
- Export a test response grounded in a labelled file to each of Word, Excel, PowerPoint and PDF, and record which label each file receives.
- Note where each exported file is saved, so that the retention and sharing settings of that location can be checked.

### After rollout
- Review Copilot-generated files whose inherited labels users have downgraded or removed, using your existing Purview reporting.
- Watch Message center and the Microsoft 365 Copilot release notes for an admin setting for export.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can export Copilot responses to files</strong><br><small>Tenant</small><br><small class="controls__note">No export setting appears in Copilot &gt; Settings or in the Graph Copilot policy settings list at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which labelled items Copilot may use in responses, and so in what users export</strong><br><small>User</small><br><small class="controls__note">The rule uses the Content contains &gt; Sensitivity labels condition; matching items stay in citations but their content is not used. Security &amp; Compliance PowerShell.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPComplianceRule -Name &quot;Copilot Rule&quot; -Policy &quot;Copilot Policy&quot; -AdvancedRule $advrule -RestrictAccess @(@{setting=&quot;ExcludeContentProcessing&quot;;value=&quot;Block&quot;})</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- Microsoft Learn documents no admin centre setting or Graph policy setting that turns Copilot response export on or off at the time of writing (December 2026); the Graph Copilot policy settings API lists five supported settings, none of them about export.
- The DLP row acts on what Copilot may use in a response, not on export itself. The Purview DLP page says matching items still appear in citations, but Copilot does not use their content.
- Sensitivity label inheritance for generated files is behaviour described in the release notes, not a setting, so it has no row.

## Open questions

- Which licences get the new formats: Microsoft Copilot add-on holders only, or Copilot Chat (Basic) users too? Watch the Microsoft Copilot overview page.
- Where is an exported file saved, and does it follow that location's sharing and retention settings?
- Do PDF and Excel exports inherit sensitivity labels and their encryption in the same way as Word and PowerPoint content?
- Will Microsoft add an admin setting, or a Graph policy setting ID, to turn export off or limit formats? Watch Message center.
- Does Microsoft Purview Audit record an export as a distinct Copilot event?

<!-- rationale
risk: Medium. Exported files carry Copilot output out of the chat into editable, shareable documents, and Microsoft documents no setting that turns export off; sensitivity label inheritance and Copilot DLP policies are the controls that apply.
cost: Low. The only cost the sources show is admin and support time; Microsoft has not published which Copilot licence tier gets the new export formats.
impact: Medium. Copilot chat users who export responses notice new formats and model-written files; administrators and compliance teams notice more Copilot-generated documents.
-->

<!-- verifier-findings (2026-12-02, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: first paragraph / behaviour: An exported file can be emailed or uploaded anywhere. | Found: Searched: 'Microsoft Copilot exported generated files can be emailed uploaded anywhere sensitivity encryption sharing restrictions'; opened ai-m365-copilot and release-notes. Neither promises unrestricted destinations; inheritance can carry protection settings. | Fix: Replace 'into a standalone Office or PDF file that can be edited, emailed or uploaded anywhere' with 'into a standalone Office or PDF file that users can edit and share'. Remove the unrestricted 'anywhere' assertion.
- [unsupported, blocker] Risk assessment: Change & support / applicability: Stopping this response-export feature requires limiting access to Copilot itself. | Found: Searched: 'Microsoft Copilot Chat prevent exporting responses without disabling Copilot export admin setting'; opened configure-copilot-admin-center and copilotPolicySetting. These document no export switch but do not establish that restricting Copilot itself is required. | Fix: Replace 'Microsoft documents no admin setting for export (row 1), so stopping it today means limiting access to Copilot itself.' with 'Microsoft documents no admin setting specifically for export at the time of writing (December 2026; row 1).' Do not turn a documentation gap into a necessary access restriction.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui / admin-path: The Purview path through Data Loss Prevention, Policies, Create policy, Custom, Custom policy and Locations reaches the Copilot policy location. | Found: Go to Data Loss Prevention > Policies and select + Create policy. Select the Custom template, then Custom policy. On the Locations page, set the Microsoft Copilot, Copilot Chat, and Copilot Cowork location to on. | Fix: The path reaches the correct location but stops before choosing the labels. Extend it to 'Data Loss Prevention > Policies > Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork > Content contains > Sensitivity labels', retaining the existing note about the rule condition and citing the same page. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
- [supported, minor] controls[1].note; Why it matters; Risk assessment: Data exposure; Governance guidance / applicability: The Copilot-location DLP sensitivity-label condition excludes matching items from the content Copilot uses in responses. | Found: To set this up, create DLP policies that use the Microsoft Copilot, Copilot Chat, and Copilot Cowork policy location with the Content contains > Sensitivity labels condition to exclude items from being processed. | Fix: Qualify the existing DLP explanation with: 'This covers supported files and emails sent on or after January 1, 2025; calendar invites are not supported. DLP cannot scan the contents of files uploaded directly into prompts.' The cited DLP page states these limits; do not imply this is a block on export itself. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
- [supported, minor] front matter: licensing.model / licensing: The licensing model is unknown despite published product-level entitlements. | Found: Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government, and education subscription plans. | Fix: Set licensing.model to 'included', the standard's model for a new option within an already licensed product. Retain the published product-level requirements in the notes and the narrower caveat that Microsoft has not specified which Copilot experiences receive these new export formats. | Source: https://learn.microsoft.com/copilot/plan/copilot-license-options
- [supported, minor] Governance guidance: After rollout / behaviour: Existing Purview reporting can show sensitivity label downgrades and removals on documents. | Found: Some examples of the Sensitivity label activities and Retention labeling activities ... include: Label applied; Label changed (upgraded, downgraded, or removed) | Fix: Cite https://learn.microsoft.com/purview/data-classification-activity-explorer#activity-types for the existing reporting recommendation. It supports label-change reporting, not a new export-specific event or an automatic filter identifying all files produced by this planned export feature. | Source: https://learn.microsoft.com/purview/data-classification-activity-explorer#activity-types
- [contradicted, minor] Governance guidance: At rollout and After rollout; Governance controls / consistency: The governance checklist asks readers to check sharing and retention settings and review label-change reporting, but these controls have no table rows. | Found: 'the retention and sharing settings of that location can be checked'; 'using your existing Purview reporting'. The table contains only an export-switch gap and the Copilot DLP rule. | Fix: Remove ', so that the retention and sharing settings of that location can be checked' from the save-location checklist item and remove the After rollout bullet beginning 'Review Copilot-generated files'. These checklist controls have no table rows; do not add new control rows as part of this correction.
-->
