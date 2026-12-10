---
kind: "concept"
title: "Audio overview in Microsoft 365 Copilot: what turns your files into a spoken summary, and what you can control"
slug: "audio-overview"
summary: "Audio overview is Copilot generating a spoken, podcast-style summary of a Word document, OneDrive file or Copilot notebook. Administrators govern it through Copilot licensing, Purview DLP for Copilot and a Cloud Policy watermark setting, not through a switch of its own."
created: "2026-12-08"
updated: "2026-12-08"
version: 2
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
  - title: "Requirements for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements"
    kind: "learn"
related: ["m365-copilot-access-audio-overviews-from-the-top-of-your-word-document","m365-copilot-enable-watermarks-for-ai-generated-content-for-m365-copilot","microsoft-viva-ai-audio-overview-support-for-pages-and-additional-languages","copilot-notebooks","cloud-policy","sensitivity-labels","licensing"]
controls:
  - governs: "Whether Copilot, including Copilot in Word, may process files with chosen sensitivity labels"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork > rule > Content contains > Sensitivity labels > Prevent Copilot and Cowork from processing content"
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
      path: "Customization > Policy Management > Policy configurations > Create > Choose the scope > Configure Settings > Include a watermark when content from Microsoft 365 is generated or altered by AI"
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
  - date: "2026-12-08"
    note: "Corrected: the watermark policy is no longer described as deciding who can generate an overview; saved-file risk narrowed; notebook licence conflict between two Microsoft pages noted; DLP and Cloud Policy paths completed; licence checklist item removed."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 62 statements not yet confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 58 statements contradicted, 1 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-10"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 58
  confirmed: 56
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "61b7ab68aca72a471ad73fbb3a5f57a9"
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

Microsoft documents no switch for audio overview itself. Copilot licensing controls access to the relevant surface, and Purview DLP can exclude labelled content from Copilot processing; the watermark policy adds disclosure, not a generation restriction. A tenant that has set none of these has made no decision about audio overview at all.

## Cost and licensing

- **Licence.** Microsoft 365 Copilot is an add-on plan with licensing prerequisites. The Microsoft Copilot service description marks Copilot Notebooks as a Microsoft 365 Copilot (Premium) feature that requires a Microsoft 365 Copilot licence, which covers notebook audio overviews. Microsoft's separate Copilot Pages and Copilot Notebooks requirements page instead says users need a Microsoft Copilot or Copilot Chat license. A licence statement specific to audio overview in Word or OneDrive is not yet published.
- **Meter.** Microsoft publishes no meter or per-overview charge for audio overview at the time of writing.
- **Indirect costs.** Overviews saved to OneDrive are files in the user's storage; expect support questions as users share them. Licensing for Purview DLP is set out on the pages the [DLP for Copilot article](https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about) links to.

## Risks and limits

- **No dedicated switch.** Microsoft Learn documents no tenant-wide or per-user setting for audio overview itself at the time of writing (December 2026), so plan on the licence, DLP and watermark controls instead.
- **Watermark off unless enabled.** The audio watermark is added only when the Cloud Policy setting is **Enabled**; **Disabled** or **Not configured** adds none, so overviews shared without it carry no spoken AI disclosure.
- **Watermark is fixed.** The spoken text, "This audio is generated by AI.", plays at the beginning or the end, and its placement and wording cannot be customised.
- **No US Government watermark.** The watermark policy is not available in GCC, GCC High or DoD, so tenants there have no documented spoken disclosure on overviews.
- **Metadata not yet added to audio.** Microsoft states that provenance information is currently added only to the metadata of images, not to audio.
- **DLP applies at file open.** The DLP rule that stops Copilot processing labelled files is evaluated when a Word file is opened; a label applied mid-session takes effect from the next open, so Copilot can still process the file for the rest of that session.
- **Saved files need separate review.** A saved overview is a separate file; whether it inherits the source's sensitivity label is not documented.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot, including Copilot in Word, may process files with chosen sensitivity labels</strong><br><small>Tenant</small><br><small class="controls__note">Rule uses Content contains &gt; Sensitivity labels with Prevent Copilot and Cowork from processing content. Disables Copilot skills in Word for the file; audio overview is not named separately.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork › rule › Content contains › Sensitivity labels › Prevent Copilot and Cowork from processing content <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPComplianceRule -Name &quot;Copilot Rule&quot; -Policy &quot;Copilot Policy&quot; -AdvancedRule $advrule -RestrictAccess @(@{setting=&quot;ExcludeContentProcessing&quot;;value=&quot;Block&quot;})</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a spoken watermark is added to AI-generated audio, including audio overviews</strong><br><small>Group</small><br><small class="controls__note">Set to Enabled to add the watermark. Available only in Cloud Policy; not available in GCC, GCC High or DoD.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Policy configurations › Create › Choose the scope › Configure Settings › Include a watermark when content from Microsoft 365 is generated or altered by AI <a href="https://learn.microsoft.com/copilot/manage/watermarks" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide or per-user switch for audio overview itself</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The DLP row is the control that decides which content can be turned into audio. The DLP article lists the roles that can create or edit a policy for the Copilot location, including Purview Data Security AI Admin, Purview Compliance Administrator and Microsoft Entra AI Admin. The PowerShell rule shown is the cmdlet reference's example; it belongs to a policy created with `New-DLPCompliancePolicy -EnforcementPlanes @("CopilotExperiences")` (see [/concepts/sensitivity-labels/](/concepts/sensitivity-labels/)).

