---
kind: "concept"
title: "Audio overview in Microsoft 365 Copilot: what turns your files into a spoken summary, and what you can control"
slug: "audio-overview"
summary: "Audio overview is Copilot generating a spoken, podcast-style summary of a Word document, OneDrive file or Copilot notebook. Administrators govern it through Copilot licensing, Purview DLP for Copilot and a Cloud Policy watermark setting, not through a switch of its own."
created: "2026-12-08"
updated: "2026-12-08"
version: 1
tags: ["audio-overview","m365-copilot","word","copilot-notebooks","onedrive","watermarking","dlp","sharepoint-news","viva-connections"]
covers: []
sources:
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Add watermarks to content generated or altered by using AI in Microsoft 365"
    url: "https://learn.microsoft.com/copilot/manage/watermarks"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "New-DlpCompliancePolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    kind: "learn"
  - title: "Microsoft Copilot"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot"
    kind: "learn"
related: ["m365-copilot-access-audio-overviews-from-the-top-of-your-word-document","m365-copilot-enable-watermarks-for-ai-generated-content-for-m365-copilot","microsoft-viva-ai-audio-overview-support-for-pages-and-additional-languages","copilot-notebooks","cloud-policy","sensitivity-labels","licensing"]
controls:
  - governs: "Whether Copilot, including Copilot in Word, may process files with chosen sensitivity labels"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DLPComplianceRule -Name \"Copilot Rule\" -Policy \"Copilot Policy\" -AdvancedRule $advrule -RestrictAccess @(@{setting=\"ExcludeContentProcessing\";value=\"Block\"})"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    note: "Rule uses Content contains > Sensitivity labels with Prevent Copilot and Cowork from processing content. Disables Copilot skills in Word for the file; audio overview is not named separately."
  - governs: "Whether a spoken watermark is added to AI-generated audio, including audio overviews"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > Create > Choose the scope > Configure Settings > Include a watermark when content from Microsoft 365 is generated or altered by AI"
      docs: "https://learn.microsoft.com/copilot/manage/watermarks"
    api: null
    note: "Set to Enabled to add the watermark. Available only in Cloud Policy; not available in GCC, GCC High or DoD."
  - governs: "Tenant-wide or per-user switch for audio overview itself"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (December 2026)."
confidence: "medium"
dependents: 5
changes:
  - date: "2026-12-08"
    note: "New concept page: what audio overview is across Word, OneDrive and Copilot Notebooks, its licensing, the DLP and watermark controls, and the missing dedicated switch."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 59 statements contradicted, 1 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-08"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 59
  confirmed: 56
  unconfirmed: 1
  contradicted: 2
  attempts: 1
  hash: "b4e0a2bb1564efb50e72d22156ccf2b9"
---

## What it is

An audio overview is a spoken summary of content that Copilot generates on request: instead of reading a document, a user listens to Copilot discussing it, often in a podcast-style conversation between two voices. It is one generation capability that appears in several Microsoft 365 apps, so the same questions about data, labelling and controls apply wherever it appears.

### Where users meet it

| Surface | What Microsoft describes |
|---|---|
| Word for the web | Generate an audio overview of the open document from the **Summary** tab; listeners can also ask questions aloud while it plays (real-time voice interactions) |
| OneDrive (web) | Generate audio overviews for key documents |
| Copilot Notebooks | **Get audio overview** at the top of a notebook turns its files into audio; the creator chooses a podcast-style format with dual voices or a single narrator, sets style and duration, and can steer content and tone with a natural-language prompt |

A notebook's audio overview can be saved to OneDrive so the user can download or share it. Microsoft's July 2025 release note described the Word experience as available in English. AI audio summaries of SharePoint news and pages in Viva Connections are covered in their own briefings, such as [/features/microsoft-viva-ai-audio-overview-support-for-pages-and-additional-languages/](/features/microsoft-viva-ai-audio-overview-support-for-pages-and-additional-languages/).

Microsoft's documentation of audio overview is user-facing: release notes and support articles. Microsoft Learn documents no admin page for the capability itself at the time of writing (December 2026).

## Why it matters