The watermark row discloses AI generation; it does not restrict it. It is set in Cloud Policy (see [/concepts/cloud-policy/](/concepts/cloud-policy/)) and applies to video and audio content users generate or alter with AI in Microsoft 365, not to images.

## What to check

- Check whether a Purview DLP policy on the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location blocks processing of your most sensitive labels.
- Decide whether the **Include a watermark when content from Microsoft 365 is generated or altered by AI** policy should be **Enabled** for the users who share overviews.
- Tell users that a saved overview is a file in OneDrive that summarises its sources and should be shared as carefully as they are.

## Open questions

- Which licence does audio overview in Word and OneDrive require, and is it available to Copilot Chat users without a Microsoft 365 Copilot licence?
- Does a saved audio overview inherit the sensitivity label of the files it was generated from?
- Which Purview audit activity, if any, records that a user generated or saved an audio overview?
- Will Microsoft add a setting that turns audio overview off without removing the rest of Copilot in the app?

<!-- verifier-findings (2026-12-10, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] What it is: paragraph after surface table / behaviour: Viva Connections offers AI audio summaries of SharePoint news and pages. | Found: Searched: Viva Connections audio overview SharePoint news pages; Viva Connections audio pages. Read the Copilot release notes, Viva Connections news-reader documentation, and Copilot in Viva Connections support. Found news summaries, not the claimed audio summaries. | Fix: Remove the sentence beginning 'AI audio summaries of SharePoint news and pages in Viva Connections'. The linked wiki briefing is not Microsoft evidence for that assertion.
- [contradicted, blocker] controls[0].note; Why it matters; Governance controls; Cost and licensing: Indirect costs / applicability: The page presents the sensitivity-label DLP exclusion as configurable without stating its tenant E5 licensing prerequisite. | Found: Your tenant must have an E5 license to configure the following DLP controls for the Microsoft Copilot, Copilot Chat, and Copilot Cowork policy location: - Content contains > Sensitivity labels, to prevent files and emails with selected sensitivity labels from being processed. | Fix: Add to the DLP control's note: 'Your tenant must have an E5 license to configure this sensitivity-label DLP control.' Replace the generic DLP licensing referral in Cost and licensing with: 'Your tenant must have an E5 license to configure the sensitivity-label DLP control for the Microsoft Copilot, Copilot Chat, and Copilot Cowork policy location.' Retain the link to https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What it is: Where users meet it, Copilot Notebooks row / behaviour: Users start notebook audio overviews with Get audio overview at the top of the notebook. | Found: Simply select "Get audio overview" at the top of your notebook-available in English only, with more languages coming soon. | Fix: The cited release note supports this route, but the November 2026 support article gives a different one. Replace 'Get audio overview at the top of a notebook' with 'Audio overview in the Content pane of the Microsoft Copilot app', following https://support.microsoft.com/topic/get-an-audio-overview-of-your-notebook-with-microsoft-365-copilot-notebooks-a22df989-b9cd-47fb-abac-e888d8f10cd9: 'In the Microsoft Copilot app, in the Content pane on the right, select Audio overview.' | Source: https://learn.microsoft.com/copilot/improve/previous-year-release-notes#july-22,-2025
- [supported, minor] Cost and licensing: Licence; Open questions / absence: A license statement specific to OneDrive audio overview is not yet published. | Found: Searched: "audio overview" "license" "Word" "OneDrive"; "audio overview" "licensing". Read OneDrive release notes and Get started with Copilot in OneDrive. No separate audio license found, but the latter requires Microsoft 365 Copilot and lists audio overviews among its features. | Fix: Keep the narrow absence but add: 'Copilot in OneDrive requires a Microsoft 365 Copilot license.' In the first Open question, replace the OneDrive licensing uncertainty with 'Is there a separate licence statement for audio overview in OneDrive?' The product prerequisite is stated at https://support.microsoft.com/office/get-started-with-copilot-in-onedrive-7fc81e10-e0cf-4da8-af2e-9876a2770e5d.
- [supported, minor] Cost and licensing: Indirect costs / behaviour: Audio overviews saved to OneDrive are files in the user's storage. | Found: OneDrive enforces per-user storage quotas based on each user's license entitlements. | Fix: Add the uncited Microsoft pages relied on for existing statements to sources: https://learn.microsoft.com/troubleshoot/sharepoint/sites/site-storage-quota-exceeded; https://support.microsoft.com/topic/get-an-audio-overview-of-your-notebook-with-microsoft-365-copilot-notebooks-a22df989-b9cd-47fb-abac-e888d8f10cd9; https://support.microsoft.com/office/get-started-with-copilot-in-onedrive-7fc81e10-e0cf-4da8-af2e-9876a2770e5d. | Source: https://learn.microsoft.com/troubleshoot/sharepoint/sites/site-storage-quota-exceeded
-->