Audio overview turns organisational content into a new artefact, an audio file that can leave the document it came from. Once a notebook's overview is saved to OneDrive and shared, listeners hear a summary of files they may never have opened. Treat a saved overview as a derivative of its most sensitive source.

Because Microsoft documents no switch for audio overview itself, the decision about who can generate one is made indirectly: by who holds the Copilot licence for the surface concerned, by which labelled files Purview DLP keeps away from Copilot, and by whether the watermark policy is enabled. A tenant that has set none of these has made no decision about audio overview at all.

## Cost and licensing

- **Licence.** Microsoft 365 Copilot is an add-on plan with licensing prerequisites. The Microsoft Copilot service description marks Copilot Notebooks as a Microsoft 365 Copilot (Premium) feature that requires a Microsoft 365 Copilot licence, which covers notebook audio overviews. A licence statement specific to audio overview in Word or OneDrive is not yet published.
- **Meter.** Microsoft publishes no meter or per-overview charge for audio overview at the time of writing.
- **Indirect costs.** Overviews saved to OneDrive are files in the user's storage; expect support questions as users share them. Licensing for Purview DLP is set out on the pages the [DLP for Copilot article](https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about) links to.

## Risks and limits

- **No dedicated switch.** Microsoft Learn documents no tenant-wide or per-user setting for audio overview itself at the time of writing (December 2026), so plan on the licence, DLP and watermark controls instead.
- **Watermark off unless enabled.** The audio watermark is added only when the Cloud Policy setting is **Enabled**; **Disabled** or **Not configured** adds none, so overviews shared without it carry no spoken AI disclosure.
- **Watermark is fixed.** The spoken text, "This audio is generated by AI.", plays at the beginning or the end, and its placement and wording cannot be customised.
- **No US Government watermark.** The watermark policy is not available in GCC, GCC High or DoD, so tenants there have no documented spoken disclosure on overviews.
- **Metadata not yet added to audio.** Microsoft states that provenance information is currently added only to the metadata of images, not to audio.
- **DLP applies at file open.** The DLP rule that stops Copilot processing labelled files is evaluated when a Word file is opened; a label applied mid-session takes effect from the next open, so Copilot can still process the file for the rest of that session.
- **Saved files outlive the source's protection.** A saved overview is a separate file; whether it inherits the source's sensitivity label is not documented.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot, including Copilot in Word, may process files with chosen sensitivity labels</strong><br><small>Tenant</small><br><small class="controls__note">Rule uses Content contains &gt; Sensitivity labels with Prevent Copilot and Cowork from processing content. Disables Copilot skills in Word for the file; audio overview is not named separately.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPComplianceRule -Name &quot;Copilot Rule&quot; -Policy &quot;Copilot Policy&quot; -AdvancedRule $advrule -RestrictAccess @(@{setting=&quot;ExcludeContentProcessing&quot;;value=&quot;Block&quot;})</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a spoken watermark is added to AI-generated audio, including audio overviews</strong><br><small>Group</small><br><small class="controls__note">Set to Enabled to add the watermark. Available only in Cloud Policy; not available in GCC, GCC High or DoD.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Create › Choose the scope › Configure Settings › Include a watermark when content from Microsoft 365 is generated or altered by AI <a href="https://learn.microsoft.com/copilot/manage/watermarks" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide or per-user switch for audio overview itself</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The DLP row is the control that decides which content can be turned into audio. The DLP article lists the roles that can create or edit a policy for the Copilot location, including Purview Data Security AI Admin, Purview Compliance Administrator and Microsoft Entra AI Admin. The PowerShell rule shown is the cmdlet reference's example; it belongs to a policy created with `New-DLPCompliancePolicy -EnforcementPlanes @("CopilotExperiences")` (see [/concepts/sensitivity-labels/](/concepts/sensitivity-labels/)).

The watermark row discloses AI generation; it does not restrict it. It is set in Cloud Policy (see [/concepts/cloud-policy/](/concepts/cloud-policy/)) and applies to video and audio content users generate or alter with AI in Microsoft 365, not to images.

## What to check

- Check whether a Purview DLP policy on the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location blocks processing of your most sensitive labels.
- Decide whether the **Include a watermark when content from Microsoft 365 is generated or altered by AI** policy should be **Enabled** for the users who share overviews.
- Review who holds Microsoft 365 Copilot licences, since notebook audio overviews require one (see [/concepts/licensing/](/concepts/licensing/)).
- Tell users that a saved overview is a file in OneDrive that summarises its sources and should be shared as carefully as they are.

## Open questions

- Which licence does audio overview in Word and OneDrive require, and is it available to Copilot Chat users without a Microsoft 365 Copilot licence?
- Does a saved audio overview inherit the sensitivity label of the files it was generated from?
- Which Purview audit activity, if any, records that a user generated or saved an audio overview?
- Will Microsoft add a setting that turns audio overview off without removing the rest of Copilot in the app?

<!-- verifier-findings (2026-12-08, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters: second paragraph; Governance controls: final paragraph / consistency: Whether watermarking is enabled helps determine who can generate an audio overview. | Found: "the decision about who can generate one is made indirectly ... by whether the watermark policy is enabled" conflicts with "The watermark row discloses AI generation; it does not restrict it." | Fix: Replace the sentence beginning "Because Microsoft documents no switch" with: "Microsoft documents no switch for audio overview itself. Copilot licensing controls access to the relevant surface, and Purview DLP can exclude labelled content from Copilot processing; the watermark policy adds disclosure, not a generation restriction."
- [unsupported, major] Risks and limits: Saved files outlive the source's protection / behaviour: Saved audio overview files outlive their source's protection. | Found: Searched: Copilot notebook audio overview source protection independent OneDrive shared file. Read notebook save/share release notes and purview/ai-m365-copilot; neither establishes that a saved overview outlives its source's protection. | Fix: Replace the bullet heading "Saved files outlive the source's protection" with "Saved files need separate review". Retain the narrower statement that the saved overview is separate and its label inheritance is not documented.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Cost and licensing: Licence / licensing: The cited service description marks Copilot Notebooks as a Premium feature requiring a Microsoft 365 Copilot license. | Found: [Copilot Notebooks]^2^ | Yes | Yes | Yes | Yes ^2^Microsoft 365 Copilot (Premium) features: A Microsoft 365 Copilot license is required to access this feature. | Fix: After the service-description attribution, add: "Microsoft's separate Copilot Pages and Copilot Notebooks requirements page instead says users need a Microsoft Copilot or Copilot Chat license." Cite and add https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements to sources. Do not silently reconcile the two pages. | Source: https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot
- [supported, minor] controls[0].ui; Governance controls: first table row / admin-path: The printed Purview route reaches the Copilot location in the custom DLP policy wizard. | Found: Go to Data Loss Prevention > Policies and select + Create policy. Select the Custom template, then Custom policy. On the Locations page, set the Microsoft Copilot, Copilot Chat, and Copilot Cowork location to on. | Fix: The route stops at the location rather than the label-processing action. Extend the path in front matter and the table to "Data Loss Prevention > Policies > Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork > rule > Content contains > Sensitivity labels > Prevent Copilot and Cowork from processing content", as documented at https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
- [supported, minor] controls[1].ui; Governance controls: second table row / admin-path: The Microsoft 365 Apps admin center route through Policy Management, Create, scope and Configure Settings reaches the named watermark policy. | Found: you need to use the "Include a watermark when content from Microsoft 365 is generated or altered by AI" policy. This policy is available only in Cloud Policy service for Microsoft 365. | Fix: The pre-check's missing labels are documented by the already-cited https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy. Include its Policy configurations page heading: "Customization > Policy Management > Policy configurations > Create > Choose the scope > Configure Settings > Include a watermark when content from Microsoft 365 is generated or altered by AI". Keep the existing watermark docs URL, which documents the control itself. | Source: https://learn.microsoft.com/copilot/manage/watermarks
- [contradicted, minor] What to check: Review who holds Microsoft 365 Copilot licences / consistency: Every control the checklist tells administrators to review is represented in the controls table. | Found: "Review who holds Microsoft 365 Copilot licences" has no corresponding row: the table contains only label-processing DLP, audio watermarking and the absent dedicated audio-overview switch. | Fix: Remove the checklist bullet beginning "Review who holds Microsoft 365 Copilot licences"; its licensing fact is already covered in Cost and licensing. No additional control row is requested.
-->
